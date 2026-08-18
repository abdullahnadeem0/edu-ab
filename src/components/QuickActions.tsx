import React from 'react';
import { motion } from 'motion/react';
import {
  UserPlus,
  GraduationCap,
  Award,
  FileText,
  Building2,
  FileCheck,
  Download,
  Send,
  Zap,
} from 'lucide-react';

interface QuickActionsProps {
  onAddAgent: () => void;
  onAddStudent: () => void;
  onNewScholarship: () => void;
  onViewApplications: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onAddAgent,
  onAddStudent,
  onNewScholarship,
  onViewApplications,
}) => {
  const actions = [
    {
      id: 'add-agent',
      label: 'Add Agent',
      description: 'Register partner agency',
      icon: UserPlus,
      color: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20',
      onClick: onAddAgent,
    },
    {
      id: 'add-student',
      label: 'Add Student',
      description: 'Submit applicant profile',
      icon: GraduationCap,
      color: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20',
      onClick: onAddStudent,
    },
    {
      id: 'new-scholarship',
      label: 'New Scholarship',
      description: 'Publish grant criteria',
      icon: Award,
      color: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20',
      onClick: onNewScholarship,
    },
    {
      id: 'view-applications',
      label: 'View Applications',
      description: 'Review submission queue',
      icon: FileText,
      color: 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-cyan-500/20',
      onClick: onViewApplications,
    },
  ];

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">
              Quick Administrative Actions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              One-click shortcuts for primary operational workflows
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <motion.button
              key={act.id}
              onClick={act.onClick}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-start gap-3.5 p-4 rounded-xl shadow-xs transition-all text-left group ${act.color}`}
            >
              <div className="p-2.5 rounded-lg bg-white/15 flex-shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm leading-tight mb-0.5">
                  {act.label}
                </h4>
                <p className="text-xs opacity-85 leading-snug">
                  {act.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
