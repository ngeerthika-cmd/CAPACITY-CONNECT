import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCw,
  FileCheck,
  Filter,
} from 'lucide-react';
import { ModerationItem, UserProfile } from '../types';

interface ApprovalWorkflowViewProps {
  items: ModerationItem[];
  currentUser: UserProfile | null;
  onUpdateStatus: (id: string, newStatus: 'Approved' | 'Rejected', note?: string) => void;
}

export const ApprovalWorkflowView: React.FC<ApprovalWorkflowViewProps> = ({
  items,
  currentUser,
  onUpdateStatus,
}) => {
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');

  const isAdmin = currentUser?.role === 'admin';
  const pendingCount = items.filter((i) => i.status === 'Pending').length;

  const filteredItems = items.filter((i) => {
    if (filter === 'All') return true;
    return i.status === filter;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* 1. Header Box matching Screenshot Page 12, 24, 33 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                GOVERNANCE WORKFLOW
              </span>
              <span className="text-xs text-slate-400">Submission Approval Pipeline</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-sky-700" />
              {isAdmin ? 'Approval Workflow & Moderation Queue' : 'Approval Workflow — My Submissions'}
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl">
              {isAdmin
                ? 'Review, approve or reject pending resource uploads, practical activities and other content submissions. Decisions directly release content to the cadre and notify submitters.'
                : 'Track the lifecycle of your submitted content — from submission, through review, to the final decision with reason.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right px-3 py-1.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-700" />
              <span>{pendingCount} pending</span>
            </div>
            <button
              onClick={() => {}}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Queue</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Filter Tabs matching Screenshot */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2 text-xs">
        {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
              filter === tab
                ? 'bg-[#082142] text-amber-300 shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3. Items List matching Screenshot Page 24 */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-slate-300 transition"
          >
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-800">{item.code}:</span>
                <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    item.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : item.status === 'Rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <p className="text-xs text-slate-500">
                {item.type} • Submitted by {item.submittedBy}
              </p>

              {item.reviewerNote && (
                <p className="text-[11px] text-slate-600 italic">
                  Reviewer note: {item.reviewerNote}
                </p>
              )}
            </div>

            {isAdmin && item.status === 'Pending' ? (
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={() =>
                    onUpdateStatus(item.id, 'Approved', 'Accredited by Ministry Committee')
                  }
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition flex items-center gap-1 active:scale-95 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve</span>
                </button>
                <button
                  onClick={() =>
                    onUpdateStatus(item.id, 'Rejected', 'Requires additional verification')
                  }
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded transition flex items-center gap-1 active:scale-95 cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Reject</span>
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-400 font-semibold">
                Status: {item.status}
              </span>
            )}
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-xs">
            You have no tracked submissions yet. Content you upload goes through this pipeline.
          </div>
        )}
      </div>
    </div>
  );
};
