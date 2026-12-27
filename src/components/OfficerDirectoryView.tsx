import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Mail,
  Building2,
} from 'lucide-react';
import { OfficerDirectoryEntry } from '../types';

interface OfficerDirectoryViewProps {
  officers: OfficerDirectoryEntry[];
}

export const OfficerDirectoryView: React.FC<OfficerDirectoryViewProps> = ({ officers }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredOfficers = officers.filter((officer) => {
    const matchesSearch =
      officer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      officer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      officer.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = selectedRole === 'All' || officer.role === selectedRole;
    const matchesStatus = selectedStatus === 'All' || officer.status === selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* 1. Header Box matching Screenshot Page 14 */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-6 h-6 text-sky-700" />
          National Officer Directory
        </h2>
        <p className="text-xs text-slate-600 max-w-4xl">
          Official roster of 66 registered officers across the Ministry of Earth Sciences. Roles, departments and administrative approval status are listed below for verification and reporting.
        </p>
      </div>

      {/* 2. Four Status Summary Pills matching Screenshot Page 14 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
        <div className="bg-[#082142] text-white rounded-xl p-4 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">66</div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-300 mt-0.5">
            TOTAL OFFICERS
          </div>
        </div>

        <div className="bg-[#e6f7ff] text-[#0050b3] border border-[#91d5ff] rounded-xl p-4 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0050b3]">65</div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#0050b3]/80 mt-0.5">
            APPROVED ACTIVE
          </div>
        </div>

        <div className="bg-[#fffbe6] text-[#d48806] border border-[#ffe58f] rounded-xl p-4 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#d48806]">0</div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#d48806]/80 mt-0.5">
            PENDING CLEARANCE
          </div>
        </div>

        <div className="bg-[#fff1f0] text-[#cf1322] border border-[#ffa39e] rounded-xl p-4 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#cf1322]">1</div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#cf1322]/80 mt-0.5">
            REJECTED
          </div>
        </div>
      </div>

      {/* 3. Search & Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, department..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-[#082142] outline-hidden"
          />
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-800 focus:ring-2 focus:ring-[#082142] outline-hidden font-medium"
          >
            <option value="All">All Roles</option>
            <option value="Administrator">Administrator</option>
            <option value="Department Head">Department Head</option>
            <option value="Trainer">Trainer</option>
            <option value="Trainee">Trainee</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-800 focus:ring-2 focus:ring-[#082142] outline-hidden font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Verified">Verified</option>
            <option value="Pending Clearance">Pending Clearance</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* 4. Table matching Screenshot Page 14 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#082142] text-white uppercase text-[11px] font-semibold tracking-wider">
              <tr>
                <th className="py-3 px-4">Officer</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4 text-center">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOfficers.map((officer) => (
                <tr key={officer.id} className="hover:bg-slate-50 transition">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0 border border-slate-200">
                        {officer.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <span>{officer.name}</span>
                        <div className="text-[10px] text-slate-400 font-normal">
                          MoES Cadre ID: {officer.id.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-slate-600 text-[11px]">
                    {officer.email}
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        officer.role === 'Administrator'
                          ? 'bg-purple-100 text-purple-800'
                          : officer.role === 'Department Head'
                          ? 'bg-blue-100 text-blue-800'
                          : officer.role === 'Trainer'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {officer.role}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-700 font-medium">
                    {officer.department}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {officer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
