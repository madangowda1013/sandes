import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Droplets, UserPlus, AlertCircle, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function RegisterPage() {
  const { villages, register } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    village: villages[0]?.name || "Sundarpur",
    ward: villages[0]?.wards[0] || "Ward 1",
    address: "",
  });
  const [error, setError] = useState("");

  const selectedVillageObj = villages.find((v) => v.name === form.village) || villages[0];

  const handleVillageChange = (villageName) => {
    const v = villages.find((item) => item.name === villageName);
    setForm((prev) => ({
      ...prev,
      village: villageName,
      ward: v?.wards[0] || "Ward 1",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (!/^[+\d\s-]{8,16}$/.test(form.phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    const res = register(form);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate("/citizen");
  };

  return (
    <div className="min-h-screen bg-[#F4F8FB] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-card">
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#12304A] to-[#00A6B2] flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="block font-display font-bold text-sm text-[#12304A]">
                Water Quality
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#00A6B2]">
                Citizen Registration
              </span>
            </div>
          </Link>
          <Link to="/login" className="text-sm font-semibold text-[#00A6B2] hover:underline">
            Already registered? Login
          </Link>
        </div>

        <h1 className="font-display font-extrabold text-2xl text-[#12304A]">
          Create a Citizen Account
        </h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">
          Register your village and ward details to report drinking water issues and track live resolutions.
        </p>

        {error && (
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rohan Kulkarni"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="rohan@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Password *
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Village *
              </label>
              <select
                value={form.village}
                onChange={(e) => handleVillageChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-[#00A6B2] outline-none"
              >
                {villages.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Ward *
              </label>
              <select
                value={form.ward}
                onChange={(e) => setForm({ ...form, ward: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-[#00A6B2] outline-none"
              >
                {(selectedVillageObj?.wards || ["Ward 1"]).map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Residential Address *
            </label>
            <textarea
              rows={2}
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House number, street or landmark near water supply line"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            Create Resident Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
