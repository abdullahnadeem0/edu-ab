import React, { useState } from 'react';
import { FolderLock, FileText, CheckCircle2, Clock, Download, Upload, Search } from 'lucide-react';

export const DocumentsView: React.FC = () => {
  const [docs, setDocs] = useState([
    {
      id: 'DOC-101',
      title: 'Passports & National ID Scans',
      student: 'Zainab Fatima',
      category: 'Identity',
      status: 'Verified',
      uploadedAt: 'Today, 06:30 AM',
      size: '4.2 MB',
    },
    {
      id: 'DOC-102',
      title: 'Undergraduate Transcripts & Degree Certificate',
      student: 'Hamza Siddiqui',
      category: 'Academic',
      status: 'Verified',
      uploadedAt: 'Yesterday',
      size: '8.1 MB',
    },
    {
      id: 'DOC-103',
      title: 'IELTS Academic Test Report Form (Band 8.0)',
      student: 'Kareem Al-Mansoor',
      category: 'Language',
      status: 'Pending Audit',
      uploadedAt: '2 days ago',
      size: '1.4 MB',
    },
    {
      id: 'DOC-104',
      title: 'Financial Affidavit & Bank Statement ($45,000)',
      student: 'Amina Nur',
      category: 'Financial',
      status: 'Verified',
      uploadedAt: '3 days ago',
      size: '3.6 MB',
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Document Repository & Compliance
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Audit academic transcripts, embassy visa letters, and identity credentials
          </p>
        </div>
        <button
          onClick={() => alert('Batch Upload Documents Modal')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Document</span>
        </button>
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold text-[11px] border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Document Title</th>
                <th className="py-3.5 px-4">Student Owner</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">File Size</th>
                <th className="py-3.5 px-4 text-center">Audit Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {docs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block">
                          {doc.title}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {doc.id} • {doc.uploadedAt}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                    {doc.student}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{doc.size}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        doc.status === 'Verified'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {doc.status === 'Verified' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => alert(`Downloading verified document ${doc.title}`)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
