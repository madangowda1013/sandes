import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import InteractiveMap from "../../components/InteractiveMap";
import { useApp } from "../../context/AppContext";
import { MONTHLY_COMPLAINT_TRENDS } from "../../data/seedData";

export default function AdminAnalytics() {
  const { villages, complaints, waterTests } = useApp();

  const villageTdsAvg = useMemo(() => {
    return villages.map((v) => {
      const tests = waterTests.filter((t) => t.village === v.name);
      const avgTds = tests.length
        ? Math.round(tests.reduce((acc, cur) => acc + Number(cur.tds || 0), 0) / tests.length)
        : 320;
      return {
        village: v.name,
        avgTds,
        complaints: complaints.filter((c) => c.village === v.name).length,
      };
    });
  }, [villages, waterTests, complaints]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h3 className="font-display font-bold text-base text-[#12304A]">
            6-Month Resolution Velocity
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Submitted vs. resolved complaints trend across the block
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_COMPLAINT_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
                <Area
                  type="monotone"
                  dataKey="submitted"
                  stroke="#12304A"
                  fill="#12304A"
                  fillOpacity={0.12}
                  name="Submitted"
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  stroke="#00A6B2"
                  fill="#00A6B2"
                  fillOpacity={0.22}
                  name="Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
          <h3 className="font-display font-bold text-base text-[#12304A]">
            Average Village TDS (mg/L)
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Mean total dissolved solids measured across participating villages
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={villageTdsAvg}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="village" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
                <Bar dataKey="avgTds" name="Avg TDS (mg/L)" fill="#00A6B2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <InteractiveMap
        villages={villages}
        complaints={complaints}
        waterTests={waterTests}
        height="440px"
      />
    </div>
  );
}
