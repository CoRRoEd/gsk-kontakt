import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import { z } from 'zod';
import { PaymentType, TariffUnit } from '@prisma/client';

// Валидация входящих данных
const createTariffSchema = z.object({
  paymentType: z.nativeEnum(PaymentType), // Автоматически проверяет все наши Enum из Prisma
  unit: z.nativeEnum(TariffUnit),
  priceT1: z.number().positive('Цена должна быть больше нуля'),
  priceT2: z.number().positive().optional().nullable(),
  name: z.string().optional(), // Если не передано, сгенерируем сами
  validFrom: z.string().optional(), // Если не передано, ставим текущую дату
});

export async function POST(request: NextRequest) {
  try {
    // 1. Проверка прав (создавать тарифы могут только Председатель, Админ и Бухгалтер)
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    const allowedRoles = ['chairman', 'admin', 'accountant'];
    
    if (!session.userId || !session.role || !allowedRoles.includes(session.role)) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const body = await request.json();
    const result = createTariffSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ ok: false, error: { message: result.error.errors[0]?.message } }, { status: 400 });
    }

    const data = result.data;
    const validFromDate = data.validFrom ? new Date(data.validFrom) : new Date();
    
    // Определяем тип тарифа (однотарифный или двухтарифный)
    const isDual = data.priceT2 !== undefined && data.priceT2 !== null;
    const tariffType = isDual ? 'dual' : 'single';

    // Словарь для красивого названия, если оно не передано
    const serviceNames: Record<string, string> = {
      electricity: 'Электроэнергия',
      membership_fee: 'Членский взнос',
      targeted_fee: 'Целевой взнос',
      garage_connection: 'Подключение гаража',
      meter_replacement: 'Замена ПУ',
      parking_guarded_daily: 'Охраняемая стоянка (сутки)',
      parking_guarded_month: 'Охраняемая стоянка (месяц)',
      tow_territory: 'Эвакуатор по территории',
      tow_call: 'Заказ эвакуатора',
      lift_rent: 'Аренда подъёмника',
      box_rent_daily: 'Аренда бокса (сутки)',
      box_rent_month: 'Аренда бокса (месяц)',
    };
    const tariffName = data.name || serviceNames[data.paymentType] || `Тариф ${data.paymentType}`;

    // 2. Транзакция
    const newTariff = await prisma.$transaction(async (tx) => {
      // А) Архивируем ТОЛЬКО старые активные тарифы с таким же paymentType
      await tx.tariffSet.updateMany({
        where: { 
          status: 'active',
          paymentType: data.paymentType // <-- КРИТИЧЕСКИ ВАЖНО: фильтруем по типу услуги
        },
        data: { 
          status: 'archived', 
          validTo: validFromDate // Закрываем старый тариф датой вступления нового
        }
      });

      // Б) Создаем новый активный тариф
      const created = await tx.tariffSet.create({
        data: {
          name: tariffName,
          paymentType: data.paymentType,
          unit: data.unit,
          tariffType: tariffType,
          priceT1: data.priceT1,
          priceT2: isDual ? data.priceT2 : null,
          validFrom: validFromDate,
          status: 'active',
          createdById: session.userId,
        }
      });

      return created;
    });

    return NextResponse.json({ 
      ok: true, 
      data: { 
        message: 'Тариф успешно установлен', 
        tariff: newTariff 
      } 
    });

  } catch (error) {
    console.error('Create tariff error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера при создании тарифа' } }, { status: 500 });
  }
}