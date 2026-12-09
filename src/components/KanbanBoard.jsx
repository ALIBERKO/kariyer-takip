import { useState } from 'react';
import { Inbox } from 'lucide-react';
import { APPLICATION_STATUSES } from '../data/sampleApplications';
import ApplicationCard from './ApplicationCard';

export default function KanbanBoard({
  applications,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const handleDragStart = (e, applicationId) => {
    setDraggedId(applicationId);
    e.dataTransfer.setData('text/plain', applicationId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e, statusId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== statusId) {
      setDragOverColumn(statusId);
    }
  };

  const handleDragLeave = (e, statusId) => {
    if (!e.currentTarget.contains(e.relatedTarget) && dragOverColumn === statusId) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e, statusId) => {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData('text/plain') || draggedId;
    if (droppedId) {
      onStatusChange(droppedId, statusId);
    }
    setDraggedId(null);
    setDragOverColumn(null);
  };

  return (
    <section aria-label="Başvuru Kanban Panosu" className="w-full">
      <div className="flex gap-4 overflow-x-auto pb-4 kanban-scroll xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
        {APPLICATION_STATUSES.map((column) => {
          const columnApps = applications.filter(
            (app) => app.status === column.id
          );
          const isDropTarget = dragOverColumn === column.id;

          return (
            <div
              key={column.id}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDragLeave={(e) => handleDragLeave(e, column.id)}
              onDrop={(e) => handleDrop(e, column.id)}
              className={`flex flex-col min-w-[280px] sm:min-w-[295px] xl:min-w-0 rounded-xl border border-slate-200/90 border-t-[3px] ${column.headerAccent} bg-slate-100/70 transition-all ${
                isDropTarget ? `ring-2 ${column.ringClass}` : ''
              }`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-3 border-b border-slate-200/70 bg-white/75 rounded-t-[9px]">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-2.5 w-2.5 rounded-full shrink-0 ${column.dotClass}`}
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-bold text-slate-800 truncate">
                    {column.label}
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center justify-center min-w-[24px] h-6 rounded-full border px-2 text-xs font-bold ${column.badgeClass}`}
                >
                  {columnApps.length}
                </span>
              </div>

              {/* Column Cards Container */}
              <div className="flex-1 p-2.5 space-y-2.5 min-h-[260px]">
                {columnApps.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full min-h-[220px] rounded-lg border border-dashed border-slate-300/80 bg-white/45 px-4 py-8 text-center">
                    <Inbox className="h-6 w-6 text-slate-300 mb-2" />
                    <p className="text-xs font-medium text-slate-500">
                      Bu aşamada başvuru yok
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Kartları buraya sürükleyip bırakabilirsiniz
                    </p>
                  </div>
                ) : (
                  columnApps.map((app) => (
                    <ApplicationCard
                      key={app.id}
                      application={app}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStatusChange={onStatusChange}
                      onDragStart={handleDragStart}
                      onDragEnd={handleDragEnd}
                      isDragging={draggedId === app.id}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
