"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { MapPin, ShieldCheck, AlertTriangle, Eye, Lock } from "lucide-react";
import { toast } from "sonner";

interface SecurityBuildingZone {
  id: string;
  name: string;
  code: string;
  status: "safe" | "warning" | "alert" | "monitoring";
  cctvCount: number;
  activeAlertsCount: number;
  riskScore: number;
  description: string;
}

export function InteractiveSecurityMap() {
  const [selectedBuilding, setSelectedBuilding] = useState<SecurityBuildingZone | null>(null);

  const buildingZones: SecurityBuildingZone[] = [
    {
      id: "zone-1",
      name: "Main Administration & Chancellor Block",
      code: "BLOCK-A",
      status: "safe",
      cctvCount: 32,
      activeAlertsCount: 0,
      riskScore: 2,
      description: "Executive offices, archives, and main reception perimeter.",
    },
    {
      id: "zone-2",
      name: "Computer Science & Engineering Pavilion",
      code: "BLOCK-B",
      status: "monitoring",
      cctvCount: 28,
      activeAlertsCount: 0,
      riskScore: 8,
      description: "AI laboratories, quantum computing server racks, and lecture halls.",
    },
    {
      id: "zone-3",
      name: "North Perimeter Fence & Gate 2",
      code: "ZONE-PERIMETER",
      status: "alert",
      cctvCount: 16,
      activeAlertsCount: 2,
      riskScore: 78,
      description: "Motion detected near Sector 4 outer fence line.",
    },
    {
      id: "zone-4",
      name: "Central Library & Student Atrium",
      code: "ZONE-LIBRARY",
      status: "safe",
      cctvCount: 24,
      activeAlertsCount: 0,
      riskScore: 4,
      description: "High foot-traffic reading floors and study pods.",
    },
    {
      id: "zone-5",
      name: "Science Quadrangle & Chem Labs",
      code: "BLOCK-C",
      status: "warning",
      cctvCount: 20,
      activeAlertsCount: 1,
      riskScore: 45,
      description: "Elevated noise and after-hours research access flagged.",
    },
  ];

  const getStatusColor = (status: SecurityBuildingZone["status"]) => {
    switch (status) {
      case "safe":
        return "border-emerald-500/50 bg-emerald-950/20 text-emerald-300 hover:border-emerald-400";
      case "warning":
        return "border-amber-500/50 bg-amber-950/20 text-amber-300 hover:border-amber-400";
      case "alert":
        return "border-rose-500/50 bg-rose-950/30 text-rose-300 animate-pulse hover:border-rose-400";
      case "monitoring":
        return "border-cyan-500/50 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400";
    }
  };

  const getBadgeVariant = (status: SecurityBuildingZone["status"]) => {
    switch (status) {
      case "safe":
        return "emerald";
      case "warning":
        return "amber";
      case "alert":
        return "rose";
      case "monitoring":
        return "cyan";
    }
  };

  return (
    <GlassCard glow="cyan" className="p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Interactive Campus Security Map</h3>
            <p className="text-[11px] text-slate-400">Click any zone to inspect CCTV feeds & incident logs</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-emerald-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> 🟢 Safe</span>
          <span className="flex items-center gap-1.5 text-amber-400"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> 🟡 Warning</span>
          <span className="flex items-center gap-1.5 text-rose-400"><span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> 🔴 Alert</span>
          <span className="flex items-center gap-1.5 text-cyan-400"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> 🔵 Monitoring</span>
        </div>
      </div>

      {/* Map Zone Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 pt-2">
        {buildingZones.map((zone) => (
          <motion.div
            key={zone.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setSelectedBuilding(zone);
              toast.info(`Inspecting Security Telemetry for ${zone.name}`);
            }}
            className={`p-4 rounded-xl border backdrop-blur-md cursor-pointer transition-all space-y-3 shadow-lg ${getStatusColor(
              zone.status
            )}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-400">{zone.code}</span>
              <Badge variant={getBadgeVariant(zone.status)} size="sm">
                {zone.status.toUpperCase()}
              </Badge>
            </div>

            <div>
              <h4 className="font-bold text-xs text-white leading-snug">{zone.name}</h4>
              <p className="text-[10px] text-slate-400 line-clamp-2 mt-1">{zone.description}</p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono border-t border-white/10 pt-2 text-slate-300">
              <span>{zone.cctvCount} CCTV Nodes</span>
              <span className="text-cyan-400">Inspect →</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Inspected Zone Detail Card */}
      {selectedBuilding && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-2 text-xs"
        >
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-white text-sm">
              Inspecting: {selectedBuilding.name} ({selectedBuilding.code})
            </span>
            <Badge variant={getBadgeVariant(selectedBuilding.status)}>
              Status: {selectedBuilding.status.toUpperCase()}
            </Badge>
          </div>
          <p className="text-slate-300 text-xs">{selectedBuilding.description}</p>
          <div className="flex gap-4 font-mono text-[11px] text-slate-400 pt-1">
            <span>CCTV Coverage: <strong className="text-white">{selectedBuilding.cctvCount} 4K Feeds</strong></span>
            <span>Active Alerts: <strong className="text-rose-400">{selectedBuilding.activeAlertsCount} Flagged</strong></span>
            <span>Risk Score: <strong className="text-cyan-400">{selectedBuilding.riskScore} / 100</strong></span>
          </div>
        </motion.div>
      )}
    </GlassCard>
  );
}
