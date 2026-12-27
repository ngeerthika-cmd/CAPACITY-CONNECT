import React, { useState } from 'react';
import {
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  User,
  BookOpen,
  FolderArchive,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { DiscussionThread, UserProfile } from '../types';

interface KnowledgeExchangeViewProps {
  discussions: DiscussionThread[];
  currentUser: UserProfile | null;
  onAddReply: (threadId: string, replyText: string) => void;
  onNewThread: (title: string, category: 'COURSE' | 'RESOURCE', tag: string, question: string) => void;
}

export const KnowledgeExchangeView: React.FC<KnowledgeExchangeViewProps> = ({
  discussions,
  currentUser,
  onAddReply,
  onNewThread,
}) => {
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'COURSE' | 'RESOURCE'>('COURSE');
  const [newTag, setNewTag] = useState('');
  const [newQuestion, setNewQuestion] = useState('');

  const handleSendReply = (threadId: string) => {
    const text = replyInputs[threadId]?.trim();
    if (!text) return;
    onAddReply(threadId, text);
    setReplyInputs((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onNewThread(newTitle.trim(), newCategory, newTag.trim() || 'General Discussion', newQuestion.trim());
    setNewModalOpen(false);
    setNewTitle('');
    setNewTag('');
    setNewQuestion('');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* 1. Header Box matching Screenshot Page 11, 23, 32, 41 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                KNOWLEDGE EXCHANGE
              </span>
              <span className="text-xs text-slate-400">Moderated Cadre Forum</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-teal-700" />
              Discussion & Knowledge Exchange
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl">
              Course-aligned technical threads — pose questions on radar interpretation, NWP workflows, SOP clarifications and share operational findings.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setNewModalOpen(true)}
              className="bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg shadow-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Discussion</span>
            </button>
            <button
              onClick={() => {}}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Discussion Threads List matching Screenshot */}
      <div className="space-y-5">
        {discussions.map((disc) => (
          <div
            key={disc.id}
            className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4"
          >
            {/* Header */}
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded uppercase flex items-center gap-1 ${
                  disc.category === 'COURSE'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-purple-50 text-purple-700 border border-purple-200'
                }`}
              >
                {disc.category === 'COURSE' ? <BookOpen className="w-3 h-3" /> : <FolderArchive className="w-3 h-3" />}
                <span>{disc.category}</span>
              </span>

              <span className="text-slate-500 font-medium text-[11px]">• {disc.tag}</span>
            </div>

            {/* Thread Title & Author */}
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">{disc.title}</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Posted by <strong className="text-slate-700">{disc.author}</strong> ({disc.cadre}) on {disc.date}
              </p>
            </div>

            {/* Existing Replies List */}
            {disc.replies.length > 0 && (
              <div className="pl-4 sm:pl-6 border-l-2 border-slate-200 space-y-3 pt-1">
                {disc.replies.map((rep) => (
                  <div key={rep.id} className="bg-slate-50 rounded-lg p-3.5 border border-slate-100 text-xs space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-slate-900">{rep.author}</span>
                      <span className="text-slate-400">{rep.date}</span>
                    </div>
                    <div className="text-[10px] text-slate-500">{rep.cadre}</div>
                    <p className="text-slate-700 mt-1 leading-relaxed">{rep.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Input Box matching Screenshot */}
            <div className="pt-2 flex gap-2">
              <input
                type="text"
                value={replyInputs[disc.id] || ''}
                onChange={(e) =>
                  setReplyInputs((prev) => ({ ...prev, [disc.id]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendReply(disc.id);
                }}
                placeholder="Add a reply..."
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-[#082142] outline-hidden"
              />
              <button
                onClick={() => handleSendReply(disc.id)}
                className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Reply</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Discussion Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-[#082142] text-white p-4 font-bold text-sm">
              Start New Cadre Discussion Thread
            </div>
            <form onSubmit={handleCreateThread} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as 'COURSE' | 'RESOURCE')}
                  className="w-full p-2 border rounded"
                >
                  <option value="COURSE">COURSE Discussion</option>
                  <option value="RESOURCE">RESOURCE Discussion</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Subject Topic / Tag</label>
                <input
                  type="text"
                  required
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="e.g. Doppler Radar Calibration"
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Thread Title / Question</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="What is the operational tolerance for ZDR bias?"
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Detailed Explanation</label>
                <textarea
                  rows={3}
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Elaborate on operational constraints or findings..."
                  className="w-full p-2 border rounded"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-200 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#059669] text-white font-bold rounded"
                >
                  Post Discussion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
