import React, { useState } from 'react';
import { Calendar, Download, RefreshCw, Filter, Sparkles } from 'lucide-react';

interface DashboardHeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
  onExport: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onRefresh,
  isRefreshing,
  onExport,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'30days' | 'quarter' | 'ytd'>('30days');

  // Format current date nicely
  const currentDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Good Morning, Admin
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 font-normal">
          Here's what's happening with your scholarship management system today.
        </p>
      </div>

      {/* Date & Action Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Date Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-xs">
          <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>{currentDate}</span>
        </div>

        {/* Period Selector */}
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1 border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold">
          <button
            onClick={() => setSelectedPeriod('30days')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedPeriod === '30days'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            30 Days
          </button>
          <button
            onClick={() => setSelectedPeriod('quarter')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedPeriod === 'quarter'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            This Quarter
          </button>
          <button
            onClick={() => setSelectedPeriod('ytd')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedPeriod === 'ytd'
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            YTD
          </button>
        </div>

        {/* Refresh Button */}
        <button
          id="btn-dashboard-refresh"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-xs transition-colors"
          title="Refresh metrics"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
        </button>

        {/* Export Button */}
        <button
          id="btn-dashboard-export"
          onClick={onExport}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold shadow-sm shadow-blue-500/20 transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Summary</span>
        </button>
      </div>
    </div>
  );
};
