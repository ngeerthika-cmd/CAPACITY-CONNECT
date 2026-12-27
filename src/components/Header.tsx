import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  LogOut,
  Menu,
  X,
  Compass,
  BookOpen,
  FolderArchive,
  Search,
  ShieldCheck,
  FlaskConical,
  MessageSquare,
  LayoutDashboard,
  Globe,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { UserProfile, PortalRole } from '../types';

interface HeaderProps {
  currentUser: UserProfile | null;
  currentRole: PortalRole;
  currentView: string;
  onNavigate: (view: string) => void;
  onSwitchRole: (role: PortalRole) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentRole,
  currentView,
  onNavigate,
  onSwitchRole,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [language, setLanguage] = useState<'EN' | 'HI'>('EN');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'competency', label: 'Competency Mapping (Core)', icon: Compass },
    { id: 'courses', label: 'Courses & Catalog', icon: BookOpen },
    { id: 'resources', label: 'Resource Library', icon: FolderArchive },
    { id: 'search', label: 'Global Search', icon: Search },
    { id: 'verify', label: 'Verify Certificate', icon: ShieldCheck },
    { id: 'lab', label: 'Practical Lab', icon: FlaskConical },
    { id: 'forum', label: 'Knowledge Exchange', icon: MessageSquare },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* 1. Indian Government Top Banner */}
      <div className="bg-[#03182e] text-[#b0c4de] text-xs px-4 sm:px-8 py-1.5 flex flex-wrap justify-between items-center border-b border-[#0f3360]">
        <div className="flex items-center space-x-3">
          <span className="font-semibold text-white tracking-wider flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#f97316]"></span>
            <span>GOVERNMENT OF INDIA</span>
            <span className="text-amber-300 font-medium text-[11px] tracking-normal">BHARAT SARKAR</span>
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            Ministry of Earth Sciences (MoES) & India Meteorological Department (IMD)
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs ml-auto">
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-amber-300 bg-[#0f2c4d] px-2 py-0.5 rounded border border-[#1f4e79]">
            <span>OFFICIAL PORTAL:</span>
            <a
              href="https://moes.gov.in"
              target="_blank"
              rel="noreferrer"
              className="hover:underline flex items-center gap-0.5 text-white"
            >
              moes.gov.in <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Primary Portal Branding Bar */}
      <div className="bg-[#082142] text-white px-4 sm:px-8 py-3.5 flex justify-between items-center border-b border-[#143b6c]">
        {/* Brand Logo & Titles */}
        <div
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => onNavigate('dashboard')}
        >
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#1e40af] via-[#1d4ed8] to-[#0369a1] border border-amber-400/40 p-1 flex items-center justify-center shadow-inner group-hover:border-amber-400 transition">
            <div className="text-center font-bold">
              <span className="block text-[11px] text-amber-300 leading-none">MoES</span>
              <span className="block text-[8px] tracking-tight text-white/90">IMD</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition">
                CAPACITY CONNECT
              </h1>
              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                MoES + IMD
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-sky-200/80 tracking-wide font-medium">
              NATIONAL COMPETENCY MANAGEMENT & LEARNING PORTAL
            </p>
          </div>
        </div>

        {/* Right side controls: Role switch, User Profile or Sign In */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {currentUser ? (
            <>
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 rounded-full hover:bg-[#143b6c] text-sky-200 hover:text-white transition relative"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-[#082142]" />
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-lg shadow-xl border border-slate-200 py-2 z-50 text-xs">
                    <div className="px-3 py-1.5 font-bold border-b border-slate-100 text-slate-900 flex justify-between items-center">
                      <span>Officer Notifications</span>
                      <span className="text-[10px] bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded-full font-semibold">
                        2 new
                      </span>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                      <div className="p-3 hover:bg-slate-50 transition">
                        <p className="font-semibold text-slate-900">RAD-101 Module Completed</p>
                        <p className="text-slate-600 mt-0.5">
                          Dual-Polarization Hydrometeor assessment successfully submitted.
                        </p>
                        <span className="text-[10px] text-slate-400 mt-1 block">10 mins ago</span>
                      </div>
                      <div className="p-3 hover:bg-slate-50 transition">
                        <p className="font-semibold text-slate-900">Cadre Benchmark Update</p>
                        <p className="text-slate-600 mt-0.5">
                          New MoES 2026-27 Competency Matrix is now live for all cadre officers.
                        </p>
                        <span className="text-[10px] text-slate-400 mt-1 block">2 hours ago</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Portal Switcher Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center space-x-2 bg-[#0e305d] hover:bg-[#16437d] border border-[#215a9e] px-2.5 py-1.5 rounded-md transition text-xs"
                >
                  <div className="text-left hidden sm:block">
                    <div className="text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <span>Portal: {currentRole}</span>
                    </div>
                    <div className="text-white text-xs font-semibold truncate max-w-[150px]">
                      {currentUser.name}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="hidden md:inline">Verified</span>
                  </span>

                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/50 flex items-center justify-center font-bold text-xs">
                    {currentUser.avatarInitials}
                  </div>

                  <ChevronDown className="w-3.5 h-3.5 text-sky-200" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white text-slate-800 rounded-lg shadow-xl border border-slate-200 py-2 z-50 text-xs">
                    <div className="px-3 py-2 border-b border-slate-100 bg-slate-50">
                      <p className="text-[11px] text-slate-500">Currently Logged In As</p>
                      <p className="font-bold text-slate-900">{currentUser.name}</p>
                      <p className="text-slate-500 text-[11px]">{currentUser.title}</p>
                    </div>

                    <div className="p-2 space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                        Switch Active Portal
                      </p>
                      <button
                        onClick={() => {
                          onSwitchRole('trainee');
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded flex items-center justify-between transition ${
                          currentRole === 'trainee'
                            ? 'bg-sky-50 text-sky-900 font-semibold border-l-4 border-sky-600'
                            : 'hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-medium">Trainee Officer Portal</div>
                          <div className="text-[10px] text-slate-500">Priya Sharma (Forecaster II)</div>
                        </div>
                        {currentRole === 'trainee' && <UserCheck className="w-4 h-4 text-sky-600" />}
                      </button>

                      <button
                        onClick={() => {
                          onSwitchRole('trainer');
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded flex items-center justify-between transition ${
                          currentRole === 'trainer'
                            ? 'bg-amber-50 text-amber-900 font-semibold border-l-4 border-amber-600'
                            : 'hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-medium">Faculty Trainer Portal</div>
                          <div className="text-[10px] text-slate-500">Dr. Soma Sen Roy (Scientist E)</div>
                        </div>
                        {currentRole === 'trainer' && <UserCheck className="w-4 h-4 text-amber-600" />}
                      </button>

                      <button
                        onClick={() => {
                          onSwitchRole('admin');
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded flex items-center justify-between transition ${
                          currentRole === 'admin'
                            ? 'bg-purple-50 text-purple-900 font-semibold border-l-4 border-purple-600'
                            : 'hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-medium">Ministry Admin Portal</div>
                          <div className="text-[10px] text-slate-500">Dr. M. Ravichandran (Secretary)</div>
                        </div>
                        {currentRole === 'admin' && <UserCheck className="w-4 h-4 text-purple-600" />}
                      </button>
                    </div>

                    <div className="border-t border-slate-100 pt-1 mt-1 px-2 space-y-1">
                      <button
                        onClick={() => {
                          setRoleDropdownOpen(false);
                          onNavigate('login');
                        }}
                        className="w-full text-left px-3 py-1.5 text-sky-700 hover:bg-sky-50 rounded flex items-center gap-2 font-medium"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Switch Officer / SSO Login (10 Accounts)</span>
                      </button>

                      <button
                        onClick={() => {
                          setRoleDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-3 py-1.5 text-red-600 hover:bg-red-50 rounded flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out of Cadre</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Sign Out Button */}
              <button
                onClick={onLogout}
                className="p-2 rounded hover:bg-[#143b6c] text-slate-300 hover:text-white transition hidden md:block"
                title="Log Out & Open Login Page"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate('login')}
              className="bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold text-xs uppercase tracking-wider px-4 py-2 rounded shadow hover:shadow-md transition active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>OFFICER SIGN IN / REGISTER</span>
            </button>
          )}

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded hover:bg-[#143b6c] text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. Primary Navigation Bar */}
      <nav className="bg-[#05172e] text-slate-200 border-b border-[#0f3360] hidden lg:block">
        <div className="px-4 sm:px-8 flex justify-between items-center text-xs font-medium">
          <div className="flex items-center space-x-1 overflow-x-auto py-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-t transition whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0f3360] text-amber-300 font-semibold border-b-2 border-amber-400'
                      : 'hover:bg-[#0c284c] text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-sky-300/80'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-3 text-xs pl-4 border-l border-[#0f3360]">
            <button
              onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#0b2545] hover:bg-[#143b6c] text-slate-300 hover:text-white border border-[#1e4e79] transition"
              title="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'EN' ? 'English (A)' : 'हिन्दी (अ)'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#05172e] text-slate-200 border-b border-[#0f3360] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded text-left transition ${
                  isActive
                    ? 'bg-[#0f3360] text-amber-300 font-semibold'
                    : 'hover:bg-[#0c284c] text-slate-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-sky-300/80'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#0f3360] flex justify-between items-center text-xs">
            <span className="text-slate-400">Language:</span>
            <button
              onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
              className="px-3 py-1 rounded bg-[#0b2545] text-amber-300 border border-[#1e4e79]"
            >
              {language === 'EN' ? 'English' : 'हिन्दी'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
