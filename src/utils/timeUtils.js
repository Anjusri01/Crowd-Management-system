/**
 * Normalizes a timestamp (seconds, milliseconds, or ISO string) into epoch milliseconds.
 */
export const normalizeEpochMs = (ts) => {
  if (!ts) return null;
  if (typeof ts === 'number') {
    return ts < 1e12 ? ts * 1000 : ts;
  }
  const parsed = new Date(ts).getTime();
  return Number.isNaN(parsed) ? null : parsed;
};

/**
 * Returns { startTime, endTime } in UTC epoch milliseconds for quick presets.
 */
export const getPresetRangeMs = (preset = 'today') => {
  const now = Date.now();

  if (preset === '24h') {
    return { startTime: now - 24 * 60 * 60 * 1000, endTime: now };
  }

  if (preset === '7d') {
    return { startTime: now - 7 * 24 * 60 * 60 * 1000, endTime: now };
  }

  // Default: 'today' (00:00:00.000 local time -> now)
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  return { startTime: startOfDay.getTime(), endTime: now };
};

/**
 * Formats an epoch timestamp into a short HH:MM string for chart axes.
 */
export const formatChartTime = (ts) => {
  const ms = normalizeEpochMs(ts);
  if (!ms) return '';
  return new Date(ms).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formats an epoch timestamp into a readable date + time string for tables and alerts.
 */
export const formatFullDateTime = (ts) => {
  const ms = normalizeEpochMs(ts);
  if (!ms) return '—';
  return new Date(ms).toLocaleString([], {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/**
 * Formats dwell duration (seconds or minutes) into "Xm Ys".
 */
export const formatDwellDuration = (dwell) => {
  if (dwell === null || dwell === undefined || Number.isNaN(Number(dwell))) {
    return '0m 0s';
  }
  const num = Number(dwell);
  const totalSeconds = num > 180 ? Math.round(num) : Math.round(num * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${secs}s`;
};
