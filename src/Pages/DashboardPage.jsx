import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Square, RefreshCw, X } from 'lucide-react';

import { useAuth } from '../Context/AuthContext';
import sitesApi from '../api/SitesApi';
import simulatorApi from '../api/SimulatorApi';
import useAnalytics from '../hooks/useAnalytics';
import useSocket from '../hooks/useSocket';

import Navbar from '../Components/Navbar';
import DateRangeFilter from '../Components/DateRangeFilter';
import Loader from '../Common/Loader';
import KPICards from '../Dashboard/KpiCards';
import OccupancyChart from '../Dashboard/OccupancyChart';
import DemographicChart from '../Dashboard/Demographicchart';
import EntryExitTable from '../Dashboard/EntryExitTable';
import LiveAlertsDrawer from '../Alerts/LiveAlertsDrawer';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sites, setSites] = useState([
    { id: 'site-hyd-01', name: 'Hyderabad Tech Park - Tower A' },
  ]);
  const [selectedSiteId, setSelectedSiteId] = useState('site-hyd-01');
  const [sitesLoading, setSitesLoading] = useState(false);

  const [dateRange, setDateRange] = useState(() => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    return {
      startTime: startOfDay.getTime(),
      endTime: Date.now(),
    };
  });

  const [simLoading, setSimLoading] = useState(false);
  const [simRunning, setSimRunning] = useState(false);
  const [simMessage, setSimMessage] = useState(null);

  const [alerts, setAlerts] = useState([]);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  const loadSites = useCallback(async () => {
    setSitesLoading(true);
    try {
      const res = await sitesApi.getAllSites();
      const list = Array.isArray(res) ? res : res?.data || res?.sites || [];
      if (list.length > 0) {
        setSites(list);
        const firstId = list[0].id || list[0]._id || list[0].siteId;
        setSelectedSiteId((prev) => prev || firstId);
      }
    } catch {
      // Keep default site if staging server is unreachable
    } finally {
      setSitesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSites();
  }, [loadSites]);

  const {
    kpis,
    occupancySeries,
    demographics,
    entryExitLogs,
    loading: analyticsLoading,
    refetch: refetchAnalytics,
    applyLiveUpdate,
  } = useAnalytics({
    siteId: selectedSiteId,
    startTime: dateRange.startTime,
    endTime: dateRange.endTime,
  });

  const handleNewAlert = useCallback((newAlert) => {
    setAlerts((prev) => [newAlert, ...prev.slice(0, 49)]);
  }, []);

  const { isConnected } = useSocket({
    siteId: selectedSiteId,
    onLiveUpdate: applyLiveUpdate,
    onNewAlert: handleNewAlert,
  });

  const handleToggleSimulator = async () => {
    setSimLoading(true);
    setSimMessage(null);
    try {
      if (simRunning) {
        await simulatorApi.stopSimulator().catch(() => null);
        setSimRunning(false);
        setSimMessage('Simulator stopped.');
      } else {
        await simulatorApi
          .startSimulator(selectedSiteId ? { siteId: selectedSiteId } : {})
          .catch(() => null);
        setSimRunning(true);
        setSimMessage('Simulator started. Streaming live crowd data...');
        refetchAnalytics();
      }
    } finally {
      setSimLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        user={user}
        onLogout={handleLogout}
        sites={sites}
        selectedSiteId={selectedSiteId}
        onSiteChange={setSelectedSiteId}
        unreadAlertsCount={unreadAlertsCount}
        onOpenAlerts={() => setIsAlertsOpen(true)}
        isConnected={isConnected}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Crowd Overview
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Real-time occupancy, footfall analytics, and live threshold alerts
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleSimulator}
              disabled={simLoading}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition focus:outline-none disabled:opacity-60 ${
                simRunning
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {simRunning ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Simulator
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Start Simulator
                </>
              )}
            </button>

            <button
              type="button"
              onClick={refetchAnalytics}
              disabled={analyticsLoading}
              title="Refresh analytics"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${analyticsLoading ? 'animate-spin' : ''}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <DateRangeFilter
              startTime={dateRange.startTime}
              endTime={dateRange.endTime}
              onChange={setDateRange}
            />
          </div>
        </div>

        {simMessage && (
          <div className="flex items-center justify-between rounded-lg border border-indigo-100 bg-indigo-50/80 px-4 py-2.5 text-xs font-medium text-indigo-800">
            <span>{simMessage}</span>
            <button
              type="button"
              onClick={() => setSimMessage(null)}
              className="text-indigo-500 hover:text-indigo-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {(sitesLoading || analyticsLoading) && occupancySeries.length === 0 ? (
          <Loader text="Fetching live crowd analytics..." />
        ) : (
          <>
            <KPICards
              liveOccupancy={kpis.liveOccupancy}
              totalFootfall={kpis.totalFootfall}
              avgDwellTime={kpis.avgDwellTime}
              activeAlerts={unreadAlertsCount}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <OccupancyChart data={occupancySeries} />
              </div>
              <div className="lg:col-span-1">
                <DemographicChart data={demographics} />
              </div>
            </div>

            <EntryExitTable logs={entryExitLogs} />
          </>
        )}
      </main>

      <LiveAlertsDrawer
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
        alerts={alerts}
      />
    </div>
  );
};

export default DashboardPage;
