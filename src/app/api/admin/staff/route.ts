import { NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

export async function GET() {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId || !['chairman', 'admin'].includes(session.role || '')) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }

    const staff = await prisma.user.findMany({
      where: {
        status: 'active',
        role: { in: ['electrician', 'accountant', 'chairman', 'admin', 'moderator'] }
      },
      select: {
        id: true,
        fullName: true,
        role: true,
        phone: true
      },
      orderBy: { fullName: 'asc' }
    });

    return NextResponse.json({ ok: true, data: staff });
  } catch (error) {
    console.error('Staff fetch error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}