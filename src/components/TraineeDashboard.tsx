import React from 'react';
import {
  Compass,
  BookOpen,
  Award,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  FileCheck,
  CheckCircle2,
  Clock,
  PlayCircle,
} from 'lucide-react';
import { UserProfile, Course, CertificateRecord } from '../types';

interface TraineeDashboardProps {
  user: UserProfile;
  courses: Course[];
  certificates: CertificateRecord[];
  onNavigate: (view: string) => void;
  onSelectCourse: (course: Course) => void;
  onViewCertificate: (cert: CertificateRecord) => void;
}

export const TraineeDashboard: React.FC<TraineeDashboardProps> = ({
  user,
  courses,
  certificates,
  onNavigate,
  onSelectCourse,
  onViewCertificate,
}) => {
  const enrolledCourses = courses.filter((c) => c.enrolled);
  const completedCourses = courses.filter((c) => c.completed);
  const userCertificates = certificates.filter(
    (c) => c.officerEmail.toLowerCase() === user.email.toLowerCase() || c.candidateName === user.name
  );

  const passRate =
    completedCourses.length > 0
      ? Math.round((completedCourses.length / enrolledCourses.length) * 100)
      : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-6">
      {/* 1. Main Welcome Banner matching Screenshot Page 34 */}
      <div className="bg-[#0b284e] text-white rounded-xl p-6 sm:p-8 border border-[#1b487e] shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            OFFICER DASHBOARD • MoES / IMD CADRE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {user.name}
          </h2>
          <p className="text-xs sm:text-sm text-sky-200">
            {user.title} • {user.department}
          </p>
        </div>

        <button
          onClick={() => onNavigate('competency')}
          className="bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg shadow hover:shadow-lg transition flex items-center gap-2 active:scale-95 shrink-0"
        >
          <Compass className="w-4 h-4 text-amber-200" />
          <span>Launch Competency Mapping</span>
        </button>
      </div>

      {/* 2. Four Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Competency Readiness */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-2">
              <span className="uppercase tracking-wider text-[11px]">Competency Readiness</span>
              <TrendingUp className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">
              {user.competencyReadiness || 63}%
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
              <div
                className="bg-sky-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${user.competencyReadiness || 63}%` }}
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            4 critical gaps identified
          </p>
        </div>

        {/* Card 2: Enrolled Curricula */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-2">
              <span className="uppercase tracking-wider text-[11px]">Enrolled Curricula</span>
              <BookOpen className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">
              {enrolledCourses.length}
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            {completedCourses.length} completed • {enrolledCourses.length - completedCourses.length} in-progress
          </p>
        </div>

        {/* Card 3: Assessment Pass Rate */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-2">
              <span className="uppercase tracking-wider text-[11px]">Assessment Pass Rate</span>
              <Award className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{passRate}%</div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            {completedCourses.length} of {enrolledCourses.length} attempts passed
          </p>
        </div>

        {/* Card 4: NIC Certificates */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-semibold mb-2">
              <span className="uppercase tracking-wider text-[11px]">NIC Certificates</span>
              <ShieldCheck className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900">
              {userCertificates.length}
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3 text-emerald-600 font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Tamper-proof verifiable
          </p>
        </div>
      </div>

      {/* 3. Competency Engine Notification Callout matching Screenshot Page 34 */}
      <div className="bg-[#f0f7ff] border border-[#bae0ff] rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
        <div className="flex items-start space-x-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#0050b3] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#1890ff] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                COMPETENCY ENGINE
              </span>
              <span className="text-xs font-bold text-slate-800">
                Competency Gap Analysis & Senior Trainer Matching
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900 mt-1">
              System identified 4 critical competency gap(s) against Satellite & Radar Meteorology benchmarks.
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              The automated engine matches your gaps against qualified senior trainers and curates precision capacity building modules.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('competency')}
          className="bg-[#0050b3] hover:bg-[#003a8c] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition whitespace-nowrap shadow-xs flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>VIEW GAP MATRIX</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4. Enrolled Curricula & Active Progress Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">My Active Enrolled Curricula</h3>
            <p className="text-xs text-slate-500">
              Continue your structured coursework across accredited training institutes.
            </p>
          </div>
          <button
            onClick={() => onNavigate('courses')}
            className="text-xs font-bold text-sky-700 hover:text-sky-800 flex items-center gap-1"
          >
            <span>Browse All 20 Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {enrolledCourses.map((c) => (
            <div
              key={c.id}
              className="p-5 hover:bg-slate-50 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded text-xs border border-sky-200">
                    {c.code}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {c.level}
                  </span>
                  {c.completed ? (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Completed • Certificate Issued
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      In-Progress ({c.progress}%)
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-slate-900 text-sm">{c.title}</h4>
                <p className="text-xs text-slate-600 line-clamp-1">{c.description}</p>
                <p className="text-[11px] text-slate-500">
                  Trainer: {c.trainer.name} • {c.trainer.designation} ({c.trainer.institute})
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-slate-700">{c.progress}% Finished</div>
                  <div className="w-28 bg-slate-200 rounded-full h-1.5 mt-1 overflow-hidden">
                    <div
                      className="bg-emerald-600 h-1.5 rounded-full"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => onSelectCourse(c)}
                  className="bg-[#082142] hover:bg-[#143b6c] text-white text-xs font-semibold px-4 py-2 rounded-lg transition flex items-center gap-1.5"
                >
                  <PlayCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>{c.completed ? 'Review Course' : 'Continue Module'}</span>
                </button>

                {c.completed && c.certificateId && (
                  <button
                    onClick={() => {
                      const cert = certificates.find((r) => r.courseCode === c.code);
                      if (cert) onViewCertificate(cert);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition flex items-center gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Bottom Two Columns: Upcoming Assessments & Recent Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upcoming Assessments */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">UPCOMING ASSESSMENTS</h3>
              <p className="text-xs text-slate-500">Objective evaluations scheduled for your enrolled modules.</p>
            </div>
            <button
              onClick={() => onNavigate('courses')}
              className="text-xs font-bold text-sky-700 hover:underline flex items-center gap-1"
            >
              <span>Attempt Assessments</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="border border-slate-100 rounded-lg p-4 bg-slate-50 space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-bold text-xs text-slate-900">RAD-101 Comprehensive Exam</span>
                <p className="text-[11px] text-slate-500">Dual-Pol Interpretation & Severe Storm Nowcasting</p>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                Available Now
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-600">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> 2 Questions • 10 mins
              </span>
              <span>Passing: 70%</span>
            </div>
            <button
              onClick={() => {
                const rad = courses.find((c) => c.code === 'RAD-101');
                if (rad) onSelectCourse(rad);
              }}
              className="w-full py-1.5 bg-amber-500 hover:bg-amber-600 text-[#082142] font-bold text-xs rounded transition text-center"
            >
              Take Assessment Now
            </button>
          </div>
        </div>

        {/* Recent Certifications */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">RECENT CERTIFICATIONS</h3>
              <p className="text-xs text-slate-500">Latest verifiable competency certificates issued to you.</p>
            </div>
            <button
              onClick={() => onNavigate('verify')}
              className="text-xs font-bold text-sky-700 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {userCertificates.length > 0 ? (
            <div className="space-y-3">
              {userCertificates.map((cert) => (
                <div
                  key={cert.certificateId}
                  className="p-3.5 border border-emerald-200 bg-emerald-50/50 rounded-lg flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">{cert.courseTitle}</h4>
                      <p className="text-[10px] text-slate-500">
                        Cert ID: <span className="font-mono font-semibold">{cert.certificateId}</span> • Score: {cert.score}%
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onViewCertificate(cert)}
                    className="px-3 py-1 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs rounded transition shadow-2xs"
                  >
                    View & Print
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-lg">
              <FileCheck className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p>No certificates issued yet. Complete a course and pass its assessment to earn your first certified credential!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
