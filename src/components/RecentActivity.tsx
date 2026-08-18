import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  UserPlus,
  UserCheck,
  Award,
  FileText,
  FileCheck,
  Filter,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { RECENT_ACTIVITIES } from '../mockData';
import { ActivityItem } from '../types';

export const RecentActivity: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'agent' | 'scholarship' | 'visa' | 'document'>('all');

  const filteredActivities = RECENT_ACTIVITIES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const getActivityIcon = (category: string) => {
    switch (category) {
      case 'agent':
        return <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'scholarship':
        return <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'document':
        return <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'visa':
        return <FileCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
              Recent Activity
            </h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <span className="text-xs font-semibold text-slate-400">Live Feed</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Real-time logs of agent submissions, admissions, and visa status changes
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {[
            { id: 'all', label: 'All Events' },
            { id: 'agent', label: 'Agents' },
            { id: 'scholarship', label: 'Scholarships' },
            { id: 'visa', label: 'Visa' },
            { id: 'document', label: 'Docs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      <div className="relative pl-6 space-y-4 my-2 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {filteredActivities.map((act) => (
          <motion.div
            key={act.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="relative group"
          >
            {/* Timeline node icon */}
            <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center group-hover:border-blue-500 transition-colors">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-all">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {act.title}
                </h4>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 whitespace-nowrap">
                  {act.time}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {act.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 text-center">
        <button
          onClick={() => alert('Opening Full Audit Logs...')}
          className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
        >
          <span>View All System Activity Logs</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
