import { useState } from 'react';
import { Briefcase, Plus, RotateCcw, Check, X } from 'lucide-react';

export default function Header({ onAddClick, onResetSamples }) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleConfirmReset = () => {
    onResetSamples();
    setConfirmingReset(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Briefcase className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 truncate">
                KariyerTakip
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 truncate">
                Staj &amp; İş Başvuru Takip Panosu — Başvurularınızı tek yerden yönetin
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {confirmingReset ? (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800">
                <span>Örnek verilere dönülsün mü?</span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2 py-1 text-white hover:bg-amber-700 transition-colors cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  Evet
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="inline-flex items-center gap-1 rounded-md bg-white border border-amber-200 px-2 py-1 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  İptal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-slate-500" />
                <span>Örnek Verileri Sıfırla</span>
              </button>
            )}

            <button
              type="button"
              onClick={onAddClick}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Yeni Başvuru</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
