import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Eye, X, Save, ClipboardList } from "lucide-react";
import StatusBadge from "../../components/StatusBadge";
import ComplaintTimeline from "../../components/ComplaintTimeline";
import { useApp } from "../../context/AppContext";
import { COMPLAINT_TIMELINE_STEPS } from "../../data/seedData";

export default function ManageComplaints({ readOnlyMode = false }) {
  const { complaints, villages, officers, updateComplaintByAdmin } = useApp();
  const [search, setSearch] = useState("");
  const [villageFilter, setVillageFilter] = useState("All");
  const [wardFilter, setWardFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selected, setSelected] = useState(null);
  const [editForm, setEditForm] = useState({
    status: "Pending",
    stageIndex: 0,
    assignedOfficerId: "",
    adminRemarks: "",
  });

  const wards = useMemo(() => {
    if (villageFilter === "All") {
      return ["Ward 1", "Ward 2", "Ward 3", "Ward 4", "Ward 5", "Ward 6"];
    }
    return villages.find((v) => v.name === villageFilter)?.wards || [];
  }, [villageFilter, villages]);

  const filtered = useMemo(() => {
    return complaints.filter((c) => {
      const matchSearch =
        !search.trim() ||
        c.id.toLowerCase().includes(search.toLowerCase()) ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.citizenName.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      const matchVillage = villageFilter === "All" || c.village === villageFilter;
      const matchWard = wardFilter === "All" || c.ward === wardFilter;
      const matchStatus = statusFilter === "All" || c.status === statusFilter;
      return matchSearch && matchVillage && matchWard && matchStatus;
    });
  }, [complaints, search, villageFilter, wardFilter, statusFilter]);

  const openModal = (complaint) => {
    setSelected(complaint);
    setEditForm({
      status: complaint.status,
      stageIndex: complaint.stageIndex,
      assignedOfficerId: complaint.assignedOfficerId || "",
      adminRemarks: complaint.adminRemarks || "",
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!selected) return;
    updateComplaintByAdmin(selected.id, editForm);
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, title, citizen..."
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
          {wards.map((w) => (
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
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-[#12304A]">
            {readOnlyMode ? "All Citizen Complaints" : "Manage & Assign Complaints"} (
            {filtered.length})
          </h3>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="font-display font-bold text-[#12304A]">No matching complaints</p>
            <p className="text-sm text-slate-500 mt-1">Adjust your village, ward, or status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Complaint ID</th>
                  <th className="py-3.5 px-4">Issue & Citizen</th>
                  <th className="py-3.5 px-4">Village / Ward</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Assigned Officer</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#12304A]">{c.title}</p>
                      <p className="text-xs text-slate-500">
                        {c.category} • By {c.citizenName}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700">
                      <span className="font-semibold">{c.village}</span> ({c.ward})
                      <div className="text-slate-500 line-clamp-1">{c.location}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {c.incidentDate}
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {c.assignedOfficerName ? (
                        <span className="font-semibold text-[#12304A]">{c.assignedOfficerName}</span>
                      ) : (
                        <span className="text-amber-600 font-medium">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => openModal(c)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-xs font-semibold transition-colors"
                      >
                        {readOnlyMode ? (
                          <>
                            <Eye className="w-3.5 h-3.5" /> View
                          </>
                        ) : (
                          <>
                            <SlidersHorizontal className="w-3.5 h-3.5" /> Manage
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Manage / Inspect Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#00A6B2]">{selected.id}</span>
                  <StatusBadge status={selected.status} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#12304A] mt-1">
                  {selected.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {selected.village} • {selected.ward} • Reported by {selected.citizenName}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-6">
              <div className="bg-[#F4F8FB] p-4 rounded-2xl border border-slate-200/70 text-sm text-slate-700 space-y-1">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Description ({selected.category})
                </p>
                <p>{selected.description}</p>
                <p className="text-xs text-slate-500 pt-1">
                  Exact Location: <strong>{selected.location}</strong>
                </p>
              </div>

              {selected.imageUrl && (
                <img
                  src={selected.imageUrl}
                  alt="Complaint photo"
                  className="h-40 rounded-2xl border border-slate-200 object-cover"
                />
              )}

              {/* Administrative Action Form */}
              <form
                onSubmit={handleSave}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4"
              >
                <h4 className="font-display font-bold text-sm text-[#12304A]">
                  Administrative Controls
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Complaint Status
                    </label>
                    <select
                      value={editForm.status}
                      onChange={(e) => {
                        const nextStatus = e.target.value;
                        setEditForm((prev) => ({
                          ...prev,
                          status: nextStatus,
                          stageIndex:
                            nextStatus === "Resolved"
                              ? 4
                              : nextStatus === "In Progress"
                              ? Math.max(prev.stageIndex, 2)
                              : Math.min(prev.stageIndex, 1),
                        }));
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Tracking Stage
                    </label>
                    <select
                      value={editForm.stageIndex}
                      onChange={(e) => {
                        const idx = Number(e.target.value);
                        setEditForm((prev) => ({
                          ...prev,
                          stageIndex: idx,
                          status:
                            idx === 4 ? "Resolved" : idx >= 2 ? "In Progress" : "Pending",
                        }));
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {COMPLAINT_TIMELINE_STEPS.map((step, i) => (
                        <option key={step} value={i}>
                          {i + 1}. {step}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Assign Water Testing Officer
                  </label>
                  <select
                    value={editForm.assignedOfficerId}
                    onChange={(e) =>
                      setEditForm({ ...editForm, assignedOfficerId: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="">-- Unassigned --</option>
                    {officers.map((off) => (
                      <option key={off.id} value={off.id}>
                        {off.name} ({off.specialization})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Administrative Remarks
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.adminRemarks}
                    onChange={(e) =>
                      setEditForm({ ...editForm, adminRemarks: e.target.value })
                    }
                    placeholder="Add inspection notes, plumbing action taken, or instructions for the citizen..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-xs font-semibold"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Update & Notify Citizen
                  </button>
                </div>
              </form>

              <ComplaintTimeline
                stageIndex={selected.stageIndex}
                timeline={selected.timeline}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
