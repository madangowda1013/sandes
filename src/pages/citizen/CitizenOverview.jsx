import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  RefreshCw,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  FlaskConical,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";

export default function CitizenOverview() {
  const { complaints, waterTests, currentUser } = useApp();

  const myComplaints = complaints.filter(
    (c) => c.citizenId === currentUser?.id || c.village === currentUser?.village
  );

  const total = myComplaints.length;
  const pending = myComplaints.filter((c) => c.status === "Pending").length;
  const inProgress = myComplaints.filter((c) => c.status === "In Progress").length;
  const resolved = myComplaints.filter((c) => c.status === "Resolved").length;

  return (
    <div className="space-y-6">
      {/* Quick Action Banner */}
      <div className="bg-gradient-to-r from-[#12304A] to-[#0D4A5E] text-white rounded-2xl p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl">
            Notice an issue with your drinking water?
          </h2>
          <p className="text-sm text-slate-200 mt-1">
            Submit a complaint with location details and photo evidence for rapid Panchayat inspection.
          </p>
        </div>
        <Link
          to="/citizen/report"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00A6B2] hover:bg-[#00b7c4] text-white font-semibold text-sm shadow-sm shrink-0 transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          Report Water Issue
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Complaints"
          value={total}
          subtitle="Your village & personal filings"
          icon={FileText}
          accent="navy"
        />
        <StatCard
          title="Pending Complaints"
          value={pending}
          subtitle="Awaiting initial review"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          subtitle="Inspection or repair active"
          icon={RefreshCw}
          accent="sky"
        />
        <StatCard
          title="Resolved Complaints"
          value={resolved}
          subtitle="Verified & closed"
          icon={CheckCircle2}
          accent="emerald"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Recent Complaints Table */}
        <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#12304A]">
              Recent Complaints
            </h3>
            <Link
              to="/citizen/complaints"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A6B2] hover:underline"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Complaint ID</th>
                  <th className="py-3 px-4">Issue</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {myComplaints.slice(0, 5).map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#12304A] line-clamp-1">{c.title}</p>
                      <span className="text-xs text-slate-500">{c.category}</span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      {c.village}, {c.ward}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                      {c.incidentDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Latest Water Quality Updates */}
        <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#00A6B2]" />
                <h3 className="font-display font-bold text-base text-[#12304A]">
                  Latest Water Updates
                </h3>
              </div>
              <Link
                to="/citizen/water-quality"
                className="text-xs font-semibold text-[#00A6B2] hover:underline"
              >
                All Reports
              </Link>
            </div>

            <div className="space-y-3">
              {waterTests.slice(0, 4).map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 rounded-xl bg-[#F4F8FB] border border-slate-200/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#12304A]">
                      {t.village} ({t.ward})
                    </span>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="text-xs text-slate-600">
                    pH {t.ph} • TDS {t.tds} mg/L • {t.bacterialResult}
                  </p>
                  <p className="text-[11px] text-slate-400">Sample {t.sampleId} • {t.collectionDate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
