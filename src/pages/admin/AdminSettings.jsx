import React, { useState } from "react";
import { Save, RotateCcw, Sliders } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AdminSettings() {
  const { standards, updateStandards, resetDemoData } = useApp();
  const [form, setForm] = useState({ ...standards });

  const handleSave = (e) => {
    e.preventDefault();
    updateStandards({
      ...form,
      phMin: Number(form.phMin),
      phMax: Number(form.phMax),
      tdsAcceptable: Number(form.tdsAcceptable),
      tdsPermissible: Number(form.tdsPermissible),
      turbidityAcceptable: Number(form.turbidityAcceptable),
      turbidityPermissible: Number(form.turbidityPermissible),
      hardnessAcceptable: Number(form.hardnessAcceptable),
      hardnessPermissible: Number(form.hardnessPermissible),
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card">
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-[#12304A]">
              Configurable Drinking-Water Reference Standards
            </h2>
            <p className="text-xs text-slate-500">
              Reference thresholds used by Water Testing Officers to flag samples for further
              testing or failure.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Standard Profile Name
            </label>
            <input
              type="text"
              value={form.standardName}
              onChange={(e) => setForm({ ...form, standardName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Minimum pH
              </label>
              <input
                type="number"
                step="0.1"
                value={form.phMin}
                onChange={(e) => setForm({ ...form, phMin: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Maximum pH
              </label>
              <input
                type="number"
                step="0.1"
                value={form.phMax}
                onChange={(e) => setForm({ ...form, phMax: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                TDS Desirable Limit (mg/L)
              </label>
              <input
                type="number"
                value={form.tdsAcceptable}
                onChange={(e) => setForm({ ...form, tdsAcceptable: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                TDS Max Permissible (mg/L)
              </label>
              <input
                type="number"
                value={form.tdsPermissible}
                onChange={(e) => setForm({ ...form, tdsPermissible: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Turbidity Desirable (NTU)
              </label>
              <input
                type="number"
                step="0.1"
                value={form.turbidityAcceptable}
                onChange={(e) => setForm({ ...form, turbidityAcceptable: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Turbidity Max Permissible (NTU)
              </label>
              <input
                type="number"
                step="0.1"
                value={form.turbidityPermissible}
                onChange={(e) => setForm({ ...form, turbidityPermissible: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Total Hardness Desirable (mg/L)
              </label>
              <input
                type="number"
                value={form.hardnessAcceptable}
                onChange={(e) => setForm({ ...form, hardnessAcceptable: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Total Hardness Max Permissible (mg/L)
              </label>
              <input
                type="number"
                value={form.hardnessPermissible}
                onChange={(e) => setForm({ ...form, hardnessPermissible: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-sm font-semibold"
          >
            <Save className="w-4 h-4" />
            Save Reference Standards
          </button>
        </form>
      </div>

      {/* Reset LocalStorage Demo Data */}
      <div className="bg-white rounded-2xl border border-rose-200 p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-base text-[#12304A]">
            Reset Simulated Demo Data
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Restore initial sample complaints, water test reports, villages, and notifications in
            LocalStorage.
          </p>
        </div>
        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
}
