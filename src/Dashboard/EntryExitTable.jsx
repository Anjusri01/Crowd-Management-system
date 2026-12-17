import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight, ListFilter } from 'lucide-react';

const formatTimestamp = (ts) => {
  if (!ts) return '—';
  const date = new Date(typeof ts === 'number' && ts < 1e12 ? ts * 1000 : ts);
  if (Number.isNaN(date.getTime())) return String(ts);
  return date.toLocaleString([], {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

const EntryExitTable = ({ logs = [], pageSize = 8 }) => {
  const [page, setPage] = useState(1);

  const safeLogs = Array.isArray(logs) ? logs : [];
  const totalPages = Math.max(1, Math.ceil(safeLogs.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const startIdx = (currentPage - 1) * pageSize;
  const visibleLogs = safeLogs.slice(startIdx, startIdx + pageSize);

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Recent Entry &amp; Exit Activity
          </h3>
          <p className="text-xs text-slate-500">
            Real-time and historical gate movement logs
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <ListFilter className="h-4 w-4 text-slate-400" />
          <span>{safeLogs.length} events</span>
        </div>
      </div>

      {/* Table Content */}
      {visibleLogs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center text-sm text-slate-400">
          No entry or exit records found for the selected time range.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Visitor / ID</th>
                <th className="px-5 py-3">Event</th>
                <th className="px-5 py-3">Zone / Gate</th>
                <th className="px-5 py-3">Gender</th>
                <th className="px-5 py-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleLogs.map((row, idx) => {
                const id = row.id || row._id || row.visitorId || row.personId || `#${startIdx + idx + 1}`;
                const rawType = String(row.type || row.event || row.direction || row.action || 'entry').toLowerCase();
                const isExit = rawType.includes('exit') || rawType.includes('out');
                const zone = row.zone || row.zoneName || row.gate || row.cameraName || 'Main Gate';
                const gender = row.gender || row.demographic || '—';
                const timestamp = row.timestamp || row.time || row.createdAt || row.entryTime || row.exitTime;

                return (
                  <tr
                    key={`${id}-${idx}`}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="whitespace-nowrap px-5 py-3 font-mono text-xs font-medium text-slate-700">
                      {String(id).slice(0, 16)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3">
                      {isExit ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                          Exit
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          <ArrowDownLeft className="h-3.5 w-3.5" />
                          Entry
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-xs font-medium text-slate-700">
                      {zone}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-xs capitalize text-slate-600">
                      {gender}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-right text-xs text-slate-500">
                      {formatTimestamp(timestamp)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-600">
          <span>
            Page <strong className="font-semibold">{currentPage}</strong> of{' '}
            <strong className="font-semibold">{totalPages}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 font-medium transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EntryExitTable;
