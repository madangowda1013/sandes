import React from "react";
import { FlaskConical, Phone, Mail, CheckCircle2, Clock } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function TestingOfficers() {
  const { officers, assignedSamples, waterTests } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-xl text-[#12304A]">
          Certified Water Testing Officers ({officers.length})
        </h2>
        <p className="text-sm text-slate-500">
          Field & laboratory specialists assigned to inspect complaints and publish water test reports.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {officers.map((off) => {
          const activeCount = assignedSamples.filter(
            (s) => s.officerId === off.id && s.status !== "Completed"
          ).length;
          const publishedCount = waterTests.filter((t) => t.officerId === off.id).length;

          return (
            <div
              key={off.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#12304A] text-[#7ce7f0] flex items-center justify-center font-display font-bold text-lg">
                  {off.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#12304A]">
                    {off.name}
                  </h3>
                  <p className="text-xs font-medium text-[#00A6B2]">{off.village}</p>
                </div>
              </div>

              <div className="bg-[#F4F8FB] rounded-xl p-3 text-xs text-slate-600">
                <span className="font-semibold text-[#12304A] flex items-center gap-1.5 mb-0.5">
                  <FlaskConical className="w-3.5 h-3.5 text-[#00A6B2]" />
                  Specialization
                </span>
                {off.specialization || "Water Quality Testing"}
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {off.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {off.email}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-center">
                <div className="bg-amber-50 rounded-xl p-2.5">
                  <p className="text-xs text-amber-700 font-medium flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Active Queue
                  </p>
                  <p className="font-display font-bold text-lg text-[#12304A]">{activeCount}</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-2.5">
                  <p className="text-xs text-emerald-700 font-medium flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Lab Reports
                  </p>
                  <p className="font-display font-bold text-lg text-[#12304A]">
                    {(off.completedTests || 0) + publishedCount}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
