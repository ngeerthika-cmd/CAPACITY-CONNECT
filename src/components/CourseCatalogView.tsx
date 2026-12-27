import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  FileText,
  User,
  Award,
  PlayCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';
import { Course, CertificateRecord } from '../types';

interface CourseCatalogViewProps {
  courses: Course[];
  onEnroll: (courseId: string) => void;
  onOpenCourseModal: (course: Course) => void;
  onViewCertificate: (cert: CertificateRecord) => void;
  certificates: CertificateRecord[];
}

export const CourseCatalogView: React.FC<CourseCatalogViewProps> = ({
  courses,
  onEnroll,
  onOpenCourseModal,
  onViewCertificate,
  certificates,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const departments = [
    'All',
    'Satellite & Radar Meteorology',
    'Numerical Weather Prediction (NWP)',
    'Cyclone Warning',
    'Ocean Observations & Modeling',
    'Atmospheric Chemistry & Air Quality',
    'Computational Meteorology',
    'Synoptic Meteorology',
    'Seismology & Geophysics',
    'Climate Diagnostics',
    'Agrometeorology',
    'Hydrometeorology',
    'Polar Science & Cryosphere',
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.trainer.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept =
      selectedDepartment === 'All' || course.department === selectedDepartment;

    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* 1. Header matching Screenshot Page 2, 5, 18, 36 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
            MoES TRAINING REPOSITORIES
          </span>
          <span className="text-xs text-slate-400">Official Curriculum Catalog</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-sky-700" />
          Organizational Training Courses & Modules
        </h2>

        <p className="text-xs text-slate-600 max-w-3xl">
          Curricula authored by senior scientists across IMD, NCMRWF, and INCOIS to bridge identified competency gaps.
        </p>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
          <span>Total Courses: <strong className="text-slate-900">{courses.length} Accredited Modules</strong></span>
          <span>•</span>
          <span>Enrolled: <strong className="text-sky-700">{courses.filter((c) => c.enrolled).length}</strong></span>
          <span>•</span>
          <span>Completed: <strong className="text-emerald-700">{courses.filter((c) => c.completed).length}</strong></span>
        </div>
      </div>

      {/* 2. Search & Department Filters matching Screenshot */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search module codes or competencies..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-[#082142] outline-hidden"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">
            Department:
          </span>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-800 focus:ring-2 focus:ring-[#082142] outline-hidden w-full md:w-auto font-medium"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === 'All' ? 'All MoES Departments' : dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3. Course Cards Grid (All 20 courses) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => {
          const cert = certificates.find((r) => r.courseCode === course.code);

          return (
            <div
              key={course.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:border-[#082142] hover:-translate-y-1 relative"
            >
              {/* Rich Hover Overlay / Quick Details Tooltip */}
              <div className="p-5 space-y-3">
                {/* Code & Level Header */}
                <div className="flex justify-between items-center">
                  <span
                    onClick={() => onOpenCourseModal(course)}
                    className="font-extrabold text-xs text-[#082142] bg-slate-100 px-2.5 py-1 rounded border border-slate-200 group-hover:bg-[#082142] group-hover:text-amber-300 transition cursor-pointer"
                  >
                    {course.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      course.level === 'Advanced Level'
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : course.level === 'Intermediate Level'
                        ? 'bg-sky-50 text-sky-700 border border-sky-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {course.level}
                  </span>
                </div>

                {/* Course Title */}
                <h3
                  onClick={() => onOpenCourseModal(course)}
                  className="font-bold text-slate-900 text-sm hover:text-sky-700 transition cursor-pointer line-clamp-2"
                >
                  {course.title}
                </h3>

                {/* Course Description */}
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                {/* Interactive Competency Alignment on Hover */}
                <div className="bg-sky-50/70 border border-sky-100 rounded-lg p-2 text-[11px] text-sky-900 group-hover:bg-sky-100 transition">
                  <div className="font-semibold flex items-center justify-between">
                    <span>Department: {course.department}</span>
                    <span className="text-[10px] bg-sky-200 text-sky-800 px-1.5 py-0.2 rounded font-bold">
                      WMO Mapped
                    </span>
                  </div>
                  <div className="text-[10px] text-sky-700 mt-0.5">
                    Trainer: {course.trainer.name} ({course.trainer.institute})
                  </div>
                </div>

                {/* Trainer & Metadata */}
                <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {course.durationHours} Hours
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3 text-slate-400" />
                    {course.materialsCount} SOPs & Labs
                  </span>
                  <span className="text-emerald-700 font-semibold">
                    {course.modules.length} Modules
                  </span>
                </div>

                {/* Progress bar if enrolled */}
                {course.enrolled && (
                  <div className="pt-2">
                    <div className="flex justify-between items-center text-[10px] font-semibold text-slate-600 mb-1">
                      <span>Progress: {course.progress}%</span>
                      {course.completed ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Passed
                        </span>
                      ) : (
                        <span className="text-amber-700">In Progress</span>
                      )}
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${
                          course.completed ? 'bg-emerald-600' : 'bg-sky-600'
                        }`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions Row matching Screenshot */}
              <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div>
                  {course.completed ? (
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Completed
                    </span>
                  ) : course.enrolled ? (
                    <span className="text-[11px] font-semibold text-sky-800">
                      Enrolled
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">
                      Not Enrolled
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  {course.completed && cert ? (
                    <button
                      onClick={() => onViewCertificate(cert)}
                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded transition flex items-center gap-1 shadow-2xs"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Certificate</span>
                    </button>
                  ) : !course.enrolled ? (
                    <button
                      onClick={() => onEnroll(course.id)}
                      className="px-3 py-1.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#082142] font-bold text-xs rounded transition uppercase tracking-wider shadow-2xs cursor-pointer"
                    >
                      Enroll Now
                    </button>
                  ) : null}

                  <button
                    onClick={() => onOpenCourseModal(course)}
                    className="px-3 py-1.5 bg-[#082142] hover:bg-[#143b6c] text-white font-semibold text-xs rounded transition flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Course</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
