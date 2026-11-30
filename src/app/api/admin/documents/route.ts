import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import { writeFile, mkdir } from 'fs/promises';
import { join, extname, basename } from 'path';
import { z } from 'zod';

const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 МБ

const documentSchema = z.object({
  title: z.string().min(3, 'Название слишком короткое'),
  type: z.enum(['general_meeting', 'board_report', 'board_decision', 'announcement', 'other']),
  number: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  adoptedAt: z.string().optional().nullable(),
  status: z.enum(['draft', 'active', 'repealed']),
  requiresAuth: z.boolean().default(true),
});

function parseBooleanField(value: FormDataEntryValue | null, defaultValue = true): boolean {
  if (value === null || value === undefined || value === '') return defaultValue;
  if (typeof value === 'boolean') return value;
  const normalized = String(value).trim().toLowerCase();
  if (['false', '0', 'no', 'off'].includes(normalized)) return false;
  if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
  return defaultValue;
}

function hasPdfHeader(buffer: Buffer): boolean {
  return buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-';
}

export async function GET(request: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId || session.role === 'owner') {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get('status');

    const where =
      statusParam && ['draft', 'active', 'repealed'].includes(statusParam)
        ? { status: statusParam as 'draft' | 'active' | 'repealed' }
        : undefined;

    const documents = await prisma.document.findMany({
      where,
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ ok: true, data: { documents } });
  } catch (error) {
    console.error('Get documents error:', error);
    return NextResponse.json(
      { ok: false, error: { message: 'Ошибка загрузки списка документов' } },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    if (!session.userId || session.role === 'owner') {
      return NextResponse.json({ ok: false, error: { message: 'Доступ запрещен' } }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    const rawData = {
      title: String(formData.get('title') ?? '').trim(),
      type: String(formData.get('type') ?? ''),
      number: (formData.get('number') as string | null)?.trim() || null,
      description: (formData.get('description') as string | null)?.trim() || null,
      adoptedAt: (formData.get('adoptedAt') as string | null)?.trim() || null,
      status: String(formData.get('status') ?? 'active'),
      requiresAuth: parseBooleanField(formData.get('requiresAuth'), true),
    };

    const result = documentSchema.safeParse(rawData);
    if (!result.success) {
      return NextResponse.json(
        { ok: false, error: { message: result.error.errors[0]?.message || 'Ошибка валидации данных' } },
        { status: 400 }
      );
    }

    if (!file || file.size === 0) {
      return NextResponse.json({ ok: false, error: { message: 'Прикрепите PDF-файл' } }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: { message: 'Размер PDF-файла не должен превышать 20 МБ' } },
        { status: 400 }
      );
    }

    // ЗАЩИТА: Проверяем расширение, MIME-тип и сигнатуру %PDF-
    const fileExt = extname(file.name).toLowerCase();
    if (file.type !== 'application/pdf' && fileExt !== '.pdf') {
      return NextResponse.json(
        { ok: false, error: { message: 'Можно загружать только файлы формата PDF' } },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (!hasPdfHeader(buffer)) {
      return NextResponse.json(
        { ok: false, error: { message: 'Файл не является корректным PDF-документом' } },
        { status: 400 }
      );
    }

    // Сохраняем файл
    const cleanBaseName =
      basename(file.name, fileExt)
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 50) || 'document';
    const uniqueFileName = `doc_${Date.now()}_${cleanBaseName}.pdf`;

    const uploadDir = join(process.cwd(), 'public', 'uploads', 'documents');
    await mkdir(uploadDir, { recursive: true });

    const filePath = join(uploadDir, uniqueFileName);
    await writeFile(filePath, buffer);

    const fileUrl = `/uploads/documents/${uniqueFileName}`;

    // ЗАЩИТА: Безопасный парсинг даты (если пустая строка, то null)
    let adoptedDate: Date | null = null;
    if (result.data.adoptedAt) {
      const parsedDate = new Date(result.data.adoptedAt);
      if (Number.isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          { ok: false, error: { message: 'Некорректная дата принятия документа' } },
          { status: 400 }
        );
      }
      adoptedDate = parsedDate;
    }

    // Сохраняем в БД
    const document = await prisma.document.create({
      data: {
        title: result.data.title,
        type: result.data.type,
        number: result.data.number,
        description: result.data.description,
        adoptedAt: adoptedDate,
        status: result.data.status,
        requiresAuth: result.data.requiresAuth,
        pdfUrl: fileUrl,
        publishedAt: result.data.status === 'active' ? new Date() : null,
        publishedById: session.userId,
      },
    });

    const message =
      result.data.status === 'active'
        ? result.data.requiresAuth
          ? 'Документ доступен всем собственникам ГСК в личном кабинете'
          : 'Документ опубликован'
        : 'Документ сохранён в черновиках';

    return NextResponse.json({
      ok: true,
      data: {
        message,
        document,
      },
    });
  } catch (error) {
    console.error('Upload document error:', error);
    return NextResponse.json({ ok: false, error: { message: 'Ошибка при загрузке' } }, { status: 500 });
  }
}