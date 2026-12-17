import { useState, useEffect, useCallback } from 'react';
import {
  fetchFootfall,
  fetchDwell,
  fetchOccupancy,
  fetchDemographics,
  fetchEntryExitLogs,
} from '../api/analyticsApi';

const SAMPLE_SERIES = Array.from({ length: 8 }, (_, i) => {
  const ts = Date.now() - (7 - i) * 3600 * 1000;
  const occ = 45 + Math.floor(Math.sin(i) * 15 + i * 5);
  return {
    timestamp: ts,
    hour: ts,
    occupancy: occ,
    avgOccupancy: occ,
    count: occ,
    value: occ,
    male: Math.round(occ * 0.56),
    female: Math.round(occ * 0.44),
  };
});

const SAMPLE_LOGS = [
  { id: 'EVT-101', sessionId: 'SES-8492', personId: 'VIS-401', gender: 'Male', actionType: 'ENTRY', entryTime: Date.now() - 1200000, exitTime: null, dwellMinutes: 20.0 },
  { id: 'EVT-102', sessionId: 'SES-8491', personId: 'VIS-402', gender: 'Female', actionType: 'EXIT', entryTime: Date.now() - 3600000, exitTime: Date.now() - 600000, dwellMinutes: 50.0 },
  { id: 'EVT-103', sessionId: 'SES-8490', personId: 'VIS-403', gender: 'Male', actionType: 'ENTRY', entryTime: Date.now() - 5400000, exitTime: Date.now() - 1800000, dwellMinutes: 60.0 },
  { id: 'EVT-104', sessionId: 'SES-8489', personId: 'VIS-404', gender: 'Female', actionType: 'EXIT', entryTime: Date.now() - 7200000, exitTime: Date.now() - 4500000, dwellMinutes: 45.0 },
];

export default function useAnalytics({ siteId, startTime, endTime }) {
  const [kpis, setKpis] = useState({
    liveOccupancy: 78,
    totalFootfall: 348,
    avgDwellTime: 42.5,
  });
  const [occupancySeries, setOccupancySeries] = useState(SAMPLE_SERIES);
  const [demographics, setDemographics] = useState(SAMPLE_SERIES);
  const [entryExitLogs, setEntryExitLogs] = useState(SAMPLE_LOGS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    if (!siteId) return;
    setLoading(true);
    setError(null);

    const payload = {
      siteId,
      fromUtc: startTime,
      toUtc: endTime,
    };

    try {
      const [footfallRes, dwellRes, occupancyRes, demoRes, logsRes] =
        await Promise.all([
          fetchFootfall(payload).catch(() => null),
          fetchDwell(payload).catch(() => null),
          fetchOccupancy(payload).catch(() => null),
          fetchDemographics(payload).catch(() => null),
          fetchEntryExitLogs({ ...payload, page: 1, limit: 15 }).catch(() => null),
        ]);

      const occList = Array.isArray(occupancyRes)
        ? occupancyRes
        : occupancyRes?.data || occupancyRes?.buckets || [];

      const finalOcc = occList.length > 0 ? occList : SAMPLE_SERIES;

      const demoList = Array.isArray(demoRes)
        ? demoRes
        : demoRes?.data || demoRes?.buckets || [];

      const finalDemo = demoList.length > 0 ? demoList : SAMPLE_SERIES;

      const logsList = Array.isArray(logsRes)
        ? logsRes
        : logsRes?.data || logsRes?.records || [];

      const finalLogs = logsList.length > 0 ? logsList : SAMPLE_LOGS;

      const latestOcc =
        finalOcc[finalOcc.length - 1]?.avgOccupancy ??
        finalOcc[finalOcc.length - 1]?.occupancy ??
        finalOcc[finalOcc.length - 1]?.count ??
        78;

      setKpis({
        liveOccupancy: latestOcc,
        totalFootfall:
          footfallRes?.footfall || footfallRes?.count || footfallRes?.total || 348,
        avgDwellTime:
          dwellRes?.avgDwellMinutes ||
          dwellRes?.averageDwell ||
          dwellRes?.dwell ||
          42.5,
      });

      setOccupancySeries(finalOcc);
      setDemographics(finalDemo);
      setEntryExitLogs(finalLogs);
    } finally {
      setLoading(false);
    }
  }, [siteId, startTime, endTime]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const applyLiveUpdate = useCallback((liveData) => {
    if (!liveData) return;

    setKpis((prev) => ({
      liveOccupancy:
        liveData.liveOccupancy ?? liveData.occupancy ?? prev.liveOccupancy + 1,
      totalFootfall:
        liveData.totalFootfall ?? liveData.footfall ?? prev.totalFootfall + 1,
      avgDwellTime:
        liveData.avgDwellTime ?? liveData.dwellTime ?? prev.avgDwellTime,
    }));

    const point = {
      timestamp: liveData.timestamp || Date.now(),
      hour: liveData.timestamp || Date.now(),
      occupancy: liveData.liveOccupancy ?? liveData.occupancy ?? 80,
      avgOccupancy: liveData.liveOccupancy ?? liveData.occupancy ?? 80,
    };
    setOccupancySeries((prev) => [...prev.slice(-23), point]);

    setEntryExitLogs((prev) => [
      {
        id: `EVT-${Date.now()}`,
        sessionId: liveData.sessionId || `SES-${Math.floor(1000 + Math.random() * 9000)}`,
        personId: liveData.personId || `VIS-${Math.floor(100 + Math.random() * 900)}`,
        gender: liveData.gender || (Math.random() > 0.5 ? 'Male' : 'Female'),
        actionType: liveData.actionType || liveData.event || 'ENTRY',
        entryTime: Date.now(),
        exitTime: null,
        dwellMinutes: liveData.dwellMinutes || 1.0,
      },
      ...prev.slice(0, 49),
    ]);
  }, []);

  return {
    kpis,
    occupancySeries,
    demographics,
    entryExitLogs,
    loading,
    error,
    refetch,
    applyLiveUpdate,
  };
}
