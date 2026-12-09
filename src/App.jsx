import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/KanbanBoard';
import ApplicationModal from './components/ApplicationModal';
import {
  STORAGE_KEY,
  APPLICATION_STATUSES,
  WORK_TYPES,
  getSampleApplications,
} from './data/sampleApplications';

const VALID_STATUS_IDS = new Set(APPLICATION_STATUSES.map((s) => s.id));
const VALID_WORK_TYPES = new Set(WORK_TYPES);

function isValidApplication(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.company === 'string' &&
    item.company.trim().length > 0 &&
    typeof item.position === 'string' &&
    item.position.trim().length > 0 &&
    VALID_STATUS_IDS.has(item.status) &&
    VALID_WORK_TYPES.has(item.workType)
  );
}

function loadApplicationsFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const samples = getSampleApplications();
      saveApplicationsToStorage(samples);
      return samples;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const samples = getSampleApplications();
      saveApplicationsToStorage(samples);
      return samples;
    }
    const validItems = parsed.filter(isValidApplication);
    if (parsed.length > 0 && validItems.length === 0) {
      const samples = getSampleApplications();
      saveApplicationsToStorage(samples);
      return samples;
    }
    return validItems;
  } catch {
    const samples = getSampleApplications();
    saveApplicationsToStorage(samples);
    return samples;
  }
}

function saveApplicationsToStorage(applications) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch {
    // Depolama kotası veya tarayıcı kısıtlaması durumunda sessizce devam et
  }
}

function createApplicationId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [applications, setApplications] = useState(() =>
    loadApplicationsFromStorage()
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [workTypeFilter, setWorkTypeFilter] = useState('Tümü');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  useEffect(() => {
    saveApplicationsToStorage(applications);
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

    return applications.filter((app) => {
      const matchesWorkType =
        workTypeFilter === 'Tümü' || app.workType === workTypeFilter;

      if (!matchesWorkType) return false;
      if (!normalizedQuery) return true;

      const companyText = (app.company || '').toLocaleLowerCase('tr-TR');
      const positionText = (app.position || '').toLocaleLowerCase('tr-TR');

      return (
        companyText.includes(normalizedQuery) ||
        positionText.includes(normalizedQuery)
      );
    });
  }, [applications, searchQuery, workTypeFilter]);

  const handleOpenCreateModal = () => {
    setEditingApplication(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (application) => {
    setEditingApplication(application);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingApplication(null);
  };

  const handleSaveApplication = (payload) => {
    if (payload.id) {
      setApplications((prev) =>
        prev.map((app) => (app.id === payload.id ? { ...app, ...payload } : app))
      );
    } else {
      const newApplication = {
        ...payload,
        id: createApplicationId(),
      };
      setApplications((prev) => [newApplication, ...prev]);
    }
    handleCloseModal();
  };

  const handleDeleteApplication = (applicationId) => {
    setApplications((prev) => prev.filter((app) => app.id !== applicationId));
  };

  const handleStatusChange = (applicationId, newStatus) => {
    if (!VALID_STATUS_IDS.has(newStatus)) return;
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, status: newStatus } : app
      )
    );
  };

  const handleResetSamples = () => {
    const freshSamples = getSampleApplications();
    setApplications(freshSamples);
    setSearchQuery('');
    setWorkTypeFilter('Tümü');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setWorkTypeFilter('Tümü');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        onAddClick={handleOpenCreateModal}
        onResetSamples={handleResetSamples}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <StatsCards applications={applications} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          workTypeFilter={workTypeFilter}
          onWorkTypeChange={setWorkTypeFilter}
          filteredCount={filteredApplications.length}
          totalCount={applications.length}
          onClearFilters={handleClearFilters}
        />

        <KanbanBoard
          applications={filteredApplications}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteApplication}
          onStatusChange={handleStatusChange}
        />
      </main>

      <footer className="border-t border-slate-200/80 bg-white/70 py-4 text-center text-xs text-slate-500">
        KariyerTakip &bull; Veriler tarayıcınızın yerel depolama alanında (
        <code className="font-mono text-slate-600">{STORAGE_KEY}</code>)
        güvenle saklanır.
      </footer>

      {modalOpen && (
        <ApplicationModal
          key={editingApplication ? editingApplication.id : 'new'}
          initialData={editingApplication}
          onClose={handleCloseModal}
          onSave={handleSaveApplication}
        />
      )}
    </div>
  );
}
