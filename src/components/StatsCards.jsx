import { Briefcase, CalendarClock, Award, TrendingUp } from 'lucide-react';

export default function StatsCards({ applications }) {
  const totalCount = applications.length;

  const activeInterviewCount = applications.filter(
    (app) => app.status === 'Mülakat' || app.status === 'Teknik Test'
  ).length;

  const offerCount = applications.filter(
    (app) => app.status === 'Teklif'
  ).length;

  const reachedInterviewCount = applications.filter(
    (app) =>
      app.status === 'Mülakat' ||
      app.status === 'Teknik Test' ||
      app.status === 'Teklif'
  ).length;

  const conversionRate =
    totalCount > 0 ? Math.round((reachedInterviewCount / totalCount) * 100) : 0;

  const cards = [
    {
      label: 'Toplam Başvuru',
      value: totalCount,
      subtitle: 'Kayıtlı tüm başvurular',
      icon: Briefcase,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Mülakat Aşamasında',
      value: activeInterviewCount,
      subtitle: 'Mülakat ve Teknik Test aşaması',
      icon: CalendarClock,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Teklif Sayısı',
      value: offerCount,
      subtitle: 'Teklif aşamasındaki süreçler',
      icon: Award,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Mülakata Dönüş Oranı',
      value: `%${conversionRate}`,
      subtitle: 'Mülakat, Teknik Test ve Teklif oranı',
      icon: TrendingUp,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
  ];

  return (
    <section aria-label="Özet İstatistikler" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white rounded-xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-xs transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">{card.subtitle}</p>
          </div>
        );
      })}
    </section>
  );
}
