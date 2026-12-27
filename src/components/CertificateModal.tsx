import React from 'react';
import {
  X,
  Award,
  Printer,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { CertificateRecord } from '../types';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
  onVerifyInPortal: (certId: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose,
  onVerifyInPortal,
}) => {
  if (!certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden border-4 border-amber-400 animate-in fade-in zoom-in-95">
        {/* Top bar */}
        <div className="bg-[#082142] text-white px-5 py-3 flex justify-between items-center print:hidden">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Official MoES Competency Accreditation Certificate</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Printable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 bg-[#fffdfa] relative">
          {/* Ornate border frame */}
          <div className="border-4 border-double border-amber-600/40 p-6 sm:p-8 rounded-xl relative space-y-6 text-center">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
              <Award className="w-96 h-96 text-[#082142]" />
            </div>

            {/* Emblem and Government Header */}
            <div className="space-y-1.5 border-b-2 border-amber-500/40 pb-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#082142] text-amber-300 flex items-center justify-center font-bold text-lg border-2 border-amber-400 shadow-md">
                MoES
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-700">
                GOVERNMENT OF INDIA • BHARAT SARKAR
              </p>
              <p className="text-xs font-semibold text-slate-600">
                MINISTRY OF EARTH SCIENCES & INDIA METEOROLOGICAL DEPARTMENT
              </p>
              <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#082142] tracking-wider pt-2">
                NATIONAL CERTIFICATE OF COMPETENCY
              </h2>
              <p className="text-[10px] font-bold tracking-widest uppercase text-amber-800 bg-amber-50 inline-block px-3 py-0.5 rounded border border-amber-200">
                MISSION KARMAYOGI (NPCSCB ACCREDITATION FRAMEWORK)
              </p>
            </div>

            {/* Candidate Section */}
            <div className="space-y-3 py-2">
              <p className="text-xs text-slate-500 uppercase tracking-widest">
                This certifies that officer
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-slate-900 underline decoration-amber-400 decoration-2 underline-offset-8">
                {certificate.candidateName}
              </h3>
              <p className="text-xs text-slate-600">
                Department / Cadre: <strong className="text-slate-800">{certificate.department}</strong>
              </p>
              <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed pt-1">
                has successfully completed all prescribed theoretical lessons, operational radar and numerical workflows, and cleared the final objective evaluation for
              </p>
              <div className="inline-block bg-sky-50 text-sky-950 border border-sky-300 px-4 py-2 rounded-lg font-bold text-sm sm:text-base">
                {certificate.courseTitle} ({certificate.courseCode})
              </div>
              <p className="text-xs font-semibold text-slate-700">
                Evaluated Score: <span className="text-emerald-700 font-bold text-sm">{certificate.score}%</span> • Status: <strong className="text-emerald-700">PASSED</strong>
              </p>
            </div>

            {/* Bottom Verification & Signatures */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-amber-500/40 text-left text-xs text-slate-700">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Certificate Serial ID
                </span>
                <span className="font-mono font-bold text-[#082142] text-xs">
                  {certificate.certificateId}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  Date of Issue: {certificate.issueDate}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-white border border-slate-300 rounded p-1 shadow-2xs">
                  <QrCode className="w-12 h-12 text-slate-800" />
                </div>
                <span className="text-[9px] text-slate-500 font-mono mt-1">Tamper-Proof QR</span>
              </div>

              <div className="sm:text-right space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Authorized Signatory
                </span>
                <span className="font-serif italic font-bold text-slate-900 block text-sm">
                  {certificate.authorizedSignatory}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  Secretary, Ministry of Earth Sciences
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3 print:hidden">
          <button
            onClick={() => {
              onClose();
              onVerifyInPortal(certificate.certificateId);
            }}
            className="text-xs font-bold text-sky-800 hover:underline flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verify this ID in Public Registry</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-[#082142] hover:bg-[#143b6c] text-white font-bold text-xs rounded-lg shadow transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Official Certificate</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
