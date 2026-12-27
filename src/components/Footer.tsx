import React from 'react';
import { ExternalLink, Mail, Phone, MapPin, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05172e] text-[#a0b3c6] text-xs border-t border-[#0f3360] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Capacity Connect Portal */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-tight border-b border-[#143b6c] pb-2">
              Capacity Connect Portal
            </h4>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Ministry of Earth Sciences (MoES) & India Meteorological Department (IMD) organizational
              capacity building, trainer identification, and competency framework.
            </p>
            <p className="text-amber-400 font-semibold text-[11px]">
              National Competency Management & Learning Portal
            </p>
            <div className="flex items-center gap-2 pt-1 text-slate-400 text-[10px]">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Certified under Mission Karmayogi (NPCSCB)</span>
            </div>
          </div>

          {/* Col 2: Attached MoES Institutes */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-tight border-b border-[#143b6c] pb-2">
              Attached MoES Institutes
            </h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <a
                  href="https://mausam.imd.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition flex items-center justify-between group"
                >
                  <span>India Meteorological Department (IMD)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.ncmrwf.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition flex items-center justify-between group"
                >
                  <span>NCMRWF, Noida</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://incois.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition flex items-center justify-between group"
                >
                  <span>INCOIS, Hyderabad</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.tropmet.res.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition flex items-center justify-between group"
                >
                  <span>IITM, Pune</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.niot.res.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition flex items-center justify-between group"
                >
                  <span>National Institute of Ocean Technology (NIOT)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-300" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Governance & Guidelines */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-tight border-b border-[#143b6c] pb-2">
              Governance & Guidelines
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-300">
              <li className="hover:text-white transition cursor-pointer">
                • WMO Competency Standards (WMO-No. 49)
              </li>
              <li className="hover:text-white transition cursor-pointer">
                • Mission Karmayogi (NPCSCB Framework)
              </li>
              <li className="hover:text-white transition cursor-pointer">
                • DoPT Training Guidelines
              </li>
              <li className="hover:text-white transition cursor-pointer">
                • Cyber Security Guidelines (CERT-In)
              </li>
              <li className="hover:text-white transition cursor-pointer">
                • National Data Sharing and Accessibility Policy (NDSAP)
              </li>
            </ul>
          </div>

          {/* Col 4: Headquarters & Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-tight border-b border-[#143b6c] pb-2">
              Headquarters & Support
            </h4>
            <div className="space-y-2 text-[11px] text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Ministry of Earth Sciences, Prithvi Bhavan, Lodhi Road, New Delhi - 110003</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  Technical Helpdesk:{' '}
                  <a
                    href="mailto:capacity.support@moes.gov.in"
                    className="text-white hover:underline hover:text-amber-300"
                  >
                    capacity.support@moes.gov.in
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>EPABX: +91-11-24669500 / 24669520</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-8 pt-4 border-t border-[#0f3360] flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 gap-2">
          <p>© 2026 Ministry of Earth Sciences, Government of India. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-200 cursor-pointer">Hyperlink Policy</span>
            <span>•</span>
            <span className="hover:text-slate-200 cursor-pointer">Security Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
