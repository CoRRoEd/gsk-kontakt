'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, AlertTriangle, Loader2, Camera, CheckCircle, Wrench } from 'lucide-react';

export default function ReplaceMeterForm({ 
  garageId, 
  activeMeterId,
  prevReadingT1,
  prevReadingT2
}: { 
  garageId: string; 
  activeMeterId: string; 
  prevReadingT1: number;
  prevReadingT2: number | null;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sealViolated, setSealViolated] = useState(false);

  const [oldPhotoName, setOldPhotoName] = useState<string | null>(null);
  const [newPhotoName, setNewPhotoName] = useState<string | null>(null);

  // Единая функция отправки формы
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const oldPhoto = formData.get('oldPhoto') as File;
    const newPhoto = formData.get('newPhoto') as File;
    
    const oldFinalT1 = Number(formData.get('oldFinalT1'));
    const oldFinalT2Str = formData.get('oldFinalT2') as string | null;
    const oldFinalT2 = oldFinalT2Str ? Number(oldFinalT2Str) : null;
    
    const newSerial = formData.get('newSerial');
    const newInitialT1 = formData.get('newInitialT1');

    // 1. Проверка на пустые поля
    if (!oldFinalT1 || !newSerial || !newInitialT1) {
      setError('Пожалуйста, заполните все обязательные поля (Показания старого и нового ПУ, Серийный номер).');
      return;
    }

    // 2. Проверка показаний (защита от скруток)
    if (oldFinalT1 < prevReadingT1) {
      setError(`Ошибка! Финальное показание T1 (${oldFinalT1}) не может быть меньше последнего переданного (${prevReadingT1}).`);
      return;
    }

    if (prevReadingT2 !== null && oldFinalT2 !== null && oldFinalT2 < prevReadingT2) {
      setError(`Ошибка! Финальное показание T2 (${oldFinalT2}) не может быть меньше последнего переданного (${prevReadingT2}).`);
      return;
    }

    // 3. Проверка фото
    if (!oldPhoto || oldPhoto.size === 0) {
      setError('Пожалуйста, прикрепите фотографию старого ПУ.');
      return;
    }
    if (!newPhoto || newPhoto.size === 0) {
      setError('Пожалуйста, прикрепите фотографию нового ПУ.');
      return;
    }

    // 4. Отправка на сервер
    setLoading(true);
    setError('');

    // Добавляем системные данные в FormData
    formData.set('oldMeterId', activeMeterId);
    formData.set('sealStatus', sealViolated ? 'compromised' : 'intact');
    formData.set('reason', sealViolated ? 'Пломба нарушена/отсутствует. Замена ПУ по протоколу-2' : 'Плановая замена');

    try {
      const res = await fetch(`/api/admin/garages/${garageId}/replace-meter`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.ok) {
        // Обновляем страницу, чтобы форма закрылась и показался новый счетчик
        router.refresh();
      } else {
        setError(data.error?.message || 'Ошибка при замене');
        setLoading(false);
      }
    } catch {
      setError('Ошибка сети при отправке данных');
      setLoading(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 mt-4">
      
      <h3 className="font-bold text-lg border-b border-slate-200 pb-3 flex items-center gap-2">
        <Wrench size={20} className="text-slate-500"/> 
        Оформление замены ПУ
      </h3>
      
      <div className="space-y-4">
        <h4 className="font-medium text-slate-800">1. Показания старого ПУ</h4>
        
        <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm flex items-center gap-2 border border-blue-100">
          <AlertTriangle size={18} className="shrink-0" />
          <p>
            Последнее переданное показание: <b>Т1 = {prevReadingT1}</b> 
            {prevReadingT2 !== null && <span>, <b>Т2 = {prevReadingT2}</b></span>}. 
            Вводите финальные показания не меньше этих значений.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Финальное T1</label>
            <input type="number" step="0.01" name="oldFinalT1" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder={`>= ${prevReadingT1}`} />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Финальное T2 (если есть)</label>
            <input type="number" step="0.01" name="oldFinalT2" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder={prevReadingT2 !== null ? `>= ${prevReadingT2}` : ''} />
          </div>
        </div>
        
        <div className={`border border-dashed rounded-xl p-4 text-center transition-colors ${oldPhotoName ? 'bg-green-50 border-green-300' : 'border-slate-300 bg-white'}`}>
          <label className="cursor-pointer flex flex-col items-center gap-2 transition">
            {oldPhotoName ? (
              <>
                <CheckCircle size={24} className="text-green-600" />
                <span className="text-sm font-medium text-green-700 truncate max-w-[250px]" title={oldPhotoName}>
                  {oldPhotoName}
                </span>
                <span className="text-xs text-green-600/70">Нажмите, чтобы изменить фото</span>
              </>
            ) : (
              <>
                <Camera size={24} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Сфотографировать старый ПУ</span>
              </>
            )}
            <input 
              type="file" 
              name="oldPhoto" 
              accept="image/*" 
              required 
              className="hidden" 
              onChange={(e) => setOldPhotoName(e.target.files?.[0]?.name || null)}
            />
          </label>
        </div>
      </div>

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

      <div className="space-y-4 border-t border-slate-200 pt-6">
        <h4 className="font-medium text-slate-800">2. Новый прибор учёта</h4>
        
        {/* СЕТКА ДЛЯ СЕРИЙНИКА И МОДЕЛИ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Заводской номер нового ПУ</label>
            <input type="text" name="newSerial" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Введите серийный номер" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Модель ПУ (необязательно)</label>
            <input type="text" name="newModel" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Например: Меркурий 234" />
          </div>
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

        <div className={`border border-dashed rounded-xl p-4 text-center transition-colors ${newPhotoName ? 'bg-green-50 border-green-300' : 'border-slate-300 bg-white'}`}>
          <label className="cursor-pointer flex flex-col items-center gap-2 transition">
            {newPhotoName ? (
              <>
                <CheckCircle size={24} className="text-green-600" />
                <span className="text-sm font-medium text-green-700 truncate max-w-[250px]" title={newPhotoName}>
                  {newPhotoName}
                </span>
                <span className="text-xs text-green-600/70">Нажмите, чтобы изменить фото</span>
              </>
            ) : (
              <>
                <Camera size={24} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Сфотографировать новый ПУ</span>
              </>
            )}
            <input 
              type="file" 
              name="newPhoto" 
              accept="image/*" 
              required 
              className="hidden" 
              onChange={(e) => setNewPhotoName(e.target.files?.[0]?.name || null)}
            />
          </label>
        </div>
      </div>

      {error && <p className="text-red-600 font-medium text-sm bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-sm flex justify-center items-center gap-2 disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
        {loading ? 'Сохранение...' : 'Подтвердить и сохранить'}
      </button>
    </form>
  );
}