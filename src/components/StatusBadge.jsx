import React from "react";

const STYLES = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "In Progress": "bg-sky-50 text-sky-700 border-sky-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Within Selected Limits": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Requires Further Testing": "bg-amber-50 text-amber-700 border-amber-200",
  "Failed Test": "bg-rose-50 text-rose-700 border-rose-200",
  "Pending Collection": "bg-amber-50 text-amber-700 border-amber-200",
  "In Lab Analysis": "bg-sky-50 text-sky-700 border-sky-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  High: "bg-rose-50 text-rose-700 border-rose-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Under Inspection": "bg-amber-50 text-amber-700 border-amber-200",
};

const DOTS = {
  Pending: "bg-amber-500",
  "In Progress": "bg-sky-500",
  Resolved: "bg-emerald-500",
  "Within Selected Limits": "bg-emerald-500",
  "Requires Further Testing": "bg-amber-500",
  "Failed Test": "bg-rose-500",
  "Pending Collection": "bg-amber-500",
  "In Lab Analysis": "bg-sky-500",
  Completed: "bg-emerald-500",
  High: "bg-rose-500",
  Medium: "bg-amber-500",
  Active: "bg-emerald-500",
  "Under Inspection": "bg-amber-500",
};

export default function StatusBadge({ status, className = "" }) {
  const badgeStyle = STYLES[status] || "bg-slate-100 text-slate-700 border-slate-200";
  const dotStyle = DOTS[status] || "bg-slate-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${badgeStyle} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
      {status}
    </span>
  );
}
