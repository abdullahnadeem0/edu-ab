import React from 'react';
import { Building2, Globe, Award, Users, BookOpen, ExternalLink, Plus } from 'lucide-react';
import { UNIVERSITIES_DATA } from '../../mockData';

export const UniversitiesView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Partner Universities & Colleges
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Accredited higher education institutions accepting scholarship candidates
          </p>
        </div>
        <button
          onClick={() => alert('Onboard University Partnership modal')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Institution</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {UNIVERSITIES_DATA.map((uni) => (
          <div
            key={uni.id}
            className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-xs">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-xs px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                    {uni.logo}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {uni.ranking}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1">
                {uni.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-4">
                <Globe className="w-3.5 h-3.5" />
                {uni.country}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-[10px] text-slate-400 block">Active Programs</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {uni.activePrograms} Degrees
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-[10px] text-slate-400 block">Enrolled Students</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {uni.enrolledStudents} Scholars
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Partner since {uni.partnerSince}</span>
              <button
                onClick={() => alert(`Opening admissions catalog for ${uni.name}`)}
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
              >
                <span>Programs</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
