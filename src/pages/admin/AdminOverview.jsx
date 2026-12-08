import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  CheckCircle2,
  MapPin,
  FlaskConical,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";
import { MONTHLY_COMPLAINT_TRENDS, ISSUE_CATEGORIES } from "../../data/seedData";

const PIE_COLORS = ["#12304A", "#00A6B2", "#0EA5E9", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function AdminOverview() {
  const { complaints, villages, waterTests } = useApp();

  const pending = complaints.filter((c) => c.status === "Pending").length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;

  const monthlyData = useMemo(() => {
    const decSubmitted = complaints.filter((c) => c.incidentDate?.startsWith("2026-12")).length;
    const decResolved = complaints.filter(
      (c) => c.incidentDate?.startsWith("2026-12") && c.status === "Resolved"
    ).length;

    return MONTHLY_COMPLAINT_TRENDS.map((m) =>
      m.month === "Dec"
        ? { ...m, submitted: Math.max(m.submitted, decSubmitted + 8), resolved: Math.max(m.resolved, decResolved + 5) }
        : m
    );
  }, [complaints]);

  const categoryData = useMemo(() => {
    return ISSUE_CATEGORIES.map((cat) => ({
      name: cat,
      value: complaints.filter((c) => c.category === cat).length,
    })).filter((item) => item.value > 0);
  }, [complaints]);

  const wardData = useMemo(() => {
    const map = {};
    complaints.forEach((c) => {
      const key = `${c.village.slice(0, 8)} (${c.ward.replace("Ward ", "W")})`;
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([ward, count]) => ({ ward, count }));
  }, [complaints]);

  return (
    <div className="space-y-6">
      {/* 5 Admin Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Complaints"
          value={complaints.length}
          subtitle="All village wards"
          icon={FileText}
          accent="navy"
        />
        <StatCard
          title="Pending Issues"
          value={pending}
          subtitle="Needs review / assignment"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Resolved Issues"
          value={resolved}
          subtitle="Closed with verification"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Total Villages"
          value={villages.length}
          subtitle="Active monitoring grid"
          icon={MapPin}
          accent="aqua"
        />
        <StatCard
          title="Water Samples Tested"
          value={waterTests.length}
          subtitle="Lab & field reports"
          icon={FlaskConical}
          accent="sky"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Complaints by Month */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h3 className="font-display font-bold text-base text-[#12304A] mb-1">
            Complaints by Month
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Monthly comparison of submitted vs. resolved water complaints
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E2E8F0",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="submitted" name="Submitted" fill="#12304A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#00A6B2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Complaints by Category */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h3 className="font-display font-bold text-base text-[#12304A] mb-1">
            Complaints by Category
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Distribution of reported drinking water symptoms
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={3}
                >
                  {categoryData.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Ward-wise Distribution + Recent Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h3 className="font-display font-bold text-base text-[#12304A] mb-1">
            Ward-Wise Complaint Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Active & historical grievance concentration by ward
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wardData} layout="vertical" margin={{ left: 12 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis
                  type="category"
                  dataKey="ward"
                  width={110}
                  tick={{ fontSize: 11, fill: "#334155" }}
                />
                <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
                <Bar dataKey="count" name="Complaints" fill="#00A6B2" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#12304A]">
              Recent Citizen Complaints
            </h3>
            <Link
              to="/admin/manage"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A6B2] hover:underline"
            >
              Manage All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">ID</th>
                  <th className="py-3 px-4">Citizen & Issue</th>
                  <th className="py-3 px-4">Village / Ward</th>
                  <th className="py-3 px-4">Officer</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {complaints.slice(0, 6).map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-semibold text-[#12304A] whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#12304A] line-clamp-1">{c.title}</p>
                      <span className="text-xs text-slate-500">
                        {c.citizenName} • {c.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {c.village}, {c.ward}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {c.assignedOfficerName || (
                        <span className="text-amber-600 font-medium">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
