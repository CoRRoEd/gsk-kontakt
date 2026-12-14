import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    
    if (!session.userId || !['electrician', 'chairman', 'admin'].includes(session.role || '')) {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { resolution } = body;

    // Обновляем статус
    const appeal = await prisma.appeal.update({
      where: { id },
      data: {
        resolution: resolution || 'Работы выполнены',
        status: 'resolved',
        isReadByOwner: false // Уведомляем собственника
      }
    });

    return NextResponse.json({ ok: true, data: appeal });
  } catch (error) {
    console.error('Resolve appeal error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера при закрытии заявки' } }, { status: 500 });
  }
}