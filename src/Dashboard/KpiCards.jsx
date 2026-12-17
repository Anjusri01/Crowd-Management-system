import React from 'react';
import { Users, Footprints, Clock, AlertTriangle } from 'lucide-react';

const formatDwellTime = (dwell) => {
  if (dwell === null || dwell === undefined || Number.isNaN(Number(dwell))) {
    return '0m 0s';
  }
  const num = Number(dwell);
  // Treat values > 180 as seconds, otherwise minutes
  const totalSeconds = num > 180 ? Math.round(num) : Math.round(num * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${secs}s`;
};

const KpiCards = ({
  liveOccupancy = 0,
  totalFootfall = 0,
  avgDwellTime = 0,
  activeAlerts = 0,
}) => {
  const cards = [
    {
      title: 'Live Occupancy',
      value: Number(liveOccupancy || 0).toLocaleString(),
      subtitle: 'Current visitors inside',
      icon: Users,
      iconBg: 'bg-indigo-50 text-indigo-600',
      badge: 'LIVE',
      badgeStyle: 'bg-emerald-50 text-emerald-700',
    },
    {
      title: 'Total Footfall',
      value: Number(totalFootfall || 0).toLocaleString(),
      subtitle: 'Total entries in range',
      icon: Footprints,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Avg. Dwell Time',
      value: formatDwellTime(avgDwellTime),
      subtitle: 'Average visitor stay',
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Active Alerts',
      value: Number(activeAlerts || 0).toLocaleString(),
      subtitle: 'Threshold & crowd warnings',
      icon: AlertTriangle,
      iconBg: activeAlerts > 0 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.title}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {card.value}
                </p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-500">{card.subtitle}</span>
              {card.badge && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${card.badgeStyle}`}>
                  {card.badge}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KpiCards;
