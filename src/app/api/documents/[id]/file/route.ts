import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { readFile } from 'fs/promises';
import path from 'path';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';

const STAFF_ROLES = new Set(['chairman', 'admin', 'accountant', 'moderator', 'electrician']);

function resolveSafeDocumentPath(pdfUrl: string): string | null {
  if (!pdfUrl || !pdfUrl.startsWith('/')) {
    return null;
  }

  // Поддерживаем как /uploads/documents/..., так и внутреннюю папку storage/documents/...
  let baseDir: string;
  let relativeSubpath: string;

  if (pdfUrl.startsWith('/uploads/documents/')) {
    baseDir = path.resolve(process.cwd(), 'public', 'uploads', 'documents');
    relativeSubpath = pdfUrl.slice('/uploads/documents/'.length);
  } else if (pdfUrl.startsWith('/storage/documents/')) {
    baseDir = path.resolve(process.cwd(), 'storage', 'documents');
    relativeSubpath = pdfUrl.slice('/storage/documents/'.length);
  } else {
    return null;
  }

  const normalizedRelative = path.normalize(relativeSubpath).replace(/^(\.\.[/\\])+/, '');
  const resolvedPath = path.resolve(baseDir, normalizedRelative);

  if (!resolvedPath.startsWith(baseDir + path.sep)) {
    return null;
  }

  return resolvedPath;
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse.json({ ok: false, error: { message: 'Некорректный ID документа' } }, { status: 400 });
    }

    const doc = await prisma.document.findUnique({
      where: { id },
    });

    if (!doc || !doc.pdfUrl) {
      return NextResponse.json({ ok: false, error: { message: 'Документ или файл не найден' } }, { status: 404 });
    }

    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    const isAuthenticated = Boolean(session.userId);
    const isStaff = Boolean(session.role && STAFF_ROLES.has(session.role));

    // Черновики и отменённые документы доступны только сотрудникам
    if (doc.status !== 'active' && !isStaff) {
      return NextResponse.json({ ok: false, error: { message: 'Документ недоступен' } }, { status: 403 });
    }

    // Если требуется авторизация — пускаем только вошедших пользователей
    if (doc.requiresAuth && !isAuthenticated) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', '/documents');
      loginUrl.searchParams.set('register', '1');
      return NextResponse.redirect(loginUrl);
    }

    const safeFilePath = resolveSafeDocumentPath(doc.pdfUrl);
    if (!safeFilePath) {
      return NextResponse.json({ ok: false, error: { message: 'Некорректный путь к файлу' } }, { status: 400 });
    }

    const fileBuffer = await readFile(safeFilePath);
    const forceDownload = request.nextUrl.searchParams.get('download') === '1';
    const dispositionType = forceDownload ? 'attachment' : 'inline';
    const safeAsciiName = `document-${doc.id.slice(0, 8)}.pdf`;
    const encodedUtf8Name = encodeURIComponent(`${doc.title || 'document'}.pdf`);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${dispositionType}; filename="${safeAsciiName}"; filename*=UTF-8''${encodedUtf8Name}`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': doc.requiresAuth ? 'private, no-store' : 'public, max-age=3600',
      },
    });
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return NextResponse.json({ ok: false, error: { message: 'Файл не найден на диске' } }, { status: 404 });
    }
    console.error('Document file access error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка при получении файла' } }, { status: 500 });
  }
}