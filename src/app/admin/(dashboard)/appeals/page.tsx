import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import { redirect } from 'next/navigation';
import { Calendar, User, Wrench, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';
import AppealActionButtons from './AppealActionButtons';

export const dynamic = 'force-dynamic';

export default async function AdminAppealsPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.userId) redirect('/admin/login');

  // Определяем роль пользователя
  const isElectrician = session.role === 'electrician';
  const isChairman = ['chairman', 'admin'].includes(session.role || '');

  // Получаем обращения в зависимости от роли
  const appeals = await prisma.appeal.findMany({
    where: isElectrician 
      // Электрик видит только назначенные на него заявки (в работе или новые)
      ? { 
          assignedToId: session.userId,
          status: { in: ['new', 'in_progress'] } 
        } 
      // Председатель видит все заявки
      : {
          // Можно отфильтровать по теме, если нужно, но пока показываем все
          topic: 'meter_replacement' 
        },
    orderBy: { createdAt: 'desc' },
    include: { 
      user: true,
      // Если нужна связь с гаражом, чтобы вывести его номер, можно добавить в schema.prisma:
      // garage: true 
    }
  });

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      
      {/* Шапка страницы с динамическим заголовком */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            {isElectrician ? (
              <>
                <Wrench className="text-blue-600" size={28} />
                Заявки в работу
              </>
            ) : (
              <>
                <ShieldAlert className="text-blue-600" size={28} />
                Обращения по ПУ
              </>
            )}
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            {isElectrician 
              ? 'Список задач по замене и обслуживанию приборов учета' 
              : 'Заявки от собственников на замену счетчиков, переданные в работу'}
          </p>
        </div>
      </div>

      {/* Список заявок */}
      <div className="space-y-4">
        {appeals.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center justify-center">
            <CheckCircle2 size={48} className="text-green-400 mb-4" />
            <p className="text-lg font-medium text-slate-900">Заявок нет</p>
            <p className="text-slate-500 mt-1">
              {isElectrician ? 'У вас нет новых задач. Отдыхайте!' : 'Все обращения обработаны.'}
            </p>
          </div>
        ) : (
          appeals.map(appeal => (
            <div key={appeal.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 justify-between transition hover:border-blue-100">
              
              {/* Левая часть: Инфо */}
              <div className="space-y-4 flex-1">
                
                {/* Статус и дата */}
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-md uppercase tracking-wider ${
                    appeal.status === 'new' ? 'bg-blue-100 text-blue-700' :
                    appeal.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {appeal.status === 'new' ? 'Новая' : appeal.status === 'in_progress' ? 'В работе' : 'Решена'}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar size={14} />
                    {appeal.createdAt.toLocaleDateString('ru-RU')}
                  </span>
                </div>
                
                {/* Заголовок и текст */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{appeal.subject}</h3>
                  <p className="text-sm text-slate-600 mt-1">{appeal.body}</p>
                </div>
                
                {/* Автор заявки */}
                <div className="flex items-center gap-2 text-sm text-slate-500 pt-2 border-t border-slate-50">
                  <User size={16} className="text-slate-400" /> 
                  <span>Собственник: <b className="text-slate-700">{appeal.user?.fullName || 'Неизвестен'}</b></span>
                </div>

                {/* Ответ / Комментарий */}
                {appeal.resolution && (
                  <div className="bg-slate-50 text-slate-700 p-3 rounded-lg text-sm flex items-start gap-2 mt-2 border border-slate-100">
                    <Clock size={16} className="shrink-0 mt-0.5 text-slate-400" />
                    <span>{appeal.resolution}</span>
                  </div>
                )}
              </div>

              {/* Правая часть: Кнопки управления */}
              <div className="flex flex-col justify-center shrink-0 min-w-[220px] border-l border-slate-100 pl-6">
                <AppealActionButtons 
                  appealId={appeal.id}
                  status={appeal.status}
                  isElectrician={isElectrician}
                  isChairman={isChairman}
                  assignedToId={appeal.assignedToId}
                  garageId={appeal.garageId} // <-- Передаем ID гаража для перехода
                />
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}