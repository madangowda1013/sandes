import React from "react";
import { Link } from "react-router-dom";
import {
  Droplets,
  ArrowRight,
  FileText,
  BellRing,
  FlaskConical,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Activity,
  QrCode,
  ClipboardCheck,
  Building2,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StatusBadge from "../components/StatusBadge";
import InteractiveMap from "../components/InteractiveMap";
import { useApp } from "../context/AppContext";

export default function LandingPage() {
  const { complaints, waterTests, villages } = useApp();

  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  const stats = [
    {
      label: "Total Reports",
      value: 142 + complaints.length,
      sub: `${complaints.length} active recent filings`,
      icon: FileText,
    },
    {
      label: "Issues Resolved",
      value: 118 + resolvedCount,
      sub: "89% block resolution rate",
      icon: CheckCircle2,
    },
    {
      label: "Villages Covered",
      value: villages.length,
      sub: "27 wards & 97 public taps",
      icon: MapPin,
    },
    {
      label: "Water Samples Tested",
      value: 310 + waterTests.length,
      sub: "Lab & field spectrophotometry",
      icon: FlaskConical,
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Report a Problem",
      desc: "Residents submit a water quality issue online or scan a public tap QR code with photo and exact ward location.",
      icon: ClipboardCheck,
    },
    {
      num: "02",
      title: "Authorities Get Notified",
      desc: "Panchayat administrators receive instant alerts, review severity, and assign a certified water testing officer.",
      icon: BellRing,
    },
    {
      num: "03",
      title: "Water Quality Inspection",
      desc: "Officers collect samples on-site and record pH, TDS, turbidity, hardness, and bacterial screening results.",
      icon: FlaskConical,
    },
    {
      num: "04",
      title: "Problem Resolved",
      desc: "Remedial action is logged transparently and citizens receive status updates plus public lab verification.",
      icon: CheckCircle2,
    },
  ];

  const features = [
    {
      title: "Easy Complaint Reporting",
      desc: "Guided reporting form with issue categories, photo upload, incident date, and instant unique Complaint ID tracking.",
      icon: FileText,
    },
    {
      title: "Water Quality Monitoring",
      desc: "Structured lab and field metrics including pH, TDS, turbidity, hardness, and microbiological bacterial screening.",
      icon: Activity,
    },
    {
      title: "Real-Time Complaint Tracking",
      desc: "5-stage transparent timeline from submission and officer assignment to remedial action and final resolution.",
      icon: Sparkles,
    },
    {
      title: "Location-Based Reporting",
      desc: "Interactive village and ward map plus public tap QR codes that prefill exact standpost locations in seconds.",
      icon: QrCode,
    },
    {
      title: "Transparent Administration",
      desc: "Role-based portals for Citizens, Panchayat Admins, and Testing Officers with public reports and analytics.",
      icon: ShieldCheck,
    },
    {
      title: "Multi-Village Governance",
      desc: "Ward-level heat distributions, configurable drinking-water reference limits, and officer workload management.",
      icon: Building2,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#12304A] via-[#153C5C] to-[#0D4A5E] text-white">
        {/* Subtle geometric water ripple background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#00A6B2] blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-sky-400 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#7ce7f0]">
                <Droplets className="w-4 h-4" />
                JalSuraksha Civic Water Governance Platform
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
                Clean Water.{" "}
                <span className="text-[#4adbe6]">Healthy Communities.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                A smarter way to report water quality issues, monitor drinking water safety,
                and connect communities with local authorities.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/report"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A6B2] hover:bg-[#00b7c4] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#00A6B2]/25 transition-all"
                >
                  Report Water Issue
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/water-quality"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
                >
                  Explore Water Reports
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  3 Role-Based Portals (Citizen • Admin • Lab Officer)
                </span>
                <Link to="/qr-reporting" className="underline underline-offset-4 hover:text-white">
                  Try QR Tap Reporting →
                </Link>
              </div>
            </div>

            {/* Village & Clean Water Visual Illustration */}
            <div className="lg:col-span-5">
              <div className="relative bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 shadow-2xl">
                {/* Custom Civic Village Water SVG Illustration */}
                <svg
                  viewBox="0 0 460 320"
                  className="w-full h-auto rounded-2xl bg-gradient-to-b from-[#E6F7F9] to-[#D4EEF4]"
                  role="img"
                  aria-label="Clean village drinking water infrastructure illustration"
                >
                  {/* Sky & sun */}
                  <circle cx="385" cy="56" r="28" fill="#FDE68A" opacity="0.85" />
                  <path
                    d="M0 220 Q115 185 230 215 T460 205 L460 320 L0 320 Z"
                    fill="#9AD9C8"
                    opacity="0.45"
                  />
                  {/* Flowing Clean Water River/Stream */}
                  <path
                    d="M0 255 Q120 230 240 262 T460 250 L460 320 L0 320 Z"
                    fill="#00A6B2"
                    opacity="0.88"
                  />
                  <path
                    d="M25 280 Q135 268 235 286 T440 278"
                    stroke="#E6F7F9"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    opacity="0.7"
                  />

                  {/* Village Overhead Water Tank */}
                  <rect x="64" y="130" width="8" height="90" fill="#12304A" />
                  <rect x="108" y="130" width="8" height="90" fill="#12304A" />
                  <line x1="68" y1="165" x2="112" y2="195" stroke="#12304A" strokeWidth="3" />
                  <line x1="112" y1="165" x2="68" y2="195" stroke="#12304A" strokeWidth="3" />
                  <rect x="48" y="72" width="84" height="62" rx="10" fill="#12304A" />
                  <rect x="54" y="88" width="72" height="34" rx="5" fill="#00A6B2" />
                  <path d="M90 54 L42 74 L138 74 Z" fill="#1C4568" />

                  {/* Village Homes */}
                  <rect x="176" y="168" width="64" height="48" rx="4" fill="#FFFFFF" stroke="#12304A" strokeWidth="2" />
                  <path d="M168 170 L208 136 L248 170 Z" fill="#12304A" />
                  <rect x="198" y="188" width="18" height="28" rx="2" fill="#00A6B2" />

                  <rect x="262" y="176" width="56" height="42" rx="4" fill="#FFFFFF" stroke="#12304A" strokeWidth="2" />
                  <path d="M254 178 L290 148 L326 178 Z" fill="#1C4568" />
                  <rect x="282" y="192" width="14" height="26" rx="2" fill="#00A6B2" />

                  {/* Smart Public Water Kiosk */}
                  <rect x="352" y="156" width="54" height="64" rx="8" fill="#FFFFFF" stroke="#12304A" strokeWidth="2.5" />
                  <rect x="362" y="166" width="34" height="20" rx="4" fill="#E6F7F9" />
                  <circle cx="379" cy="176" r="6" fill="#00A6B2" />
                  <path d="M379 194 L379 208" stroke="#12304A" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="379" cy="214" r="3" fill="#00A6B2" />

                  {/* Trees */}
                  <circle cx="152" cy="186" r="14" fill="#10B981" opacity="0.85" />
                  <rect x="150" y="198" width="4" height="18" fill="#12304A" />
                  <circle cx="426" cy="190" r="15" fill="#10B981" opacity="0.85" />
                  <rect x="424" y="202" width="4" height="18" fill="#12304A" />
                </svg>

                {/* Live Telemetry Cards Overlaid */}
                <div className="mt-4 grid grid-cols-3 gap-3 text-left">
                  <div className="bg-white/95 text-[#12304A] rounded-xl p-3 shadow-sm">
                    <p className="text-[11px] font-semibold text-slate-500">Avg pH Level</p>
                    <p className="text-lg font-display font-bold text-[#12304A]">7.3</p>
                    <span className="text-[10px] font-semibold text-emerald-600">Reference 6.5–8.5</span>
                  </div>
                  <div className="bg-white/95 text-[#12304A] rounded-xl p-3 shadow-sm">
                    <p className="text-[11px] font-semibold text-slate-500">Active Villages</p>
                    <p className="text-lg font-display font-bold text-[#12304A]">{villages.length}</p>
                    <span className="text-[10px] font-semibold text-[#00A6B2]">Live Ward Grid</span>
                  </div>
                  <div className="bg-white/95 text-[#12304A] rounded-xl p-3 shadow-sm">
                    <p className="text-[11px] font-semibold text-slate-500">QR Standposts</p>
                    <p className="text-lg font-display font-bold text-[#12304A]">97</p>
                    <span className="text-[10px] font-semibold text-sky-600">Instant Scan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {s.label}
                    </p>
                    <p className="mt-2 text-3xl font-display font-extrabold text-[#12304A]">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 font-medium">{s.sub}</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS / ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E6F7F9] text-[#00A6B2] text-xs font-bold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#12304A]">
            From Citizen Alert to Verified Resolution
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Every drinking-water issue follows a clear, accountable workflow connecting villagers,
            Panchayat administrators, and certified water testing officers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#12304A] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#4adbe6]" />
                  </div>
                  <span className="font-display font-extrabold text-3xl text-slate-200">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#12304A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="bg-white border-y border-slate-200/70 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#E6F7F9] text-[#00A6B2] text-xs font-bold uppercase tracking-wider">
                Platform Capabilities
              </span>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#12304A]">
                Built for Civic Trust & Public Health
              </h2>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A6B2] hover:text-[#00858F]"
            >
              Try Role-Based Demo Portals
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#F4F8FB] rounded-2xl border border-slate-200/70 p-6 hover:bg-white hover:shadow-card transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#00A6B2] flex items-center justify-center shadow-sm mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#12304A]">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LATEST WATER QUALITY UPDATES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#E6F7F9] text-[#00A6B2] text-xs font-bold uppercase tracking-wider">
              Public Monitoring Feed
            </span>
            <h2 className="mt-3 font-display font-extrabold text-3xl text-[#12304A]">
              Latest Water Quality Updates
            </h2>
          </div>
          <Link
            to="/water-quality"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-sm font-semibold transition-colors"
          >
            View All Monitoring Reports
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {waterTests.slice(0, 3).map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-[#00A6B2]">{test.sampleId}</span>
                    <h3 className="font-display font-bold text-base text-[#12304A] mt-0.5">
                      {test.village} — {test.ward}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{test.sourceLocation}</p>
                  </div>
                  <StatusBadge status={test.status} />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                  <div className="bg-slate-50 rounded-xl p-2.5">
                    <p className="text-[11px] text-slate-500 font-medium">pH Level</p>
                    <p className="font-display font-bold text-sm text-[#12304A]">{test.ph}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2.5">
                    <p className="text-[11px] text-slate-500 font-medium">TDS (mg/L)</p>
                    <p className="font-display font-bold text-sm text-[#12304A]">{test.tds}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2.5">
                    <p className="text-[11px] text-slate-500 font-medium">Turbidity</p>
                    <p className="font-display font-bold text-sm text-[#12304A]">
                      {test.turbidity} NTU
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-600 line-clamp-2">{test.remarks}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Tested: {test.collectionDate}</span>
                <span className="font-medium text-[#12304A]">{test.officerName}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Map Showcase */}
        <div className="mt-14">
          <InteractiveMap
            villages={villages}
            complaints={complaints}
            waterTests={waterTests}
            height="360px"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
