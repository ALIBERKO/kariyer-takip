import { Search, X, Filter } from 'lucide-react';
import { WORK_TYPE_FILTERS } from '../data/sampleApplications';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  workTypeFilter,
  onWorkTypeChange,
  filteredCount,
  totalCount,
  onClearFilters,
}) {
  const isFilterActive =
    searchQuery.trim().length > 0 || workTypeFilter !== 'Tümü';

  return (
    <section
      aria-label="Arama ve Filtreleme"
      className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-2xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Şirket adı veya pozisyon ara..."
            aria-label="Şirket adı veya pozisyon ara"
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-10 pr-9 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Work Type Segmented Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mr-1">
            <Filter className="h-3.5 w-3.5" />
            Çalışma Şekli:
          </span>
          <div
            role="group"
            aria-label="Çalışma şekli filtresi"
            className="inline-flex flex-wrap items-center rounded-lg bg-slate-100 p-1 gap-0.5"
          >
            {WORK_TYPE_FILTERS.map((type) => {
              const active = workTypeFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => onWorkTypeChange(type)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Filter Status Bar */}
      {isFilterActive && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-slate-600">
            Filtre aktif:{' '}
            <span className="font-semibold text-slate-900">
              {filteredCount} / {totalCount}
            </span>{' '}
            başvuru eşleşiyor
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            Filtreleri Temizle
          </button>
        </div>
      )}
    </section>
  );
}
