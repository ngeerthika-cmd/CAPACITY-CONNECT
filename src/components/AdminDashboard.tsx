import React from 'react';
import {
  Users,
  ShieldCheck,
  BookOpen,
  Award,
  FileCheck,
  TrendingUp,
  UserCheck,
  BarChart3,
  FileText,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Building2,
} from 'lucide-react';
import { UserProfile, Course, CertificateRecord } from '../types';

interface AdminDashboardProps {
  user: UserProfile;
  courses: Course[];
  certificates: CertificateRecord[];
  onNavigate: (view: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  courses,
  certificates,
  onNavigate,
}) => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-6">
      {/* 1. Header Banner matching Screenshot Page 13 */}
      <div className="bg-[#0b284e] text-white rounded-xl p-6 sm:p-8 border border-[#1b487e] shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            MINISTRY ADMINISTRATION PORTAL • JOINT SECRETARY / ADMINISTRATOR CONSOLE
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Capacity Connect Administrative Command
          </h2>
          <p className="text-xs sm:text-sm text-sky-200">
            Institutional oversight for MoES institutions: IMD, NCMRWF, INCOIS, IITM, and NIOT.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('directory')}
            className="bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg shadow transition flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <Users className="w-4 h-4 text-sky-300" />
            <span>OFFICER DIRECTORY</span>
          </button>

          <button
            onClick={() => onNavigate('approvals')}
            className="bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg shadow transition flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>MANAGE OFFICER APPROVALS (0)</span>
          </button>
        </div>
      </div>

      {/* 2. Six Key Metrics matching Screenshot Page 13 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Metric 1: Total Officers */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Total Officers
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">66</div>
          <p className="text-[10px] text-slate-400 mt-1">Registered across cadre</p>
        </div>

        {/* Metric 2: Faculty Trainers */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Faculty Trainers
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">10</div>
          <p className="text-[10px] text-slate-400 mt-1">STI accredited faculty</p>
        </div>

        {/* Metric 3: Officer Trainees */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Officer Trainees
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">50</div>
          <p className="text-[10px] text-slate-400 mt-1">Active scientific personnel</p>
        </div>

        {/* Metric 4: Curricula */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Curricula
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">36</div>
          <p className="text-[10px] text-slate-400 mt-1">Synchronized courses</p>
        </div>

        {/* Metric 5: Assessments */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Assessments
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">72</div>
          <p className="text-[10px] text-slate-400 mt-1">Objective examinations</p>
        </div>

        {/* Metric 6: Certificates */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Certificates
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">94</div>
          <p className="text-[10px] text-emerald-600 font-semibold mt-1">NIC Verifiable</p>
        </div>
      </div>

      {/* 3. Four Management Cards matching Screenshot Page 13 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: User Approvals & RBAC */}
        <div
          onClick={() => onNavigate('approvals')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-3 group-hover:bg-sky-600 group-hover:text-white transition">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 group-hover:text-sky-700 transition">
              USER APPROVALS & RBAC
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Review pending registrations, verify institutional credentials, approve or reject applications with official reasons.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-sky-700 group-hover:translate-x-1 transition">
            Review Clearance Queue →
          </div>
        </div>

        {/* Card 2: Organizational Analytics */}
        <div
          onClick={() => onNavigate('competency')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 group-hover:text-emerald-700 transition">
              ORGANIZATIONAL ANALYTICS
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Examine enrollment trends, pass rates, department-wise completion benchmarks, and competency gap distribution.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-emerald-700 group-hover:translate-x-1 transition">
            Inspect Analytics Matrix →
          </div>
        </div>

        {/* Card 3: Content & Circulars */}
        <div
          onClick={() => onNavigate('resources')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-amber-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 group-hover:text-amber-700 transition">
              CONTENT & CIRCULARS
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Publish official ministry entries, capacity building circulars, and cadre achievement announcements.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-amber-700 group-hover:translate-x-1 transition">
            Publish New Circular →
          </div>
        </div>

        {/* Card 4: Audit Trail & Reliability */}
        <div
          onClick={() => onNavigate('competency')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-purple-500 transition cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 group-hover:text-purple-700 transition">
              AUDIT TRAIL & RELIABILITY
            </h3>
            <p className="text-slate-600 text-xs mt-2 leading-relaxed">
              Inspect immutable security audit logs, actor timestamps, and automated database backup & recovery architecture.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-purple-700 group-hover:translate-x-1 transition">
            View Security Logs →
          </div>
        </div>
      </div>

      {/* 4. Pending Officer Clearance Queue matching Screenshot Page 13 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
            PENDING OFFICER CLEARANCE QUEUE (0)
          </h3>
          <button
            onClick={() => onNavigate('directory')}
            className="text-xs font-bold text-sky-700 hover:underline"
          >
            Open Full Verification Desk →
          </button>
        </div>

        <div className="py-8 text-center text-slate-400 text-xs space-y-1">
          <p>No pending registrations. All officer applications have been evaluated.</p>
        </div>
      </div>
    </div>
  );
};
