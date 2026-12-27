import React, { useState } from 'react';
import {
  X,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
  KeyRound,
  CheckCircle2,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { PortalRole, UserProfile } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'signin' | 'register' | 'forgot'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<PortalRole>('trainee');
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('Satellite & Radar Meteorology');

  // Forgot password states
  const [forgotEmail, setForgotEmail] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  if (!isOpen) return null;

  // Handle Login: ANY email and password works!
  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveEmail = email.trim() || 'officer@imd.gov.in';

    // If matches preset user emails, use their existing rich profile, else generate matching profile
    let matchedProfile = Object.values(INITIAL_USERS).find(
      (u) => u.email.toLowerCase() === effectiveEmail.toLowerCase()
    );

    if (!matchedProfile) {
      // Create active officer profile for any provided email
      const nameParts = effectiveEmail.split('@')[0].replace(/[._-]/g, ' ');
      const computedName =
        fullName.trim() ||
        nameParts
          .split(' ')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ') ||
        'Cadre Officer';

      matchedProfile = {
        id: `user-${Date.now()}`,
        name: computedName,
        email: effectiveEmail,
        role: selectedRole,
        title:
          selectedRole === 'admin'
            ? 'Joint Secretary / Administrative Officer'
            : selectedRole === 'trainer'
            ? 'Senior Faculty Trainer (MoES STI)'
            : 'Operational Forecaster Grade II, IMD',
        department: department || 'Department of Satellite & Radar Meteorology',
        avatarInitials: computedName
          .split(' ')
          .map((n) => n[0])
          .join('')
          .substring(0, 2)
          .toUpperCase(),
        verified: true,
        qualification: 'M.Sc Atmospheric Sciences / Tech',
        experience: '5 Years MoES Cadre',
        competencyReadiness: selectedRole === 'trainee' ? 63 : 95,
      };
    } else {
      // If user selected a specific portal role in radio, respect that
      matchedProfile = {
        ...matchedProfile,
        role: selectedRole,
      };
    }

    onLoginSuccess(matchedProfile);
    onClose();
  };

  // Quick preset click
  const handleQuickLogin = (role: PortalRole) => {
    const user = INITIAL_USERS[role];
    onLoginSuccess(user);
    onClose();
  };

  // Handle Forgot Password flow
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      setForgotEmail('officer@imd.gov.in');
    }
    setOtpStep(true);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      setOtpStep(false);
      setMode('signin');
      setEmail(forgotEmail || 'priyasharma@imd.gov.in');
      setPassword('newPassword123');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden transform transition-all animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#082142] text-white p-5 relative border-b border-[#133b6b]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded bg-amber-400/20 border border-amber-400 flex items-center justify-center text-amber-300 font-bold text-xs">
              MoES
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Capacity Connect Portal</h2>
              <p className="text-xs text-sky-200">Official Cadre Single Sign-On (SSO)</p>
            </div>
          </div>

          {/* Tab Selector */}
          {mode !== 'forgot' && (
            <div className="flex space-x-2 mt-4 pt-2 border-t border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`flex-1 py-1.5 font-semibold text-center rounded transition ${
                  mode === 'signin'
                    ? 'bg-amber-400 text-[#082142]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Officer Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 py-1.5 font-semibold text-center rounded transition ${
                  mode === 'register'
                    ? 'bg-amber-400 text-[#082142]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                New Cadre Registration
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6">
          {mode === 'forgot' ? (
            /* Forgot Password Flow */
            <div>
              <div className="text-center mb-5">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">Reset Officer Password</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Enter your MoES / IMD official email address to receive password recovery code.
                </p>
              </div>

              {resetSuccess ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <p className="font-bold text-emerald-900 text-sm">Password Successfully Reset!</p>
                  <p className="text-xs text-emerald-700">
                    Redirecting to Sign In with your new credentials...
                  </p>
                </div>
              ) : !otpStep ? (
                <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Official Government Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="officer.name@imd.gov.in"
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#082142] focus:border-[#082142] outline-hidden text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#082142] hover:bg-[#143b6c] text-white font-bold py-2.5 rounded-lg shadow transition flex items-center justify-center gap-2"
                  >
                    <span>Send Verification Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode('signin')}
                    className="w-full text-center text-slate-500 hover:text-slate-800 text-xs py-1"
                  >
                    ← Back to Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPassword} className="space-y-3 text-xs">
                  <div className="p-2.5 bg-blue-50 text-blue-900 rounded border border-blue-200 text-xs">
                    Verification code sent to <strong>{forgotEmail || 'officer@imd.gov.in'}</strong>.
                    (Use demo code: <strong>2026</strong>)
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      4-Digit MoES OTP Code
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="e.g. 2026"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-center tracking-widest font-mono text-base focus:ring-2 focus:ring-[#082142] outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter at least 6 characters"
                        className="w-full pl-9 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold py-2.5 rounded-lg shadow transition mt-2"
                  >
                    Confirm & Update Password
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpStep(false)}
                    className="w-full text-center text-slate-500 hover:text-slate-800 text-xs py-1"
                  >
                    Change Email
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* Sign In / Register Form */
            <form onSubmit={handleSubmitLogin} className="space-y-4 text-xs">
              {/* Role Selection radio cards */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Select Destination Portal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label
                    className={`border rounded-lg p-2 text-center cursor-pointer transition ${
                      selectedRole === 'trainee'
                        ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="trainee"
                      checked={selectedRole === 'trainee'}
                      onChange={() => setSelectedRole('trainee')}
                      className="sr-only"
                    />
                    <span className="block font-bold text-slate-900 text-[11px]">Trainee</span>
                    <span className="text-[10px] text-slate-500">Forecaster</span>
                  </label>

                  <label
                    className={`border rounded-lg p-2 text-center cursor-pointer transition ${
                      selectedRole === 'trainer'
                        ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="trainer"
                      checked={selectedRole === 'trainer'}
                      onChange={() => setSelectedRole('trainer')}
                      className="sr-only"
                    />
                    <span className="block font-bold text-slate-900 text-[11px]">Trainer</span>
                    <span className="text-[10px] text-slate-500">STI Faculty</span>
                  </label>

                  <label
                    className={`border rounded-lg p-2 text-center cursor-pointer transition ${
                      selectedRole === 'admin'
                        ? 'border-purple-600 bg-purple-50 ring-1 ring-purple-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={selectedRole === 'admin'}
                      onChange={() => setSelectedRole('admin')}
                      className="sr-only"
                    />
                    <span className="block font-bold text-slate-900 text-[11px]">Admin</span>
                    <span className="text-[10px] text-slate-500">Secretary</span>
                  </label>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Officer Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                    />
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Address
                  <span className="text-[11px] font-normal text-slate-400 ml-1">
                    (Any email accepted)
                  </span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      selectedRole === 'admin'
                        ? 'secretary@moes.gov.in'
                        : selectedRole === 'trainer'
                        ? 'dr.soma.sen@imd.gov.in'
                        : 'priyasharma@imd.gov.in'
                    }
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                  />
                </div>
              </div>

              {/* Password Input with EYE toggle */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-slate-700">
                    Password
                    <span className="text-[11px] font-normal text-slate-400 ml-1">
                      (Any password accepted)
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-amber-700 hover:text-amber-800 text-[11px] hover:underline font-semibold"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password..."
                    className="w-full pl-9 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden"
                  />
                  {/* Eye toggle icon */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 transition"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    MoES Department / Division
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#082142] outline-hidden bg-white"
                    >
                      <option>Satellite & Radar Meteorology</option>
                      <option>Numerical Weather Prediction (NWP)</option>
                      <option>Ocean Observations & Modeling</option>
                      <option>Atmospheric Chemistry & Air Quality</option>
                      <option>Cyclone Warning</option>
                      <option>Seismology & Geophysics</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold py-2.5 rounded-lg shadow transition flex items-center justify-center gap-2 text-sm mt-3"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {mode === 'signin'
                    ? `Sign In as ${selectedRole.toUpperCase()}`
                    : 'Complete Cadre Registration'}
                </span>
              </button>

              {/* 5 Trainee & 5 Trainer Accounts Roster Drawer */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-[10px] uppercase font-bold text-slate-500 text-center tracking-wider">
                  Individual Officer Accounts (5 Trainees & 5 Trainers)
                </p>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  <div className="text-[10px] font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded">
                    5 Trainee Accounts (Password: trainee123)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
                    {[
                      { name: '1. Priya Sharma', email: 'priya.sharma@imd.gov.in', dept: 'Radar & Satellite' },
                      { name: '2. Arjun Patel', email: 'arjun.patel@ncmrwf.gov.in', dept: 'NWP Modeling' },
                      { name: '3. Ankita Bansal', email: 'ankita.bansal@imd.gov.in', dept: 'Air Quality' },
                      { name: '4. Vikram Singh', email: 'vikram.singh@incois.gov.in', dept: 'Ocean Modeling' },
                      { name: '5. Meera Nair', email: 'meera.nair@imd.gov.in', dept: 'Cyclone Warning' },
                    ].map((t) => (
                      <button
                        key={t.email}
                        type="button"
                        onClick={() => {
                          setEmail(t.email);
                          setPassword('trainee123');
                          setSelectedRole('trainee');
                        }}
                        className="text-left p-1.5 rounded bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition"
                      >
                        <div className="font-bold text-slate-800 truncate">{t.name}</div>
                        <div className="text-[9px] text-slate-500 truncate">{t.dept}</div>
                      </button>
                    ))}
                  </div>

                  <div className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded mt-2">
                    5 Faculty Trainer Accounts (Password: trainer123)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
                    {[
                      { name: '1. Dr. Soma Sen', email: 'dr.soma.sen@imd.gov.in', dept: 'STI Radar Faculty' },
                      { name: '2. Dr. Mukesh Yadav', email: 'mukesh.yadav@imd.gov.in', dept: 'NWP Faculty' },
                      { name: '3. Dr. Deepika Rao', email: 'deepika.rao@incois.gov.in', dept: 'Ocean Modeling' },
                      { name: '4. Dr. Rajesh Kumar', email: 'rajesh.kumar@ncmrwf.gov.in', dept: 'Chem-Weather' },
                      { name: '5. Dr. Kavita Sharma', email: 'kavita.sharma@ncmrwf.gov.in', dept: 'HPC Pratyush' },
                    ].map((tr) => (
                      <button
                        key={tr.email}
                        type="button"
                        onClick={() => {
                          setEmail(tr.email);
                          setPassword('trainer123');
                          setSelectedRole('trainer');
                        }}
                        className="text-left p-1.5 rounded bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 transition"
                      >
                        <div className="font-bold text-slate-800 truncate">{tr.name}</div>
                        <div className="text-[9px] text-slate-500 truncate">{tr.dept}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
