'use client';

import { useState, useEffect, useRef } from 'react';
import { Bell, AlertTriangle, FileText } from 'lucide-react';
import Link from 'next/link';

type NotificationPayload = {
  id: string;
  title: string;
  message: string;
  url: string;
};

export default function NotificationBell({
  notifications,
  unreadAppealsCount = 0
}: {
  notifications: NotificationPayload[];
  unreadAppealsCount?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRinging, setIsRinging] = useState(false);
  const prevTotalRef = useRef(0);

  const totalUnread = notifications.length + unreadAppealsCount;
  const hasUnread = totalUnread > 0;

  const playBeep = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
  };

  useEffect(() => {
    if (totalUnread > prevTotalRef.current) {
      setIsRinging(true);
      playBeep();
      const timer = setTimeout(() => setIsRinging(false), 5000);
      return () => clearTimeout(timer);
    }
    prevTotalRef.current = totalUnread;
  }, [totalUnread]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2 rounded-full transition-colors ${
          hasUnread || isRinging
            ? 'text-red-600 bg-red-100 animate-bounce shadow-sm ring-2 ring-red-300'
            : 'text-slate-500 hover:bg-slate-100'
        }`}
      >
        <Bell size={24} />
        {hasUnread && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 text-[10px] text-white font-bold items-center justify-center">
              {totalUnread}
            </span>
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50">
          <div className="p-3 bg-slate-50 border-b border-slate-100 font-semibold text-slate-700 flex justify-between">
            <span>Уведомления</span>
            <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">{totalUnread}</span>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {unreadAppealsCount > 0 && (
              <Link
                href="/admin/appeals"
                onClick={() => setIsOpen(false)}
                className="block p-4 bg-red-50 border-b border-red-100 hover:bg-red-100 transition"
              >
                <div className="flex items-start gap-3">
                  <FileText size={18} className="text-red-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-bold text-red-800 text-sm">Непрочитанные обращения</p>
                    <p className="text-xs text-red-700 mt-1">Ожидают вашего рассмотрения: {unreadAppealsCount}</p>
                  </div>
                </div>
              </Link>
            )}

            {notifications.length === 0 && unreadAppealsCount === 0 ? (
              <p className="p-4 text-center text-sm text-slate-400">Нет новых уведомлений</p>
            ) : (
              notifications.map((notif) => (
                <Link
                  key={notif.id}
                  href={notif.url}
                  onClick={() => setIsOpen(false)}
                  className="block p-4 border-b border-slate-50 hover:bg-red-50 transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={18} className="text-red-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm group-hover:text-red-700">{notif.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{notif.message}</p>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}