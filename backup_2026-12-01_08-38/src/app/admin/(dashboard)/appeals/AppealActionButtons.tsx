'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Wrench, Send, Warehouse } from 'lucide-react';
import Link from 'next/link';

export default function AppealActionButtons({ 
  appealId, 
  status, 
  isElectrician, 
  isChairman, 
  assignedToId,
  garageId
}: { 
  appealId: string; 
  status: string; 
  isElectrician: boolean; 
  isChairman: boolean; 
  assignedToId: string | null;
  garageId?: string | null; 
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [comment, setComment] = useState('');

  // === ДЕЙСТВИЕ: ПРЕДСЕДАТЕЛЬ ПЕРЕДАЕТ ЭЛЕКТРИКУ ===
  const handleAssign = async () => {
    setLoading(true);
    try {
      await fetch(`/api/admin/appeals/${appealId}/assign`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment }) 
      });
      setShowAssignForm(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Если заявка уже решена (или отклонена)
  if (status === 'resolved' || status === 'rejected') {
    return (
      <div className="text-center bg-green-50/50 p-3 rounded-lg border border-green-100/50">
        <p className="text-sm text-green-700 font-medium">Заявка закрыта</p>
        <p className="text-xs text-green-600/70 mt-0.5">Выполнено</p>
      </div>
    );
  }

  // ==========================================
  // ЛОГИКА ДЛЯ ПРЕДСЕДАТЕЛЯ
  // ==========================================
  if (isChairman) {
    if (status === 'new') {
      if (showAssignForm) {
        return (
          <div className="space-y-3 bg-blue-50 p-4 rounded-xl border border-blue-100 shadow-sm animate-in fade-in zoom-in-95">
            <textarea
              className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white"
              rows={3}
              placeholder="Комментарий для электрика (например: взять новый ПУ, приехать после 18:00...)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <div className="flex gap-2">
              <button onClick={handleAssign} disabled={loading} className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 transition">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                Отправить
              </button>
              <button onClick={() => setShowAssignForm(false)} disabled={loading} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300 transition">
                Отмена
              </button>
            </div>
          </div>
        );
      }
      return (
        <button onClick={() => setShowAssignForm(true)} className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 shadow-sm transition">
          <Wrench size={16} /> Передать Электрику
        </button>
      );
    }
    
    // Если статус in_progress
    return (
      <div className="text-center bg-amber-50 p-2.5 rounded-lg border border-amber-100">
        <p className="text-xs text-amber-700 font-medium">В работе у электрика</p>
      </div>
    );
  }

  // ==========================================
  // ЛОГИКА ДЛЯ ЭЛЕКТРИКА
  // ==========================================
  if (isElectrician && (status === 'in_progress' || status === 'new') && assignedToId) {
    // Если вдруг по какой-то причине нет garageId, не даем ссылку, чтобы не сломать навигацию
    if (!garageId) {
      return <p className="text-xs text-red-500 text-center">Ошибка: не привязан гараж</p>;
    }

    return (
      <Link 
        href={`/admin/garages/${garageId}`}
        className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-bold hover:bg-blue-700 flex items-center justify-center gap-2 shadow-sm transition group"
      >
        <Warehouse size={18} className="group-hover:scale-110 transition-transform" /> 
        Перейти к гаражу
      </Link>
    );
  }

  return null;
}