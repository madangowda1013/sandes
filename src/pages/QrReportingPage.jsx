import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, MapPin, ArrowRight, Plus, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StatusBadge from "../components/StatusBadge";
import { useApp } from "../context/AppContext";

export default function QrReportingPage() {
  const { qrTaps, villages, addQrTap } = useApp();
  const navigate = useNavigate();
  const [showAdd, setShowAdd] = useState(false);
  const [newTap, setNewTap] = useState({
    tapId: `TAP-NEW-${Math.floor(10 + Math.random() * 89)}`,
    label: "",
    village: villages[0]?.name || "Sundarpur",
    ward: villages[0]?.wards[0] || "Ward 1",
    location: "",
  });

  const buildReportPath = (tap) => {
    const params = new URLSearchParams({
      tap: tap.tapId,
      village: tap.village,
      ward: tap.ward,
      location: tap.location,
    });
    return `/report?${params.toString()}`;
  };

  const handleCreateTap = (e) => {
    e.preventDefault();
    if (!newTap.tapId.trim() || !newTap.label.trim() || !newTap.location.trim()) return;
    addQrTap(newTap);
    setShowAdd(false);
    setNewTap({
      tapId: `TAP-NEW-${Math.floor(10 + Math.random() * 89)}`,
      label: "",
      village: villages[0]?.name || "Sundarpur",
      ward: villages[0]?.wards[0] || "Ward 1",
      location: "",
    });
  };

  const selectedVillageWards =
    villages.find((v) => v.name === newTap.village)?.wards || ["Ward 1"];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F7F9] text-[#00A6B2] text-xs font-bold uppercase tracking-wider">
              <QrCode className="w-3.5 h-3.5" />
              Smart Public Tap QR System
            </span>
            <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#12304A]">
              QR Code Reporting for Public Water Taps
            </h1>
            <p className="mt-2 text-slate-600 max-w-2xl text-sm sm:text-base">
              Each village standpost and community kiosk carries a unique QR plaque. Scanning or
              clicking any tap card opens the complaint form with that exact village, ward, and tap
              location prefilled.
            </p>
          </div>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            Generate New Tap QR
          </button>
        </div>

        {/* Add Tap Form */}
        {showAdd && (
          <form
            onSubmit={handleCreateTap}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tap ID</label>
              <input
                type="text"
                required
                value={newTap.tapId}
                onChange={(e) => setNewTap({ ...newTap, tapId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Standpost Label
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Health Center Tap"
                value={newTap.label}
                onChange={(e) => setNewTap({ ...newTap, label: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Village</label>
              <select
                value={newTap.village}
                onChange={(e) => {
                  const v = villages.find((item) => item.name === e.target.value);
                  setNewTap({
                    ...newTap,
                    village: e.target.value,
                    ward: v?.wards[0] || "Ward 1",
                  });
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {villages.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Ward</label>
              <select
                value={newTap.ward}
                onChange={(e) => setNewTap({ ...newTap, ward: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {selectedVillageWards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Exact Location Landmark
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Opposite Primary Health Center Gate"
                value={newTap.location}
                onChange={(e) => setNewTap({ ...newTap, location: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              Save QR Tap
            </button>
          </form>
        )}

        {/* QR Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qrTaps.map((tap) => {
            const path = buildReportPath(tap);
            const fullUrl =
              typeof window !== "undefined" ? `${window.location.origin}${path}` : path;

            return (
              <div
                key={tap.tapId}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div>
                      <span className="text-xs font-bold text-[#00A6B2]">{tap.tapId}</span>
                      <h3 className="font-display font-bold text-base text-[#12304A]">
                        {tap.label}
                      </h3>
                    </div>
                    <StatusBadge status={tap.status} />
                  </div>

                  <div className="bg-[#F4F8FB] rounded-2xl p-5 flex flex-col items-center justify-center border border-slate-200/60">
                    <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                      <QRCodeSVG
                        value={fullUrl}
                        size={132}
                        fgColor="#12304A"
                        bgColor="#FFFFFF"
                        level="M"
                      />
                    </div>
                    <p className="mt-3 text-[11px] font-medium text-slate-500 text-center">
                      Scan with mobile camera or simulate scan below
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-start gap-1.5">
                      <MapPin className="w-4 h-4 text-[#00A6B2] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#12304A]">
                          {tap.village}, {tap.ward}:
                        </strong>{" "}
                        {tap.location}
                      </span>
                    </p>
                    <p className="text-slate-400 pl-5">Last Sanitized: {tap.lastCleaned}</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate(path)}
                  className="mt-5 w-full py-2.5 px-4 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  Simulate QR Scan & Report
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
