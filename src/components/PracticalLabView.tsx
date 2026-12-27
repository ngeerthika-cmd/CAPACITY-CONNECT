import React, { useState } from 'react';
import {
  FlaskConical,
  RefreshCw,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck,
  Send,
  User,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PracticalExercise, PracticalSubmission, PortalRole, UserProfile } from '../types';

interface PracticalLabViewProps {
  exercises: PracticalExercise[];
  currentUser: UserProfile | null;
  onAddSubmission: (exerciseId: string, submission: PracticalSubmission) => void;
  onGradeSubmission: (exerciseId: string, submissionId: string, score: number, feedback: string) => void;
  onAddNewExercise: (exercise: PracticalExercise) => void;
}

export const PracticalLabView: React.FC<PracticalLabViewProps> = ({
  exercises,
  currentUser,
  onAddSubmission,
  onGradeSubmission,
  onAddNewExercise,
}) => {
  const [selectedExId, setSelectedExId] = useState<string>(exercises[0]?.id || '');
  const [solutionText, setSolutionText] = useState('');
  const [repoLink, setRepoLink] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [rubricOpen, setRubricOpen] = useState(false);

  // Trainer grading states
  const [gradingScores, setGradingScores] = useState<Record<string, number>>({});
  const [gradingFeedbacks, setGradingFeedbacks] = useState<Record<string, string>>({});
  const [gradeSuccess, setGradeSuccess] = useState<string | null>(null);

  // New exercise modal
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDomain, setNewDomain] = useState('');
  const [newProblem, setNewProblem] = useState('');
  const [newDeliverable, setNewDeliverable] = useState('');

  const currentExercise = exercises.find((e) => e.id === selectedExId) || exercises[0];

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!solutionText.trim() || !currentExercise) return;

    const newSub: PracticalSubmission = {
      id: `sub-${Date.now()}`,
      officerName: currentUser?.name || 'Priya Sharma',
      officerRole: currentUser?.title || 'Forecaster Grade II, IMD',
      officerDept: currentUser?.department || 'Department of Satellite & Radar Meteorology',
      solutionText: solutionText.trim(),
      link: repoLink.trim() || 'https://internal.moes.gov.in/cadre/solution-repo',
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
    };

    onAddSubmission(currentExercise.id, newSub);
    setSolutionText('');
    setRepoLink('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 4000);
  };

  const handleEvaluate = (submissionId: string) => {
    const score = gradingScores[submissionId] || 85;
    const feedback = gradingFeedbacks[submissionId] || 'Consistent with MoES operational standards.';
    if (!currentExercise) return;

    onGradeSubmission(currentExercise.id, submissionId, score, feedback);
    setGradeSuccess(`Submission evaluated and score ${score}/100 published!`);
    setTimeout(() => setGradeSuccess(null), 3000);
  };

  const handleCreateExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode || !newTitle) return;

    const created: PracticalExercise = {
      id: `pe-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      title: newTitle.trim(),
      domain: newDomain.trim() || 'General Meteorology',
      problemStatement: newProblem.trim(),
      inputSpecification: 'Official MoES Data Feed',
      expectedDeliverable: newDeliverable.trim(),
      rubric: '1. Methodology correctness [40 pts]. 2. Operational robustness [30 pts]. 3. Standard presentation [30 pts].',
      submissions: [],
    };

    onAddNewExercise(created);
    setNewModalOpen(false);
    setSelectedExId(created.id);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 sm:px-8 py-8">
      {/* 1. Header Box matching Screenshot Page 9, 10, 22, 31, 40 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                PRACTICAL PROFICIENCY LAB
              </span>
              <span className="text-xs text-slate-400">Worked Exercises & Evaluated Tasks</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-amber-600" />
              Practical Activity Workflow
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl">
              Rule-based evaluated exercises — problem statements, input specifications and objective rubrics for hands-on meteorology tasks.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(currentUser?.role === 'trainer' || currentUser?.role === 'admin') && (
              <button
                onClick={() => setNewModalOpen(true)}
                className="bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-lg shadow-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Practical Activity</span>
              </button>
            )}

            <button
              onClick={() => {}}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Lab</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info notice box matching Screenshot */}
      <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-lg text-xs text-sky-900 flex items-center gap-2">
        <FileCheck className="w-4 h-4 text-sky-600 shrink-0" />
        <span>
          Officers: open an exercise below, describe your solution approach and submit. A trainer evaluates your submission and a notification is delivered on completion.
        </span>
      </div>

      {submitSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Your practical exercise solution has been registered and queued for faculty review!</span>
        </div>
      )}

      {gradeSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{gradeSuccess}</span>
        </div>
      )}

      {/* Exercise Selector Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2 overflow-x-auto text-xs">
        {exercises.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setSelectedExId(ex.id)}
            className={`px-3.5 py-2 rounded-lg font-bold transition whitespace-nowrap cursor-pointer ${
              selectedExId === ex.id
                ? 'bg-[#082142] text-amber-300 shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            <span>{ex.code}: {ex.title}</span>
          </button>
        ))}
      </div>

      {/* Selected Exercise Main Card matching Screenshot Page 10, 22, 31 */}
      {currentExercise && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              {currentExercise.code}
            </span>
            <h3 className="text-lg font-bold text-slate-900">{currentExercise.title}</h3>
            <p className="text-xs text-slate-500 font-medium">{currentExercise.domain}</p>
          </div>

          {/* Details specs */}
          <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div>
              <strong className="text-slate-900">Problem Statement:</strong>{' '}
              <span className="text-slate-700">{currentExercise.problemStatement}</span>
            </div>
            <div>
              <strong className="text-slate-900">Input Specification:</strong>{' '}
              <span className="text-slate-700">{currentExercise.inputSpecification}</span>
            </div>
            <div>
              <strong className="text-slate-900">Expected Output / Deliverable:</strong>{' '}
              <span className="text-slate-700">{currentExercise.expectedDeliverable}</span>
            </div>
          </div>

          {/* Evaluation Rubric Collapsible */}
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setRubricOpen(!rubricOpen)}
              className="w-full p-3 bg-slate-50 hover:bg-slate-100 transition flex justify-between items-center text-xs font-bold text-slate-800"
            >
              <span>Evaluation Rubric</span>
              {rubricOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {rubricOpen && (
              <div className="p-4 bg-white text-xs text-slate-600 border-t border-slate-200 leading-relaxed">
                {currentExercise.rubric}
              </div>
            )}
          </div>

          {/* Trainee Solution Submission Area */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800">
              Submit Practical Deliverable
            </h4>

            <form onSubmit={handleSubmitSolution} className="space-y-3 text-xs">
              <div>
                <textarea
                  rows={4}
                  required
                  value={solutionText}
                  onChange={(e) => setSolutionText(e.target.value)}
                  placeholder="Describe your approach, methodology and expected outcomes..."
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#082142] outline-hidden text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-600 mb-1">
                  Repository / Deliverable URL (Optional)
                </label>
                <input
                  type="text"
                  value={repoLink}
                  onChange={(e) => setRepoLink(e.target.value)}
                  placeholder="https://internal.moes.gov.in/submissions/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-xs transition flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Solution</span>
              </button>
            </form>
          </div>

          {/* Existing Submissions List (For Trainer Evaluation or Trainee Inspection) */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center justify-between">
              <span>Submissions ({currentExercise.submissions.length})</span>
            </h4>

            {currentExercise.submissions.length > 0 ? (
              <div className="space-y-4">
                {currentExercise.submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-bold text-slate-900">{sub.officerName}</span>{' '}
                        <span className="text-[11px] text-slate-500">
                          ({sub.officerRole} • {sub.officerDept})
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          sub.status === 'evaluated'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </div>

                    <p className="text-slate-700 bg-white p-3 rounded border border-slate-200">
                      {sub.solutionText}
                    </p>

                    {sub.link && (
                      <div className="text-[11px] text-sky-700 font-mono">
                        Link: {sub.link}
                      </div>
                    )}

                    {sub.status === 'evaluated' ? (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-900 text-xs">
                        <strong>Graded Score: {sub.score}/100</strong>
                        <p className="mt-0.5 text-emerald-800">Feedback: {sub.feedback}</p>
                      </div>
                    ) : (
                      /* Grading form for Trainer / Admin */
                      <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <label className="font-semibold text-slate-700 text-[11px]">Score (0-100):</label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            defaultValue={85}
                            onChange={(e) =>
                              setGradingScores((prev) => ({
                                ...prev,
                                [sub.id]: Number(e.target.value),
                              }))
                            }
                            className="w-16 px-2 py-1 border border-slate-300 rounded text-center text-xs font-bold"
                          />
                        </div>

                        <div className="flex-1 min-w-[200px]">
                          <input
                            type="text"
                            placeholder="Feedback (optional)..."
                            onChange={(e) =>
                              setGradingFeedbacks((prev) => ({
                                ...prev,
                                [sub.id]: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-1 border border-slate-300 rounded text-xs"
                          />
                        </div>

                        <button
                          onClick={() => handleEvaluate(sub.id)}
                          className="px-4 py-1.5 bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs rounded transition active:scale-95 cursor-pointer"
                        >
                          Evaluate
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-lg">
                No submissions yet for this exercise. Be the first to submit!
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal to Create New Practical Activity */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden animate-in fade-in">
            <div className="bg-[#082142] text-white p-4 font-bold text-sm">
              Create New Practical Activity
            </div>
            <form onSubmit={handleCreateExercise} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Code (e.g. RAD-301)</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Domain</label>
                <input
                  type="text"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Problem Statement</label>
                <textarea
                  rows={3}
                  required
                  value={newProblem}
                  onChange={(e) => setNewProblem(e.target.value)}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Expected Deliverable</label>
                <input
                  type="text"
                  value={newDeliverable}
                  onChange={(e) => setNewDeliverable(e.target.value)}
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
                  className="px-4 py-1.5 bg-[#ea580c] text-white font-bold rounded"
                >
                  Publish Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
