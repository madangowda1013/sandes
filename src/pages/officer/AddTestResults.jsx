import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  FlaskConical,
  Upload,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Info,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";
import { BACTERIAL_OPTIONS, evaluateWaterSample } from "../../utils/waterStandards";

export default function AddTestResults() {
  const { villages, assignedSamples, standards, addWaterTestResult } = useApp();
  const [searchParams] = useSearchParams();
  const sampleParam = searchParams.get("sample");

  const matchedAssigned = assignedSamples.find((s) => s.sampleId === sampleParam);

  const [form, setForm] = useState({
    sampleId:
      matchedAssigned?.sampleId || `SMP-2026-${Math.floor(220 + Math.random() * 700)}`,
    assignedSampleId: matchedAssigned?.sampleId || "",
    linkedComplaintId: matchedAssigned?.complaintId || "",
    village: matchedAssigned?.village || villages[0]?.name || "Sundarpur",
    ward: matchedAssigned?.ward || villages[0]?.wards[0] || "Ward 1",
    sourceLocation: matchedAssigned?.sourceLocation || "",
    collectionDate: new Date().toISOString().slice(0, 10),
    ph: "7.2",
    tds: "340",
    turbidity: "0.8",
    hardness: "165",
    bacterialResult: BACTERIAL_OPTIONS[0],
    remarks: "",
    reportFile: "",
  });

  const [submittedReport, setSubmittedReport] = useState(null);

  useEffect(() => {
    if (matchedAssigned) {
      setForm((prev) => ({
        ...prev,
        sampleId: matchedAssigned.sampleId,
        assignedSampleId: matchedAssigned.sampleId,
        linkedComplaintId: matchedAssigned.complaintId || "",
        village: matchedAssigned.village,
        ward: matchedAssigned.ward,
        sourceLocation: matchedAssigned.sourceLocation,
      }));
    }
  }, [matchedAssigned]);

  const wards = villages.find((v) => v.name === form.village)?.wards || ["Ward 1"];

  const liveEval = useMemo(() => {
    return evaluateWaterSample(form, standards);
  }, [form, standards]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, reportFile: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const report = addWaterTestResult(form);
    setSubmittedReport(report);
  };

  if (submittedReport) {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00A6B2]">
              Official Water Quality Testing Report
            </span>
            <h2 className="font-display font-extrabold text-2xl text-[#12304A] mt-1">
              Sample {submittedReport.sampleId}
            </h2>
            <p className="text-sm text-slate-500">
              {submittedReport.village} ({submittedReport.ward}) • {submittedReport.sourceLocation}
            </p>
          </div>
          <StatusBadge status={submittedReport.status} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-[#F4F8FB] rounded-xl p-3">
            <p className="text-[11px] text-slate-500 font-medium">pH Level</p>
            <p className="font-display font-bold text-lg text-[#12304A]">{submittedReport.ph}</p>
          </div>
          <div className="bg-[#F4F8FB] rounded-xl p-3">
            <p className="text-[11px] text-slate-500 font-medium">TDS</p>
            <p className="font-display font-bold text-lg text-[#12304A]">
              {submittedReport.tds} mg/L
            </p>
          </div>
          <div className="bg-[#F4F8FB] rounded-xl p-3">
            <p className="text-[11px] text-slate-500 font-medium">Turbidity</p>
            <p className="font-display font-bold text-lg text-[#12304A]">
              {submittedReport.turbidity} NTU
            </p>
          </div>
          <div className="bg-[#F4F8FB] rounded-xl p-3">
            <p className="text-[11px] text-slate-500 font-medium">Hardness</p>
            <p className="font-display font-bold text-lg text-[#12304A]">
              {submittedReport.hardness} mg/L
            </p>
          </div>
          <div className="bg-[#F4F8FB] rounded-xl p-3 col-span-2 sm:col-span-1">
            <p className="text-[11px] text-slate-500 font-medium">Bacterial</p>
            <p className="font-display font-bold text-xs text-[#12304A] mt-1">
              {submittedReport.bacterialResult}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#12304A]">
            Evaluation Summary ({standards.standardName})
          </p>
          <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
            {submittedReport.evaluationReasons?.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        {submittedReport.remarks && (
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500 mb-1">
              Additional Remarks
            </p>
            <p className="text-sm text-slate-700">{submittedReport.remarks}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 text-[#12304A] font-medium">
            <FileCheck className="w-4 h-4 text-[#00A6B2]" />
            Uploaded Lab Document: {submittedReport.reportFile}
          </span>
          <span>Collected: {submittedReport.collectionDate}</span>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/water-quality"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12304A] text-white text-sm font-semibold"
          >
            View in Public Water Reports
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => {
              setSubmittedReport(null);
              setForm((prev) => ({
                ...prev,
                sampleId: `SMP-2026-${Math.floor(220 + Math.random() * 700)}`,
                assignedSampleId: "",
                linkedComplaintId: "",
                remarks: "",
                reportFile: "",
              }));
            }}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Submit Another Sample
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Form */}
      <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-[#12304A]">
              Add Water Quality Test Results
            </h2>
            <p className="text-xs text-slate-500">
              Submitted reports are published immediately to the Public Water Quality Monitoring portal.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Sample ID *
              </label>
              <input
                type="text"
                required
                value={form.sampleId}
                onChange={(e) => setForm({ ...form, sampleId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Sample Collection Date *
              </label>
              <input
                type="date"
                required
                value={form.collectionDate}
                onChange={(e) => setForm({ ...form, collectionDate: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Village *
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
                Ward *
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

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Sampling Point
              </label>
              <input
                type="text"
                value={form.sourceLocation}
                onChange={(e) => setForm({ ...form, sourceLocation: e.target.value })}
                placeholder="e.g. Ward 4 Standpost"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                pH Level *
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={form.ph}
                onChange={(e) => setForm({ ...form, ph: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                TDS (mg/L) *
              </label>
              <input
                type="number"
                required
                value={form.tds}
                onChange={(e) => setForm({ ...form, tds: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Turbidity (NTU) *
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={form.turbidity}
                onChange={(e) => setForm({ ...form, turbidity: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Total Hardness (mg/L) *
              </label>
              <input
                type="number"
                required
                value={form.hardness}
                onChange={(e) => setForm({ ...form, hardness: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Bacterial Test Result (Coliform / E. coli) *
            </label>
            <select
              value={form.bacterialResult}
              onChange={(e) => setForm({ ...form, bacterialResult: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {BACTERIAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Additional Remarks
            </label>
            <textarea
              rows={3}
              value={form.remarks}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              placeholder="Note residual chlorine levels, filtration status, or recommended follow-up action..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Upload Laboratory Report (PDF / Image)
            </label>
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-[#00A6B2] bg-slate-50 text-sm font-medium text-slate-700">
              <Upload className="w-4 h-4 text-[#00A6B2]" />
              <span>{form.reportFile || "Attach laboratory report document"}</span>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            Publish Laboratory Test Report
          </button>
        </form>
      </div>

      {/* Live Reference Evaluation Preview */}
      <div className="lg:col-span-4 space-y-5">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#12304A]">
              Live Standard Check
            </h3>
            <StatusBadge status={liveEval.status} />
          </div>

          <div
            className={`p-4 rounded-2xl border text-xs space-y-2 ${
              liveEval.status === "Within Selected Limits"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : liveEval.status === "Failed Test"
                ? "bg-rose-50 border-rose-200 text-rose-800"
                : "bg-amber-50 border-amber-200 text-amber-800"
            }`}
          >
            <div className="font-bold flex items-center gap-1.5">
              {liveEval.status === "Within Selected Limits" ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : liveEval.status === "Failed Test" ? (
                <ShieldAlert className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              {liveEval.status}
            </div>
            <ul className="list-disc pl-4 space-y-1">
              {liveEval.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F4F8FB] rounded-2xl p-4 border border-slate-200/70 space-y-2 text-xs text-slate-600">
            <p className="font-bold text-[#12304A] flex items-center gap-1.5">
              <Info className="w-4 h-4 text-[#00A6B2]" />
              {standards.standardName}
            </p>
            <p>pH Reference: {standards.phMin} – {standards.phMax}</p>
            <p>
              TDS: ≤ {standards.tdsAcceptable} mg/L (max {standards.tdsPermissible} mg/L)
            </p>
            <p>
              Turbidity: ≤ {standards.turbidityAcceptable} NTU (max {standards.turbidityPermissible} NTU)
            </p>
            <p>
              Total Hardness: ≤ {standards.hardnessAcceptable} mg/L (max {standards.hardnessPermissible} mg/L)
            </p>
            <p className="pt-1 text-[11px] text-slate-500 italic">
              Note: Physical parameters (pH, TDS, turbidity) alone cannot certify water as safe;
              bacterial and hardness checks are evaluated jointly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
