"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { BuildingData, campusBuildings } from "./command-center-mock-data";
import { Building2, Users, Zap, Shield, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveBuildingGridProps {
  onSelectBuilding: (building: BuildingData) => void;
}

export function LiveBuildingGrid({ onSelectBuilding }: LiveBuildingGridProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-cyan-400" /> Live Building Telemetry Status Grid
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">9 Active Campus Blocks</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
        {campusBuildings.map((bldg, idx) => {
          const occupancyPct = Math.round((bldg.occupancy / bldg.capacity) * 100);

          return (
            <motion.div
              key={bldg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="p-4 rounded-2xl bg-[#080d1a]/95 hover:bg-[#0c1426] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3.5 shadow-xl backdrop-blur-md group relative overflow-hidden"
            >
              {/* Top Row: Building Name, Code & Status Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                      {bldg.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono">{bldg.locationLabel}</p>
                  </div>
                </div>

                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border shrink-0",
                    bldg.healthStatus === "critical"
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                      : bldg.healthStatus === "warning"
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                  )}
                >
                  {bldg.healthStatus}
                </span>
              </div>

              {/* Occupancy & Progress Meter */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1 font-medium">
                    <Users className="w-3.5 h-3.5 text-cyan-400" /> Occupancy:
                  </span>
                  <span className="font-extrabold text-white font-mono">
                    {bldg.occupancy} / {bldg.capacity}{" "}
                    <span className="text-cyan-300 text-[10px]">({occupancyPct}%)</span>
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      occupancyPct > 90
                        ? "bg-rose-500"
                        : occupancyPct > 75
                        ? "bg-amber-400"
                        : "bg-cyan-400"
                    )}
                    style={{ width: `${occupancyPct}%` }}
                  />
                </div>
              </div>

              {/* Security, Energy, and AI Score row */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[10px] font-mono">
                <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 space-y-0.5">
                  <span className="text-slate-400 block">Security:</span>
                  <span className="font-bold text-emerald-400 uppercase truncate block">
                    {bldg.securityStatus}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 space-y-0.5">
                  <span className="text-slate-400 block">Energy:</span>
                  <span className="font-bold text-amber-400 truncate block">{bldg.energyKw} kW</span>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 space-y-0.5">
                  <span className="text-slate-400 block">AI Score:</span>
                  <span className="font-bold text-purple-300 truncate block">{bldg.aiScore} / 100</span>
                </div>
              </div>

              {/* Open Building Interactive Button */}
              <button
                onClick={() => onSelectBuilding(bldg)}
                className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-cyan-500 text-slate-300 hover:text-slate-950 font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 border border-white/10 group/btn"
              >
                <span>Open Building Telemetry</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
