import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { STUDENT_STATUS_DATA } from '../../mockData';
import { Users, Info } from 'lucide-react';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-xl text-xs">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: data.color }}
          />
          <span className="font-bold text-slate-900 dark:text-white">
            {data.name}
          </span>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-white">{data.value.toLocaleString()}</span> students ({data.percentage}%)
        </p>
      </div>
    );
  }
  return null;
};

export const StudentStatusChart: React.FC = () => {
  const totalStudents = 2840;

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
            Student Status Distribution
          </h3>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            2,840 Total
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Current lifecycle stage of all registered applicants
        </p>
      </div>

      {/* Donut Chart with Center Text */}
      <div className="relative w-full h-56 my-2 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={STUDENT_STATUS_DATA}
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={88}
              paddingAngle={4}
              dataKey="value"
              animationBegin={100}
              animationDuration={1000}
            >
              {STUDENT_STATUS_DATA.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="transparent"
                  className="hover:opacity-85 transition-opacity cursor-pointer"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white leading-none">
            2,840
          </span>
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-1">
            Total Pipeline
          </span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        {STUDENT_STATUS_DATA.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between text-xs py-1 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="text-slate-400 dark:text-slate-500 font-normal">
                {item.value.toLocaleString()}
              </span>
              <span className="text-slate-900 dark:text-white w-9 text-right">
                {item.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
