import React from 'react';
import { Bell, LogOut, MapPin, Radio, Users } from 'lucide-react';

const Navbar = ({
  user,
  onLogout,
  sites = [],
  selectedSiteId,
  onSiteChange,
  unreadAlertsCount = 0,
  onOpenAlerts,
  isConnected = false,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand & Socket Connection Status */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                Kloudspot
              </span>
              <span className="hidden rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 sm:inline-block">
                Crowd Analytics
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Radio
                className={`h-3 w-3 ${
                  isConnected ? 'animate-pulse text-emerald-500' : 'text-slate-400'
                }`}
              />
              <span>{isConnected ? 'Live Stream Active' : 'Connecting...'}</span>
            </div>
          </div>
        </div>

        {/* Right: Site Selector, Alerts Trigger & User Logout */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Site Dropdown */}
          {sites.length > 0 && (
            <div className="relative flex items-center">
              <MapPin className="pointer-events-none absolute left-2.5 h-4 w-4 text-slate-400" />
              <select
                aria-label="Select site"
                value={selectedSiteId || ''}
                onChange={(e) => onSiteChange && onSiteChange(e.target.value)}
                className="h-9 rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-8 text-xs font-medium text-slate-700 transition hover:bg-slate-100 focus:border-indigo-500 focus:bg-white focus:outline-none sm:text-sm"
              >
                {sites.map((site) => {
                  const id = site.id || site._id || site.siteId;
                  const name = site.name || site.siteName || `Site ${id}`;
                  return (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* Real-time Alerts Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenAlerts}
            aria-label="Open live alerts"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Bell className="h-4 w-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white shadow-xs">
                {unreadAlertsCount > 99 ? '99+' : unreadAlertsCount}
              </span>
            )}
          </button>

          {/* User Info & Logout */}
          <div className="flex items-center gap-2 border-l border-slate-200 pl-2.5 sm:pl-4">
            <span className="hidden max-w-[140px] truncate text-xs font-medium text-slate-600 md:block">
              {user?.email || user?.name || 'Operator'}
            </span>
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
