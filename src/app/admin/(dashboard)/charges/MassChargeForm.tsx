'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, X, Calculator } from 'lucide-react';

interface Tariff {
  id: string;
  name: string;
  priceT1: number;
  paymentType: string;
}

export default function MassChargeForm({ 
  tariffs, 
  activeGaragesCount 
}: { 
  tariffs: Tariff[]; 
  activeGaragesCount: number; 
}) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Состояния формы
  const [tariffId, setTariffId] = useState(tariffs[0]?.id || '');
  const [period, setPeriod] = useState(() => {
    const now = new Date();
    // Формат для input type="month" (YYYY-MM)
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  // Считаем сумму на лету
  const selectedTariff = tariffs.find(t => t.id === tariffId);
  const totalAmount = selectedTariff ? selectedTariff.priceT1 * activeGaragesCount : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tariffId || !period) return;

    setLoading(true);
    setError('');

    try {
      // Отправляем запрос на массовое начисление
      const res = await fetch('/api/admin/charges/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tariffId,
          period: new Date(period + '-01T00:00:00Z').toISOString(),
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setIsOpen(false);
        router.refresh();
      } else {
        setError(data.error?.message || 'Ошибка при начислении');
      }
    } catch {
      setError('Ошибка сети');
    } finally {
      setLoading(false);
    }
  };

  // Если карточка закрыта, показываем кнопку
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm"
      >
        <Plus size={18} /> Выставить взнос
      </button>
    );
  }

  // Если карточка открыта, показываем форму
  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Calculator className="text-blue-600" size={20} />
            Массовое начисление
          </h2>
          <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 transition">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Тариф */}
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Тариф (услуга)</label>
            <select 
              value={tariffId} 
              onChange={(e) => setTariffId(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {tariffs.length === 0 && <option value="">Нет активных тарифов</option>}
              {tariffs.map(t => (
                <option key={t.id} value={t.id}>{t.name} — {t.priceT1} ₽</option>
              ))}
            </select>
          </div>

          {/* Период */}
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase mb-1 block">Период</label>
            <input 
              type="month" 
              required
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Расчетная сумма */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <p className="text-sm font-medium text-blue-900 mb-1">Сумма начислена</p>
            <div className="flex justify-between items-end">
              <p className="text-3xl font-bold text-blue-700">
                {totalAmount.toLocaleString('ru-RU')} ₽
              </p>
              <p className="text-xs text-blue-600 mb-1">
                ({activeGaragesCount} гаражей × {selectedTariff?.priceT1 || 0} ₽)
              </p>
            </div>
          </div>

          {error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded-lg">{error}</p>}

          {/* Кнопки */}
          <div className="flex gap-3 pt-2">
            <button 
              type="button" 
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition"
            >
              Отменить
            </button>
            <button 
              type="submit" 
              disabled={loading || tariffs.length === 0}
              className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              Начислить всем
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}