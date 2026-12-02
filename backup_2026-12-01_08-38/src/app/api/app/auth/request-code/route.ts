import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

const MAX_FAILED_PHONE_ATTEMPTS = 3;
const LOCKOUT_DURATION_MS = 10 * 60 * 1000; // 10 минут
const CODE_TTL_MS = 5 * 60 * 1000; // 5 минут

interface AttemptState {
  failedAttempts: number;
  lockedUntil: number | null;
}

// Хранилище попыток в памяти процесса (переживает HMR в dev-режиме)
const globalForRateLimit = globalThis as unknown as {
  phoneRateLimitStore?: Map<string, AttemptState>;
};
const attemptStore =
  globalForRateLimit.phoneRateLimitStore ?? new Map<string, AttemptState>();
if (process.env.NODE_ENV !== 'production') {
  globalForRateLimit.phoneRateLimitStore = attemptStore;
}

function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return `+7${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `+7${digits}`;
  }
  return null;
}

function getClientKey(request: NextRequest, sessionFingerprint: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : 'local';
  return `${sessionFingerprint}|${ip}`;
}

function checkLockout(key: string, now = Date.now()): {
  isLocked: boolean;
  retryAfterSeconds: number;
} {
  const record = attemptStore.get(key);
  if (!record || !record.lockedUntil) {
    return { isLocked: false, retryAfterSeconds: 0 };
  }

  if (record.lockedUntil > now) {
    return {
      isLocked: true,
      retryAfterSeconds: Math.ceil((record.lockedUntil - now) / 1000),
    };
  }

  attemptStore.delete(key);
  return { isLocked: false, retryAfterSeconds: 0 };
}

function registerFailedAttempt(key: string, now = Date.now()): {
  isLockedNow: boolean;
  retryAfterSeconds: number;
  remainingAttempts: number;
} {
  const current = attemptStore.get(key) ?? { failedAttempts: 0, lockedUntil: null };
  const nextAttempts = current.failedAttempts + 1;

  if (nextAttempts >= MAX_FAILED_PHONE_ATTEMPTS) {
    const lockedUntil = now + LOCKOUT_DURATION_MS;
    attemptStore.set(key, { failedAttempts: nextAttempts, lockedUntil });
    return {
      isLockedNow: true,
      retryAfterSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000),
      remainingAttempts: 0,
    };
  }

  attemptStore.set(key, { failedAttempts: nextAttempts, lockedUntil: null });
  return {
    isLockedNow: false,
    retryAfterSeconds: 0,
    remainingAttempts: MAX_FAILED_PHONE_ATTEMPTS - nextAttempts,
  };
}

function generateSmsCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const session = await getIronSession<SessionData & { authFingerprint?: string }>(
      cookieStore,
      sessionOptions
    );

    if (!session.authFingerprint) {
      session.authFingerprint = crypto.randomUUID();
      await session.save();
    }

    const clientKey = getClientKey(request, session.authFingerprint);

    // 1. Проверяем, не заблокирована ли текущая сессия на 10 минут
    const lockState = checkLockout(clientKey);
    if (lockState.isLocked) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'PHONE_NOT_REGISTERED_LOCKED',
            message:
              'Превышено количество попыток ввода незарегистрированного номера. Доступ заблокирован на 10 минут.',
            retryAfterSeconds: lockState.retryAfterSeconds,
          },
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const rawPhone = String(body?.phone ?? '').trim();
    const isOwnerConfirm = Boolean(body?.isOwnerConfirm);

    const normalizedPhone = normalizePhone(rawPhone);
    if (!normalizedPhone) {
      return NextResponse.json(
        {
          ok: false,
          error: { message: 'Введите корректный номер телефона в формате +7 900 123-45-67' },
        },
        { status: 400 }
      );
    }

    // 2. Ищем активного пользователя по основному телефону или в таблице user_phones
    const digits10 = normalizedPhone.slice(2);
    const phoneVariants = [normalizedPhone, `8${digits10}`, `7${digits10}`];

    let user = await prisma.user.findFirst({
      where: {
        deletedAt: null,
        OR: [
          { phone: { in: phoneVariants } },
          {
            phones: {
              some: {
                phone: { in: phoneVariants },
                status: { notIn: ['disabled', 'archived'] },
              },
            },
          },
        ],
      },
      include: {
        owner: true,
      },
    });

    // 3. Если номер не зарегистрирован в БД — фиксируем неудачную попытку
    if (!user) {
      const failResult = registerFailedAttempt(clientKey);

      if (failResult.isLockedNow) {
        // Прерываем сессию на 10 минут
        session.destroy();
        return NextResponse.json(
          {
            ok: false,
            error: {
              code: 'PHONE_NOT_REGISTERED_LOCKED',
              message:
                'Номер не найден в базе ГСК. Превышен лимит попыток (3) — доступ заблокирован на 10 минут.',
              retryAfterSeconds: failResult.retryAfterSeconds,
            },
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'PHONE_NOT_FOUND',
            message: `Номер не зарегистрирован в базе ГСК. Осталось попыток: ${failResult.remainingAttempts}. Для регистрации обратитесь к Председателю.`,
          },
        },
        { status: 404 }
      );
    }

    if (user.status !== 'active') {
      return NextResponse.json(
        {
          ok: false,
          error: { message: 'Учётная запись заблокирована или архивирована' },
        },
        { status: 403 }
      );
    }

    // Номер найден — сбрасываем счётчик неудачных попыток
    attemptStore.delete(clientKey);

    // 4. Проверка сценария "Сотрудник + Собственник"
    const isStaffRole = user.role !== 'owner';
    if (isStaffRole && user.owner && !isOwnerConfirm) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'STAFF_IS_OWNER',
            message:
              'Этот номер привязан к учётной записи сотрудника и собственника гаража.',
          },
        },
        { status: 409 }
      );
    }

    if (isStaffRole && !user.owner) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            message:
              'Этот номер принадлежит сотруднику ГСК. Используйте вход для персонала.',
          },
        },
        { status: 403 }
      );
    }

    // 5. Генерируем код подтверждения и сохраняем в auth_codes
    const code = generateSmsCode();
    const expiresAt = new Date(Date.now() + CODE_TTL_MS);

    await prisma.authCode.upsert({
      where: { phone: normalizedPhone },
      update: {
        code,
        expiresAt,
        attempts: 0,
      },
      create: {
        phone: normalizedPhone,
        code,
        expiresAt,
        attempts: 0,
      },
    });

    // В режиме разработки выводим код в консоль сервера (пока не подключён SMS-провайдер)
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[AUTH SMS CODE] ${normalizedPhone}: ${code}`);
    }

    return NextResponse.json({
      ok: true,
      data: {
        message: 'Код подтверждения отправлен',
      },
    });
  } catch (error) {
    console.error('Request code error:', error);
    return NextResponse.json(
      { ok: false, error: { message: 'Внутренняя ошибка сервера' } },
      { status: 500 }
    );
  }
}