import React, { useState } from 'react';
import { Award, Plus, Calendar, Globe, Users, CheckCircle2, Search } from 'lucide-react';
import { Scholarship } from '../../types';
import { SCHOLARSHIPS_DATA } from '../../mockData';

interface ScholarshipsViewProps {
  onAddScholarship: () => void;
}

export const ScholarshipsView: React.FC<ScholarshipsViewProps> = ({ onAddScholarship }) => {
  const [scholarships, setScholarships] = useState<Scholarship[]>(SCHOLARSHIPS_DATA);
  const [search, setSearch] = useState('');

  const filtered = scholarships.filter(
    (sc) =>
      sc.title.toLowerCase().includes(search.toLowerCase()) ||
      sc.country.toLowerCase().includes(search.toLowerCase()) ||
      sc.organization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Scholarship Schemes & Grants
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active funding programs, seat quotas, and global academic opportunities
          </p>
        </div>
        <button
          onClick={onAddScholarship}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Scholarship</span>
        </button>
      </div>

      {/* Grid of Scholarship Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((sch) => {
          const fillPercentage = Math.round((sch.allocatedSeats / sch.totalSeats) * 100);

          return (
            <div
              key={sch.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      {sch.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">
                      {sch.title}
                    </h3>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      sch.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {sch.status}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  Sponsor: <span className="font-semibold text-slate-700 dark:text-slate-300">{sch.organization}</span>
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-[10px] text-slate-400 block">Coverage</span>
                    <span className="font-bold text-slate-900 dark:text-white truncate block">
                      {sch.amount}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-[10px] text-slate-400 block">Target Region</span>
                    <span className="font-bold text-slate-900 dark:text-white truncate block">
                      {sch.country}
                    </span>
                  </div>
                </div>

                {/* Quota Progress Bar */}
                <div className="space-y-1 mb-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      Seats Allocated ({sch.allocatedSeats} / {sch.totalSeats})
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {fillPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        fillPercentage > 90 ? 'bg-amber-500' : 'bg-blue-600'
                      }`}
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Deadline: {sch.deadline}
                </span>
                <button
                  onClick={() => alert(`Reviewing application files for ${sch.title}`)}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-100 text-xs"
                >
                  View Applicants
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
