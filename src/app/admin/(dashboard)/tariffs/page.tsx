import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { sessionOptions, SessionData } from '@/lib/auth/session';
import TariffForm from './TariffForm';
import { Clock, CalendarDays, CheckCircle2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function TariffsPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.userId) redirect('/admin/login');

  const tariffs = await prisma.tariffSet.findMany({
    orderBy: { validFrom: 'desc' },
  });

  // Словарь для вывода единиц измерения
  const unitLabels: Record<string, string> = {
    hour: 'в час',
    day: 'в день',
    month: 'в месяц',
    unit: 'за ед.',
    t1_t2: 'Т1 / Т2',
  };

  // Словарь названий услуг (если name не заполнен)
  const serviceLabels: Record<string, string> = {
    electricity: 'Электроэнергия',
    membership_fee: 'Членский взнос',
    targeted_fee: 'Целевой взнос',
    garage_connection: 'Подключение гаража',
    meter_replacement: 'Замена ПУ',
    parking_guarded_daily: 'Охраняемая стоянка (сутки)',
    parking_guarded_month: 'Охраняемая стоянка (месяц)',
    tow_territory: 'Эвакуатор по территории',
    tow_call: 'Заказ эвакуатора',
    lift_rent: 'Аренда подъёмника',
    box_rent_daily: 'Аренда бокса (сутки)',
    box_rent_month: 'Аренда бокса (месяц)',
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Тарифы и цены</h1>
          <p className="text-sm text-slate-500">Управление ценами на электроэнергию и услуги ГСК</p>
        </div>
        <TariffForm />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
              <th className="p-4 font-medium">Услуга / Название</th>
              <th className="p-4 font-medium">Единица</th>
              <th className="p-4 font-medium">Цена (Т1)</th>
              <th className="p-4 font-medium">Цена (Т2)</th>
              <th className="p-4 font-medium">Действует с</th>
              <th className="p-4 font-medium">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {tariffs.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500">
                  Тарифов пока нет. Установите новый тариф.
                </td>
              </tr>
            ) : (
              tariffs.map((t) => {
                // Берем название из базы, или из словаря, или фоллбэк (с приведением типов)
                const displayName = t.name || serviceLabels[t.paymentType as string] || t.paymentType;
                const unitText = unitLabels[t.unit as string] || t.unit;

                return (
                  <tr key={t.id} className="hover:bg-slate-50 transition">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{displayName}</div>
                      <div className="text-xs text-slate-400 capitalize">{t.paymentType}</div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 text-slate-600 bg-slate-100 px-2 py-1 rounded-md text-xs font-medium">
                        {unitText === 'Т1 / Т2' ? <Clock size={12} /> : <CalendarDays size={12} />}
                        {unitText}
                      </span>
                    </td>
                    <td className="p-4 font-medium text-slate-900">
                      {Number(t.priceT1).toFixed(2)} ₽
                    </td>
                    <td className="p-4 text-slate-600">
                      {t.priceT2 ? `${Number(t.priceT2).toFixed(2)} ₽` : '—'}
                    </td>
                    <td className="p-4 text-slate-600">
                      {t.validFrom.toLocaleDateString('ru-RU')}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        t.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {t.status === 'active' ? (
                          <><CheckCircle2 size={12} /> Действует</>
                        ) : (
                          'Архив'
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}