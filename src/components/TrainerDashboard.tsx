import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Users,
  FileCheck,
  Plus,
  Upload,
  HelpCircle,
  TrendingUp,
  FlaskConical,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { UserProfile, Course, PracticalExercise } from '../types';

interface TrainerDashboardProps {
  user: UserProfile;
  courses: Course[];
  practicalExercises: PracticalExercise[];
  onNavigate: (view: string) => void;
  onSelectCourse: (course: Course) => void;
  onCreateCourseModal: () => void;
}

export const TrainerDashboard: React.FC<TrainerDashboardProps> = ({
  user,
  courses,
  practicalExercises,
  onNavigate,
  onSelectCourse,
  onCreateCourseModal,
}) => {
  const authoredCourses = courses.filter((c) =>
    c.trainer.name.toLowerCase().includes('soma') ||
    c.trainer.name.toLowerCase().includes(user.name.toLowerCase().split(' ')[0])
  );

  const pendingSubmissionsCount = practicalExercises.reduce(
    (acc, curr) => acc + curr.submissions.filter((s) => s.status === 'pending').length,
    0
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-6">
      {/* 1. Header Banner matching Screenshot Page 25 */}
      <div className="bg-[#0b284e] text-white rounded-xl p-6 sm:p-8 border border-[#1b487e] shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            SENIOR FACULTY & TRAINER PORTAL • MoES STAFF TRAINING INSTITUTE (STI)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Faculty Console: {user.name}
          </h2>
          <p className="text-xs sm:text-sm text-sky-200">
            {user.title} • Specialization: Doppler Weather Radar, Severe Storm Nowcasting, Dual-Polarization Interpretation
          </p>
        </div>

        <button
          onClick={onCreateCourseModal}
          className="bg-[#10b981] hover:bg-[#059669] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg shadow hover:shadow-lg transition flex items-center gap-2 active:scale-95 shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Course Module</span>
        </button>
      </div>

      {/* 2. Five Metric Cards matching Screenshot Page 25 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Metric 1: Active Curricula */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-1">
              <span className="uppercase tracking-wider text-[10px]">Active Curricula</span>
              <BookOpen className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {authoredCourses.length || 2}
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Active modules</p>
        </div>

        {/* Metric 2: Enrolled Officers */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-1">
              <span className="uppercase tracking-wider text-[10px]">Enrolled Officers</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">12</div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Across active training batches</p>
        </div>

        {/* Metric 3: Evaluations Scheduled */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-1">
              <span className="uppercase tracking-wider text-[10px]">Evaluations Scheduled</span>
              <FileCheck className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">4</div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">MCQ objective examinations</p>
        </div>

        {/* Metric 4: Cadre Pass Rate */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-1">
              <span className="uppercase tracking-wider text-[10px]">Cadre Pass Rate</span>
              <TrendingUp className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">36%</div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Meeting MoES benchmark</p>
        </div>

        {/* Metric 5: Average Assessment Score */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between col-span-2 lg:col-span-1">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-1">
              <span className="uppercase tracking-wider text-[10px]">Average Assessment Score</span>
              <Award className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">63.9%</div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">11 evaluations graded</p>
        </div>
      </div>

      {/* 3. Three Quick Action Tiles matching Screenshot Page 25 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Tile 1: Course Management */}
        <div
          onClick={() => onNavigate('courses')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-3 group-hover:bg-sky-600 group-hover:text-white transition">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-sky-700 transition">
              Course Management
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Create, edit, or archive specialized training courses and map target competencies.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-sky-700 group-hover:translate-x-1 transition">
            <span>Manage All Courses →</span>
          </div>
        </div>

        {/* Tile 2: Upload Learning Resources */}
        <div
          onClick={() => onNavigate('resources')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700 transition">
              Upload Learning Resources
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Upload lecture videos, PDF manuals, SOPs, PPT slides, and technical notes to backend storage.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition">
            <span>Upload New Document →</span>
          </div>
        </div>

        {/* Tile 3: Assessment Question Creator */}
        <div
          onClick={() => onNavigate('courses')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-purple-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-purple-700 transition">
              Assessment Question Creator
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Draft MCQ questions with scientific explanations, set passing criteria, and publish tests.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-purple-700 group-hover:translate-x-1 transition">
            <span>Author Questions →</span>
          </div>
        </div>
      </div>

      {/* 4. Practical Lab Submissions Review Callout */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="w-10 h-10 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">
              Practical Proficiency Lab Workflow ({pendingSubmissionsCount} Pending Submissions)
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              Trainee officers have submitted lab exercise deliverables requiring faculty rubric grading and feedback.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('lab')}
          className="px-5 py-2.5 bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs uppercase tracking-wider rounded-lg transition shadow-xs flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>Open Evaluation Desk</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 5. Authored Curricula List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">My Authored Curricula & Modules</h3>
          <p className="text-xs text-slate-500">Modules authored by you at Staff Training Institute (STI), Pune</p>
        </div>

        <div className="divide-y divide-slate-100">
          {authoredCourses.map((c) => (
            <div
              key={c.id}
              className="p-5 hover:bg-slate-50 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs bg-[#082142] text-amber-300 px-2.5 py-0.5 rounded">
                    {c.code}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {c.level}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm mt-1">{c.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Duration: {c.durationHours} Hours • {c.materialsCount} Teaching Resources • {c.modules.length} Modules
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onSelectCourse(c)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition"
                >
                  Manage Syllabus
                </button>
                <button
                  onClick={() => onSelectCourse(c)}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-lg transition"
                >
                  Edit Questions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
