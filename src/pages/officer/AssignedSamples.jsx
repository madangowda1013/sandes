import React from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardCheck, FlaskConical, MapPin } from "lucide-react";
import StatusBadge from "../../components/StatusBadge";
import { useApp } from "../../context/AppContext";

export default function AssignedSamples() {
  const { assignedSamples } = useApp();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-xl text-[#12304A]">
          Assigned Water Samples ({assignedSamples.length})
        </h2>
        <p className="text-sm text-slate-500">
          Samples queued from citizen complaints or routine ward inspections.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {assignedSamples.map((s) => (
          <div
            key={s.sampleId}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#00A6B2]">{s.sampleId}</span>
                  <h3 className="font-display font-bold text-base text-[#12304A]">
                    {s.village} — {s.ward}
                  </h3>
                </div>
                <StatusBadge status={s.status} />
              </div>

              <p className="text-xs text-slate-600 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#00A6B2] shrink-0 mt-0.5" />
                <span>{s.sourceLocation}</span>
              </p>

              <p className="text-xs text-slate-600 bg-[#F4F8FB] p-3 rounded-xl border border-slate-200/60">
                {s.notes}
              </p>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Assigned: {s.assignedDate}</span>
                <StatusBadge status={s.priority} />
              </div>
            </div>

            {s.status !== "Completed" ? (
              <button
                onClick={() => navigate(`/officer/add-test?sample=${s.sampleId}`)}
                className="w-full py-2.5 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FlaskConical className="w-4 h-4" />
                Enter Water Test Results
              </button>
            ) : (
              <div className="w-full py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" />
                Report Submitted
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
