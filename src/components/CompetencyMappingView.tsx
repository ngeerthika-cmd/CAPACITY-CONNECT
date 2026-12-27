import React, { useState } from 'react';
import {
  Compass,
  Download,
  CheckCircle2,
  AlertTriangle,
  User,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  FileSpreadsheet,
  Printer,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import { CompetencySkill, Course, UserProfile } from '../types';

interface CompetencyMappingViewProps {
  skills: CompetencySkill[];
  courses: Course[];
  currentUser?: UserProfile | null;
  onEnrollCourse: (courseCode: string) => void;
  onNavigateToCourse: (courseCode: string) => void;
}

export const CompetencyMappingView: React.FC<CompetencyMappingViewProps> = ({
  skills,
  courses,
  currentUser,
  onEnrollCourse,
  onNavigateToCourse,
}) => {
  // All 5 Trainee Officers + fallback profiles
  const baseOfficerProfiles: Record<
    string,
    {
      name: string;
      designation: string;
      qualification: string;
      experience: string;
      readiness: number;
    }
  > = {
    priya: {
      name: 'PRIYA SHARMA',
      designation: 'Forecaster Grade II, IMD • Department of Satellite & Radar Meteorology',
      qualification: 'M.Sc Atmospheric Sciences',
      experience: '3 Years Experience',
      readiness: 63,
    },
    arjun: {
      name: 'ARJUN PATEL',
      designation: 'Scientist B, NCMRWF • Numerical Weather Prediction (NWP)',
      qualification: 'M.Tech Computational Fluid Dynamics',
      experience: '2 Years Experience',
      readiness: 52,
    },
    ankita: {
      name: 'ANKITA BANSAL',
      designation: 'Technical Officer (Air Quality), IMD • Atmospheric Chemistry & Air Quality',
      qualification: 'M.Sc Environmental Physics',
      experience: '4 Years Experience',
      readiness: 71,
    },
    vikram: {
      name: 'VIKRAM SINGH',
      designation: 'Junior Ocean Forecaster, INCOIS • Ocean Observations & Modeling',
      qualification: 'M.Sc Physical Oceanography',
      experience: '2.5 Years Experience',
      readiness: 58,
    },
    meera: {
      name: 'MEERA NAIR',
      designation: 'Scientific Assistant, RSMC • Cyclone Warning Division',
      qualification: 'B.Tech Meteorology & Radar Systems',
      experience: '3 Years Experience',
      readiness: 65,
    },
  };

  // Determine initial key based on currentUser
  const getInitialOfficerKey = (): string => {
    if (!currentUser) return 'priya';
    const email = (currentUser.email || '').toLowerCase();
    const name = (currentUser.name || '').toLowerCase();
    if (email.includes('arjun') || name.includes('arjun')) return 'arjun';
    if (email.includes('ankita') || name.includes('ankita')) return 'ankita';
    if (email.includes('vikram') || name.includes('vikram')) return 'vikram';
    if (email.includes('meera') || name.includes('meera')) return 'meera';
    if (email.includes('priya') || name.includes('priya')) return 'priya';
    return 'current_user';
  };

  const [selectedOfficer, setSelectedOfficer] = useState<string>(getInitialOfficerKey);
  const [exportNotice, setExportNotice] = useState(false);

  // Sync state if currentUser changes
  React.useEffect(() => {
    setSelectedOfficer(getInitialOfficerKey());
  }, [currentUser?.email, currentUser?.name]);

  // Combine base profiles with dynamic logged in user
  const officerProfiles = { ...baseOfficerProfiles };
  if (currentUser) {
    const isStandardKey = ['priya', 'arjun', 'ankita', 'vikram', 'meera'].some(
      (k) =>
        (currentUser.email || '').toLowerCase().includes(k) ||
        (currentUser.name || '').toLowerCase().includes(k)
    );
    if (!isStandardKey) {
      officerProfiles['current_user'] = {
        name: currentUser.name.toUpperCase(),
        designation: `${currentUser.title} • ${currentUser.department}`,
        qualification: currentUser.qualification || 'M.Sc / Ph.D Atmospheric Science',
        experience: currentUser.experience || 'Cadre Experience',
        readiness: currentUser.competencyReadiness || 85,
      };
    }
  }

  const currentProfile = officerProfiles[selectedOfficer] || officerProfiles.priya;

  const handleExportApar = () => {
    setExportNotice(true);
    setTimeout(() => {
      setExportNotice(false);
    }, 4000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* 1. Header Banner matching Screenshot Page 15, 35 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-[#082142] text-amber-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                MoES COMPETENCY STANDARD
              </span>
              <span className="text-slate-400 text-xs">Cadre Framework</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE API
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-6 h-6 text-sky-600" />
              Competency Mapping & Skill Gap Analysis Engine
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl">
              Algorithmic alignment of scientific officer profiles with MoES & IMD departmental benchmarks,
              automated skill deficit calculation, and precision trainer identification.
            </p>
          </div>

          {/* Officer Selector Dropdown */}
          <div className="w-full md:w-auto bg-slate-50 p-2 rounded-lg border border-slate-200">
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
              Select Officer / Trainee to Evaluate:
            </label>
            <select
              value={selectedOfficer}
              onChange={(e) => setSelectedOfficer(e.target.value)}
              className="bg-white border border-slate-300 rounded text-xs px-3 py-1.5 font-medium text-slate-800 focus:ring-2 focus:ring-[#082142] outline-hidden w-full cursor-pointer"
            >
              <option value="priya">
                Priya Sharma (Satellite & Radar Meteorology) - Forecaster II
              </option>
              <option value="arjun">
                Arjun Patel (Numerical Weather Prediction - NWP) - Scientist B
              </option>
              <option value="ankita">
                Ankita Bansal (Atmospheric Chemistry & Air Quality) - Tech Officer
              </option>
              <option value="vikram">
                Vikram Singh (Ocean Observations & Modeling) - Junior Ocean Forecaster
              </option>
              <option value="meera">
                Meera Nair (Cyclone Warning Division) - Scientific Assistant
              </option>
              {officerProfiles['current_user'] && (
                <option value="current_user">
                  {currentUser?.name} ({currentUser?.title})
                </option>
              )}
            </select>
          </div>
        </div>

        {/* Selected Officer Bio Card */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#fafcff] border border-sky-100 rounded-lg p-4 gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-full bg-[#082142] text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs border-2 border-white">
              {currentProfile.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-wide">
                {currentProfile.name}
              </h3>
              <p className="text-xs text-slate-600 font-medium">{currentProfile.designation}</p>
              <p className="text-[11px] text-slate-500">
                Qualification: {currentProfile.qualification} • {currentProfile.experience}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right w-full sm:w-auto pl-2 sm:pl-0 border-l sm:border-l-0 border-sky-200">
            <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
              Competency Readiness
            </div>
            <div className="text-2xl font-extrabold text-slate-900 flex items-center sm:justify-end gap-2">
              <span>{currentProfile.readiness}%</span>
              <div className="w-16 bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-[#ea580c] h-2.5 rounded-full"
                  style={{ width: `${currentProfile.readiness}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stat Badges matching Screenshot Page 15, 35 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-[10px] uppercase font-bold text-slate-500">Assessed Skills</div>
            <div className="text-xl font-bold text-slate-900 mt-0.5">5</div>
            <div className="text-[10px] text-slate-400 mt-0.5">NWP, Modeling, HPC, Radar</div>
          </div>

          <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-200">
            <div className="text-[10px] uppercase font-bold text-amber-800">Skill Gaps</div>
            <div className="text-xl font-bold text-amber-900 mt-0.5">4</div>
            <div className="text-[10px] text-amber-700 mt-0.5">Requires targeted capacity building</div>
          </div>

          <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-200">
            <div className="text-[10px] uppercase font-bold text-emerald-800">Trainers Matched</div>
            <div className="text-xl font-bold text-emerald-900 mt-0.5">4</div>
            <div className="text-[10px] text-emerald-700 mt-0.5">Avg 94% precision match via STI</div>
          </div>

          <div className="p-3 bg-sky-50/60 rounded-lg border border-sky-200">
            <div className="text-[10px] uppercase font-bold text-sky-800">Target Curricula</div>
            <div className="text-xl font-bold text-sky-900 mt-0.5">4</div>
            <div className="text-[10px] text-sky-700 mt-0.5">Curricula mapped to bridge all gaps</div>
          </div>
        </div>
      </div>

      {/* 2. OFFICER COMPETENCY VS DEPARTMENT BENCHMARK STANDARD (Chart Section) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-600" />
              OFFICER COMPETENCY VS DEPARTMENT BENCHMARK STANDARD
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Scale: Level 1 (Foundational) to Level 5 (National Subject Authority)
            </p>
          </div>

          {/* Legend */}
          <div className="flex items-center space-x-4 text-xs font-semibold">
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#082142] inline-block"></span>
              <span className="text-slate-700">Officer Current Level</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-[#ea580c] inline-block"></span>
              <span className="text-slate-700">MoES Benchmark Standard</span>
            </div>
          </div>
        </div>

        {/* Skill Bars Rows matching Screenshot Page 3, 16, 35 */}
        <div className="space-y-6">
          {skills.slice(0, 5).map((skill) => {
            const officerPct = (skill.officerLevel / 5) * 100;
            const targetPct = (skill.benchmarkLevel / 5) * 100;
            const isMet = skill.officerLevel >= skill.benchmarkLevel;

            return (
              <div key={skill.id} className="space-y-2 group">
                <div className="flex flex-wrap justify-between items-center text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{skill.name}</span>
                    <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {skill.category}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs">
                    <span className="text-slate-600">
                      Current: <strong className="text-slate-900">L{skill.officerLevel}</strong> / Target: <strong className="text-slate-900">L{skill.benchmarkLevel}</strong>
                    </span>
                    {isMet ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Benchmark Achieved
                      </span>
                    ) : (
                      <span className="text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
                        Gap: {skill.gapDelta}
                      </span>
                    )}
                  </div>
                </div>

                {/* Visual comparative bar matching Screenshot */}
                <div className="relative pt-1 pb-1">
                  {/* Background Track */}
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex relative">
                    {/* Benchmark bar (Orange) */}
                    <div
                      className="bg-[#f97316]/30 h-3 rounded-full absolute top-0 left-0"
                      style={{ width: `${targetPct}%` }}
                    />
                    {/* Officer bar (Navy) */}
                    <div
                      className="bg-[#082142] h-3 rounded-full relative z-10"
                      style={{ width: `${officerPct}%` }}
                    />
                  </div>

                  {/* Range labels */}
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>Officer Assessed: {officerPct}%</span>
                    <span>Target Cadre Benchmark: {targetPct}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. INSTITUTIONAL SKILL GAP, TRAINER MATCH & RECOMMENDED COURSE MATRIX (Table Section) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              INSTITUTIONAL SKILL GAP, TRAINER MATCH & RECOMMENDED COURSE MATRIX
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Institutional Alignment: Skill Level, Competency Gap, Recommended Trainer with Match %, and Recommended Course
            </p>
          </div>

          <button
            onClick={handleExportApar}
            className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold px-3 py-2 rounded-lg shadow-2xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export APAR Matrix</span>
          </button>
        </div>

        {exportNotice && (
          <div className="m-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center justify-between animate-in fade-in">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Annual Performance Appraisal Report (APAR) Competency Dossier exported successfully to PDF/Excel!
            </span>
            <span className="font-mono text-[10px]">MoES-APAR-2026.pdf</span>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#082142] text-white uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="py-3 px-4">Competency Domain & Skill</th>
                <th className="py-3 px-3 text-center">Officer Level</th>
                <th className="py-3 px-3 text-center">Benchmark</th>
                <th className="py-3 px-3 text-center">Gap Delta</th>
                <th className="py-3 px-4">Matched Faculty Trainer</th>
                <th className="py-3 px-3 text-center">Match %</th>
                <th className="py-3 px-4">Recommended Course</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {skills.map((skill) => {
                const isMet = skill.officerLevel >= skill.benchmarkLevel;
                const recCourse = courses.find((c) => c.code === skill.recommendedCourseCode);
                const isEnrolled = recCourse?.enrolled;

                return (
                  <tr key={skill.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      <div>{skill.name}</div>
                      <span className="text-[10px] text-slate-500 font-normal">{skill.category}</span>
                    </td>

                    <td className="py-3.5 px-3 text-center font-bold text-slate-700">
                      L{skill.officerLevel}/5
                    </td>

                    <td className="py-3.5 px-3 text-center font-bold text-amber-600">
                      L{skill.benchmarkLevel}/5
                    </td>

                    <td className="py-3.5 px-3 text-center">
                      {isMet ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Met
                        </span>
                      ) : (
                        <span className="inline-block text-[11px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                          {skill.gapDelta}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{skill.matchedTrainer}</div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">
                        {skill.matchedTrainerDetails}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-center">
                      <span className="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {skill.matchPct}%
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      <div>{skill.recommendedCourse}</div>
                      <div className="text-[10px] text-slate-400">
                        {skill.recommendedCourseCode}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {isEnrolled ? (
                        <button
                          onClick={() => onNavigateToCourse(skill.recommendedCourseCode)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded transition"
                        >
                          View
                        </button>
                      ) : (
                        <button
                          onClick={() => onEnrollCourse(skill.recommendedCourseCode)}
                          className="px-3.5 py-1.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold text-xs rounded transition uppercase tracking-wider shadow-2xs cursor-pointer"
                        >
                          ENROLL →
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. COMPETENCY ELEVATION HISTORY (AUDIT TRAIL) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              COMPETENCY ELEVATION HISTORY (AUDIT TRAIL)
            </h3>
          </div>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-semibold">
            SECURED LEDGER
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0b284e] text-white text-[10px] font-semibold uppercase">
              <tr>
                <th className="py-2.5 px-3">Competency</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3 text-center">Level</th>
                <th className="py-2.5 px-3">Effective Date</th>
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3">Verification Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px]">
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-800">Doppler Weather Radar</td>
                <td className="py-2.5 px-3 text-slate-500">Observational Systems</td>
                <td className="py-2.5 px-3 text-center font-bold text-emerald-700">L4/5</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">2026-01-15T09:30:00Z</td>
                <td className="py-2.5 px-3 font-semibold text-slate-700">STI Pune Exam</td>
                <td className="py-2.5 px-3 text-slate-500">Passed DWR calibration & echo identification test</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-800">Severe Storm Nowcasting</td>
                <td className="py-2.5 px-3 text-slate-500">Operational Forecasting</td>
                <td className="py-2.5 px-3 text-center font-bold text-emerald-700">L4/5</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">2026-02-18T14:20:00Z</td>
                <td className="py-2.5 px-3 font-semibold text-slate-700">RSMC Assessment</td>
                <td className="py-2.5 px-3 text-slate-500">Squall line velocity de-aliasing practical validated</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="py-2.5 px-3 font-semibold text-slate-800">Dual-Polarization Interpretation</td>
                <td className="py-2.5 px-3 text-slate-500">Radar Science</td>
                <td className="py-2.5 px-3 text-center font-bold text-amber-700">L2/5</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">2026-03-05T11:00:00Z</td>
                <td className="py-2.5 px-3 font-semibold text-slate-700">Initial Cadre Test</td>
                <td className="py-2.5 px-3 text-slate-500">Enrolled in RAD-101 for elevation to Level 4</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
