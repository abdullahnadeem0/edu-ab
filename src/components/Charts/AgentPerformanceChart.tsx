import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TOP_AGENTS_PERFORMANCE } from '../../mockData';
import { Award, UserCheck, TrendingUp } from 'lucide-react';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-xl text-xs">
        <p className="font-bold text-slate-900 dark:text-white mb-1">
          {data.name}
        </p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
          {data.agency}
        </p>
        <div className="space-y-1">
          <div className="flex justify-between gap-4">
            <span className="text-slate-600 dark:text-slate-400">Total Submissions:</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">
              {data.students} students
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-600 dark:text-slate-400">Scholarships Won:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {data.approved} ({data.rate}% rate)
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const AgentPerformanceChart: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
              Top Agent Submission Leaders
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              By Volume
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Ranked by total students successfully registered in system
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={TOP_AGENTS_PERFORMANCE}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#94a3b8"
              strokeOpacity={0.2}
            />
            <XAxis
              type="number"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#334155', fontSize: 12, fontWeight: 500 }}
              width={100}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="students"
              name="Students Submitted"
              radius={[0, 8, 8, 0]}
              animationDuration={1200}
            >
              {TOP_AGENTS_PERFORMANCE.map((entry, index) => {
                const colors = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];
                return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top 3 Summary Pills */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span className="text-slate-600 dark:text-slate-400">#1 Top Performer:</span>
          <span className="font-bold text-slate-900 dark:text-white">
            Muhammad Ali (120 students)
          </span>
        </div>
        <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Avg 62.4% Approval</span>
        </div>
      </div>
    </div>
  );
};
