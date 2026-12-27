import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  FileText,
  Award,
  HelpCircle,
  Download,
  Check,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Layers,
  GraduationCap,
} from 'lucide-react';
import { Course, CertificateRecord, LessonItem } from '../types';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (courseId: string) => void;
  onCompleteCourse: (courseId: string, score: number) => void;
  onViewCertificate: (cert: CertificateRecord) => void;
  certificate?: CertificateRecord | null;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  course,
  onClose,
  onEnroll,
  onCompleteCourse,
  onViewCertificate,
  certificate,
}) => {
  const [activeTab, setActiveTab] = useState<'classroom' | 'overview' | 'resources' | 'exam'>('classroom');
  const [selectedModuleIdx, setSelectedModuleIdx] = useState(0);
  const [selectedLessonIdx, setSelectedLessonIdx] = useState(0);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [videoProgress, setVideoProgress] = useState(35);

  // Exam states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examScore, setExamScore] = useState(0);

  if (!course) return null;

  // Flatten all lessons across all modules to compute total progress
  const allLessons: { modIdx: number; lessonIdx: number; title: string; id: string }[] = [];
  course.modules.forEach((mod, mIdx) => {
    mod.lessons.forEach((l, lIdx) => {
      const lessonTitle = typeof l === 'string' ? l : l.title;
      const lessonId = typeof l === 'string' ? `${course.code}-m${mIdx}-l${lIdx}` : l.id;
      allLessons.push({
        modIdx: mIdx,
        lessonIdx: lIdx,
        title: lessonTitle,
        id: lessonId,
      });
    });
  });

  const totalLessonsCount = allLessons.length || 1;
  const currentLesson =
    allLessons.find(
      (l) => l.modIdx === selectedModuleIdx && l.lessonIdx === selectedLessonIdx
    ) || allLessons[0];

  const calculatedProgress = Math.min(
    100,
    Math.round((completedLessonIds.length / totalLessonsCount) * 100)
  );

  const toggleLessonComplete = (lessonId: string) => {
    if (completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds((prev) => prev.filter((id) => id !== lessonId));
    } else {
      setCompletedLessonIds((prev) => [...prev, lessonId]);
    }
  };

  const handleNextLesson = () => {
    // If not already marked complete, mark current as complete
    if (currentLesson && !completedLessonIds.includes(currentLesson.id)) {
      setCompletedLessonIds((prev) => [...prev, currentLesson.id]);
    }

    const currentGlobalIdx = allLessons.findIndex(
      (l) => l.modIdx === selectedModuleIdx && l.lessonIdx === selectedLessonIdx
    );
    if (currentGlobalIdx < allLessons.length - 1) {
      const next = allLessons[currentGlobalIdx + 1];
      setSelectedModuleIdx(next.modIdx);
      setSelectedLessonIdx(next.lessonIdx);
    } else {
      // Reached the end of lessons -> jump to exam!
      setActiveTab('exam');
    }
  };

  const handleGradeExam = () => {
    let correctCount = 0;
    const questions = course.quiz || [];
    if (questions.length === 0) return;

    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const scorePct = Math.round((correctCount / questions.length) * 100);
    setExamScore(scorePct);
    setExamSubmitted(true);

    if (scorePct >= 70) {
      // Mark all lessons completed
      setCompletedLessonIds(allLessons.map((l) => l.id));
      onCompleteCourse(course.id, scorePct);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-xs">
      <div className="bg-[#0b1b2f] text-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] flex flex-col overflow-hidden border border-[#163a64] animate-in fade-in zoom-in-95">
        {/* Top Navbar / Simplilearn Classroom Bar */}
        <div className="bg-[#061324] px-5 py-3.5 border-b border-[#143258] flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-extrabold bg-amber-400 text-[#082142] px-2.5 py-0.5 rounded">
              {course.code}
            </span>
            <div className="truncate max-w-md">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                {course.title}
              </h2>
              <p className="text-[11px] text-slate-400 truncate">
                {course.level} • {course.department} • Instructor: {course.trainer.name}
              </p>
            </div>
          </div>

          {/* Simplilearn Navigation Tabs */}
          <div className="flex items-center space-x-2 text-xs">
            <div className="hidden sm:flex items-center space-x-1.5 bg-[#0b2447] px-3 py-1.5 rounded-lg border border-[#1d487e] mr-2">
              <span className="text-[11px] text-slate-300 font-semibold">Course Progress:</span>
              <span className="font-bold text-amber-300">
                {course.completed ? '100%' : `${calculatedProgress}%`}
              </span>
              <div className="w-16 bg-[#041020] rounded-full h-1.5 overflow-hidden ml-1">
                <div
                  className="bg-emerald-400 h-1.5 rounded-full"
                  style={{ width: `${course.completed ? 100 : calculatedProgress}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => setActiveTab('classroom')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'classroom'
                  ? 'bg-amber-400 text-[#082142]'
                  : 'bg-[#0f2c52] hover:bg-[#163e73] text-slate-200'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Classroom & Lessons</span>
            </button>

            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-amber-400 text-[#082142]'
                  : 'bg-[#0f2c52] hover:bg-[#163e73] text-slate-200'
              }`}
            >
              Overview & Outcomes
            </button>

            <button
              onClick={() => setActiveTab('resources')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'resources'
                  ? 'bg-amber-400 text-[#082142]'
                  : 'bg-[#0f2c52] hover:bg-[#163e73] text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>SOP Manuals</span>
            </button>

            <button
              onClick={() => setActiveTab('exam')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'exam'
                  ? 'bg-amber-400 text-[#082142]'
                  : 'bg-[#0f2c52] hover:bg-[#163e73] text-amber-300'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Final Exam & Certificate</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 ml-2"
              title="Close Player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'classroom' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 h-full min-h-[500px]">
              {/* Left Column (8 cols): HD Video Player & Lesson Notes */}
              <div className="lg:col-span-8 p-5 sm:p-6 space-y-4 border-b lg:border-b-0 lg:border-r border-[#143258] flex flex-col justify-between">
                <div>
                  {/* Simulated HD Video Player */}
                  <div className="bg-[#030914] rounded-xl overflow-hidden border border-slate-800 shadow-2xl relative group">
                    <div className="aspect-video w-full flex flex-col items-center justify-center p-6 relative">
                      {/* Video overlay ambient */}
                      <div className="absolute inset-0 bg-radial from-sky-950/40 via-transparent to-black pointer-events-none" />

                      <div className="relative z-10 text-center space-y-3 max-w-lg">
                        <div
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="w-16 h-16 rounded-full bg-amber-400 text-[#082142] flex items-center justify-center mx-auto shadow-2xl hover:scale-110 active:scale-95 transition cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="w-8 h-8 fill-current" />
                          ) : (
                            <Play className="w-8 h-8 fill-current ml-1" />
                          )}
                        </div>

                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                            LESSON {selectedLessonIdx + 1} • {course.modules[selectedModuleIdx]?.title}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                            {currentLesson?.title}
                          </h3>
                        </div>

                        <p className="text-xs text-slate-300">
                          {isPlaying ? 'Streaming MoES STI Lecture Feed (1080p 60fps)...' : 'Click play to start interactive lesson'}
                        </p>
                      </div>

                      {/* Video Controls Bar */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 flex flex-col gap-2">
                        {/* Seek Bar */}
                        <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden cursor-pointer">
                          <div
                            className="bg-amber-400 h-1.5 rounded-full"
                            style={{ width: `${videoProgress}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-xs text-slate-300">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="hover:text-amber-400 transition"
                            >
                              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            </button>
                            <Volume2 className="w-4 h-4 text-slate-400" />
                            <span className="font-mono text-[11px]">18:45 / 45:00</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-[11px] text-slate-400">Speed:</span>
                            {[1, 1.25, 1.5].map((spd) => (
                              <button
                                key={spd}
                                onClick={() => setPlaybackSpeed(spd)}
                                className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                                  playbackSpeed === spd
                                    ? 'bg-amber-400 text-slate-900 font-bold'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                              >
                                {spd}x
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lesson Notes & Objectives */}
                  <div className="mt-4 p-4 bg-[#07172b] rounded-xl border border-[#143258] space-y-2 text-xs">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                        Operational Lesson Notes & Key Takeaways
                      </span>
                      <span className="text-slate-400 text-[10px]">
                        Aligned to WMO Competency Standard
                      </span>
                    </div>
                    <p className="text-slate-200 leading-relaxed text-xs">
                      In this module, you study the core mathematics and observational error budgets for{' '}
                      <strong>{currentLesson?.title}</strong>. Ensure you review the associated Standard Operating Procedures (SOPs) before marking the lesson as completed.
                    </p>
                  </div>
                </div>

                {/* Bottom Navigation between lessons */}
                <div className="pt-4 flex flex-wrap justify-between items-center gap-3 border-t border-[#143258]">
                  <button
                    onClick={() => currentLesson && toggleLessonComplete(currentLesson.id)}
                    className={`px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
                      currentLesson && completedLessonIds.includes(currentLesson.id)
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-white/10 hover:bg-white/20 text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {currentLesson && completedLessonIds.includes(currentLesson.id)
                        ? 'Completed ✓'
                        : 'Mark Lesson as Completed'}
                    </span>
                  </button>

                  <button
                    onClick={handleNextLesson}
                    className="px-5 py-2 bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-extrabold text-xs uppercase tracking-wider rounded-lg shadow transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next Lesson →</span>
                  </button>
                </div>
              </div>

              {/* Right Column (4 cols): Simplilearn Modular Course Outline */}
              <div className="lg:col-span-4 bg-[#071629] p-4 sm:p-5 space-y-4 overflow-y-auto">
                <div className="border-b border-[#143258] pb-3">
                  <h4 className="font-bold text-sm text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>Course Curriculum Outline</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {course.modules.length} Modules • {totalLessonsCount} Interactive Lessons
                  </p>
                </div>

                <div className="space-y-3">
                  {course.modules.map((mod, mIdx) => (
                    <div
                      key={mIdx}
                      className="border border-[#143258] rounded-xl overflow-hidden bg-[#091e38]/70"
                    >
                      <div className="p-3 bg-[#0c284a] text-xs font-bold text-white flex justify-between items-center">
                        <span className="truncate pr-2">{mod.title}</span>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">
                          {mod.duration}
                        </span>
                      </div>

                      <div className="divide-y divide-[#102d52]">
                        {mod.lessons.map((lesson, lIdx) => {
                          const title = typeof lesson === 'string' ? lesson : lesson.title;
                          const lId = typeof lesson === 'string' ? `${course.code}-m${mIdx}-l${lIdx}` : lesson.id;
                          const isCurrent = selectedModuleIdx === mIdx && selectedLessonIdx === lIdx;
                          const isDone = completedLessonIds.includes(lId);

                          return (
                            <div
                              key={lIdx}
                              onClick={() => {
                                setSelectedModuleIdx(mIdx);
                                setSelectedLessonIdx(lIdx);
                              }}
                              className={`p-3 text-xs flex items-center justify-between cursor-pointer transition ${
                                isCurrent
                                  ? 'bg-[#123663] text-amber-300 font-semibold border-l-4 border-amber-400'
                                  : 'hover:bg-[#0e2c52] text-slate-300'
                              }`}
                            >
                              <div className="flex items-center space-x-2.5 truncate mr-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLessonComplete(lId);
                                  }}
                                  className={`w-4 h-4 rounded-sm flex items-center justify-center border transition ${
                                    isDone
                                      ? 'bg-emerald-500 border-emerald-500 text-white'
                                      : 'border-slate-500 hover:border-slate-300'
                                  }`}
                                >
                                  {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                                </button>
                                <span className="truncate text-[11px]">{title}</span>
                              </div>

                              <Play className="w-3 h-3 text-slate-500 shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Final Exam Callout in Sidebar */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-transparent border border-amber-500/30 text-xs space-y-2">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                    <GraduationCap className="w-4 h-4" />
                    <span>MoES Certification Exam</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Pass the objective examination (≥ 70%) to receive your official government certificate.
                  </p>
                  <button
                    onClick={() => setActiveTab('exam')}
                    className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold rounded-lg transition text-center cursor-pointer"
                  >
                    Take Exam Now →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="p-6 sm:p-8 space-y-6 max-w-4xl mx-auto text-xs text-slate-200">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  COURSE SYLLABUS & ACCREDITATION DETAILS
                </span>
                <h3 className="text-xl font-bold text-white">{course.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{course.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#07172b] rounded-xl border border-[#143258] space-y-2">
                  <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider">
                    Learning Outcomes
                  </h4>
                  <ul className="space-y-1.5 text-slate-300 list-disc pl-4 text-xs">
                    <li>Mastery of {course.department} governing principles</li>
                    <li>Hands-on proficiency with operational software and telemetry datasets</li>
                    <li>Automated alignment with Mission Karmayogi National Competency Framework</li>
                    <li>Eligibility for MoES L3/L4 Competency Elevation</li>
                  </ul>
                </div>

                <div className="p-4 bg-[#07172b] rounded-xl border border-[#143258] space-y-2">
                  <h4 className="font-bold text-sky-300 text-xs uppercase tracking-wider">
                    Cadre Prerequisites
                  </h4>
                  <ul className="space-y-1.5 text-slate-300 list-disc pl-4 text-xs">
                    <li>Basic atmospheric thermodynamics or geophysical sciences</li>
                    <li>Active appointment within MoES / IMD scientific or technical cadre</li>
                    <li>Familiarity with standard weather bulletins and radar charts</li>
                  </ul>
                </div>
              </div>

              {/* Instructor Bio */}
              <div className="p-4 bg-[#07172b] rounded-xl border border-[#143258] flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-amber-400 text-slate-900 font-bold flex items-center justify-center text-sm shadow">
                  {course.trainer.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{course.trainer.name}</h4>
                  <p className="text-slate-400 text-[11px]">{course.trainer.designation}</p>
                  <p className="text-amber-400 text-[11px] font-medium">{course.trainer.institute}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="p-6 sm:p-8 space-y-4 max-w-4xl mx-auto text-xs">
              <div className="border border-[#143258] rounded-xl p-5 bg-[#07172b] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center font-bold text-xs">
                      PDF
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">
                        {course.code} — Standard Operating Procedure & Official Handbook
                      </h4>
                      <p className="text-slate-400 text-[11px]">
                        Published by Staff Training Institute • 14.2 MB • MoES Official License
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Downloading official SOP handbook for ${course.code}...`)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>

              <div className="border border-[#143258] rounded-xl p-5 bg-[#07172b] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-xs">
                      PPT
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">
                        {course.code} — Lecture Slides & High-Resolution Charts Deck
                      </h4>
                      <p className="text-slate-400 text-[11px]">
                        Curated Faculty Presentation • 28.5 MB • Approved by Pedagogical Committee
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Downloading lecture slides deck for ${course.code}...`)}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Slides</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exam' && (
            <div className="p-6 sm:p-8 space-y-6 max-w-3xl mx-auto text-xs text-slate-100">
              <div className="p-4 bg-amber-500/15 border border-amber-500/30 rounded-xl flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-300 text-sm">
                    Final Objective Certification Examination ({course.code})
                  </h4>
                  <p className="text-slate-300 text-xs mt-0.5">
                    Clear the questions below with <strong>70% or higher</strong> to officially earn your National Competency Certificate under Mission Karmayogi.
                  </p>
                </div>
              </div>

              {/* Quiz Questions */}
              <div className="space-y-5">
                {course.quiz.map((q, qIndex) => (
                  <div
                    key={q.id}
                    className="border border-[#143258] rounded-xl p-5 bg-[#07172b] space-y-3"
                  >
                    <div className="font-bold text-white text-xs sm:text-sm">
                      Question {qIndex + 1}: {q.question}
                    </div>

                    <div className="space-y-2">
                      {q.options.map((option, optIdx) => {
                        const isSelected = selectedAnswers[q.id] === optIdx;
                        const isCorrect = optIdx === q.correctAnswer;

                        return (
                          <label
                            key={optIdx}
                            className={`flex items-center space-x-3 p-3 rounded-lg border text-xs cursor-pointer transition ${
                              examSubmitted && isCorrect
                                ? 'bg-emerald-900/40 border-emerald-500 text-emerald-200 font-bold'
                                : examSubmitted && isSelected && !isCorrect
                                ? 'bg-rose-900/40 border-rose-500 text-rose-200'
                                : isSelected
                                ? 'bg-[#153b6b] border-amber-400 text-amber-200 font-semibold'
                                : 'bg-[#040e1b] border-slate-700 hover:bg-[#0a1f38] text-slate-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`exam-q-${q.id}`}
                              checked={isSelected}
                              disabled={examSubmitted}
                              onChange={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className="text-amber-400 focus:ring-amber-400"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>

                    {examSubmitted && (
                      <div className="p-3 bg-sky-950/60 border border-sky-800 rounded-lg text-sky-200 text-[11px]">
                        <strong>Scientific Rationale:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Submit & Result Card */}
              {!examSubmitted ? (
                <button
                  onClick={handleGradeExam}
                  disabled={Object.keys(selectedAnswers).length < course.quiz.length}
                  className="w-full py-3 bg-[#f59e0b] hover:bg-[#d97706] disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed text-[#082142] font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg transition cursor-pointer"
                >
                  Submit Final Examination
                </button>
              ) : (
                <div
                  className={`p-6 rounded-2xl border text-center space-y-3 ${
                    examScore >= 70
                      ? 'bg-emerald-950/60 border-emerald-500 text-white'
                      : 'bg-amber-950/60 border-amber-500 text-white'
                  }`}
                >
                  <div className="text-3xl font-extrabold text-amber-300">
                    Exam Score: {examScore}%
                  </div>

                  {examScore >= 70 ? (
                    <div className="space-y-3">
                      <p className="font-bold text-emerald-300 text-sm flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        Accreditation Examination Cleared!
                      </p>
                      <p className="text-xs text-slate-300 max-w-md mx-auto">
                        Your verifiable certificate has been cryptographically signed and registered on the MoES National Competency Registry.
                      </p>

                      {certificate && (
                        <button
                          onClick={() => onViewCertificate(certificate)}
                          className="px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-lg transition cursor-pointer"
                        >
                          View Official MoES Certificate
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-amber-300 font-bold text-xs">
                        Score is below passing threshold (70%).
                      </p>
                      <button
                        onClick={() => {
                          setExamSubmitted(false);
                          setSelectedAnswers({});
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg text-xs"
                      >
                        Retake Examination
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
