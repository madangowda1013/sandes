import React from "react";
import { Check, Clock } from "lucide-react";
import { COMPLAINT_TIMELINE_STEPS } from "../data/seedData";

export default function ComplaintTimeline({ stageIndex = 0, timeline = [] }) {
  return (
    <div className="space-y-4">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Complaint Tracking Timeline
      </h4>
      <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {COMPLAINT_TIMELINE_STEPS.map((step, index) => {
          const entry = timeline.find((t) => t.step === step);
          const completed = index <= stageIndex || Boolean(entry);
          const isCurrent = index === stageIndex;

          return (
            <div key={step} className="relative flex items-start gap-3">
              <div
                className={`absolute -left-6 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                  completed
                    ? isCurrent && stageIndex < 4
                      ? "bg-[#00A6B2] border-[#00A6B2] text-white ring-4 ring-[#00A6B2]/20"
                      : "bg-emerald-500 border-emerald-500 text-white"
                    : "bg-white border-slate-300 text-slate-400"
                }`}
              >
                {completed ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  <Clock className="w-3 h-3" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`text-sm font-semibold ${
                      completed ? "text-[#12304A]" : "text-slate-400"
                    }`}
                  >
                    {step}
                  </p>
                  {entry?.date && (
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {entry.date}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {entry?.note || (completed ? "Completed" : "Pending next action")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
