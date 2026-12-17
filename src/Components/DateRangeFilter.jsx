import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

const PRESETS = [
  { id: 'today', label: 'Today' },
  { id: '24h', label: 'Last 24h' },
  { id: '7d', label: 'Last 7 Days' },
  { id: 'custom', label: 'Custom' },
];

const toLocalInputString = (epochMs) => {
  const date = new Date(epochMs);
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
};

const DateRangeFilter = ({ startTime, endTime, onChange }) => {
  const [activePreset, setActivePreset] = useState('today');

  const handlePresetClick = (presetId) => {
    setActivePreset(presetId);
    const now = Date.now();

    if (presetId === 'today') {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      onChange({ startTime: startOfDay.getTime(), endTime: now });
    } else if (presetId === '24h') {
      onChange({ startTime: now - 24 * 60 * 60 * 1000, endTime: now });
    } else if (presetId === '7d') {
      onChange({ startTime: now - 7 * 24 * 60 * 60 * 1000, endTime: now });
    }
  };

  const handleCustomDateChange = (field, value) => {
    if (!value) return;
    const parsedMs = new Date(value).getTime();
    if (Number.isNaN(parsedMs)) return;

    setActivePreset('custom');
    onChange({
      startTime: field === 'start' ? parsedMs : startTime,
      endTime: field === 'end' ? parsedMs : endTime,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
      <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-500">
        <Clock className="h-4 w-4 text-indigo-600" />
        <span>Range:</span>
      </div>

      {/* Quick Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handlePresetClick(preset.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              activePreset === preset.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Custom Date-Time Pickers */}
      {activePreset === 'custom' && (
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-2">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <input
              type="datetime-local"
              aria-label="Start date and time"
              value={startTime ? toLocalInputString(startTime) : ''}
              onChange={(e) => handleCustomDateChange('start', e.target.value)}
              className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <span className="text-xs text-slate-400">to</span>
          <input
            type="datetime-local"
            aria-label="End date and time"
            value={endTime ? toLocalInputString(endTime) : ''}
            onChange={(e) => handleCustomDateChange('end', e.target.value)}
            className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      )}
    </div>
  );
};

export default DateRangeFilter;
