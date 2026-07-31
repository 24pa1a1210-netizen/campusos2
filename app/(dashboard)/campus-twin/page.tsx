"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { LiveCampusMap } from "@/components/features/command-center/LiveCampusMap";
import { BuildingDetailModal } from "@/components/features/command-center/BuildingDetailModal";
import { BuildingData, campusBuildings } from "@/components/features/command-center/command-center-mock-data";
import { Globe, Sparkles, Building2, Zap, Shield, Users, Layers, Activity, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function DigitalCampusTwinPage() {
  const router = useRouter();
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingData | null>(null);

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40">
            <Globe className="w-6 h-6 text-slate-950 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Digital Campus Twin</h1>
              <Badge variant="cyan" dot>
                Live 3D Telemetry Grid
              </Badge>
              <Badge variant="purple" size="sm">
                9 Smart Buildings
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Realtime digital twin replica of every building, classroom, HVAC node, and security feed across campus.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Synchronized Digital Campus Twin with live 60 FPS IoT telemetry!");
          }}
          className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Sync Twin Feed</span>
        </button>
      </div>

      {/* Interactive Map Component */}
      <LiveCampusMap onSelectBuilding={(bldg) => setSelectedBuilding(bldg)} />

      {/* Building Telemetry Cards Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 px-1">
          Live Institutional Building Nodes (9 Active)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {campusBuildings.map((bldg) => (
            <motion.div
              key={bldg.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedBuilding(bldg)}
              className="p-5 rounded-2xl bg-[#080d1a]/90 hover:bg-[#0c1426] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3 shadow-xl backdrop-blur-md cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors">
                      {bldg.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono">{bldg.locationLabel}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-cyan-300 border border-white/10">
                  {bldg.code}
                </span>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{bldg.description}</p>

              {/* AI Summary Box */}
              <div className="p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/30 text-[11px] space-y-1">
                <span className="font-bold text-purple-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-400" /> Digital Twin AI Summary:
                </span>
                <p className="text-slate-300 text-[10px] leading-tight">
                  Operating at {Math.round((bldg.occupancy / bldg.capacity) * 100)}% capacity. Energy draw: {bldg.energyKw} kW.
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-cyan-400 font-bold">
                <span>Inspect Twin Analytics</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Building Detail Modal */}
      <BuildingDetailModal
        building={selectedBuilding}
        onClose={() => setSelectedBuilding(null)}
        onOpenCopilotQuery={(prompt) => {
          router.push(`/ai-assistant?prompt=${encodeURIComponent(prompt)}`);
        }}
      />
    </div>
  );
}
