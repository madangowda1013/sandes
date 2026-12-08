import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { MapPin, Layers } from "lucide-react";

/**
 * Interactive Leaflet Map for displaying Villages, Complaints, and Water Testing Points.
 * Uses pure Leaflet via ref so there are zero React 18 reconciliation issues.
 */
export default function InteractiveMap({
  villages = [],
  complaints = [],
  waterTests = [],
  height = "380px",
  defaultLayer = "all",
}) {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const [filter, setFilter] = useState(defaultLayer);

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [18.558, 73.812],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    instanceRef.current = map;

    return () => {
      map.remove();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (filter === "all" || filter === "villages") {
      villages.forEach((v) => {
        L.circleMarker([v.lat, v.lng], {
          radius: 9,
          color: "#12304A",
          weight: 2,
          fillColor: "#12304A",
          fillOpacity: 0.25,
        })
          .bindPopup(
            `<div style="font-family:Inter,sans-serif;min-width:180px;">
              <strong style="color:#12304A;font-size:13px;">${v.name}</strong><br/>
              <span style="color:#64748b;font-size:11px;">Wards: ${v.wards.length} • Pop: ${v.population.toLocaleString()}</span><br/>
              <span style="color:#00A6B2;font-size:11px;font-weight:600;">Source: ${v.waterSource}</span>
            </div>`
          )
          .addTo(group);
      });
    }

    if (filter === "all" || filter === "complaints") {
      complaints.forEach((c) => {
        if (!c.lat || !c.lng) return;
        const color =
          c.status === "Resolved"
            ? "#10B981"
            : c.status === "In Progress"
            ? "#0EA5E9"
            : "#F59E0B";

        L.circleMarker([c.lat, c.lng], {
          radius: 7,
          color: "#ffffff",
          weight: 2,
          fillColor: color,
          fillOpacity: 0.92,
        })
          .bindPopup(
            `<div style="font-family:Inter,sans-serif;min-width:200px;">
              <span style="font-size:11px;font-weight:700;color:${color};">${c.status}</span>
              <div style="font-weight:700;color:#12304A;font-size:13px;margin-top:2px;">${c.id}</div>
              <div style="font-size:12px;color:#334155;margin-top:2px;">${c.title}</div>
              <div style="font-size:11px;color:#64748b;margin-top:4px;">${c.village} • ${c.ward}</div>
              <div style="font-size:11px;color:#64748b;">Category: ${c.category}</div>
            </div>`
          )
          .addTo(group);
      });
    }

    if (filter === "all" || filter === "tests") {
      waterTests.forEach((t) => {
        if (!t.lat || !t.lng) return;
        const color =
          t.status === "Within Selected Limits"
            ? "#00A6B2"
            : t.status === "Failed Test"
            ? "#EF4444"
            : "#F59E0B";

        L.circleMarker([t.lat, t.lng], {
          radius: 6,
          color: "#12304A",
          weight: 1.5,
          fillColor: color,
          fillOpacity: 0.9,
        })
          .bindPopup(
            `<div style="font-family:Inter,sans-serif;min-width:200px;">
              <span style="font-size:11px;font-weight:700;color:${color};">${t.status}</span>
              <div style="font-weight:700;color:#12304A;font-size:13px;margin-top:2px;">Sample ${t.sampleId}</div>
              <div style="font-size:12px;color:#334155;margin-top:2px;">${t.village} (${t.ward})</div>
              <div style="font-size:11px;color:#64748b;margin-top:4px;">pH: ${t.ph} | TDS: ${t.tds} mg/L | Turbidity: ${t.turbidity} NTU</div>
              <div style="font-size:11px;color:#64748b;">Bacterial: ${t.bacterialResult}</div>
            </div>`
          )
          .addTo(group);
      });
    }
  }, [villages, complaints, waterTests, filter]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base text-[#12304A]">
              Village & Ward Monitoring Map
            </h3>
            <p className="text-xs text-slate-500">
              Click any pin for live complaint status or laboratory parameters
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <Layers className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5 hidden sm:block" />
          {[
            { id: "all", label: "All" },
            { id: "complaints", label: "Complaints" },
            { id: "tests", label: "Water Tests" },
            { id: "villages", label: "Villages" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                filter === tab.id
                  ? "bg-white text-[#12304A] shadow-sm"
                  : "text-slate-600 hover:text-[#12304A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={mapRef} style={{ height }} className="w-full bg-slate-100" />

      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Pending Complaint
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> In Progress
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Resolved
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00A6B2] ring-2 ring-[#12304A]" /> Sample Within Limits
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-[#12304A]" /> Failed Test
        </span>
      </div>
    </div>
  );
}
