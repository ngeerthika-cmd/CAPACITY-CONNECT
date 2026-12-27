import React, { useState } from 'react';
import { X, Plus, BookOpen, Clock, Award, Building2 } from 'lucide-react';
import { Course, CourseLevel } from '../types';

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCourseCreated: (course: Course) => void;
  trainerName: string;
}

export const CreateCourseModal: React.FC<CreateCourseModalProps> = ({
  isOpen,
  onClose,
  onCourseCreated,
  trainerName,
}) => {
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<CourseLevel>('Intermediate Level');
  const [department, setDepartment] = useState('Satellite & Radar Meteorology');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(30);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !title) return;

    const newCourse: Course = {
      id: `c-${Date.now()}`,
      code: code.trim().toUpperCase(),
      title: title.trim(),
      level,
      department,
      description: description.trim() || 'Official MoES specialized training module.',
      trainer: {
        name: trainerName || 'Dr. Soma Sen Roy',
        designation: 'Senior Faculty Trainer',
        institute: 'MoES Staff Training Institute (STI), Pune',
      },
      durationHours: Number(duration) || 30,
      materialsCount: 4,
      enrolled: false,
      progress: 0,
      completed: false,
      modules: [
        {
          title: 'Module 1: Foundational Theory & Observations',
          duration: '10 Hours',
          lessons: ['Physical governing laws', 'Observational sensor networks and error bounds'],
        },
        {
          title: 'Module 2: Practical Data Processing & Analysis',
          duration: '10 Hours',
          lessons: ['Data assimilation and quality control algorithms', 'Operational case studies'],
        },
        {
          title: 'Module 3: Operational Warning Formulation',
          duration: '10 Hours',
          lessons: ['Standard operating procedures (SOP)', 'Cadre dissemination protocols'],
        },
      ],
      quiz: [
        {
          id: 1,
          question: `What is the core operational principle emphasized in ${code}?`,
          options: [
            'Rigorous adherence to WMO-No. 49 meteorological standards',
            'Disregarding numerical model guidance',
            'Manual computation without digital sensors',
            'Operating without calibration verification',
          ],
          correctAnswer: 0,
          explanation: 'All MoES capacity building curricula strictly align with WMO-No. 49 competency frameworks.',
        },
      ],
    };

    onCourseCreated(newCourse);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden animate-in fade-in">
        <div className="bg-[#082142] text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-300" />
            <h3 className="font-bold text-sm text-white">Create New Course Module</h3>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Course Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. RAD-302"
                className="w-full px-3 py-2 border rounded-lg uppercase font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Target Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as CourseLevel)}
                className="w-full px-3 py-2 border rounded-lg bg-white"
              >
                <option value="Foundation Level">Foundation Level</option>
                <option value="Intermediate Level">Intermediate Level</option>
                <option value="Advanced Level">Advanced Level</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Curriculum Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Advanced Dual-Polarization Radar Hydro-meteorology"
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-white"
            >
              <option>Satellite & Radar Meteorology</option>
              <option>Numerical Weather Prediction (NWP)</option>
              <option>Ocean Observations & Modeling</option>
              <option>Atmospheric Chemistry & Air Quality</option>
              <option>Cyclone Warning</option>
              <option>Seismology & Geophysics</option>
              <option>Computational Meteorology</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline course focus, theoretical competencies, and operational applications..."
              className="w-full p-2.5 border rounded-lg"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Duration (Hours)</label>
            <input
              type="number"
              min={10}
              max={120}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#10b981] hover:bg-[#059669] text-white font-bold rounded-lg shadow-xs"
            >
              Publish & Map Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
