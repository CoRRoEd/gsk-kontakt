import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId || !['chairman', 'admin'].includes(session.role || '')) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { replyText } = body;

    if (!replyText || !replyText.trim()) {
      return NextResponse.json({ ok: false, error: { message: 'Введите текст ответа' } }, { status: 400 });
    }

    const appeal = await prisma.appeal.update({
      where: { id },
      data: {
        status: 'resolved',
        isReadByChairman: true,
        isReadByOwner: false, // Уведомляем Собственника (загорится его колокольчик)
        resolution: `Ответ Председателя: ${replyText.trim()}`
      }
    });

    return NextResponse.json({ ok: true, data: appeal });
  } catch (error) {
    console.error('Reply appeal error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера' } }, { status: 500 });
  }
}