import React from 'react';
import { BarChart3, Download, FileSpreadsheet, FileText, Calendar, Sparkles } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const reports = [
    {
      title: 'Quarterly Scholarship Allocation Report Q3-2024',
      description: 'Comprehensive breakdown of approved funds, partner university distribution, and average grant value.',
      format: 'PDF (2.8 MB)',
      date: 'Generated Aug 15, 2024',
    },
    {
      title: 'Agent Performance & Commission Payout Matrix',
      description: 'Tabular overview of submissions per agency, conversion ratios, and recruitment milestone fees.',
      format: 'XLSX (1.4 MB)',
      date: 'Generated Aug 10, 2024',
    },
    {
      title: 'Global Visa Embassy Issuance & Refusal Analytics',
      description: 'Success rate by country jurisdiction, biometric turnaround times, and embassy interview trends.',
      format: 'CSV (850 KB)',
      date: 'Generated Aug 01, 2024',
    },
    {
      title: 'Annual Education Diversity & Country Representation Audit',
      description: 'Applicant geographic distribution and academic excellence percentiles.',
      format: 'PDF (4.2 MB)',
      date: 'Generated Jul 28, 2024',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            System Reports & Analytics Exports
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Download audited reports, agent settlement ledgers, and scholarship intake metrics
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((rep, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-500 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {rep.format}
                </span>
                <span className="text-[11px] text-slate-400">{rep.date}</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                {rep.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                {rep.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                Audited Dataset
              </span>
              <button
                onClick={() => alert(`Downloading report: ${rep.title}`)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
