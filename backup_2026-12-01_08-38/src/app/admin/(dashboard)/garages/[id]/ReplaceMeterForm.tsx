'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, AlertTriangle, Loader2, Camera, CheckCircle, Edit3 } from 'lucide-react';

export default function ReplaceMeterForm({ garageId, activeMeterId }: { garageId: string, activeMeterId: string }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sealViolated, setSealViolated] = useState(false);

  // Состояния для 5-секундной паузы
  const [isReviewing, setIsReviewing] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // Эффект для обратного отсчета
  useEffect(() => {
    if (isReviewing && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [isReviewing, countdown]);

  // Шаг 1: Нажатие на "Сохранить"
  const handleInitialSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Проверяем валидность формы средствами браузера
    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }
    setIsReviewing(true);
    setCountdown(5);
  };

  // Шаг 2: Нажатие на "Подтвердить"
  const handleConfirm = async () => {
    if (!formRef.current) return;
    setLoading(true);
    setError('');

    const formData = new FormData(formRef.current);
    formData.append('oldMeterId', activeMeterId);
    formData.append('sealStatus', sealViolated ? 'compromised' : 'intact');
    formData.append('reason', sealViolated ? 'Пломба нарушена/отсутствует. Замена ПУ по протоколу-2' : 'Плановая замена');

    try {
      const res = await fetch(`/api/admin/garages/${garageId}/replace-meter`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.ok) {
        router.refresh();
      } else {
        setError(data.error?.message || 'Ошибка при замене');
        setIsReviewing(false); // Возвращаем форму, если ошибка
      }
    } catch {
      setError('Ошибка сети при отправке данных');
      setIsReviewing(false);
    } finally {
      setLoading(false);
    }
  };

  // Если идет проверка данных (5 секунд)
  if (isReviewing) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={40} className="text-amber-600" />
        </div>
        <h3 className="text-xl font-bold text-amber-900">Проверьте правильность записей и прикрепите фото</h3>
        <p className="text-amber-700">Убедитесь, что показания и фотографии загружены верно. После подтверждения изменения вступят в силу.</p>
        
        <div className="pt-6 border-t border-amber-200/50">
          {countdown > 0 ? (
            <div className="flex items-center justify-center gap-3">
              <Loader2 className="animate-spin text-amber-600" size={24} />
              <span className="text-lg font-medium text-amber-800">
                Пожалуйста, подождите {countdown} сек...
              </span>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-sm flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
                Подтвердить и сохранить
              </button>
              <button
                onClick={() => setIsReviewing(false)}
                disabled={loading}
                className="px-6 py-3 bg-white text-slate-700 border border-slate-300 rounded-xl font-medium hover:bg-slate-50 transition flex justify-center items-center gap-2"
              >
                <Edit3 size={20} />
                Исправить данные
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Обычная форма (скрыта, когда идет проверка, но остается в DOM для formRef)
  return (
    <form ref={formRef} onSubmit={handleInitialSubmit} className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 mt-4">
      
      <h3 className="font-bold text-lg border-b border-slate-200 pb-3 flex items-center gap-2">
        <Wrench size={20} className="text-slate-500"/> 
        Оформление замены ПУ
      </h3>
      
      {/* Показания старого ПУ */}
      <div className="space-y-4">
        <h4 className="font-medium text-slate-800">1. Показания старого ПУ</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Финальное T1</label>
            <input type="number" step="0.01" name="oldFinalT1" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Например: 4520.5" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Финальное T2 (если есть)</label>
            <input type="number" step="0.01" name="oldFinalT2" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>
        
        <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-white text-center">
          <label className="cursor-pointer flex flex-col items-center gap-2 text-slate-500 hover:text-blue-600 transition">
            <Camera size={24} />
            <span className="text-sm font-medium">Сфотографировать старый ПУ</span>
            <input type="file" name="oldPhoto" accept="image/*" required className="hidden" />
          </label>
        </div>
      </div>

      {/* БЛОК ПРОВЕРКИ ПЛОМБЫ */}
      <div className={`p-5 rounded-xl border transition-colors ${sealViolated ? 'bg-red-50 border-red-300' : 'bg-white border-slate-200'}`}>
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            type="checkbox" 
            checked={sealViolated} 
            onChange={(e) => setSealViolated(e.target.checked)}
            className="w-6 h-6 text-red-600 rounded border-slate-300 focus:ring-red-500"
          />
          <span className={`font-bold ${sealViolated ? 'text-red-800' : 'text-slate-800'}`}>
            Пломба нарушена / отсутствует
          </span>
        </label>
        
        {sealViolated && (
          <div className="mt-3 text-red-700 text-sm flex items-start gap-2 animate-in fade-in slide-in-from-top-2">
            <AlertTriangle size={20} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Внимание! Протокол-2.</p>
              <p>Замена ПУ будет проведена с пометкой о нарушении. Председатель получит уведомление для принятия решения о перерасчете.</p>
            </div>
          </div>
        )}
      </div>

      {/* Данные нового ПУ */}
      <div className="space-y-4 border-t border-slate-200 pt-6">
        <h4 className="font-medium text-slate-800">2. Новый прибор учёта</h4>
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Заводской номер нового ПУ</label>
          <input type="text" name="newSerial" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Введите серийный номер" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Начальное T1</label>
            <input type="number" step="0.01" name="newInitialT1" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" defaultValue="0" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Начальное T2 (если есть)</label>
            <input type="number" step="0.01" name="newInitialT2" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        </div>

        <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-white text-center">
          <label className="cursor-pointer flex flex-col items-center gap-2 text-slate-500 hover:text-blue-600 transition">
            <Camera size={24} />
            <span className="text-sm font-medium">Сфотографировать новый ПУ</span>
            <input type="file" name="newPhoto" accept="image/*" required className="hidden" />
          </label>
        </div>
      </div>

      {error && <p className="text-red-600 font-medium text-sm bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

      <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm flex justify-center items-center gap-2">
        <Upload size={20} />
        Сохранить
      </button>
    </form>
  );
}

// Не забудь импорт Wrench
import { Wrench } from 'lucide-react';