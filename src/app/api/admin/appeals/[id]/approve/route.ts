import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 1. Проверка прав (только Председатель или Админ)
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId || !['chairman', 'admin'].includes(session.role || '')) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { id } = await params;
    
    // 2. Находим заявку
    const appeal = await prisma.appeal.findUnique({ 
      where: { id },
      include: { user: true }
    });
    
    if (!appeal) {
      return NextResponse.json({ ok: false, error: { message: 'Заявка не найдена' } }, { status: 404 });
    }

    // Если это заявка не на замену ПУ (например, просто вопрос по оплате), 
    // мы просто закрываем её без финансовых операций.
    if (appeal.topic !== 'meter_replacement' || !appeal.garageId) {
      await prisma.$transaction(async (tx) => {
        await tx.appeal.update({
          where: { id },
          data: { status: 'resolved', resolution: 'Рассмотрено и утверждено Председателем.', isReadByOwner: false }
        });
        
        // Гасим уведомление в колокольчике
        await tx.notification.updateMany({
          where: { userId: session.userId, status: 'queued', payload: { path: ['url'], string_contains: '/admin/appeals' } },
          data: { status: 'delivered' }
        });
      });
      return NextResponse.json({ ok: true, data: { message: 'Заявка закрыта (без начислений)' } });
    }

    // 3. Находим данные о замене ПУ для этого гаража (самую свежую)
    const replacement = await prisma.meterReplacement.findFirst({
      where: { newMeter: { garageId: appeal.garageId } },
      orderBy: { replacedAt: 'desc' }
    });

    // 4. Находим собственника гаража
    const ownerGarage = await prisma.ownerGarage.findFirst({
      where: { garageId: appeal.garageId, endedAt: null }
    });

    if (!ownerGarage) {
      return NextResponse.json(
        { ok: false, error: { message: 'У гаража нет собственника. Начисление невозможно.' } }, 
        { status: 400 }
      );
    }

    // 5. Выполняем начисления в транзакции
    await prisma.$transaction(async (tx) => {
      let totalAmountToCharge = 0;

      // А) Тариф за замену ПУ
      const replacementTariff = await tx.tariffSet.findFirst({
        where: {
          paymentType: 'meter_replacement',
          status: 'active',
          validFrom: { lte: new Date() },
          OR: [{ validTo: null }, { validTo: { gte: new Date() } }]
        }
      });

      if (replacementTariff) {
        const amount = Number(replacementTariff.priceT1);
        await tx.charge.create({
          data: {
            garageId: appeal.garageId,
            ownerId: ownerGarage.ownerId,
            period: new Date(),
            paymentType: 'meter_replacement',
            amount,
            tariffSetId: replacementTariff.id,
            source: 'manual',
            status: 'awaiting_payment'
          }
        });
        totalAmountToCharge += amount;
      }

      // Б) Тариф Штрафа (если пломба нарушена)
      if (replacement && replacement.sealStatus === 'compromised') {
        const penaltyTariff = await tx.tariffSet.findFirst({
          where: {
            paymentType: 'penalty',
            status: 'active',
            validFrom: { lte: new Date() },
            OR: [{ validTo: null }, { validTo: { gte: new Date() } }]
          }
        });

        if (penaltyTariff) {
          const amount = Number(penaltyTariff.priceT1);
          await tx.charge.create({
            data: {
              garageId: appeal.garageId,
              ownerId: ownerGarage.ownerId,
              period: new Date(),
              paymentType: 'penalty',
              amount,
              tariffSetId: penaltyTariff.id,
              source: 'manual',
              status: 'awaiting_payment'
            }
          });
          totalAmountToCharge += amount;
        }
      }

      // В) Обновляем балансы (Гаража и Собственника)
      if (totalAmountToCharge > 0) {
        await tx.garageBalance.upsert({
          where: { garageId: appeal.garageId },
          create: { garageId: appeal.garageId, debtAmount: totalAmountToCharge, balance: -totalAmountToCharge },
          update: { debtAmount: { increment: totalAmountToCharge }, balance: { decrement: totalAmountToCharge } }
        });
        
        await tx.ownerBalance.upsert({
          where: { ownerId: ownerGarage.ownerId },
          create: { ownerId: ownerGarage.ownerId, debtAmount: totalAmountToCharge, balance: -totalAmountToCharge },
          update: { debtAmount: { increment: totalAmountToCharge }, balance: { decrement: totalAmountToCharge } }
        });
      }

      // Г) Закрываем заявку
      await tx.appeal.update({
        where: { id },
        data: {
          status: 'resolved',
          resolution: 'Председатель проверил и утвердил работы. Начисления сформированы.',
          isReadByOwner: false // Уведомляем собственника
        }
      });

      // Д) Гасим уведомление в колокольчике Председателя
      await tx.notification.updateMany({
        where: { 
          userId: session.userId, 
          status: 'queued',
          payload: { path: ['url'], string_contains: '/admin/appeals' }
        },
        data: { status: 'delivered' }
      });
    });

    return NextResponse.json({ ok: true, data: { message: 'Работы утверждены, начисления созданы' } });

  } catch (error: any) {
    console.error('Approve appeal error:', error);
    return NextResponse.json(
      { ok: false, error: { message: error.message || 'Ошибка сервера при утверждении' } }, 
      { status: 500 }
    );
  }
}