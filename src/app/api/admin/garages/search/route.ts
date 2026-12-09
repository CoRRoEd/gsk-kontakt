import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function GET(request: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId) return NextResponse.json({ ok: false }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';

    // Ищем по совпадению в ряд, блок или номер бокса
    const garages = await prisma.garage.findMany({
      where: {
        OR: [
          { row: { contains: q, mode: 'insensitive' } },
          { block: { contains: q, mode: 'insensitive' } },
          { number: isNaN(Number(q)) ? undefined : Number(q) }
        ]
      },
      take: 10,
      include: {
        owners: { where: { endedAt: null }, include: { owner: true } },
        meters: { where: { status: 'active' } }
      }
    });

    const result = garages.map(g => ({
      id: g.id,
      row: g.row,
      block: g.block,
      number: g.number,
      ownerName: g.owners[0]?.owner.fullName || null,
      hasActiveMeter: g.meters.length > 0
    }));

    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    return NextResponse.json({ ok: false, error: { message: 'Ошибка сервера' } }, { status: 500 });
  }
}