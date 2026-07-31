"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Lock, ShieldCheck, AlertTriangle, Key, Activity } from "lucide-react";

export function RestrictedAreaMonitoring() {
  const restrictedAreas = [
    {
      name: "Laboratory A (Bio-Safety)",
      location: "Research Pavilion B",
      status: "Secured",
      lastAccess: "08:45 AM (Dr. Maria)",
      accessCount: 14,
      riskLevel: "low" as const,
    },
    {
      name: "Main Data Center Server Room",
      location: "Administration Sub-Basement",
      status: "Breach Flagged",
      lastAccess: "09:18 AM (Unregistered RFID)",
      accessCount: 8,
      riskLevel: "high" as const,
    },
    {
      name: "University Exam Vault Cell",
      location: "Academic Block A Level 3",
      status: "Secured",
      lastAccess: "Yesterday 05:00 PM (Dean Alistair)",
      accessCount: 2,
      riskLevel: "medium" as const,
    },
    {
      name: "Quantum Materials Research Lab",
      location: "Science Quadrangle 401",
      status: "Monitoring Active",
      lastAccess: "09:30 AM (Prof. Kenneth)",
      accessCount: 22,
      riskLevel: "low" as const,
    },
  ];

  return (
    <GlassCard glow="cyan" className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Restricted Zone Access Monitoring</h3>
            <p className="text-[11px] text-slate-400">Biometric & RFID Vault Locks</p>
          </div>
        </div>
        <Badge variant="cyan">4 Restricted Sectors</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {restrictedAreas.map((area) => (
          <div
            key={area.name}
            className={`p-4 rounded-xl border transition-all space-y-3 flex flex-col justify-between ${
              area.riskLevel === "high"
                ? "bg-rose-950/30 border-rose-500/50 glow-red"
                : "bg-white/[0.03] border-white/10"
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <Badge variant={area.riskLevel === "high" ? "rose" : area.riskLevel === "medium" ? "amber" : "emerald"}>
                  {area.riskLevel.toUpperCase()} RISK
                </Badge>
                <span className="text-[10px] font-mono text-slate-400">📍 {area.location}</span>
              </div>
              <h4 className="font-bold text-xs text-white pt-1">{area.name}</h4>
            </div>

            <div className="space-y-1.5 text-[11px] border-t border-white/10 pt-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <strong className={area.riskLevel === "high" ? "text-rose-400" : "text-emerald-400"}>
                  {area.status}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Access Count:</span>
                <strong className="text-white">{area.accessCount} Swipes Today</strong>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">Last Access:</span>
                <span className="text-cyan-300 truncate max-w-[120px]">{area.lastAccess}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
