import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Droplets, Menu, X, ArrowRight, LayoutDashboard } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const dashboardPath =
    currentUser?.role === "admin"
      ? "/admin"
      : currentUser?.role === "officer"
      ? "/officer"
      : "/citizen";

  const handleHashNav = (hash) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/${hash}`);
    } else {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#12304A] to-[#00A6B2] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-bold text-[#12304A] text-sm sm:text-base tracking-tight">
                Water Quality
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#00A6B2]">
                Reporting System
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-[#12304A] transition-colors"
            >
              Home
            </Link>
            <button
              onClick={() => handleHashNav("#about")}
              className="hover:text-[#12304A] transition-colors"
            >
              About
            </button>
            <button
              onClick={() => handleHashNav("#features")}
              className="hover:text-[#12304A] transition-colors"
            >
              Features
            </button>
            <Link to="/water-quality" className="hover:text-[#12304A] transition-colors">
              Water Quality
            </Link>
            <Link to="/qr-reporting" className="hover:text-[#12304A] transition-colors">
              QR Taps
            </Link>
            <button
              onClick={() => handleHashNav("#contact")}
              className="hover:text-[#12304A] transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-[#12304A] hover:bg-slate-50 transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-[#00A6B2]" />
                {currentUser.role === "admin"
                  ? "Admin Portal"
                  : currentUser.role === "officer"
                  ? "Officer Lab"
                  : "My Dashboard"}
              </Link>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#12304A] hover:bg-slate-100 transition-colors"
              >
                Login
              </Link>
            )}
            <Link
              to="/report"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-sm font-semibold shadow-sm transition-all"
            >
              Report an Issue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Home
          </Link>
          <button
            onClick={() => handleHashNav("#about")}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            About
          </button>
          <button
            onClick={() => handleHashNav("#features")}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Features
          </button>
          <Link
            to="/water-quality"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Water Quality
          </Link>
          <Link
            to="/qr-reporting"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            QR Tap Reporting
          </Link>
          <button
            onClick={() => handleHashNav("#contact")}
            className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Contact
          </button>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {currentUser ? (
              <Link
                to={dashboardPath}
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#12304A]"
              >
                Open Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#12304A]"
              >
                Login / Register
              </Link>
            )}
            <Link
              to="/report"
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-xl bg-[#00A6B2] text-white text-sm font-semibold"
            >
              Report an Issue
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
