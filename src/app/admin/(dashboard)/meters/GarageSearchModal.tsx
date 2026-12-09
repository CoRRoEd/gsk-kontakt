'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2, X, Warehouse } from 'lucide-react';

export default function GarageSearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Поиск с задержкой (debounce)
  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/garages/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (data.ok) setResults(data.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setIsOpen(false);
    router.push(`/admin/garages/${id}`);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm flex items-center gap-2"
      >
        <Warehouse size={18} />
        Заменить/Добавить счётчик
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900">Поиск гаража</h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 border-b border-slate-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Введите Ряд, Блок или Бокс (например: 1-2-15)"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-y-auto p-2 flex-1">
              {loading ? (
                <div className="flex justify-center p-6"><Loader2 className="animate-spin text-blue-500" /></div>
              ) : results.length > 0 ? (
                results.map((g) => (
                  <button 
                    key={g.id}
                    onClick={() => handleSelect(g.id)}
                    className="w-full text-left p-3 hover:bg-blue-50 rounded-lg transition flex justify-between items-center group border-b border-slate-50 last:border-0"
                  >
                    <div>
                      <p className="font-bold text-slate-800 group-hover:text-blue-700">
                        Ряд {g.row} · Блок {g.block} · Бокс {g.number}
                      </p>
                      <p className="text-xs text-slate-500">
                        {g.ownerName || 'Нет собственника'}
                      </p>
                    </div>
                    <div className="text-xs font-medium px-2 py-1 rounded bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700">
                      {g.hasActiveMeter ? 'Есть ПУ (Замена)' : 'Нет ПУ (Установка)'}
                    </div>
                  </button>
                ))
              ) : query.length >= 2 ? (
                <p className="text-center text-slate-500 p-6 text-sm">Ничего не найдено</p>
              ) : (
                <p className="text-center text-slate-400 p-6 text-sm">Введите минимум 2 символа для поиска</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}