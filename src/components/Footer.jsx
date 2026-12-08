import React from "react";
import { Link } from "react-router-dom";
import { Droplets, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#12304A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#00A6B2] flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-base">
                  Water Quality
                </h3>
                <p className="text-xs text-[#69dce5] font-medium uppercase tracking-wider">
                  Reporting System
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              Centralized civic drinking-water monitoring & grievance resolution platform
              connecting village residents, Gram Panchayats, and certified water testing labs.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4" />
              Public Civic Transparency Initiative
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Platform Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#00A6B2] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/water-quality" className="hover:text-[#00A6B2] transition-colors">
                  Public Water Quality Reports
                </Link>
              </li>
              <li>
                <Link to="/qr-reporting" className="hover:text-[#00A6B2] transition-colors">
                  QR Code Tap Reporting
                </Link>
              </li>
              <li>
                <Link to="/report" className="hover:text-[#00A6B2] transition-colors">
                  Report a Water Issue
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#00A6B2] transition-colors">
                  Role-Based Login Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Role Portals */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Stakeholder Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-[#00A6B2] transition-colors">
                  Citizen Grievance Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#00A6B2] transition-colors">
                  Panchayat Admin Command Center
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#00A6B2] transition-colors">
                  Water Testing Officer Lab
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#00A6B2] transition-colors">
                  New Resident Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Panchayat Water Helpline
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#00A6B2] mt-0.5 shrink-0" />
                <span>Toll-Free Helpline: 1800-425-9820 (24×7 Contamination Desk)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#00A6B2] mt-0.5 shrink-0" />
                <span>support@waterquality-civic.gov.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00A6B2] mt-0.5 shrink-0" />
                <span>Block Rural Water & Sanitation Mission, Panchayat Bhavan, Civil Lines</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Water Quality Reporting System. Built for Transparent Civic Governance.</p>
          <p>Reference standards configurable in Admin Settings (IS 10500 / WHO guidelines).</p>
        </div>
      </div>
    </footer>
  );
}
