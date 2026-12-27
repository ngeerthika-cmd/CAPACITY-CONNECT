import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertTriangle,
  Award,
  Printer,
  Download,
  QrCode,
  Building2,
  Calendar,
  User,
  ArrowLeft,
  FileCheck2,
} from 'lucide-react';
import { CertificateRecord } from '../types';
import { verifyCertificate } from '../utils/competency';

interface CertificateVerificationViewProps {
  certificates: CertificateRecord[];
  onBack: () => void;
}

export const CertificateVerificationView: React.FC<CertificateVerificationViewProps> = ({
  certificates,
  onBack,
}) => {
  const [certQuery, setCertQuery] = useState('MOES-CAP-2026-74582');
  const [searchedCert, setSearchedCert] = useState<CertificateRecord | null>(
    certificates[0] || null
  );
  const [hasSearched, setHasSearched] = useState(true);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const result = verifyCertificate(certQuery, certificates);
    setSearchedCert(result);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* 1. Header Box matching Screenshot Page 8, 21, 30, 39 */}
      <div className="bg-[#082142] text-white rounded-xl p-8 text-center space-y-2 border border-[#143b6c] shadow-md">
        <div className="w-12 h-12 bg-amber-400/20 text-amber-300 rounded-full flex items-center justify-center mx-auto mb-2 border border-amber-400/40">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-white">
          CERTIFICATE VERIFICATION PORTAL
        </h2>

        <p className="text-xs text-sky-200 max-w-2xl mx-auto leading-relaxed">
          Verify the authenticity of Capacity Connect certificates issued by the Ministry of Earth Sciences (MoES) / India Meteorological Department (IMD). This public service does not require sign-in.
        </p>
      </div>

      {/* 2. Verification Form Box matching Screenshot */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Certificate Number
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={certQuery}
                  onChange={(e) => setCertQuery(e.target.value)}
                  placeholder="e.g. MOES-CAP-2026-74582"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-xs font-mono tracking-wider focus:ring-2 focus:ring-[#082142] outline-hidden uppercase"
                />
              </div>

              <button
                type="submit"
                className="bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-lg shadow transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                VERIFY
              </button>
            </div>
          </div>

          {/* Quick Select & Hover Options for All 5 Cadre Officers matching user request */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-sky-600" />
                <span>Accredited Officer Certificates (Hover or Click to Autofill & Verify):</span>
              </span>
              <span className="text-[10px] text-slate-400">5 Distinct Cadre Certificates</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {certificates.map((cert) => {
                const isSelected = certQuery.trim().toUpperCase() === cert.certificateId.toUpperCase();
                return (
                  <div
                    key={cert.certificateId}
                    onMouseEnter={() => {
                      setCertQuery(cert.certificateId);
                      setSearchedCert(cert);
                      setHasSearched(true);
                    }}
                    onClick={() => {
                      setCertQuery(cert.certificateId);
                      setSearchedCert(cert);
                      setHasSearched(true);
                    }}
                    className={`p-2.5 rounded-lg border transition-all cursor-pointer group flex flex-col justify-between ${
                      isSelected
                        ? 'bg-sky-50 border-[#082142] ring-2 ring-[#082142]/20 shadow-xs'
                        : 'bg-slate-50 border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 hover:shadow-xs'
                    }`}
                    title="Hover or click to load this certificate"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <span className="font-bold text-slate-900 text-xs group-hover:text-[#082142]">
                          {cert.candidateName}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-emerald-700">
                          {cert.score}% Score
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-700 font-semibold line-clamp-1 mt-0.5">
                        {cert.courseCode}: {cert.courseTitle}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate mt-0.5">
                        {cert.department}
                      </p>
                    </div>

                    <div className="mt-2 pt-1.5 border-t border-slate-200/70 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-extrabold text-[#082142] tracking-wider">
                        {cert.certificateId}
                      </span>
                      <span className="text-[10px] font-bold text-amber-700 opacity-0 group-hover:opacity-100 transition flex items-center gap-0.5">
                        Load ↵
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={onBack}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>← Back</span>
            </button>

            <span className="text-[11px] text-slate-400">
              Hover over any certificate card above to auto-populate and verify instantly
            </span>
          </div>
        </form>
      </div>

      {/* 3. Verified Certificate Result Display */}
      {hasSearched && (
        <div>
          {searchedCert ? (
            <div className="bg-white rounded-2xl border-2 border-amber-300/80 p-6 sm:p-10 shadow-lg space-y-6 relative overflow-hidden print:p-0 print:border-none">
              {/* Official Seal Watermark */}
              <div className="absolute right-6 top-6 opacity-10 pointer-events-none">
                <Award className="w-64 h-64 text-[#082142]" />
              </div>

              {/* Status Banner */}
              <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-900 text-xs font-semibold flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>AUTHENTIC & VERIFIED: Registered on the National MoES Competency Ledger</span>
                </div>
                <span className="font-mono text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                  VERIFIED GENUINE
                </span>
              </div>

              {/* Government Certificate Header */}
              <div className="text-center space-y-2 border-b-2 border-amber-400/50 pb-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-slate-900 text-amber-300 flex items-center justify-center font-bold text-lg border-2 border-amber-400 shadow-md">
                  MoES
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-700">
                  GOVERNMENT OF INDIA • BHARAT SARKAR
                </p>
                <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-[#082142] tracking-wide">
                  CERTIFICATE OF SCIENTIFIC COMPETENCY
                </h3>
                <p className="text-xs text-amber-700 font-semibold tracking-wider uppercase">
                  National Mission Karmayogi (NPCSCB Framework)
                </p>
              </div>

              {/* Recipient Details */}
              <div className="text-center space-y-3 py-2">
                <p className="text-xs text-slate-500 uppercase tracking-widest">
                  This is officially accredited to certify that
                </p>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif underline decoration-amber-400 decoration-2 underline-offset-8">
                  {searchedCert.candidateName}
                </h4>
                <p className="text-xs text-slate-600">
                  Officer Cadre: <strong className="text-slate-800">{searchedCert.department}</strong>
                </p>
                <p className="text-xs text-slate-600 max-w-xl mx-auto leading-relaxed pt-2">
                  has completed comprehensive theoretical, practical laboratory, and objective examination requirements for
                </p>
                <div className="inline-block bg-sky-50 text-sky-900 border border-sky-200 px-4 py-2 rounded-lg font-bold text-sm sm:text-base">
                  {searchedCert.courseTitle} ({searchedCert.courseCode})
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  Achieving a certified examination score of{' '}
                  <span className="text-emerald-700 font-bold text-sm">{searchedCert.score}%</span>
                </p>
              </div>

              {/* Metadata & Signatories */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200 text-xs text-slate-700">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Certificate Serial ID
                  </span>
                  <span className="font-mono font-bold text-[#082142] text-xs">
                    {searchedCert.certificateId}
                  </span>
                  <span className="text-[10px] text-slate-500 block">Date: {searchedCert.issueDate}</span>
                </div>

                <div className="text-center flex flex-col items-center justify-center space-y-1">
                  <div className="w-14 h-14 bg-slate-100 border border-slate-300 rounded flex items-center justify-center p-1">
                    <QrCode className="w-12 h-12 text-slate-800" />
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono">Scan to Verify</span>
                </div>

                <div className="sm:text-right space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Authorized Signatory
                  </span>
                  <span className="font-serif italic font-bold text-slate-900 block text-sm">
                    {searchedCert.authorizedSignatory}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    Secretary, Ministry of Earth Sciences
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 flex justify-end gap-3 print:hidden">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs rounded-lg shadow transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Certificate</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center space-y-3">
              <AlertTriangle className="w-10 h-10 text-red-600 mx-auto" />
              <h4 className="font-bold text-red-900 text-base">Certificate Not Found</h4>
              <p className="text-xs text-red-700 max-w-md mx-auto">
                No certificate found matching ID <strong className="font-mono font-bold">{certQuery}</strong>.
                Please check the certificate number and try again.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
