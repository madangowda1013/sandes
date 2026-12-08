import React from "react";
import { CheckCircle2, AlertTriangle, Info, X, ShieldAlert } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Toast() {
  const { toast, setToast } = useApp();
  if (!toast) return null;

  const config = {
    success: {
      icon: CheckCircle2,
      bg: "bg-white border-emerald-200 text-slate-800",
      iconColor: "text-emerald-600",
    },
    warning: {
      icon: AlertTriangle,
      bg: "bg-white border-amber-200 text-slate-800",
      iconColor: "text-amber-600",
    },
    danger: {
      icon: ShieldAlert,
      bg: "bg-white border-rose-200 text-slate-800",
      iconColor: "text-rose-600",
    },
    info: {
      icon: Info,
      bg: "bg-white border-sky-200 text-slate-800",
      iconColor: "text-[#00A6B2]",
    },
  }[toast.type || "success"];

  const Icon = config.icon;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-in fade-in slide-in-from-bottom-3">
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-xl border shadow-lg ${config.bg}`}
      >
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconColor}`} />
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          onClick={() => setToast(null)}
          className="text-slate-400 hover:text-slate-600 ml-1"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
