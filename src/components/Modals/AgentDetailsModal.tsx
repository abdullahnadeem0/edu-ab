import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  User,
  Building2,
  Mail,
  Phone,
  Globe,
  Award,
  GraduationCap,
  FileCheck,
  CheckCircle2,
  Clock,
  XCircle,
  Star,
  Download,
  Send,
} from 'lucide-react';
import { Agent } from '../../types';

interface AgentDetailsModalProps {
  agent: Agent | null;
  onClose: () => void;
  onUpdateStatus?: (agentId: string, status: 'Approved' | 'Pending' | 'Rejected') => void;
}

export const AgentDetailsModal: React.FC<AgentDetailsModalProps> = ({
  agent,
  onClose,
  onUpdateStatus,
}) => {
  if (!agent) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Top Banner Header */}
          <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white flex-shrink-0">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/30 shadow-lg"
              />
              <div className="text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl font-extrabold">{agent.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-white/20 text-white font-semibold backdrop-blur-xs">
                    {agent.flag}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      agent.status === 'Approved'
                        ? 'bg-emerald-500 text-white'
                        : agent.status === 'Pending'
                        ? 'bg-amber-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>
                <p className="text-blue-100 text-xs font-medium mt-1">
                  {agent.agencyName}
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-3 mt-2 text-xs text-blue-100/90">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>{agent.rating} / 5.0 Rating</span>
                  </span>
                  <span>•</span>
                  <span>Joined {agent.joinedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Stats Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
                  Students Submitted
                </span>
                <span className="text-xl font-black text-blue-600 dark:text-blue-400">
                  {agent.studentsSubmitted}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
                  Scholarships Won
                </span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                  {agent.scholarshipsApproved}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
                  Active Visa Files
                </span>
                <span className="text-xl font-black text-teal-600 dark:text-teal-400">
                  {agent.visaProcessing}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
                  Success Rate
                </span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                  {agent.approvalRate}%
                </span>
              </div>
            </div>

            {/* Contact Details & Verification */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Contact & Agency Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Email Address</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {agent.email}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Direct Phone</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {agent.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Jurisdiction</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {agent.country} ({agent.flag})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[10px]">Agency ID</span>
                    <span className="font-semibold text-slate-900 dark:text-white font-mono">
                      {agent.id}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance & Accreditation */}
            <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-xs">
                <h5 className="font-bold text-slate-900 dark:text-white mb-0.5">
                  Verified Agent Partner
                </h5>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Agency business trade license, tax clearance, and education counselor certifications have been verified and audited by the compliance board.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              {onUpdateStatus && (
                <>
                  <button
                    onClick={() => {
                      onUpdateStatus(agent.id, 'Approved');
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
                  >
                    Set Approved
                  </button>
                  <button
                    onClick={() => {
                      onUpdateStatus(agent.id, 'Pending');
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs"
                  >
                    Set Pending
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert(`Generated and downloaded agency dossier PDF for ${agent.name}.`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Dossier</span>
              </button>
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
