export const STORAGE_KEY = 'kariyer_takip_v1';

export const APPLICATION_STATUSES = [
  {
    id: 'Başvuruldu',
    label: 'Başvuruldu',
    dotClass: 'bg-blue-500',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    headerAccent: 'border-t-blue-500',
    ringClass: 'ring-blue-400/50 bg-blue-50/40',
  },
  {
    id: 'Mülakat',
    label: 'Mülakat',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    headerAccent: 'border-t-amber-500',
    ringClass: 'ring-amber-400/50 bg-amber-50/40',
  },
  {
    id: 'Teknik Test',
    label: 'Teknik Test',
    dotClass: 'bg-violet-500',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
    headerAccent: 'border-t-violet-500',
    ringClass: 'ring-violet-400/50 bg-violet-50/40',
  },
  {
    id: 'Teklif',
    label: 'Teklif',
    dotClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    headerAccent: 'border-t-emerald-500',
    ringClass: 'ring-emerald-400/50 bg-emerald-50/40',
  },
  {
    id: 'Olumsuz',
    label: 'Olumsuz',
    dotClass: 'bg-rose-500',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    headerAccent: 'border-t-rose-500',
    ringClass: 'ring-rose-400/50 bg-rose-50/40',
  },
];

export const WORK_TYPES = ['Uzaktan', 'Hibrit', 'Ofis'];

export const WORK_TYPE_FILTERS = ['Tümü', ...WORK_TYPES];

export const WORK_TYPE_STYLES = {
  Uzaktan: 'bg-sky-50 text-sky-700 border-sky-200',
  Hibrit: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Ofis: 'bg-slate-100 text-slate-700 border-slate-200',
};

function offsetDateISO(daysFromToday) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getSampleApplications() {
  return [
    {
      id: 'app-sample-1',
      company: 'Trendyol Tech',
      position: 'Frontend Geliştirici Stajyeri',
      workType: 'Hibrit',
      status: 'Mülakat',
      appliedDate: offsetDateISO(-12),
      interviewDate: offsetDateISO(3),
      notes: 'İK ön görüşmesi olumlu geçti. Teknik lider ile React ve state yönetimi odaklı görüşme planlandı.',
    },
    {
      id: 'app-sample-2',
      company: 'Insider',
      position: 'Junior Full-Stack Developer',
      workType: 'Uzaktan',
      status: 'Teknik Test',
      appliedDate: offsetDateISO(-18),
      interviewDate: offsetDateISO(2),
      notes: 'REST API ve arayüz içeren case study gönderildi. Canlı kod inceleme toplantısı bekliyor.',
    },
    {
      id: 'app-sample-3',
      company: 'Garanti BBVA Teknoloji',
      position: 'Yazılım Mühendisliği Stajyeri',
      workType: 'Hibrit',
      status: 'Başvuruldu',
      appliedDate: offsetDateISO(-4),
      interviewDate: '',
      notes: 'Kariyer portalı üzerinden özgeçmiş ve GitHub portföy bağlantısı iletildi.',
    },
    {
      id: 'app-sample-4',
      company: 'Peak Games',
      position: 'Product Engineering Intern',
      workType: 'Ofis',
      status: 'Teklif',
      appliedDate: offsetDateISO(-26),
      interviewDate: offsetDateISO(-3),
      notes: 'Tüm teknik ve kültür mülakatları başarıyla tamamlandı. Teklif paketi inceleniyor.',
    },
    {
      id: 'app-sample-5',
      company: 'Getir Teknoloji',
      position: 'Backend Geliştirici (Yeni Mezun)',
      workType: 'Uzaktan',
      status: 'Olumsuz',
      appliedDate: offsetDateISO(-30),
      interviewDate: offsetDateISO(-10),
      notes: 'Sistem tasarımı aşamasında pozisyon için daha deneyimli aday tercih edildiği paylaşıldı.',
    },
  ];
}
