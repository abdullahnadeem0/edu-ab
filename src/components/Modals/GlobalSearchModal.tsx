import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  Users,
  GraduationCap,
  Award,
  Building2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { AGENTS_DATA, STUDENTS_DATA, SCHOLARSHIPS_DATA, UNIVERSITIES_DATA } from '../../mockData';
import { ViewTab } from '../../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (tab: ViewTab) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAgents = AGENTS_DATA.filter(
    (a) =>
      a.name.toLowerCase().includes(query.toLowerCase()) ||
      a.agencyName.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredStudents = STUDENTS_DATA.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.targetUniversity.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredScholarships = SCHOLARSHIPS_DATA.filter(
    (sc) =>
      sc.title.toLowerCase().includes(query.toLowerCase()) ||
      sc.country.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const hasResults =
    filteredAgents.length > 0 ||
    filteredStudents.length > 0 ||
    filteredScholarships.length > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-xl bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10"
        >
          {/* Search Header */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search agents, students, scholarships..."
              className="flex-1 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden"
            />
            <div className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                ESC
              </kbd>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
            {/* Quick Pages */}
            {!query && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Quick System Views
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'All Agents', tab: 'agents-all' as ViewTab, icon: Users },
                    { label: 'Visa Processing', tab: 'students-visa' as ViewTab, icon: GraduationCap },
                    { label: 'Scholarship Grants', tab: 'scholarships-available' as ViewTab, icon: Award },
                    { label: 'Partner Universities', tab: 'universities' as ViewTab, icon: Building2 },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.tab}
                        onClick={() => {
                          onSelectResult(item.tab);
                          onClose();
                        }}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
                      >
                        <Icon className="w-4 h-4 text-blue-500" />
                        <span className="font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Matching Agents */}
            {filteredAgents.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Agents ({filteredAgents.length})
                </span>
                <div className="space-y-1.5">
                  {filteredAgents.map((agent) => (
                    <div
                      key={agent.id}
                      onClick={() => {
                        onSelectResult('agents-all');
                        onClose();
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={agent.avatar}
                          alt={agent.name}
                          className="w-7 h-7 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600">
                            {agent.name} {agent.flag}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {agent.agencyName} • {agent.studentsSubmitted} students
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Students */}
            {filteredStudents.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Students ({filteredStudents.length})
                </span>
                <div className="space-y-1.5">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      onClick={() => {
                        onSelectResult('students-all');
                        onClose();
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600">
                            {student.name}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {student.targetUniversity} • {student.program}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {student.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Scholarships */}
            {filteredScholarships.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Scholarships ({filteredScholarships.length})
                </span>
                <div className="space-y-1.5">
                  {filteredScholarships.map((sch) => (
                    <div
                      key={sch.id}
                      onClick={() => {
                        onSelectResult('scholarships-available');
                        onClose();
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600">
                          <Award className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">
                            {sch.title}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {sch.country} • {sch.amount}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        {sch.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {query && !hasResults && (
              <div className="py-8 text-center text-slate-400">
                <p>No results found for "{query}"</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Try searching for an agent name, university, or program.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
