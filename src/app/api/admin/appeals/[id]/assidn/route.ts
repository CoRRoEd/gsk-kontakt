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
    const { assignedToId, comment } = body;

    if (!assignedToId) {
      return NextResponse.json({ ok: false, error: { message: 'Не выбран исполнитель' } }, { status: 400 });
    }

    // Проверяем, что исполнитель существует и активен
    const specialist = await prisma.user.findFirst({
      where: { id: assignedToId, status: 'active' }
    });
    if (!specialist) {
      return NextResponse.json({ ok: false, error: { message: 'Специалист не найден' } }, { status: 404 });
    }

    const appeal = await prisma.appeal.update({
      where: { id },
      data: {
        assignedToId: specialist.id,
        status: 'in_progress',
        isReadByChairman: true, // Председатель обработал обращение — колокольчик гаснет
        resolution: comment ? `Передано (${specialist.fullName}): ${comment}` : `Передано в работу: ${specialist.fullName}`,
      }
    });

    return NextResponse.json({ ok: true, data: appeal });
  } catch (error) {
    console.error('Assign appeal error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера' } }, { status: 500 });
  }
}