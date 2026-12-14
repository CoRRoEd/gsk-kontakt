import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import DeleteMeterButton from './DeleteMeterButton';
import GarageSearchModal from './GarageSearchModal';
import Link from 'next/link'; // <-- Добавлен импорт

export const dynamic = 'force-dynamic';

export default async function MetersPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.userId) redirect('/admin/login');

  const isElectrician = session.role === 'electrician';

  const meters = await prisma.meter.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      garage: true,
    }
  });

  // Словарь для красивых названий статусов
  const statusLabels: Record<string, { text: string, color: string }> = {
    active: { text: 'Активен', color: 'bg-green-100 text-green-800' },
    replaced: { text: 'Заменен', color: 'bg-slate-100 text-slate-800' },
    removed: { text: 'Демонтирован', color: 'bg-slate-100 text-slate-800' },
    under_check: { text: 'На проверке', color: 'bg-amber-100 text-amber-800' },
    faulty: { text: 'Неисправен', color: 'bg-red-100 text-red-800' },
    inactive: { text: 'Неактивен', color: 'bg-slate-100 text-slate-800' },
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Приборы учёта</h1>
          <p className="text-sm text-slate-500">Всего счётчиков в базе: {meters.length}</p>
        </div>
        
        <GarageSearchModal />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
                <th className="p-4 font-medium">Гараж</th>
                <th className="p-4 font-medium">Серийный номер</th>
                <th className="p-4 font-medium">Тип</th>
                <th className="p-4 font-medium">Нач. показание</th>
                <th className="p-4 font-medium">Статус</th>
                {!isElectrician && (
                  <th className="p-4 font-medium text-right">Действия</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {meters.length === 0 ? (
                <tr>
                  <td colSpan={isElectrician ? 5 : 6} className="p-8 text-center text-slate-500">
                    Счётчиков пока нет. Используйте кнопку выше, чтобы перейти в карточку гаража и установить ПУ.
                  </td>
                </tr>
              ) : (
                meters.map((meter) => {
                  const currentStatus = statusLabels[meter.status] || statusLabels.inactive;
                  
                  return (
                    <tr key={meter.id} className="hover:bg-slate-50 transition">
                      <td className="p-4 font-medium text-slate-900">
                        {/* Кликабельная ссылка на карточку гаража */}
                        <Link href={`/admin/garages/${meter.garageId}`} className="hover:text-blue-600 hover:underline">
                          Ряд {meter.garage.row} · Блок {meter.garage.block} · Бокс {meter.garage.number}
                        </Link>
                      </td>
                      <td className="p-4 text-slate-600 font-mono">{meter.serialNumber}</td>
                      <td className="p-4 text-slate-600">
                        {meter.meteringType === 'single' ? 'Однотарифный' : 'Двухтарифный'}
                      </td>
                      <td className="p-4 text-slate-600">
                        T1: {Number(meter.initialReadingT1)} 
                        {meter.initialReadingT2 !== null && ` / T2: ${Number(meter.initialReadingT2)}`}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${currentStatus.color}`}>
                          {currentStatus.text}
                        </span>
                      </td>
                      {!isElectrician && (
                        <td className="p-4 flex justify-end">
                          <DeleteMeterButton meterId={meter.id} serialNumber={meter.serialNumber} />
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}