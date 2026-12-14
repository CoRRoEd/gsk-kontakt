import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import crypto from 'crypto';

export async function POST(
  request: NextRequest, 
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    const allowedRoles = ['electrician', 'chairman', 'admin'];
    
    if (!session.userId || !session.role || !allowedRoles.includes(session.role)) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { id: garageId } = await params;
    const formData = await request.formData();
    
    const oldMeterId = formData.get('oldMeterId') as string;
    const oldFinalT1 = formData.get('oldFinalT1') as string;
    const oldFinalT2 = formData.get('oldFinalT2') as string | null;
    const sealStatus = formData.get('sealStatus') as string;
    const reason = formData.get('reason') as string;
    
    const newSerial = formData.get('newSerial') as string;
    const newModel = formData.get('newModel') as string | null;
    const newInitialT1 = formData.get('newInitialT1') as string;
    const newInitialT2 = formData.get('newInitialT2') as string | null;
    
    const oldPhoto = formData.get('oldPhoto') as File | null;
    const newPhoto = formData.get('newPhoto') as File | null;

    if (!oldMeterId || !oldFinalT1 || !sealStatus || !newSerial || !newInitialT1) {
      return NextResponse.json({ ok: false, error: { message: 'Заполнены не все обязательные поля' } }, { status: 400 });
    }

    if (!oldPhoto || !newPhoto) {
      return NextResponse.json({ ok: false, error: { message: 'Необходимо прикрепить фото старого и нового ПУ' } }, { status: 400 });
    }

    // === ПРОВЕРКА НА ДУБЛИКАТ СЕРИЙНОГО НОМЕРА ===
    const duplicateMeter = await prisma.meter.findUnique({
      where: { serialNumber: newSerial }
    });

    if (duplicateMeter) {
      return NextResponse.json(
        { ok: false, error: { message: `Счётчик с заводским номером "${newSerial}" уже есть в базе!` } }, 
        { status: 400 }
      );
    }

    // === СОХРАНЕНИЕ ФОТО ===
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });

    const saveFile = async (file: File, prefix: string) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `${prefix}_${crypto.randomUUID()}.${ext}`;
      await writeFile(join(uploadDir, fileName), buffer);
      return `/uploads/${fileName}`;
    };

    const oldMeterPhotoUrl = await saveFile(oldPhoto, 'meter_old');
    const newMeterPhotoUrl = await saveFile(newPhoto, 'meter_new');

    const result = await prisma.$transaction(async (tx) => {
      // Проверка предыдущих показаний
      const prevReading = await tx.reading.findFirst({
        where: { meterId: oldMeterId },
        orderBy: { period: 'desc' }
      });
      const oldMeter = await tx.meter.findUnique({ where: { id: oldMeterId } });
      const baseT1 = prevReading ? Number(prevReading.readingT1) : Number(oldMeter?.initialReadingT1 || 0);
      const baseT2 = prevReading?.readingT2 ? Number(prevReading.readingT2) : (oldMeter?.initialReadingT2 ? Number(oldMeter.initialReadingT2) : null);

      if (Number(oldFinalT1) < baseT1) {
        throw new Error(`Финальное показание T1 (${oldFinalT1}) меньше предыдущего (${baseT1})`);
      }
      if (baseT2 !== null && oldFinalT2 && Number(oldFinalT2) < baseT2) {
        throw new Error(`Финальное показание T2 (${oldFinalT2}) меньше предыдущего (${baseT2})`);
      }

      // 1. Архивация старого
      await tx.meter.update({
        where: { id: oldMeterId },
        data: { status: 'replaced', removedAt: new Date() }
      });

      // 2. Создание нового
      const isDual = !!oldFinalT2 || !!newInitialT2;
      const newMeter = await tx.meter.create({
        data: {
          garageId,
          serialNumber: newSerial,
          model: newModel || null,
          meteringType: isDual ? 'dual' : 'single',
          initialReadingT1: Number(newInitialT1),
          initialReadingT2: newInitialT2 ? Number(newInitialT2) : null,
          initialReadingDate: new Date(),
          status: 'active'
        }
      });

      // 3. Запись о замене
      const replacement = await tx.meterReplacement.create({
        data: {
          oldMeterId,
          newMeterId: newMeter.id,
          replacedAt: new Date(),
          oldFinalReadingT1: Number(oldFinalT1),
          oldFinalReadingT2: oldFinalT2 ? Number(oldFinalT2) : null,
          reason: reason || 'Плановая замена',
          sealStatus: sealStatus,
          oldMeterPhotoUrl,
          newMeterPhotoUrl,
          performedById: session.userId
        }
      });

      // 4. Логика Протокола-2 (Уведомление о нарушении пломбы)
      if (sealStatus === 'compromised') {
        const chairman = await tx.user.findFirst({ where: { role: 'chairman', status: 'active' } });

        await tx.problemGarage.create({
          data: {
            garageId,
            type: 'seal_violation',
            severity: 'high',
            details: { 
              comment: 'Пломба нарушена/отсутствует. Замена ПУ по протоколу-2',
              oldMeterId: oldMeterId,
              newMeterId: newMeter.id,
              performedBy: session.userId,
              oldMeterPhotoUrl: oldMeterPhotoUrl
            },
            status: 'new',
            assignedToId: chairman?.id 
          }
        });

        if (chairman) {
          await tx.notification.create({
            data: {
              userId: chairman.id,
              type: 'SYSTEM_ALERT',
              channel: 'internal',
              payload: {
                title: 'Нарушение целостности ПУ',
                message: `Электрик зафиксировал нарушение пломбы. Замена ПУ по протоколу-2.`,
                url: `/admin/garages/${garageId}`
              },
              status: 'queued'
            }
          });
        }
      }

      // 5. ОТПРАВЛЯЕМ ЗАЯВКУ НА ПРОВЕРКУ ПРЕДСЕДАТЕЛЮ (уведомление в колокольчик)
      const activeAppeal = await tx.appeal.findFirst({
        where: {
          garageId: garageId,
          topic: 'meter_replacement',
          status: 'in_progress'
        }
      });

      if (activeAppeal) {
        await tx.appeal.update({
          where: { id: activeAppeal.id },
          data: {
            status: 'pending_approval', // <-- Ждет подтверждения
            resolution: 'Электрик выполнил работы. Ожидает проверки и начисления.',
            isReadByOwner: false,
            replacementId: replacement.id // <-- Привязываем замену
          }
        });

        // Создаем уведомление для Председателя
        const chairman = await tx.user.findFirst({ where: { role: 'chairman', status: 'active' } });
        
        if (chairman) {
          await tx.notification.create({
            data: {
              userId: chairman.id,
              type: 'TASK_COMPLETED',
              channel: 'internal',
              payload: {
                title: 'Заявка ожидает подтверждения',
                message: `Электрик заменил ПУ. Проверьте фото и начислите оплату.`,
                url: `/admin/appeals` // Ссылка на страницу заявок
              },
              status: 'queued'
            }
          });
        }
      }

      return { replacement, newMeter };
    });

    return NextResponse.json({ ok: true, data: { message: 'Замена ПУ оформлена' } });

  } catch (error: any) {
    console.error('Replace meter error:', error);
    return NextResponse.json({ ok: false, error: { message: error.message || 'Ошибка сервера при замене ПУ' } }, { status: 500 });
  }
}