import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

const formatAxisTime = (ts) => {
  if (!ts) return '';
  const date = new Date(typeof ts === 'number' && ts < 1e12 ? ts * 1000 : ts);
  if (Number.isNaN(date.getTime())) return String(ts);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatTooltipTime = (ts) => {
  if (!ts) return '';
  const date = new Date(typeof ts === 'number' && ts < 1e12 ? ts * 1000 : ts);
  if (Number.isNaN(date.getTime())) return String(ts);
  return date.toLocaleString([], {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const OccupancyChart = ({ data = [], title = 'Occupancy & Footfall Trend' }) => {
  const chartData = React.useMemo(() => {
    if (!Array.isArray(data)) return [];
    return data.map((item) => {
      const rawTime = item.timestamp || item.time || item.bucket || item.date || item.createdAt;
      const occupancy = Number(
        item.occupancy ?? item.liveOccupancy ?? item.count ?? item.value ?? 0
      );
      const footfall = item.footfall !== undefined ? Number(item.footfall) : undefined;

      return {
        rawTime,
        timeLabel: formatAxisTime(rawTime),
        occupancy,
        ...(footfall !== undefined ? { footfall } : {}),
      };
    });
  }, [data]);

  const hasFootfallSeries = chartData.some((d) => d.footfall !== undefined);

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">
            Real-time and historical crowd density over time
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <TrendingUp className="h-4 w-4" />
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center text-sm text-slate-400">
          No time-series occupancy data available for this range.
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="footfallGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />

              <XAxis
                dataKey="timeLabel"
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
                minTickGap={24}
              />

              <YAxis
                tick={{ fontSize: 11, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />

              <Tooltip
                labelFormatter={(_, payload) => {
                  const point = payload?.[0]?.payload;
                  return point?.rawTime ? formatTooltipTime(point.rawTime) : '';
                }}
                contentStyle={{
                  borderRadius: '0.5rem',
                  borderColor: '#e2e8f0',
                  fontSize: '0.75rem',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
                }}
              />

              <Area
                type="monotone"
                dataKey="occupancy"
                name="Occupancy"
                stroke="#4f46e5"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#occupancyGradient)"
              />

              {hasFootfallSeries && (
                <Area
                  type="monotone"
                  dataKey="footfall"
                  name="Footfall"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#footfallGradient)"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default OccupancyChart;
