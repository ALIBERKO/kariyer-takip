import { useState } from 'react';
import {
  Building2,
  Calendar,
  Clock,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  FileText,
} from 'lucide-react';
import {
  APPLICATION_STATUSES,
  WORK_TYPE_STYLES,
} from '../data/sampleApplications';

function formatTurkishDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function getInterviewDelta(isoDate) {
  if (!isoDate) return null;
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;

  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = target.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return {
      text: 'Bugün',
      className: 'bg-amber-100 text-amber-800 border-amber-200',
    };
  }
  if (diffDays > 0) {
    return {
      text: `${diffDays} gün kaldı`,
      className:
        diffDays <= 3
          ? 'bg-amber-50 text-amber-700 border-amber-200'
          : 'bg-indigo-50 text-indigo-700 border-indigo-200',
    };
  }
  return {
    text: `${Math.abs(diffDays)} gün geçti`,
    className: 'bg-slate-100 text-slate-600 border-slate-200',
  };
}

export default function ApplicationCard({
  application,
  onEdit,
  onDelete,
  onStatusChange,
  onDragStart,
  onDragEnd,
  isDragging,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const currentStatusIndex = APPLICATION_STATUSES.findIndex(
    (s) => s.id === application.status
  );
  const canMovePrev = currentStatusIndex > 0;
  const canMoveNext =
    currentStatusIndex >= 0 &&
    currentStatusIndex < APPLICATION_STATUSES.length - 1;

  const interviewDelta = getInterviewDelta(application.interviewDate);
  const workTypeBadgeStyle =
    WORK_TYPE_STYLES[application.workType] ||
    'bg-slate-100 text-slate-700 border-slate-200';

  const handleMovePrev = () => {
    if (!canMovePrev) return;
    onStatusChange(application.id, APPLICATION_STATUSES[currentStatusIndex - 1].id);
  };

  const handleMoveNext = () => {
    if (!canMoveNext) return;
    onStatusChange(application.id, APPLICATION_STATUSES[currentStatusIndex + 1].id);
  };

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, application.id)}
      onDragEnd={onDragEnd}
      className={`group rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-slate-300 hover:shadow-sm transition-all ${
        isDragging ? 'opacity-50 ring-2 ring-indigo-400 scale-[0.98]' : ''
      }`}
    >
      {/* Top Row: Company + Work Type Badge */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 min-w-0">
          <span
            title="Sürükleyerek aşama değiştirin"
            className="mt-0.5 text-slate-300 group-hover:text-slate-400 cursor-grab active:cursor-grabbing shrink-0"
          >
            <GripVertical className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 leading-snug break-words flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{application.company}</span>
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-600 leading-snug break-words">
              {application.position}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${workTypeBadgeStyle}`}
        >
          {application.workType}
        </span>
      </div>

      {/* Dates */}
      <div className="mt-3 space-y-1.5 text-xs text-slate-500">
        {application.appliedDate && (
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>Başvuru: {formatTurkishDate(application.appliedDate)}</span>
          </div>
        )}

        {application.interviewDate && (
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 text-slate-700 font-medium">
              <Clock className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
              <span>Mülakat: {formatTurkishDate(application.interviewDate)}</span>
            </div>
            {interviewDelta && (
              <span
                className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${interviewDelta.className}`}
              >
                {interviewDelta.text}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Notes */}
      {application.notes && application.notes.trim().length > 0 && (
        <div className="mt-2.5 rounded-lg bg-slate-50 border border-slate-100 p-2 text-xs text-slate-600 leading-relaxed">
          <div className="flex items-start gap-1.5">
            <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
            <p className="line-clamp-3 break-words">{application.notes}</p>
          </div>
        </div>
      )}

      {/* Stage Controls (Prev / Select / Next) */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleMovePrev}
          disabled={!canMovePrev}
          title="Önceki aşamaya taşı"
          aria-label="Önceki aşamaya taşı"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <select
          value={application.status}
          onChange={(e) => onStatusChange(application.id, e.target.value)}
          aria-label={`${application.company} başvuru durumu`}
          className="flex-1 min-w-0 h-7 rounded-md border border-slate-200 bg-slate-50/70 px-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
        >
          {APPLICATION_STATUSES.map((status) => (
            <option key={status.id} value={status.id}>
              {status.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleMoveNext}
          disabled={!canMoveNext}
          title="Sonraki aşamaya taşı"
          aria-label="Sonraki aşamaya taşı"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Footer Actions: Edit & Delete (with inline confirmation) */}
      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        {confirmingDelete ? (
          <div className="flex w-full items-center justify-between gap-1.5 rounded-lg bg-rose-50 border border-rose-200 px-2 py-1 text-xs">
            <span className="font-medium text-rose-700">Silinsin mi?</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onDelete(application.id)}
                className="rounded-md bg-rose-600 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-rose-700 transition-colors cursor-pointer"
              >
                Evet, Sil
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="rounded-md bg-white border border-rose-200 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                İptal
              </button>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onEdit(application)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-indigo-700 transition-colors cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              Düzenle
            </button>

            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Sil
            </button>
          </>
        )}
      </div>
    </article>
  );
}
