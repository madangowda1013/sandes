import React, { useState } from "react";
import { MapPin, Users, Droplets, Plus, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function ManageVillages() {
  const { villages, complaints, waterTests, addVillage } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    wardsText: "Ward 1, Ward 2, Ward 3",
    population: "2800",
    waterSource: "Overhead Tank + Borewell",
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addVillage(form);
    setShowForm(false);
    setForm({
      name: "",
      wardsText: "Ward 1, Ward 2, Ward 3",
      population: "2800",
      waterSource: "Overhead Tank + Borewell",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl text-[#12304A]">
            Registered Villages & Wards ({villages.length})
          </h2>
          <p className="text-sm text-slate-500">
            Manage village water supply grids, wards, and active public standposts.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          Add Village
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Village Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Shantinagar"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Wards (comma separated)
            </label>
            <input
              type="text"
              value={form.wardsText}
              onChange={(e) => setForm({ ...form, wardsText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Population
            </label>
            <input
              type="number"
              value={form.population}
              onChange={(e) => setForm({ ...form, population: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.waterSource}
              onChange={(e) => setForm({ ...form, waterSource: e.target.value })}
              placeholder="Water source"
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#00A6B2] text-white text-sm font-semibold inline-flex items-center gap-1"
            >
              <CheckCircle2 className="w-4 h-4" />
              Save
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {villages.map((v) => {
          const vComplaints = complaints.filter((c) => c.village === v.name);
          const vTests = waterTests.filter((t) => t.village === v.name);

          return (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-[#00A6B2]">{v.id}</span>
                  <h3 className="font-display font-bold text-lg text-[#12304A]">{v.name}</h3>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-1.5">
                <p className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  Population: <strong>{v.population.toLocaleString()}</strong> • {v.tapsCount} QR Taps
                </p>
                <p className="flex items-center gap-2">
                  <Droplets className="w-3.5 h-3.5 text-[#00A6B2]" />
                  {v.waterSource}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {v.wards.map((w) => (
                  <span
                    key={w}
                    className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                  >
                    {w}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  Complaints: <strong className="text-[#12304A]">{vComplaints.length}</strong>
                </span>
                <span className="text-slate-500">
                  Lab Samples: <strong className="text-[#00A6B2]">{vTests.length}</strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
