import React from 'react';
import {
  Compass,
  BookOpen,
  FolderArchive,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Users,
  Award,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import { PortalRole, UserProfile } from '../types';

interface LandingViewProps {
  onOpenAuth: () => void;
  onNavigate: (view: string) => void;
  onSelectRole: (role: PortalRole) => void;
  currentUser: UserProfile | null;
}

export const LandingView: React.FC<LandingViewProps> = ({
  onOpenAuth,
  onNavigate,
  onSelectRole,
  currentUser,
}) => {
  return (
    <div className="space-y-10 pb-12">
      {/* Hero Section matching Screenshot Page 1 */}
      <section className="bg-gradient-to-b from-[#082142] via-[#092953] to-[#0d3466] text-white py-14 px-4 sm:px-8 border-b border-[#14427b] shadow-inner">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-block">
            <span className="bg-[#f59e0b] text-[#082142] text-[11px] font-bold tracking-widest px-3 py-1 rounded-sm uppercase">
              MINISTRY OF EARTH SCIENCES • INDIA METEOROLOGICAL DEPARTMENT
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Capacity Connect
          </h1>

          <p className="text-base sm:text-lg text-amber-300 font-semibold tracking-wide">
            National Competency Management & Learning Portal
          </p>

          <p className="max-w-3xl mx-auto text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
            A dedicated national competency management system for the Ministry of Earth Sciences (MoES)
            and India Meteorological Department (IMD). Built for algorithmic competency mapping, trainer
            identification, skill gap analysis, and objective certification under Mission Karmayogi.
          </p>

          {/* 3 Call to Action buttons matching Page 1 */}
          <div className="pt-4 flex flex-wrap justify-center gap-3 sm:gap-4 text-xs font-bold uppercase tracking-wider">
            {!currentUser ? (
              <button
                onClick={onOpenAuth}
                className="bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] px-6 py-3 rounded-md shadow-lg hover:shadow-xl transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>OFFICER SIGN IN / REGISTER</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onNavigate('dashboard')}
                className="bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] px-6 py-3 rounded-md shadow-lg hover:shadow-xl transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>ENTER MY CADRE DASHBOARD</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => onNavigate('verify')}
              className="bg-[#0b2b52] hover:bg-[#143e74] text-white border border-[#235899] px-6 py-3 rounded-md shadow hover:shadow-md transition active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>VERIFY A CERTIFICATE</span>
            </button>

            <button
              onClick={() => {
                if (!currentUser) {
                  onSelectRole('trainee');
                }
                onNavigate('competency');
              }}
              className="bg-[#10437d] hover:bg-[#185396] text-white border border-[#2b6bb8] px-6 py-3 rounded-md shadow hover:shadow-md transition active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-sky-300" />
              <span>Launch Competency Engine</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Feature Cards matching Page 1 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1: Competency Mapping */}
          <div
            onClick={() => onNavigate('competency')}
            className="bg-white rounded-lg p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-500 transition cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 mb-3 group-hover:bg-sky-600 group-hover:text-white transition">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 group-hover:text-sky-700 transition">
                COMPETENCY MAPPING
              </h3>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                Compare trainee skill profiles with official MoES benchmarks to identify deficits and
                calculate match percentages for senior trainers.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-sky-700 group-hover:translate-x-1 transition">
              <span>View Gap Engine →</span>
            </div>
          </div>

          {/* Card 2: Curricula & Modules */}
          <div
            onClick={() => onNavigate('courses')}
            className="bg-white rounded-lg p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-500 transition cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-3 group-hover:bg-emerald-600 group-hover:text-white transition">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 group-hover:text-emerald-700 transition">
                CURRICULA & MODULES
              </h3>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                Structured courses across Doppler Radar, NWP Modeling, Cyclone Forecasting, and Seismology
                authored by staff training institutes.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-emerald-700 group-hover:translate-x-1 transition">
              <span>Browse 20 Courses →</span>
            </div>
          </div>

          {/* Card 3: Resource Library */}
          <div
            onClick={() => onNavigate('resources')}
            className="bg-white rounded-lg p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-amber-500 transition cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-3 group-hover:bg-amber-600 group-hover:text-white transition">
                <FolderArchive className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 group-hover:text-amber-700 transition">
                RESOURCE LIBRARY
              </h3>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                Centralized repository of SOP manuals, video lectures, PPT presentations, and twins hosted
                on western cloud storage.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-amber-700 group-hover:translate-x-1 transition">
              <span>Explore Technical Docs →</span>
            </div>
          </div>

          {/* Card 4: NIC Certifications */}
          <div
            onClick={() => onNavigate('verify')}
            className="bg-white rounded-lg p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-purple-500 transition cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 mb-3 group-hover:bg-purple-600 group-hover:text-white transition">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 group-hover:text-purple-700 transition">
                NIC CERTIFICATIONS
              </h3>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                Objective MCQ assessments evaluating operational capabilities, automatically issuing
                tamper-proof certificates of competency.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-purple-700 group-hover:translate-x-1 transition">
              <span>Verify Genuine Credential →</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Dedicated Portals Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Three Specialized Portals in One National Framework
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Select any role below to test the specialized workflows designed for trainees, senior faculty trainers, and ministry administrators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Trainee Card */}
            <div className="bg-white rounded-lg p-5 border-t-4 border-sky-600 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                    Officer Cadre
                  </span>
                  <Users className="w-4 h-4 text-sky-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Trainee Officer Portal</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Example: Priya Sharma (Forecaster Grade II, IMD)
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Personalized Competency Gap Matrix</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>20 Courses with Progress & Certification</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Hands-on Practical Lab Submissions</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  onSelectRole('trainee');
                  onNavigate('dashboard');
                }}
                className="mt-5 w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded transition text-center shadow-xs cursor-pointer"
              >
                Access Trainee Portal
              </button>
            </div>

            {/* Trainer Card */}
            <div className="bg-white rounded-lg p-5 border-t-4 border-amber-500 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    Staff Training Institute
                  </span>
                  <Award className="w-4 h-4 text-amber-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Faculty Trainer Portal</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Example: Dr. Soma Sen Roy (Scientist E, Radar STI)
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Course & Curriculum Authoring</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Resource & SOP Manual Uploads</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Practical Lab Grading & Rubrics</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  onSelectRole('trainer');
                  onNavigate('dashboard');
                }}
                className="mt-5 w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded transition text-center shadow-xs cursor-pointer"
              >
                Access Trainer Portal
              </button>
            </div>

            {/* Admin Card */}
            <div className="bg-white rounded-lg p-5 border-t-4 border-purple-600 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                    Ministry Command
                  </span>
                  <BarChart3 className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Administrative Console</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Example: Dr. M. Ravichandran (Secretary MoES)
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>National 66-Officer Cadre Directory</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Content Moderation & Approval Pipeline</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Cadre Readiness & Analytics Audit</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  onSelectRole('admin');
                  onNavigate('dashboard');
                }}
                className="mt-5 w-full py-2 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded transition text-center shadow-xs cursor-pointer"
              >
                Access Admin Portal
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
