import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  UserCheck,
  Clock,
  GraduationCap,
  Award,
  FileCheck,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from 'lucide-react';
import { StatMetric } from '../types';
import { STATS_METRICS } from '../mockData';

// Custom Animated Number Counter component
const AnimatedNumber: React.FC<{ value: number; duration?: number }> = ({
  value,
  duration = 1.2,
}) => {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = 0;
    const endValue = value;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      // Easing function (easeOutQuad)
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(startValue + (endValue - startValue) * easeProgress);
      setDisplayCount(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayCount(endValue);
      }
    };

    const animFrame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animFrame);
  }, [value, duration]);

  return <span>{displayCount.toLocaleString()}</span>;
};

export const StatsCards: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'UserCheck':
        return <UserCheck className="w-5 h-5" />;
      case 'Clock':
        return <Clock className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      case 'FileCheck':
        return <FileCheck className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
    >
      {STATS_METRICS.map((stat) => (
        <motion.div
          key={stat.id}
          variants={itemVariants}
          whileHover={{ y: -3, transition: { duration: 0.2 } }}
          className="relative bg-white dark:bg-[#0f172a] rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 flex flex-col justify-between group"
        >
          {/* Top row: Title and Icon */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-tight">
              {stat.title}
            </span>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border ${stat.bgLight} ${stat.accentColor} transition-transform group-hover:scale-110 duration-200`}
            >
              {getIcon(stat.iconName)}
            </div>
          </div>

          {/* Value display */}
          <div className="mt-1 mb-3">
            <div className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              <AnimatedNumber value={stat.value} />
            </div>
          </div>

          {/* Footer: Trend and comparison text */}
          <div className="flex items-center gap-1.5 text-xs">
            <div
              className={`flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded-md ${
                stat.changeType === 'increase'
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                  : stat.changeType === 'decrease'
                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'
                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              <span>{stat.change}</span>
            </div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
              {stat.comparison}
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
