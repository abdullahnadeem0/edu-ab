import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { MONTHLY_SCHOLARSHIP_DATA } from '../../mockData';
import { TrendingUp, Layers, CheckCircle2, XCircle } from 'lucide-react';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-xl shadow-slate-900/10 text-xs">
        <p className="font-bold text-slate-900 dark:text-white mb-2 pb-1 border-b border-slate-100 dark:border-slate-800">
          {label} 2024
        </p>
        <div className="space-y-1.5">
          {payload.map((item, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-600 dark:text-slate-400 capitalize">
                  {item.name}:
                </span>
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const ScholarshipChart: React.FC = () => {
  const [activeSeries, setActiveSeries] = useState<{
    applications: boolean;
    approved: boolean;
    rejected: boolean;
  }>({
    applications: true,
    approved: true,
    rejected: true,
  });

  const toggleSeries = (key: 'applications' | 'approved' | 'rejected') => {
    setActiveSeries((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
              Scholarship Applications & Pipeline
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              Jan - Aug 2024
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monthly submission volume vs grant approvals and rejections
          </p>
        </div>

        {/* Interactive Legend / Filter Toggles */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => toggleSeries('applications')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              activeSeries.applications
                ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800 font-semibold'
                : 'text-slate-400 border-slate-200 dark:border-slate-800 opacity-60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>Applications</span>
          </button>

          <button
            onClick={() => toggleSeries('approved')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              activeSeries.approved
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 font-semibold'
                : 'text-slate-400 border-slate-200 dark:border-slate-800 opacity-60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Approved</span>
          </button>

          <button
            onClick={() => toggleSeries('rejected')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
              activeSeries.rejected
                ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800 font-semibold'
                : 'text-slate-400 border-slate-200 dark:border-slate-800 opacity-60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Rejected</span>
          </button>
        </div>
      </div>

      {/* Chart container */}
      <div className="w-full h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={MONTHLY_SCHOLARSHIP_DATA}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorRejected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#94a3b8"
              strokeOpacity={0.2}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={8}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dx={-5}
            />

            <Tooltip content={<CustomTooltip />} />

            {activeSeries.applications && (
              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke="#2563EB"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorApplications)"
              />
            )}

            {activeSeries.approved && (
              <Area
                type="monotone"
                dataKey="approved"
                name="Approved"
                stroke="#10B981"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorApproved)"
              />
            )}

            {activeSeries.rejected && (
              <Area
                type="monotone"
                dataKey="rejected"
                name="Rejected"
                stroke="#F43F5E"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorRejected)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Metrics */}
      <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
            Peak Intake (August)
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            840 Submissions
          </span>
        </div>
        <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
            Average Approval
          </span>
          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            68.4% Ratio
          </span>
        </div>
        <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
            Processing Speed
          </span>
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
            3.8 Days Avg
          </span>
        </div>
      </div>
    </div>
  );
};
