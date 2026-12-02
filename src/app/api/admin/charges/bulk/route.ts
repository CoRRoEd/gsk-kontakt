import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
  try {
    // 1. Проверка прав
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    const allowedRoles = ['accountant', 'chairman', 'admin'];
    
    if (!session.userId || !session.role || !allowedRoles.includes(session.role)) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { tariffId, period } = await request.json();

    if (!tariffId || !period) {
      return NextResponse.json({ ok: false, error: { message: 'Не переданы тариф или период' } }, { status: 400 });
    }

    // 2. Получаем тариф
    const tariff = await prisma.tariffSet.findUnique({
      where: { id: tariffId }
    });

    if (!tariff) {
      return NextResponse.json({ ok: false, error: { message: 'Тариф не найден' } }, { status: 404 });
    }

    // Приводим дату периода к первому числу месяца (UTC)
    const targetPeriod = new Date(period);
    targetPeriod.setUTCDate(1);
    targetPeriod.setUTCHours(0, 0, 0, 0);

    // 3. Определяем, является ли взнос годовым
    // ТОЛЬКО членский взнос жестко привязан к году.
    // Целевой взнос может собираться несколько раз (по решению правления).
    const isAnnualFee = tariff.paymentType === 'membership_fee';

    // Если это годовой взнос, мы "нормализуем" период к 1 января выбранного года
    let chargePeriod = targetPeriod;
    if (isAnnualFee) {
      chargePeriod = new Date(Date.UTC(targetPeriod.getFullYear(), 0, 1));
    }

    // 4. Получаем все гаражи с активными собственниками
    const garages = await prisma.garage.findMany({
      where: {
        status: 'active',
        owners: { some: { endedAt: null } }
      },
      include: {
        owners: { where: { endedAt: null }, take: 1 }
      }
    });

    if (garages.length === 0) {
      return NextResponse.json({ ok: false, error: { message: 'Нет активных гаражей с собственниками' } }, { status: 400 });
    }

    // 5. Проверяем дубли
    let existingCharges;

    if (isAnnualFee) {
      // Для членских взносов: ищем начисления за ВЕСЬ выбранный год
      const yearStart = new Date(Date.UTC(targetPeriod.getFullYear(), 0, 1));
      const yearEnd = new Date(Date.UTC(targetPeriod.getFullYear(), 11, 31, 23, 59, 59));
      
      existingCharges = await prisma.charge.findMany({
        where: {
          period: { gte: yearStart, lte: yearEnd },
          paymentType: tariff.paymentType
        },
        select: { garageId: true }
      });
    } else {
      // Для остальных услуг (целевой взнос, свет, аренда): ищем начисления строго за конкретный месяц
      // Это защищает от случайного двойного клика, но позволяет начислять целевые взносы в разные месяцы
      existingCharges = await prisma.charge.findMany({
        where: {
          period: chargePeriod,
          paymentType: tariff.paymentType
        },
        select: { garageId: true }
      });
    }

    const existingGarageIds = new Set(existingCharges.map(c => c.garageId));
    const garagesToCharge = garages.filter(g => !existingGarageIds.has(g.id));

    if (garagesToCharge.length === 0) {
      const periodText = isAnnualFee ? 'этот год' : 'этот месяц';
      return NextResponse.json({ 
        ok: false, 
        error: { message: `Начисления этого типа на ${periodText} уже сформированы для всех гаражей` } 
      }, { status: 400 });
    }

    // 6. Транзакция
    const amount = Number(tariff.priceT1);

    await prisma.$transaction(async (tx) => {
      for (const garage of garagesToCharge) {
        const ownerId = garage.owners[0].ownerId;

        await tx.charge.create({
          data: {
            garageId: garage.id,
            ownerId: ownerId,
            period: chargePeriod,
            paymentType: tariff.paymentType,
            amount: amount,
            tariffSetId: tariff.id,
            source: 'manual',
            status: 'awaiting_payment',
          }
        });

        await tx.garageBalance.upsert({
          where: { garageId: garage.id },
          create: { garageId: garage.id, debtAmount: amount, balance: -amount },
          update: { debtAmount: { increment: amount }, balance: { decrement: amount } }
        });

        await tx.ownerBalance.upsert({
          where: { ownerId: ownerId },
          create: { ownerId: ownerId, debtAmount: amount, balance: -amount },
          update: { debtAmount: { increment: amount }, balance: { decrement: amount } }
        });
      }
    });

    return NextResponse.json({ 
      ok: true, 
      data: { 
        message: `Успешно начислено ${garagesToCharge.length} гаражам`,
        count: garagesToCharge.length,
        skipped: existingGarageIds.size
      } 
    });

  } catch (error) {
    console.error('Bulk charge error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера' } }, { status: 500 });
  }
}