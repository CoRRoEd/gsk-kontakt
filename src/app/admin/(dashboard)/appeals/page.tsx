import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import { redirect } from 'next/navigation';
import { Calendar, User, AlertCircle, CheckCircle, Warehouse, Bell } from 'lucide-react';
import Link from 'next/link';
import AppealActionButtons from './AppealActionButtons';

export const dynamic = 'force-dynamic';

export default async function AdminAppealsPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.userId) redirect('/admin/login');

  const isElectrician = session.role === 'electrician';
  const isChairman = ['chairman', 'admin'].includes(session.role || '');

  const appeals = await prisma.appeal.findMany({
    where: { 
      ...(isElectrician ? { assignedToId: session.userId } : {})
    },
    orderBy: { createdAt: 'desc' },
    include: { 
      user: true,
      garage: { 
        include: { owners: { where: { endedAt: null } } } 
      }
    }
  });

  const topicLabels: Record<string, { text: string, color: string }> = {
    meter_replacement: { text: 'Замена ПУ', color: 'bg-blue-100 text-blue-700' },
    access: { text: 'Доступ / Подключение', color: 'bg-purple-100 text-purple-700' },
    metering: { text: 'Вопрос по учёту', color: 'bg-slate-100 text-slate-700' },
    negative_reading: { text: 'Отрицательные показания', color: 'bg-red-100 text-red-700' },
    payment: { text: 'Вопрос по оплате', color: 'bg-green-100 text-green-700' },
    other: { text: 'Другое', color: 'bg-slate-100 text-slate-700' },
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {isElectrician ? 'Мои задачи' : 'Обращения собственников'}
        </h1>
        <p className="text-slate-500 mt-1">
          {isElectrician ? 'Задания от Председателя' : 'Входящие сообщения'}
        </p>
      </div>

      <div className="space-y-4">
        {appeals.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
            <CheckCircle size={48} className="mx-auto text-green-400 mb-4" />
            <p className="text-slate-500">Нет обращений</p>
          </div>
        ) : (
          appeals.map(appeal => {
            const hasOwner = !!(appeal.garage?.owners && appeal.garage.owners.length > 0);
            const currentTopic = topicLabels[appeal.topic] || topicLabels.other;
            const isUnread = !appeal.isReadByChairman && isChairman;
            const isUrgent = appeal.status === 'new' || appeal.status === 'pending_approval';

            return (
              <div
                key={appeal.id}
                className={`bg-white p-6 rounded-2xl shadow-sm border flex flex-col md:flex-row gap-6 justify-between ${
                  isUnread
                    ? 'border-red-300 ring-2 ring-red-100'
                    : isUrgent
                    ? 'border-blue-300 ring-2 ring-blue-100'
                    : 'border-slate-100'
                }`}
              >
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {isUnread && (
                      <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Bell size={12} className="animate-bounce" /> Не прочитано
                      </span>
                    )}

                    <span className={`px-2 py-1 text-xs font-bold rounded-md ${
                      appeal.status === 'new' ? 'bg-blue-600 text-white' :
                      appeal.status === 'pending_approval' ? 'bg-amber-500 text-white' :
                      appeal.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                      appeal.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {appeal.status === 'new' ? 'Новое' :
                       appeal.status === 'pending_approval' ? 'Требует утверждения' :
                       appeal.status === 'in_progress' ? 'В работе' :
                       appeal.status === 'rejected' ? 'Отказано' : 'Решено'}
                    </span>

                    <span className={`px-2 py-1 text-xs font-bold rounded-md ${currentTopic.color}`}>
                      {currentTopic.text}
                    </span>
                  </div>

                  <Link href={`/admin/appeals/${appeal.id}`} className="block">
                    <h3 className={`text-lg text-slate-900 hover:text-blue-600 transition ${isUrgent ? 'font-bold' : 'font-semibold'}`}>
                      {appeal.subject}
                    </h3>
                  </Link>

                  <p className={`text-sm ${isUrgent ? 'text-slate-800 font-medium' : 'text-slate-600'}`}>
                    {appeal.body}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mt-2">
                    <span className="flex items-center gap-1"><User size={16} /> {appeal.user?.fullName || 'Собственник'}</span>
                    <span className="flex items-center gap-1"><Calendar size={16} /> {appeal.createdAt.toLocaleDateString('ru-RU')}</span>
                    {appeal.garage && (
                      <span className="flex items-center gap-1 font-medium text-slate-700 bg-slate-100 px-2 py-1 rounded">
                        <Warehouse size={14} /> Ряд {appeal.garage.row} · Блок {appeal.garage.block} · Бокс {appeal.garage.number}
                      </span>
                    )}
                  </div>

                  {appeal.resolution && (
                    <div className="bg-slate-50 text-slate-700 p-3 rounded-lg text-sm flex items-start gap-2 mt-4 border border-slate-100">
                      <AlertCircle size={18} className="shrink-0 text-blue-500 mt-0.5" />
                      <span><b>Комментарий:</b> {appeal.resolution}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-center shrink-0 min-w-[220px] md:border-l border-slate-100 md:pl-6 space-y-2">
                  {isChairman && appeal.status === 'pending_approval' && (
                    <Link href={`/admin/appeals/${appeal.id}`} className="w-full bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-green-700 flex items-center justify-center gap-2 shadow-sm">
                      Открыть и принять
                    </Link>
                  )}
                  <AppealActionButtons
                    appealId={appeal.id}
                    status={appeal.status}
                    isElectrician={isElectrician}
                    isChairman={isChairman}
                    assignedToId={appeal.assignedToId}
                    garageId={appeal.garageId}
                    hasOwner={hasOwner}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}