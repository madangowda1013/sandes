import React, { useState, useMemo } from "react";
import { Search, Eye, X, UserCheck, MessageSquare, ClipboardList } from "lucide-react";
import StatusBadge from "../../components/StatusBadge";
import ComplaintTimeline from "../../components/ComplaintTimeline";
import { useApp } from "../../context/AppContext";

export default function MyComplaints() {
  const { complaints, currentUser } = useApp();
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const myComplaints = useMemo(() => {
    return complaints.filter((c) => {
      const belongs =
        c.citizenId === currentUser?.id || c.village === currentUser?.village;
      const matchesStatus = statusFilter === "All" || c.status === statusFilter;
      const matchesSearch =
        !search.trim() ||
        c.id.toLowerCase().includes(search.toLowerCase()) ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      return belongs && matchesStatus && matchesSearch;
    });
  }, [complaints, currentUser, statusFilter, search]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {["All", "Pending", "In Progress", "Resolved"].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? "bg-[#12304A] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, category, location..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:border-[#00A6B2] outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
        {myComplaints.length === 0 ? (
          <div className="p-12 text-center">
            <ClipboardList className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="font-display font-bold text-base text-[#12304A]">
              No matching complaints found
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Try changing the status filter or submit a new complaint.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Complaint ID</th>
                  <th className="py-3.5 px-4">Issue Type</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {myComplaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#12304A]">{c.category}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{c.title}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-700">
                        {c.village}, {c.ward}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1">{c.location}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {c.incidentDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelected(c)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E6F7F9] hover:bg-[#00A6B2] text-[#00858F] hover:text-white text-xs font-semibold transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Complaint Details & Timeline Modal */}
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
                <p className="text-xs text-slate-500 mt-0.5">
                  {selected.village} • {selected.ward} • {selected.location}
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
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Reported Description ({selected.category})
                </p>
                <p className="text-sm text-slate-700 bg-[#F4F8FB] p-4 rounded-2xl border border-slate-200/70">
                  {selected.description}
                </p>
              </div>

              {selected.imageUrl && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Attached Photo
                  </p>
                  <img
                    src={selected.imageUrl}
                    alt="Complaint evidence"
                    className="h-44 rounded-2xl border border-slate-200 object-cover"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#00A6B2]" />
                    Assigned Officer
                  </p>
                  <p className="text-sm font-bold text-[#12304A] mt-1">
                    {selected.assignedOfficerName || "Pending Assignment"}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#00A6B2]" />
                    Admin Remarks
                  </p>
                  <p className="text-xs text-slate-700 mt-1">
                    {selected.adminRemarks || "Awaiting administrative update."}
                  </p>
                </div>
              </div>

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
