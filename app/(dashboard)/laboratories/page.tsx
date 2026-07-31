"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { FlaskConical, AlertTriangle, ShieldCheck, Thermometer } from "lucide-react";

export default function LaboratoriesPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Advanced Research Laboratories & Safety Hub
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Chemical fume hood sensors, cleanroom pressure monitoring, and equipment reservation schedules.
          </p>
        </div>
        <Badge variant="emerald" dot>Safety Nominal</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard glow="cyan" className="space-y-3">
          <div className="flex justify-between">
            <h3 className="font-bold text-white">Quantum Computing Lab</h3>
            <Badge variant="cyan">Operational</Badge>
          </div>
          <p className="text-xs text-slate-300">Cryogenic Cooling System: <strong className="text-cyan-400 font-mono">3.2 Kelvin</strong></p>
          <p className="text-xs text-slate-400">Current Occupancy: 28 / 35 Researchers</p>
        </GlassCard>

        <GlassCard glow="purple" className="space-y-3">
          <div className="flex justify-between">
            <h3 className="font-bold text-white">Advanced Biotech Synthetic Lab</h3>
            <Badge variant="purple">HEPA Active</Badge>
          </div>
          <p className="text-xs text-slate-300">Fume Hood Air Pressure: <strong className="text-emerald-400 font-mono">Positive 45 Pa</strong></p>
          <p className="text-xs text-slate-400">Current Occupancy: 14 / 20 Researchers</p>
        </GlassCard>
      </div>
    </div>
  );
}
