import React, { useState } from "react";
import { Search, FileCheck } from "lucide-react";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";

export default function TestingHistory() {
  const { waterTests } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = waterTests.filter((t) => {
    const matchSearch =
      !search.trim() ||
      t.sampleId.toLowerCase().includes(search.toLowerCase()) ||
      t.village.toLowerCase().includes(search.toLowerCase()) ||
      t.officerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Sample ID, village, officer..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:border-[#00A6B2] outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
        >
          <option value="All">All Statuses</option>
          <option value="Within Selected Limits">Within Selected Limits</option>
          <option value="Requires Further Testing">Requires Further Testing</option>
          <option value="Failed Test">Failed Test</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Sample ID</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">pH / TDS / NTU</th>
                <th className="py-3.5 px-4">Hardness</th>
                <th className="py-3.5 px-4">Bacterial</th>
                <th className="py-3.5 px-4">Lab Report</th>
                <th className="py-3.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                    {t.sampleId}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#12304A]">
                      {t.village}, {t.ward}
                    </div>
                    <div className="text-xs text-slate-500">{t.sourceLocation}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                    {t.collectionDate}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium text-slate-700">
                    pH {t.ph} • {t.tds} mg/L • {t.turbidity} NTU
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium">{t.hardness} mg/L</td>
                  <td className="py-3.5 px-4 text-xs font-medium">{t.bacterialResult}</td>
                  <td className="py-3.5 px-4 text-xs text-[#00A6B2] font-medium">
                    <span className="inline-flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5" />
                      {t.reportFile}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={t.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
