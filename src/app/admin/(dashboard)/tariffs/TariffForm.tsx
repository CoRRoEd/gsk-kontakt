'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, CheckCircle2 } from 'lucide-react';

// Справочники для выпадающих списков
const SERVICE_OPTIONS = [
  { value: 'membership_fee', label: 'Членские платежи' },
  { value: 'targeted_fee', label: 'Целевой платёж' },
  { value: 'garage_connection', label: 'Услуга подключения гаража' },
  { value: 'meter_replacement', label: 'Замена ПУ' },
  { value: 'parking_guarded_daily', label: 'Охраняемая стоянка по-суточно' },
  { value: 'parking_guarded_month', label: 'Охраняемая стоянка на месяц' },
  { value: 'tow_territory', label: 'Эвакуатор транспорта по территории ГСК' },
  { value: 'tow_call', label: 'Заказ эвакуатора' },
  { value: 'lift_rent', label: 'Аренда подъёмника в час' },
  { value: 'box_rent_daily', label: 'Аренда бокса по-суточно' },
  { value: 'box_rent_month', label: 'Аренда бокса на мес.' },
  { value: 'electricity', label: 'Электроэнергия (ПУ)' },
  { value: 'penalty', label: 'Штраф (за нарушение)' }, // <-- ДОБАВЛЕНО
  { value: 'late_fee', label: 'Пеня (за просрочку)' }, // <-- ДОБАВЛЕНО
];

const UNIT_OPTIONS = [
  { value: 'hour', label: 'Час' },
  { value: 'day', label: 'День' },
  { value: 'month', label: 'Месяц' },
  { value: 'unit', label: 'Единица (шт.)' },
  { value: 't1_t2', label: 'Т1, Т2 (для ПУ)' },
];

export default function TariffForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Состояния полей
  const [serviceType, setServiceType] = useState('membership_fee');
  const [unit, setUnit] = useState('month');
  const [priceT1, setPriceT1] = useState('');
  const [priceT2, setPriceT2] = useState('');

  // Проверяем, нужны ли два тарифа (Т1 и Т2)
  const isDualTariff = serviceType === 'electricity' || unit === 't1_t2';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const res = await fetch('/api/admin/tariffs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentType: serviceType,
          unit: unit,
          priceT1: Number(priceT1),
          priceT2: isDualTariff && priceT2 ? Number(priceT2) : null,
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setSuccess(true);
        setPriceT1('');
        setPriceT2('');
        router.refresh();
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(data.error?.message || 'Ошибка при создании тарифа');
      }
    } catch {
      setError('Ошибка сети');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <h3 className="font-bold text-lg border-b border-slate-100 pb-3">Новый тариф</h3>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Услуга / Взнос</label>
        <select 
          value={serviceType} 
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          {SERVICE_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">
            {isDualTariff ? 'Цена Т1 (День)' : 'Цена'}
          </label>
          <input 
            type="number" 
            step="0.01"
            required 
            value={priceT1}
            onChange={(e) => setPriceT1(e.target.value)}
            className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="0.00"
          />
        </div>

        {isDualTariff && (
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Цена Т2 (Ночь)</label>
            <input 
              type="number" 
              step="0.01"
              required={isDualTariff}
              value={priceT2}
              onChange={(e) => setPriceT2(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="0.00"
            />
          </div>
        )}
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Период действия / Единица</label>
        <select 
          value={unit} 
          onChange={(e) => setUnit(e.target.value)}
          className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          {UNIT_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
      
      {success && (
        <div className="text-green-700 text-sm bg-green-50 p-3 rounded-lg flex items-center gap-2">
          <CheckCircle2 size={16} /> Тариф успешно добавлен!
        </div>
      )}

      <button 
        type="submit" 
        disabled={loading} 
        className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition flex justify-center items-center gap-2 disabled:opacity-50"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
        Создать тариф
      </button>
    </form>
  );
}