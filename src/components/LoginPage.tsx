import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  User,
  KeyRound,
  CheckCircle2,
  Building2,
  ArrowRight,
  Sparkles,
  Users,
  Award,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { PortalRole, UserProfile } from '../types';
import { PRESET_ACCOUNTS } from '../data/mockData';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
  onExplorePublicPortal: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onExplorePublicPortal,
}) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'preset-accounts' | 'forgot'>('signin');
  const [selectedRole, setSelectedRole] = useState<PortalRole>('trainee');
  const [email, setEmail] = useState('priya.sharma@imd.gov.in');
  const [password, setPassword] = useState('trainee123');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot password states
  const [forgotEmail, setForgotEmail] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  // Pre-filtered accounts
  const traineeAccounts = PRESET_ACCOUNTS.filter((a) => a.role === 'trainee');
  const trainerAccounts = PRESET_ACCOUNTS.filter((a) => a.role === 'trainer');
  const adminAccount = PRESET_ACCOUNTS.find((a) => a.role === 'admin')!;

  const handleSelectPreset = (acc: (typeof PRESET_ACCOUNTS)[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setSelectedRole(acc.role);
    onLoginSuccess(acc.profile);
  };

  const handleAutofill = (acc: (typeof PRESET_ACCOUNTS)[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setSelectedRole(acc.role);
    setActiveTab('signin');
  };

  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveEmail = email.trim() || 'officer@imd.gov.in';

    // Find if it matches one of the preset accounts
    const found = PRESET_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === effectiveEmail.toLowerCase()
    );

    if (found) {
      onLoginSuccess(found.profile);
      return;
    }

    // Support ANY email and password entered by user!
    const namePart = effectiveEmail.split('@')[0].replace(/[._-]/g, ' ');
    const computedName =
      namePart
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ') || 'Cadre Officer';

    const customProfile: UserProfile = {
      id: `user-${Date.now()}`,
      name: computedName,
      email: effectiveEmail,
      role: selectedRole,
      title:
        selectedRole === 'admin'
          ? 'Ministry Joint Secretary / Cadre Command'
          : selectedRole === 'trainer'
          ? 'Senior Faculty Trainer (MoES STI)'
          : 'Operational Forecaster Grade II, IMD',
      department:
        selectedRole === 'trainer'
          ? 'MoES Staff Training Institute (STI), Pune'
          : selectedRole === 'admin'
          ? 'Ministry of Earth Sciences, New Delhi'
          : 'Department of Satellite & Radar Meteorology',
      avatarInitials: computedName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase(),
      verified: true,
      qualification: 'M.Sc Atmospheric Sciences / Tech',
      experience: '5 Years MoES Service',
      competencyReadiness: selectedRole === 'trainee' ? 63 : 95,
    };

    onLoginSuccess(customProfile);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpStep(true);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      setOtpStep(false);
      setActiveTab('signin');
      setPassword('newPassword2026');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#05172e] text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-900">
      {/* Top Government Masthead matching screenshot */}
      <div className="bg-[#031122] text-[#b0c4de] text-xs px-4 sm:px-8 py-2 flex flex-wrap justify-between items-center border-b border-[#0f3360]">
        <div className="flex items-center space-x-3">
          <span className="font-semibold text-white tracking-wider flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#f97316]"></span>
            <span>GOVERNMENT OF INDIA</span>
            <span className="text-amber-300 font-medium text-[11px]">BHARAT SARKAR</span>
          </span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline text-slate-300 text-[11px]">
            Ministry of Earth Sciences (MoES) & India Meteorological Department (IMD)
          </span>
        </div>

        <div className="flex items-center space-x-4 text-[11px]">
          <span className="text-slate-400">National Competency & Cadre Accreditation Portal</span>
          <button
            onClick={onExplorePublicPortal}
            className="text-amber-400 hover:text-amber-300 underline font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>Explore Public Catalog</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Login Container */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-8 py-8 flex flex-col justify-center">
        {/* Brand Bar Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center space-x-3 bg-[#0a2346] px-4 py-1.5 rounded-full border border-sky-600/30 mb-2">
            <div className="w-6 h-6 rounded bg-amber-400 text-[#082142] flex items-center justify-center font-bold text-[10px]">
              MoES
            </div>
            <span className="text-xs font-semibold text-sky-200 uppercase tracking-widest">
              CAPACITY CONNECT • MISSION KARMAYOGI (NPCSCB)
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            National Cadre Single Sign-On (SSO) Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Official Competency Management, Certification & Training Portal for IMD, NCMRWF, INCOIS, IITM, and NIOT.
          </p>
        </div>

        {/* Centered Cadre Login Card */}
        <div className="max-w-2xl mx-auto w-full">
          {/* Main Login / Reset Card */}
          <div className="bg-white text-slate-900 rounded-2xl shadow-2xl border-2 border-[#16437e] overflow-hidden">
            {/* Form Top Navigation Tabs */}
            <div className="bg-[#082142] text-white p-4 sm:p-5 flex justify-between items-center border-b border-[#133b6b]">
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <span>Cadre Access Gateway</span>
                </h2>
                <p className="text-[11px] text-sky-200">
                  Enter your credentials or choose from individual officer accounts
                </p>
              </div>

              <div className="flex space-x-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('signin')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                    activeTab === 'signin'
                      ? 'bg-amber-400 text-[#082142]'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('preset-accounts')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                    activeTab === 'preset-accounts'
                      ? 'bg-amber-400 text-[#082142]'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  Account change
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              {activeTab === 'forgot' ? (
                /* Forgot Password Form */
                <div className="space-y-5">
                  <div className="text-center space-y-1">
                    <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-2">
                      <KeyRound className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Reset Officer Password</h3>
                    <p className="text-xs text-slate-500">
                      Enter your registered MoES / IMD official email to receive a secure OTP.
                    </p>
                  </div>

                  {resetSuccess ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                      <p className="font-bold text-emerald-950 text-sm">Password Updated Successfully!</p>
                      <p className="text-xs text-emerald-700">
                        Redirecting to Sign In with new password...
                      </p>
                    </div>
                  ) : !otpStep ? (
                    <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Official Government Email
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="email"
                            required
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            placeholder="priya.sharma@imd.gov.in"
                            className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#082142] hover:bg-[#143b6c] text-white font-bold rounded-lg shadow transition cursor-pointer"
                      >
                        Send MoES Verification Code
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab('signin')}
                        className="w-full text-center text-slate-500 hover:text-slate-800 text-xs py-1"
                      >
                        ← Back to Sign In
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
                      <div className="p-2.5 bg-sky-50 text-sky-900 rounded-lg border border-sky-200">
                        Verification code dispatched to <strong>{forgotEmail || 'priya.sharma@imd.gov.in'}</strong>. (Demo Code: <strong>2026</strong>)
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          4-Digit Verification OTP
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="2026"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-center tracking-widest font-mono text-base font-bold focus:ring-2 focus:ring-[#082142] outline-hidden"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          New Secure Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password (min 6 chars)..."
                            className="w-full pl-9 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold rounded-lg shadow transition cursor-pointer"
                      >
                        Update Password & Continue
                      </button>
                    </form>
                  )}
                </div>
              ) : activeTab === 'preset-accounts' ? (
                /* 10 Accounts Selector in Form */
                <div className="space-y-5 text-xs">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1">
                      1-Click Cadre Login (Choose any account)
                    </h3>
                    <p className="text-slate-500">
                      Select any officer below to instantly load their customized dashboard and competencies.
                    </p>
                  </div>

                  {/* 5 Trainees */}
                  <div className="space-y-2">
                    <span className="font-bold text-sky-800 text-[11px] uppercase tracking-wider block">
                      5 Trainee Officer Accounts (Password: trainee123)
                    </span>
                    <div className="space-y-1.5">
                      {traineeAccounts.map((acc, idx) => (
                        <div
                          key={acc.email}
                          onClick={() => handleSelectPreset(acc)}
                          className="p-2.5 rounded-lg border border-slate-200 hover:border-sky-500 hover:bg-sky-50/60 transition cursor-pointer flex justify-between items-center group"
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-[10px]">
                              {idx + 1}
                            </span>
                            <div>
                              <div className="font-bold text-slate-900 group-hover:text-sky-700">
                                {acc.profile.name}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {acc.profile.title} • {acc.profile.department}
                              </div>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 bg-sky-600 text-white rounded text-[11px] font-bold group-hover:bg-sky-700">
                            Login →
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5 Trainers */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="font-bold text-amber-800 text-[11px] uppercase tracking-wider block">
                      5 Faculty Trainer Accounts (Password: trainer123)
                    </span>
                    <div className="space-y-1.5">
                      {trainerAccounts.map((acc, idx) => (
                        <div
                          key={acc.email}
                          onClick={() => handleSelectPreset(acc)}
                          className="p-2.5 rounded-lg border border-slate-200 hover:border-amber-500 hover:bg-amber-50/60 transition cursor-pointer flex justify-between items-center group"
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-[10px]">
                              {idx + 1}
                            </span>
                            <div>
                              <div className="font-bold text-slate-900 group-hover:text-amber-700">
                                {acc.profile.name}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {acc.profile.title} • {acc.profile.department}
                              </div>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 bg-amber-600 text-white rounded text-[11px] font-bold group-hover:bg-amber-700">
                            Login →
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Admin */}
                  <div className="pt-2 border-t border-slate-100">
                    <div
                      onClick={() => handleSelectPreset(adminAccount)}
                      className="p-2.5 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100/80 transition cursor-pointer flex justify-between items-center group"
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="w-6 h-6 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-[10px]">
                          ★
                        </span>
                        <div>
                          <div className="font-bold text-purple-950">
                            {adminAccount.profile.name} (Administrator)
                          </div>
                          <div className="text-[10px] text-purple-700">
                            Secretary, Ministry of Earth Sciences (Password: admin123)
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-purple-700 text-white rounded text-[11px] font-bold">
                        Admin Login →
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Primary Sign In Form */
                <form onSubmit={handleSubmitLogin} className="space-y-4 text-xs">
                  {/* Portal Selection Tabs */}
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-2">
                      Choose Target Portal
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole('trainee');
                          setEmail('priya.sharma@imd.gov.in');
                          setPassword('trainee123');
                        }}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                          selectedRole === 'trainee'
                            ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-600 text-sky-900 font-bold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <Users className="w-4 h-4 mx-auto mb-1 text-sky-600" />
                        <span className="block text-xs">Trainee Portal</span>
                        <span className="text-[10px] text-slate-500 font-normal">Officer Cadre</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole('trainer');
                          setEmail('dr.soma.sen@imd.gov.in');
                          setPassword('trainer123');
                        }}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                          selectedRole === 'trainer'
                            ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500 text-amber-900 font-bold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <Award className="w-4 h-4 mx-auto mb-1 text-amber-600" />
                        <span className="block text-xs">Trainer Portal</span>
                        <span className="text-[10px] text-slate-500 font-normal">Faculty Console</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole('admin');
                          setEmail('secretary@moes.gov.in');
                          setPassword('admin123');
                        }}
                        className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                          selectedRole === 'admin'
                            ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-600 text-purple-900 font-bold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-purple-600" />
                        <span className="block text-xs">Admin Portal</span>
                        <span className="text-[10px] text-slate-500 font-normal">Command Console</span>
                      </button>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Email Address
                      <span className="text-[11px] font-normal text-slate-400 ml-1.5">
                        (Any email allowed)
                      </span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="officer.name@imd.gov.in"
                        className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Password with Eye Show/Hide Toggle */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="font-semibold text-slate-700">
                        Password
                        <span className="text-[11px] font-normal text-slate-400 ml-1.5">
                          (Any password allowed)
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setActiveTab('forgot')}
                        className="text-amber-700 hover:text-amber-800 font-bold hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password..."
                        className="w-full pl-9 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-extrabold text-sm uppercase tracking-wider py-3 rounded-lg shadow-md transition flex items-center justify-center gap-2 cursor-pointer active:scale-95 mt-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Enter {selectedRole.toUpperCase()} Dashboard</span>
                  </button>

                  <div className="pt-2 text-center text-slate-400 text-[11px]">
                    Tip: Click <strong className="text-slate-700">Account change</strong> above for 1-click access to all 5 Trainees and 5 Trainers!
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="text-slate-500 text-[11px]">Public Guest Access:</span>
                    <button
                      type="button"
                      onClick={onExplorePublicPortal}
                      className="text-amber-700 hover:text-amber-900 font-bold underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Explore 20 Courses</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="bg-[#031122] text-slate-400 text-[10px] text-center py-3 border-t border-[#0f3360]">
        Ministry of Earth Sciences, Government of India • Prithvi Bhavan, Lodhi Road, New Delhi - 110003
      </div>
    </div>
  );
};
