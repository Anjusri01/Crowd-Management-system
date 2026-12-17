import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { Users } from 'lucide-react';

const COLORS = ['#4f46e5', '#ec4899', '#10b981', '#f59e0b'];

const DemographicChart = ({ data }) => {
  const chartData = React.useMemo(() => {
    if (!data) return [];

    if (Array.isArray(data)) {
      if (data.length === 0) return [];

      // Case 1: Array of hourly buckets [{ male: 30, female: 20 }, ...]
      const hasGenderKeys = data.some(
        (item) => item && (item.male !== undefined || item.female !== undefined)
      );

      if (hasGenderKeys) {
        const totals = data.reduce(
          (acc, item) => {
            acc.Male += Number(item.male ?? item.maleCount ?? 0);
            acc.Female += Number(item.female ?? item.femaleCount ?? 0);
            return acc;
          },
          { Male: 0, Female: 0 }
        );

        return Object.entries(totals)
          .filter(([, val]) => val > 0)
          .map(([name, value]) => ({ name, value }));
      }

      // Case 2: Array of labeled slices [{ name: 'Male', value: 60 }, ...]
      return data
        .map((item, idx) => ({
          name: item.name || item.gender || item.label || `Group ${idx + 1}`,
          value: Number(item.value ?? item.count ?? item.percentage ?? 0),
        }))
        .filter((item) => item.value > 0);
    }

    // Case 3: Single object { male: 60, female: 40 }
    if (typeof data === 'object') {
      return Object.entries(data)
        .filter(([, val]) => typeof val === 'number' && val > 0)
        .map(([key, val]) => ({
          name: key.charAt(0).toUpperCase() + key.slice(1),
          value: val,
        }));
    }

    return [];
  }, [data]);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Demographics Breakdown
          </h3>
          <p className="text-xs text-slate-500">
            Visitor gender distribution
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Users className="h-4 w-4" />
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center text-sm text-slate-400">
          No demographic data available for this range.
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between">
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.name}-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => {
                    const pct = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                    return [`${value.toLocaleString()} (${pct}%)`, 'Visitors'];
                  }}
                  contentStyle={{
                    borderRadius: '0.5rem',
                    borderColor: '#e2e8f0',
                    fontSize: '0.75rem',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={32}
                  iconType="circle"
                  wrapperStyle={{ fontSize: '0.75rem' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Pills */}
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
            {chartData.map((item, idx) => {
              const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : 0;
              return (
                <div
                  key={`pill-${item.name}-${idx}`}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
                >
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                    {item.name}
                  </span>
                  <span className="font-semibold text-slate-900">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DemographicChart;
