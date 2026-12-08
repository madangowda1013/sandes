import React, { useState } from "react";
import { User, Save } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function ProfilePage() {
  const { currentUser, villages, updateProfile } = useApp();
  const [form, setForm] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    village: currentUser?.village || villages[0]?.name || "Sundarpur",
    ward: currentUser?.ward || "Ward 1",
    address: currentUser?.address || "",
  });

  const wards = villages.find((v) => v.name === form.village)?.wards || ["Ward 1", "All Zones"];

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card">
      <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
        <div className="w-14 h-14 rounded-2xl bg-[#12304A] text-[#7ce7f0] flex items-center justify-center font-display font-bold text-xl">
          {currentUser?.name?.charAt(0) || <User className="w-6 h-6" />}
        </div>
        <div>
          <h2 className="font-display font-bold text-xl text-[#12304A]">
            {currentUser?.name}
          </h2>
          <p className="text-sm text-slate-500">
            {currentUser?.email} • Role:{" "}
            <span className="uppercase font-semibold text-[#00A6B2]">
              {currentUser?.role}
            </span>
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>
        </div>

        {currentUser?.role === "citizen" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Village
              </label>
              <select
                value={form.village}
                onChange={(e) => {
                  const v = villages.find((item) => item.name === e.target.value);
                  setForm({
                    ...form,
                    village: e.target.value,
                    ward: v?.wards[0] || "Ward 1",
                  });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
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
                Ward
              </label>
              <select
                value={form.ward}
                onChange={(e) => setForm({ ...form, ward: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {wards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Address / Office Location
          </label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-sm font-semibold"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </form>
    </div>
  );
}
