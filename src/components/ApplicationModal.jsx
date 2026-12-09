import { useEffect, useState } from 'react';
import { X, Save, PlusCircle } from 'lucide-react';
import { APPLICATION_STATUSES, WORK_TYPES } from '../data/sampleApplications';

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function ApplicationModal({
  initialData,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialData);

  const [formState, setFormState] = useState(() =>
    initialData
      ? {
          company: initialData.company || '',
          position: initialData.position || '',
          workType: initialData.workType || 'Hibrit',
          status: initialData.status || 'Başvuruldu',
          appliedDate: initialData.appliedDate || getTodayISO(),
          interviewDate: initialData.interviewDate || '',
          notes: initialData.notes || '',
        }
      : {
          company: '',
          position: '',
          workType: 'Hibrit',
          status: 'Başvuruldu',
          appliedDate: getTodayISO(),
          interviewDate: '',
          notes: '',
        }
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedCompany = formState.company.trim();
    const trimmedPosition = formState.position.trim();

    if (!trimmedCompany || !trimmedPosition) {
      setError('Lütfen Şirket Adı ve Pozisyon alanlarını doldurun.');
      return;
    }

    onSave({
      ...(initialData ? { id: initialData.id } : {}),
      company: trimmedCompany,
      position: trimmedPosition,
      workType: formState.workType,
      status: formState.status,
      appliedDate: formState.appliedDate || getTodayISO(),
      interviewDate: formState.interviewDate || '',
      notes: formState.notes.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/70">
          <div>
            <h2
              id="application-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              {isEditing ? 'Başvuruyu Düzenle' : 'Yeni Başvuru Ekle'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing
                ? 'Başvuru bilgilerini ve güncel aşamayı düzenleyin.'
                : 'Takip etmek istediğiniz staj veya iş başvurusunu kaydedin.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Pencereyi kapat"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="company"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Şirket Adı <span className="text-rose-500">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                value={formState.company}
                onChange={handleChange}
                placeholder="Örn: Trendyol Tech, Getir, Insider"
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="position"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Pozisyon <span className="text-rose-500">*</span>
              </label>
              <input
                id="position"
                name="position"
                type="text"
                required
                value={formState.position}
                onChange={handleChange}
                placeholder="Örn: Frontend Geliştirici Stajyeri"
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="workType"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Çalışma Şekli
              </label>
              <select
                id="workType"
                name="workType"
                value={formState.workType}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
              >
                {WORK_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="status"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Başvuru Durumu
              </label>
              <select
                id="status"
                name="status"
                value={formState.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="appliedDate"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Başvuru Tarihi
              </label>
              <input
                id="appliedDate"
                name="appliedDate"
                type="date"
                value={formState.appliedDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="interviewDate"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Mülakat Tarihi{' '}
                <span className="font-normal text-slate-400">(Opsiyonel)</span>
              </label>
              <input
                id="interviewDate"
                name="interviewDate"
                type="date"
                value={formState.interviewDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="notes"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Notlar
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={formState.notes}
                onChange={handleChange}
                placeholder="İK iletişim bilgisi, teknik test detayı veya mülakat notları..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-y"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              İptal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors cursor-pointer"
            >
              {isEditing ? (
                <>
                  <Save className="h-4 w-4" />
                  Değişiklikleri Kaydet
                </>
              ) : (
                <>
                  <PlusCircle className="h-4 w-4" />
                  Başvuru Ekle
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
