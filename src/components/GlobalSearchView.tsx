import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  Compass,
  FolderArchive,
  Users,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { Course, ResourceItem, CompetencySkill, OfficerDirectoryEntry } from '../types';

interface GlobalSearchViewProps {
  courses: Course[];
  resources: ResourceItem[];
  skills: CompetencySkill[];
  officers: OfficerDirectoryEntry[];
  onSelectCourse: (course: Course) => void;
  onNavigate: (view: string) => void;
}

export const GlobalSearchView: React.FC<GlobalSearchViewProps> = ({
  courses,
  resources,
  skills,
  officers,
  onSelectCourse,
  onNavigate,
}) => {
  const [query, setQuery] = useState('radar');

  const trimmed = query.trim().toLowerCase();

  const matchedCourses = trimmed
    ? courses.filter(
        (c) =>
          c.title.toLowerCase().includes(trimmed) ||
          c.code.toLowerCase().includes(trimmed) ||
          c.description.toLowerCase().includes(trimmed) ||
          c.department.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedResources = trimmed
    ? resources.filter(
        (r) =>
          r.title.toLowerCase().includes(trimmed) ||
          r.code.toLowerCase().includes(trimmed) ||
          r.department.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedSkills = trimmed
    ? skills.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmed) ||
          s.category.toLowerCase().includes(trimmed) ||
          s.matchedTrainer.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedOfficers = trimmed
    ? officers.filter(
        (o) =>
          o.name.toLowerCase().includes(trimmed) ||
          o.email.toLowerCase().includes(trimmed) ||
          o.department.toLowerCase().includes(trimmed) ||
          o.role.toLowerCase().includes(trimmed)
      )
    : [];

  const totalResults =
    matchedCourses.length + matchedResources.length + matchedSkills.length + matchedOfficers.length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* 1. Header Box matching Screenshot Page 7, 20, 29, 38 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
            GLOBAL INTELLIGENCE
          </span>
          <span className="text-xs text-slate-400">Cross-Entity Search</span>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            LIVE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Search className="w-6 h-6 text-sky-700" />
          Unified Search across Courses, Competencies, Resources & Personnel
        </h2>

        <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
          Relevance-weighted results across live courses, published competencies, approved resources, assessments, discussions and approved cadre.
        </p>

        {/* Search input field matching Screenshot */}
        <div className="pt-2">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. 'radar', 'WRF model', 'Doppler'..."
              className="w-full pl-12 pr-4 py-3 border-2 border-slate-300 rounded-xl text-sm focus:border-[#082142] focus:ring-2 focus:ring-[#082142]/20 outline-hidden transition shadow-inner font-medium text-slate-800"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5 pl-1">
            Enter at least 2 characters. Start typing to query the national repository.
          </p>
        </div>
      </div>

      {/* 2. Search Results Display */}
      {trimmed.length >= 2 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center text-xs text-slate-600 px-1 font-semibold">
            <span>Search Results for "{query}":</span>
            <span className="bg-sky-100 text-sky-800 px-2.5 py-0.5 rounded-full">
              {totalResults} items found
            </span>
          </div>

          {/* Courses Results */}
          {matchedCourses.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Courses & Curricula ({matchedCourses.length})</span>
              </h3>
              <div className="divide-y divide-slate-100">
                {matchedCourses.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => onSelectCourse(c)}
                    className="py-3 flex justify-between items-center hover:bg-slate-50 px-2 rounded cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded">
                          {c.code}
                        </span>
                        <h4 className="font-bold text-slate-900 text-xs group-hover:text-sky-700">
                          {c.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{c.department} • Trainer: {c.trainer.name}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Competency Skills Results */}
          {matchedSkills.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <Compass className="w-4 h-4 text-amber-600" />
                <span>Competency Benchmarks ({matchedSkills.length})</span>
              </h3>
              <div className="divide-y divide-slate-100">
                {matchedSkills.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => onNavigate('competency')}
                    className="py-3 flex justify-between items-center hover:bg-slate-50 px-2 rounded cursor-pointer group"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs group-hover:text-amber-700">
                        {s.name} ({s.category})
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Officer: L{s.officerLevel} / Target: L{s.benchmarkLevel} • Matched Trainer: {s.matchedTrainer}
                      </p>
                    </div>
                    <button className="text-xs font-bold text-sky-700 flex items-center gap-1">
                      <span>View Matrix</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Resources Results */}
          {matchedResources.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <FolderArchive className="w-4 h-4 text-emerald-600" />
                <span>Technical Resources & SOPs ({matchedResources.length})</span>
              </h3>
              <div className="divide-y divide-slate-100">
                {matchedResources.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => onNavigate('resources')}
                    className="py-3 flex justify-between items-center hover:bg-slate-50 px-2 rounded cursor-pointer group"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs group-hover:text-emerald-700">
                        {r.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {r.type} • {r.fileSize} • {r.department}
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-1 rounded font-semibold">
                      Open Resource
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Personnel Results */}
          {matchedOfficers.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <Users className="w-4 h-4 text-purple-600" />
                <span>Cadre Officers & Faculty ({matchedOfficers.length})</span>
              </h3>
              <div className="divide-y divide-slate-100">
                {matchedOfficers.map((o) => (
                  <div
                    key={o.id}
                    onClick={() => onNavigate('directory')}
                    className="py-3 flex justify-between items-center hover:bg-slate-50 px-2 rounded cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs">{o.name}</span>
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {o.role}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{o.email} • {o.department}</p>
                    </div>
                    <span className="text-emerald-600 text-xs font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {totalResults === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
              No matching records found for "{query}". Try searching for 'radar', 'NWP', 'ocean', or 'cyclone'.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
