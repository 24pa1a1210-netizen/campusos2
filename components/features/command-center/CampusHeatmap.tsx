"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Flame, Users, ShieldAlert, Sparkles, Sliders, Activity, CheckCircle2 } from "lucide-react";

export function CampusHeatmap() {
  const [selectedMetric, setSelectedMetric] = useState<"density" | "restricted" | "popular" | "peak">("density");

  const heatmapZones = [
    {
      name: "Academic Block A - Central Atrium",
      type: "Crowded Area",
      density: "92% High",
      level: "peak",
      color: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      indicator: "bg-rose-500",
      coordinates: "Sector A-1",
    },
    {
      name: "Engineering Block B - Hall 201",
      type: "Peak Activity Zone",
      density: "88% High",
      level: "peak",
      color: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      indicator: "bg-amber-400",
      coordinates: "Sector B-2",
    },
    {
      name: "Humanities Block - Seminar Rm 4",
      type: "Low Activity Area",
      density: "18% Low",
      level: "low",
      color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      indicator: "bg-cyan-400",
      coordinates: "Sector H-4",
    },
    {
      name: "North Gate Perimeter - Sector 4",
      type: "Restricted Area",
      density: "Security Watch",
      level: "restricted",
      color: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      indicator: "bg-purple-400",
      coordinates: "Fence Line N-4",
    },
    {
      name: "Central Library Atrium Floor 1",
      type: "Popular Building",
      density: "90% Occupied",
      level: "popular",
      color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      indicator: "bg-emerald-400",
      coordinates: "Central Plaza",
    },
  ];

  return (
    <GlassCard className="p-5 border-purple-500/20 bg-[#070c18]/90 space-y-4 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              Visual Campus Heatmap & Foot Traffic Analysis
            </h3>
            <p className="text-[11px] text-slate-400">
              Crowded Areas, Low Activity Zones, Restricted Borders & Peak Footprint
            </p>
          </div>
        </div>

        {/* Metric Selector Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
          {[
            { id: "density", label: "Crowded Areas" },
            { id: "restricted", label: "Restricted Zones" },
            { id: "popular", label: "Popular Buildings" },
            { id: "peak", label: "Peak Zones" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMetric(m.id as any)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                selectedMetric === m.id
                  ? "bg-purple-500/30 text-purple-200 border border-purple-500/50"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Heatmap Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {heatmapZones.map((zone, i) => (
          <motion.div
            key={zone.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition-all space-y-2 group shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${zone.color}`}
              >
                {zone.type}
              </span>
              <span className={`w-2 h-2 rounded-full animate-ping ${zone.indicator}`} />
            </div>

            <p className="font-extrabold text-xs text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
              {zone.name}
            </p>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-400">{zone.coordinates}</span>
              <span className="font-bold text-white">{zone.density}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
