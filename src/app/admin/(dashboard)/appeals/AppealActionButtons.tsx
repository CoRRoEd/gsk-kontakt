'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Wrench, Send, Warehouse, CheckCircle, UserPlus, XCircle, MessageSquare, User } from 'lucide-react';
import Link from 'next/link';

interface StaffMember {
  id: string;
  fullName: string;
  role: string;
}

const roleLabels: Record<string, string> = {
  electrician: 'Электрик',
  accountant: 'Бухгалтер',
  chairman: 'Председатель',
  admin: 'Администратор',
  moderator: 'Модератор',
};

export default function AppealActionButtons({ 
  appealId, status, isElectrician, isChairman, assignedToId, garageId, hasOwner = true
}: { 
  appealId: string; status: string; isElectrician: boolean; isChairman: boolean;
  assignedToId: string | null; garageId?: string | null; hasOwner?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Форма ответа
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState('');

  // Модалка/форма передачи в работу
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [comment, setComment] = useState('');

  // Электрик
  const [resolving, setResolving] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);

  // Открыть форму передачи в работу и подгрузить специалистов
  const openAssign = async () => {
    setShowReplyForm(false);
    setShowAssignForm(true);
    if (staffList.length === 0) {
      setStaffLoading(true);
      try {
        const res = await fetch('/api/admin/staff');
        const data = await res.json();
        if (data.ok) setStaffList(data.data);
      } finally {
        setStaffLoading(false);
      }
    }
  };

  // Ответ Собственнику
  const handleReply = async () => {
    if (!replyText.trim()) return alert('Введите текст ответа');
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/appeals/${appealId}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replyText })
      });
      const data = await res.json();
      if (data.ok) {
        setShowReplyForm(false);
        setReplyText('');
        router.refresh();
      } else {
        alert(data.error?.message || 'Ошибка');
      }
    } finally {
      setLoading(false);
    }
  };

  // Передать в работу выбранному специалисту
  const handleAssign = async () => {
    if (!selectedStaffId) return alert('Выберите специалиста');
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/appeals/${appealId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignedToId: selectedStaffId, comment })
      });
      const data = await res.json();
      if (data.ok) {
        setShowAssignForm(false);
        setComment('');
        setSelectedStaffId('');
        router.refresh();
      } else {
        alert(data.error?.message || 'Ошибка');
      }
    } finally {
      setLoading(false);
    }
  };

  // Отказать / отклонить
  const handleReject = async () => {
    if (!confirm('Оставить обращение без движения (отказать)?')) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/appeals/${appealId}/reject`, { method: 'POST' });
      const data = await res.json();
      if (data.ok) router.refresh();
      else alert(data.error?.message || 'Ошибка');
    } finally {
      setLoading(false);
    }
  };

  // Электрик — выполнено
  const handleResolve = async () => {
    setResolving(true);
    try {
      const res = await fetch(`/api/admin/appeals/${appealId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolution: 'Работы выполнены электриком. Ожидает проверки Председателем.' })
      });
      const data = await res.json();
      if (data.ok) {
        setShowResolveModal(true);
        router.refresh();
      } else {
        alert(data.error?.message || 'Ошибка');
      }
    } finally {
      setResolving(false);
    }
  };

  // Закрытые заявки
  if (status === 'resolved' || status === 'rejected') {
    if (isChairman && garageId && !hasOwner) {
      return (
        <div className="text-center space-y-3 bg-red-50 p-3 rounded-xl border border-red-100 w-full min-w-[220px]">
          <p className="text-sm text-red-700 font-bold">Заявка закрыта</p>
          <p className="text-xs text-red-600">К гаражу не привязан собственник.</p>
          <Link href={`/admin/garages/${garageId}`} className="w-full bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 flex items-center justify-center gap-2">
            <UserPlus size={16} /> Привязать
          </Link>
        </div>
      );
    }
    return (
      <div className={`text-center p-4 rounded-xl border w-full min-w-[220px] ${
        status === 'rejected' ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'
      }`}>
        <p className={`text-sm font-bold ${status === 'rejected' ? 'text-red-700' : 'text-green-700'}`}>
          {status === 'rejected' ? 'Отказано' : 'Заявка закрыта'}
        </p>
        <p className={`text-xs mt-1 ${status === 'rejected' ? 'text-red-600/80' : 'text-green-600/80'}`}>
          {status === 'rejected' ? 'Оставлено без движения' : 'Выполнено'}
        </p>
      </div>
    );
  }

  // ПРЕДСЕДАТЕЛЬ
  if (isChairman) {
    if (status === 'new') {
      if (showReplyForm) {
        return (
          <div className="space-y-3 bg-blue-50 p-4 rounded-xl border border-blue-100 w-full min-w-[220px]">
            <textarea
              className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white"
              rows={4}
              placeholder="Текст ответа Собственнику..."
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
            />
            <div className="flex gap-2">
              <button onClick={handleReply} disabled={loading} className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Отправить
              </button>
              <button onClick={() => setShowReplyForm(false)} disabled={loading} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300">
                Отмена
              </button>
            </div>
          </div>
        );
      }

      if (showAssignForm) {
        return (
          <div className="space-y-3 bg-blue-50 p-4 rounded-xl border border-blue-100 w-full min-w-[260px]">
            <label className="text-xs font-semibold text-slate-600 block">Кому передать в работу</label>
            {staffLoading ? (
              <div className="flex items-center gap-2 text-sm text-slate-500"><Loader2 size={16} className="animate-spin" /> Загрузка специалистов...</div>
            ) : (
              <select
                value={selectedStaffId}
                onChange={e => setSelectedStaffId(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 text-sm bg-white"
              >
                <option value="">— выберите специалиста —</option>
                {staffList.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.fullName} ({roleLabels[s.role] || s.role})
                  </option>
                ))}
              </select>
            )}
            <textarea
              className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white"
              rows={3}
              placeholder="Комментарий для исполнителя..."
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <div className="flex gap-2">
              <button onClick={handleAssign} disabled={loading || staffLoading} className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Передать
              </button>
              <button onClick={() => setShowAssignForm(false)} disabled={loading} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-300">
                Отмена
              </button>
            </div>
          </div>
        );
      }

      return (
        <div className="space-y-2 w-full min-w-[220px]">
          <button
            onClick={() => { setShowReplyForm(true); setShowAssignForm(false); }}
            className="w-full bg-white border border-blue-600 text-blue-600 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-50 flex items-center justify-center gap-2 transition"
          >
            <MessageSquare size={16} /> Ответить
          </button>
          <button
            onClick={openAssign}
            className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 shadow-sm transition"
          >
            <Wrench size={16} /> Передать в работу
          </button>
          <button
            onClick={handleReject}
            disabled={loading}
            className="w-full bg-white border border-red-200 text-red-600 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50 flex items-center justify-center gap-2 transition"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <XCircle size={16} />} Отказать
          </button>
        </div>
      );
    }

    if (status === 'in_progress') {
      return (
        <div className="text-center bg-amber-50 p-3 rounded-lg border border-amber-100 w-full min-w-[220px]">
          <p className="text-xs text-amber-700 font-medium">В работе у исполнителя</p>
        </div>
      );
    }

    if (status === 'pending_approval') {
      return (
        <div className="w-full min-w-[220px] space-y-2">
          <div className="text-center bg-amber-50 p-2.5 rounded-lg border border-amber-200 mb-2">
            <p className="text-xs text-amber-800 font-bold">Исполнитель выполнил работу</p>
            <p className="text-[10px] text-amber-600 mt-1">Откройте заявку для проверки</p>
          </div>
          <Link
            href={`/admin/appeals/${appealId}`}
            className="w-full bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-green-700 flex items-center justify-center gap-2 shadow-sm transition"
          >
            <CheckCircle size={16} /> Открыть и принять
          </Link>
        </div>
      );
    }
  }

  // ЭЛЕКТРИК / ИСПОЛНИТЕЛЬ
  if (isElectrician && assignedToId) {
    if (status === 'new' || status === 'in_progress') {
      return (
        <>
          {showResolveModal && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-6 text-center">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Заявка выполнена!</h3>
                <p className="text-sm text-slate-600 mb-6">Информация передана Председателю на утверждение.</p>
                <button onClick={() => setShowResolveModal(false)} className="w-full bg-slate-100 text-slate-700 px-4 py-3 rounded-xl font-medium hover:bg-slate-200">
                  Понятно
                </button>
              </div>
            </div>
          )}
          <div className="space-y-2 w-full min-w-[220px]">
            {garageId && (
              <Link href={`/admin/garages/${garageId}`} className="w-full bg-slate-100 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-200 flex items-center justify-center gap-2 transition border border-slate-200">
                <Warehouse size={16} /> Перейти к гаражу
              </Link>
            )}
            <button onClick={handleResolve} disabled={resolving} className="w-full bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-green-700 flex items-center justify-center gap-2 shadow-sm transition disabled:opacity-50">
              {resolving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />} Выполнено
            </button>
          </div>
        </>
      );
    }
    if (status === 'pending_approval') {
      return (
        <div className="text-center bg-blue-50 p-3 rounded-lg border border-blue-100 w-full min-w-[220px]">
          <p className="text-xs text-blue-700 font-medium">Ожидает утверждения Председателем</p>
        </div>
      );
    }
  }

  return null;
}