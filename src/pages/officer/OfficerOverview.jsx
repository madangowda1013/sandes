import React from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  FlaskConical,
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
  ArrowRight,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";

export default function OfficerOverview() {
  const { assignedSamples, waterTests } = useApp();

  const pendingQueue = assignedSamples.filter((s) => s.status !== "Completed");
  const withinLimits = waterTests.filter((t) => t.status === "Within Selected Limits").length;
  const flaggedCount = waterTests.filter((t) => t.status !== "Within Selected Limits").length;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#12304A] to-[#0D4A5E] text-white rounded-2xl p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl">
            Water Laboratory & Field Inspection Desk
          </h2>
          <p className="text-sm text-slate-200 mt-1">
            Record sample chemistry & bacterial test results to update public transparency reports.
          </p>
        </div>
        <Link
          to="/officer/add-test"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00A6B2] hover:bg-[#00b7c4] text-white font-semibold text-sm shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Add Test Results
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Assigned Samples"
          value={pendingQueue.length}
          subtitle="Pending collection / analysis"
          icon={ClipboardCheck}
          accent="amber"
        />
        <StatCard
          title="Published Reports"
          value={waterTests.length}
          subtitle="Visible in public portal"
          icon={FlaskConical}
          accent="navy"
        />
        <StatCard
          title="Within Selected Limits"
          value={withinLimits}
          subtitle="Passed all reference checks"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Flagged / Failed"
          value={flaggedCount}
          subtitle="Requires further test or failed"
          icon={AlertTriangle}
          accent="rose"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pending Queue */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#12304A]">
              Active Sample Queue
            </h3>
            <Link
              to="/officer/assigned"
              className="text-xs font-semibold text-[#00A6B2] hover:underline inline-flex items-center gap-1"
            >
              View Queue <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {pendingQueue.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">
                All assigned samples have been tested.
              </p>
            ) : (
              pendingQueue.slice(0, 4).map((s) => (
                <div key={s.sampleId} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#00A6B2]">{s.sampleId}</span>
                      <StatusBadge status={s.priority} />
                    </div>
                    <p className="text-sm font-semibold text-[#12304A] mt-0.5">
                      {s.village} ({s.ward})
                    </p>
                    <p className="text-xs text-slate-500">{s.sourceLocation}</p>
                  </div>
                  <Link
                    to={`/officer/add-test?sample=${s.sampleId}`}
                    className="px-3 py-1.5 rounded-xl bg-[#12304A] text-white text-xs font-semibold shrink-0"
                  >
                    Enter Results
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Testing History */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#12304A]">
              Recent Published Lab Reports
            </h3>
            <Link
              to="/officer/history"
              className="text-xs font-semibold text-[#00A6B2] hover:underline inline-flex items-center gap-1"
            >
              Full History <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {waterTests.slice(0, 4).map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#12304A]">{t.sampleId}</span>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {t.village}, {t.ward} • pH {t.ph} • TDS {t.tds} mg/L
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Bacterial: {t.bacterialResult} • {t.collectionDate}
                  </p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
