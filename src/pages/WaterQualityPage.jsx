import React, { useState, useMemo } from "react";
import {
  Search,
  FlaskConical,
  FileCheck,
  Info,
  Eye,
  X,
  LayoutGrid,
  Table as TableIcon,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StatusBadge from "../components/StatusBadge";
import InteractiveMap from "../components/InteractiveMap";
import { useApp } from "../context/AppContext";
import { evaluateWaterSample } from "../utils/waterStandards";

export function WaterQualityContent() {
  const { waterTests, villages, complaints, standards } = useApp();
  const [search, setSearch] = useState("");
  const [villageFilter, setVillageFilter] = useState("All");
  const [wardFilter, setWardFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewMode, setViewMode] = useState("both");
  const [selectedReport, setSelectedReport] = useState(null);

  const availableWards = useMemo(() => {
    if (villageFilter === "All") {
      return ["Ward 1", "Ward 2", "Ward 3", "Ward 4", "Ward 5", "Ward 6"];
    }
    return villages.find((v) => v.name === villageFilter)?.wards || [];
  }, [villageFilter, villages]);

  const filteredTests = useMemo(() => {
    return waterTests.filter((t) => {
      const matchSearch =
        !search.trim() ||
        t.sampleId.toLowerCase().includes(search.toLowerCase()) ||
        t.village.toLowerCase().includes(search.toLowerCase()) ||
        t.sourceLocation.toLowerCase().includes(search.toLowerCase()) ||
        t.officerName.toLowerCase().includes(search.toLowerCase());
      const matchVillage = villageFilter === "All" || t.village === villageFilter;
      const matchWard = wardFilter === "All" || t.ward === wardFilter;
      const matchStatus = statusFilter === "All" || t.status === statusFilter;
      return matchSearch && matchVillage && matchWard && matchStatus;
    });
  }, [waterTests, search, villageFilter, wardFilter, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: waterTests.length,
      within: waterTests.filter((t) => t.status === "Within Selected Limits").length,
      further: waterTests.filter((t) => t.status === "Requires Further Testing").length,
      failed: waterTests.filter((t) => t.status === "Failed Test").length,
    };
  }, [waterTests]);

  return (
    <div className="space-y-6">
      {/* Configurable Reference Standard Banner */}
      <div className="bg-[#12304A] text-white rounded-2xl p-5 sm:p-6 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7ce7f0]">
            <Info className="w-4 h-4" />
            Active Reference Standard: {standards.standardName}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 max-w-3xl">
            Samples are evaluated across pH ({standards.phMin}–{standards.phMax}), TDS (≤{" "}
            {standards.tdsAcceptable}/{standards.tdsPermissible} mg/L), Turbidity (≤{" "}
            {standards.turbidityAcceptable}/{standards.turbidityPermissible} NTU), Total Hardness (≤{" "}
            {standards.hardnessAcceptable}/{standards.hardnessPermissible} mg/L), and Bacterial
            screening. Physical readings alone do not certify drinking water safety.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="bg-white/10 rounded-xl px-3.5 py-2 text-center">
            <p className="text-lg font-display font-bold text-emerald-300">{counts.within}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-300">Within Limits</p>
          </div>
          <div className="bg-white/10 rounded-xl px-3.5 py-2 text-center">
            <p className="text-lg font-display font-bold text-amber-300">{counts.further}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-300">Further Test</p>
          </div>
          <div className="bg-white/10 rounded-xl px-3.5 py-2 text-center">
            <p className="text-lg font-display font-bold text-rose-300">{counts.failed}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-300">Failed</p>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Sample ID, source, officer..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>

          <select
            value={villageFilter}
            onChange={(e) => {
              setVillageFilter(e.target.value);
              setWardFilter("All");
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#00A6B2] outline-none"
          >
            <option value="All">All Villages</option>
            {villages.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>

          <select
            value={wardFilter}
            onChange={(e) => setWardFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#00A6B2] outline-none"
          >
            <option value="All">All Wards</option>
            {availableWards.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:border-[#00A6B2] outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Within Selected Limits">Within Selected Limits</option>
            <option value="Requires Further Testing">Requires Further Testing</option>
            <option value="Failed Test">Failed Test</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-end lg:self-auto">
          <button
            onClick={() => setViewMode("both")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              viewMode === "both" ? "bg-white text-[#12304A] shadow-sm" : "text-slate-600"
            }`}
          >
            Cards + Table
          </button>
          <button
            onClick={() => setViewMode("cards")}
            className={`p-1.5 rounded-lg ${
              viewMode === "cards" ? "bg-white text-[#12304A] shadow-sm" : "text-slate-600"
            }`}
            title="Cards view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`p-1.5 rounded-lg ${
              viewMode === "table" ? "bg-white text-[#12304A] shadow-sm" : "text-slate-600"
            }`}
            title="Table view"
          >
            <TableIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredTests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-card">
          <FlaskConical className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-display font-bold text-base text-[#12304A]">
            No Water Quality Reports Found
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or village/ward filters.
          </p>
        </div>
      ) : (
        <>
          {/* Cards Highlight Grid */}
          {(viewMode === "both" || viewMode === "cards") && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(viewMode === "both" ? filteredTests.slice(0, 3) : filteredTests).map((test) => (
                <div
                  key={test.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-[#00A6B2]">{test.sampleId}</span>
                        <h3 className="font-display font-bold text-base text-[#12304A]">
                          {test.village} • {test.ward}
                        </h3>
                        <p className="text-xs text-slate-500">{test.sourceLocation}</p>
                      </div>
                      <StatusBadge status={test.status} />
                    </div>

                    <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-500">pH</span>
                        <span className="font-display font-bold text-sm text-[#12304A]">
                          {test.ph}
                        </span>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-500">TDS</span>
                        <span className="font-display font-bold text-sm text-[#12304A]">
                          {test.tds}
                        </span>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-500">NTU</span>
                        <span className="font-display font-bold text-sm text-[#12304A]">
                          {test.turbidity}
                        </span>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-500">Hardness</span>
                        <span className="font-display font-bold text-sm text-[#12304A]">
                          {test.hardness}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-slate-600">
                      <span className="font-semibold text-[#12304A]">Bacterial:</span>{" "}
                      {test.bacterialResult}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">{test.collectionDate}</span>
                    <button
                      onClick={() => setSelectedReport(test)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A6B2] hover:text-[#00858F]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Full Lab Report
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Full Table */}
          {(viewMode === "both" || viewMode === "table") && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-[#12304A]">
                  Complete Laboratory & Field Testing Register ({filteredTests.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-4">Sample ID</th>
                      <th className="py-3 px-4">Village / Ward</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">pH</th>
                      <th className="py-3 px-4">TDS (mg/L)</th>
                      <th className="py-3 px-4">Turbidity</th>
                      <th className="py-3 px-4">Hardness</th>
                      <th className="py-3 px-4">Bacterial</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredTests.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                          {t.sampleId}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-[#12304A]">
                            {t.village} ({t.ward})
                          </div>
                          <div className="text-xs text-slate-500">{t.sourceLocation}</div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                          {t.collectionDate}
                        </td>
                        <td className="py-3.5 px-4 font-medium">{t.ph}</td>
                        <td className="py-3.5 px-4 font-medium">{t.tds}</td>
                        <td className="py-3.5 px-4 font-medium">{t.turbidity} NTU</td>
                        <td className="py-3.5 px-4 font-medium">{t.hardness} mg/L</td>
                        <td className="py-3.5 px-4 text-xs font-medium text-slate-700">
                          {t.bacterialResult}
                        </td>
                        <td className="py-3.5 px-4">
                          <StatusBadge status={t.status} />
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setSelectedReport(t)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-[#12304A]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Map Integration */}
      <InteractiveMap
        villages={villages}
        complaints={complaints}
        waterTests={filteredTests}
        defaultLayer="tests"
        height="340px"
      />

      {/* Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-[#00A6B2]">
                  {selectedReport.sampleId}
                </span>
                <h3 className="font-display font-bold text-xl text-[#12304A]">
                  {selectedReport.village} — {selectedReport.ward}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{selectedReport.sourceLocation}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Evaluated Status
                </span>
                <StatusBadge status={selectedReport.status} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-500">pH Level</p>
                  <p className="font-display font-bold text-lg text-[#12304A]">
                    {selectedReport.ph}
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-500">TDS</p>
                  <p className="font-display font-bold text-lg text-[#12304A]">
                    {selectedReport.tds} mg/L
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-500">Turbidity</p>
                  <p className="font-display font-bold text-lg text-[#12304A]">
                    {selectedReport.turbidity} NTU
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs text-slate-500">Total Hardness</p>
                  <p className="font-display font-bold text-lg text-[#12304A]">
                    {selectedReport.hardness} mg/L
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3 col-span-2">
                  <p className="text-xs text-slate-500">Bacterial Test Result</p>
                  <p className="font-display font-bold text-base text-[#12304A]">
                    {selectedReport.bacterialResult}
                  </p>
                </div>
              </div>

              {/* Evaluation Basis */}
              <div className="bg-[#F4F8FB] rounded-xl p-4 border border-slate-200/80 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#12304A]">
                  Evaluation Notes ({standards.standardName})
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  {(
                    selectedReport.evaluationReasons ||
                    evaluateWaterSample(selectedReport, standards).reasons
                  ).map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Officer Remarks
                </p>
                <p className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl">
                  {selectedReport.remarks || "No additional remarks."}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-[#12304A] font-medium">
                  <FileCheck className="w-4 h-4 text-[#00A6B2]" />
                  Lab File: {selectedReport.reportFile}
                </span>
                <span>
                  Officer: <strong>{selectedReport.officerName}</strong> • {selectedReport.collectionDate}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WaterQualityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E6F7F9] text-[#00A6B2] text-xs font-bold uppercase tracking-wider">
            Public Water Quality Monitoring
          </span>
          <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#12304A]">
            Village & Ward Water Testing Reports
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl text-sm sm:text-base">
            Transparent public access to recent water quality sampling parameters, bacterial screening,
            and inspection status across all participating villages.
          </p>
        </div>

        <WaterQualityContent />
      </div>
      <Footer />
    </div>
  );
}
