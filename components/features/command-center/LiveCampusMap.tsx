"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { BuildingData, campusBuildings } from "./command-center-mock-data";
import {
  Building2,
  Zap,
  Shield,
  Users,
  AlertTriangle,
  Layers,
  Maximize2,
  MapPin,
  Flame,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LiveCampusMapProps {
  onSelectBuilding: (building: BuildingData) => void;
}

export function LiveCampusMap({ onSelectBuilding }: LiveCampusMapProps) {
  const [activeLayer, setActiveLayer] = useState<"architectural" | "heatmap" | "security" | "energy">("architectural");
  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingData | null>(null);

  const getStatusBg = (status: BuildingData["healthStatus"]) => {
    switch (status) {
      case "critical":
        return "border-rose-500/60 bg-rose-950/40 shadow-rose-500/20 text-rose-300";
      case "warning":
        return "border-amber-500/60 bg-amber-950/40 shadow-amber-500/20 text-amber-300";
      default:
        return "border-cyan-500/40 bg-cyan-950/30 shadow-cyan-500/10 text-cyan-300";
    }
  };

  return (
    <GlassCard className="p-5 border-cyan-500/30 bg-[#070c18]/90 relative overflow-hidden space-y-4 shadow-2xl">
      {/* Map Control Bar Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              Live Interactive Campus Map
            </h3>
            <p className="text-[11px] text-slate-400">
              Realtime 2D/3D Telemetry Grid • 9 Active Institutional Blocks
            </p>
          </div>
        </div>

        {/* View Mode Layer Toggles */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
          {[
            { id: "architectural", label: "Map Grid", icon: Layers },
            { id: "heatmap", label: "Density Heatmap", icon: Flame },
            { id: "security", label: "CCTV Feeds", icon: Shield },
            { id: "energy", label: "Power Draw", icon: Zap },
          ].map((layer) => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id as any)}
              className={cn(
                "px-2.5 py-1 rounded-lg font-medium transition-all flex items-center gap-1.5 text-[11px]",
                activeLayer === layer.id
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <layer.icon className="w-3 h-3" />
              <span className="hidden sm:inline">{layer.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Map Viewport Container */}
      <div className="relative w-full h-[420px] sm:h-[480px] rounded-2xl border border-white/10 bg-[#050812] overflow-hidden group">
        {/* Animated Radar Grid Background Canvas Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050812] via-transparent to-[#050812]/50 pointer-events-none" />

        {/* Radar Sweep Animation Line */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -ml-[400px] -mt-[400px] rounded-full border border-cyan-500/10 pointer-events-none"
        >
          <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-tl-full origin-bottom-right" />
        </motion.div>

        {/* Heatmap Layer Visual Glowing Overlays */}
        {activeLayer === "heatmap" && (
          <div className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-500">
            <div className="absolute top-[28%] left-[22%] w-48 h-48 bg-rose-500/25 rounded-full blur-3xl" />
            <div className="absolute top-[24%] left-[45%] w-44 h-44 bg-amber-500/25 rounded-full blur-3xl" />
            <div className="absolute top-[52%] left-[38%] w-40 h-40 bg-rose-500/25 rounded-full blur-3xl" />
            <div className="absolute top-[72%] left-[75%] w-56 h-56 bg-cyan-500/20 rounded-full blur-3xl" />
          </div>
        )}

        {/* Interactive Building Nodes on Map Grid */}
        <div className="absolute inset-0 p-6 z-20">
          {campusBuildings.map((bldg) => {
            const isHovered = hoveredBuilding?.id === bldg.id;
            const occupancyPct = Math.round((bldg.occupancy / bldg.capacity) * 100);

            return (
              <motion.div
                key={bldg.id}
                style={{ left: `${bldg.coordinates.x}%`, top: `${bldg.coordinates.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => onSelectBuilding(bldg)}
                onMouseEnter={() => setHoveredBuilding(bldg)}
                onMouseLeave={() => setHoveredBuilding(null)}
                whileHover={{ scale: 1.1 }}
              >
                {/* Live Pulsing Radar Ring */}
                <div className="relative">
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center shadow-lg transition-transform",
                      bldg.healthStatus === "critical"
                        ? "bg-rose-500 shadow-rose-500/50"
                        : bldg.healthStatus === "warning"
                        ? "bg-amber-400 shadow-amber-500/50"
                        : "bg-cyan-400 shadow-cyan-500/50"
                    )}
                  >
                    <span className="w-2 h-2 rounded-full bg-slate-950" />
                  </div>
                  <span
                    className={cn(
                      "absolute -inset-1.5 rounded-full animate-ping pointer-events-none opacity-75",
                      bldg.healthStatus === "critical"
                        ? "bg-rose-400"
                        : bldg.healthStatus === "warning"
                        ? "bg-amber-400"
                        : "bg-cyan-400"
                    )}
                  />
                </div>

                {/* Building Label & Micro Metrics Box */}
                <div
                  className={cn(
                    "mt-2 px-3 py-1.5 rounded-xl border backdrop-blur-md text-xs font-bold transition-all shadow-xl whitespace-nowrap min-w-[130px]",
                    getStatusBg(bldg.healthStatus),
                    isHovered ? "ring-2 ring-cyan-400 scale-105" : ""
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-white text-[11px] truncate">{bldg.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-cyan-300">
                      {occupancyPct}%
                    </span>
                  </div>

                  {/* Contextual Layer Extra Metrics */}
                  <div className="mt-1 flex items-center justify-between text-[10px] text-slate-300 font-mono pt-1 border-t border-white/10">
                    {activeLayer === "energy" ? (
                      <span className="text-amber-400 flex items-center gap-0.5">
                        <Zap className="w-3 h-3" /> {bldg.energyKw} kW
                      </span>
                    ) : activeLayer === "security" ? (
                      <span className="text-emerald-400 flex items-center gap-0.5">
                        <Shield className="w-3 h-3" /> {bldg.securityStatus}
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5">
                        <Users className="w-3 h-3 text-cyan-400" /> {bldg.occupancy} / {bldg.capacity}
                      </span>
                    )}
                    <span className="text-slate-400 font-semibold">{bldg.code}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hover Inspection Quick Card Floating Overlay */}
        <AnimatePresence>
          {hoveredBuilding && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-4 left-4 z-30 p-3.5 rounded-2xl bg-[#090e1c]/95 border border-cyan-500/40 shadow-2xl backdrop-blur-xl max-w-xs space-y-2 pointer-events-none text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-white text-xs">{hoveredBuilding.name}</span>
                <Badge variant="cyan" size="sm">
                  Click to Expand
                </Badge>
              </div>
              <p className="text-[11px] text-slate-300 leading-tight">
                {hoveredBuilding.description}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
                <div>
                  <span className="text-slate-400 block">Temperature:</span>
                  <span className="text-cyan-300 font-bold">{hoveredBuilding.temperature}°C</span>
                </div>
                <div>
                  <span className="text-slate-400 block">CO2 Air Quality:</span>
                  <span className="text-amber-300 font-bold">{hoveredBuilding.co2Ppm} ppm</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Active Sensors:</span>
                  <span className="text-purple-300 font-bold">{hoveredBuilding.activeSensorsCount} nodes</span>
                </div>
                <div>
                  <span className="text-slate-400 block">AI Score:</span>
                  <span className="text-emerald-300 font-bold">{hoveredBuilding.aiScore} / 100</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Map Legend Footer */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-3 px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-[10px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Optimal</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Critical</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
