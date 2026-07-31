"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ShieldAlert,
  Activity,
  Radio,
  Clock,
  Sparkles,
  Zap,
  Globe,
  SlidersHorizontal,
} from "lucide-react";
import { useAppStore } from "@/store/use-app-store";

interface CommandCenterHeaderProps {
  onToggleLockdown: () => void;
  onOpenReportGenerator: () => void;
}

export function CommandCenterHeader({
  onToggleLockdown,
  onOpenReportGenerator,
}: CommandCenterHeaderProps) {
  const { isLockdownActive } = useAppStore();

  return (
    <div className="bg-[#070b16]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl relative overflow-hidden space-y-4">
      {/* Background Mission Control Glow */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
        {/* Title & Subtitle */}
        <div className="flex items-start sm:items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40"
          >
            <Radio className="w-6 h-6 text-white animate-pulse" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Campus Command Center
              </h1>
              <Badge variant="cyan" dot>
                Live Telemetry 60 FPS
              </Badge>
              <Badge variant="purple" size="sm">
                Mission Control v4.2
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-medium">
              Monitor, analyze and control every part of the campus from one intelligent interface.
            </p>
          </div>
        </div>

        {/* Top Control Bar Buttons */}
        <div className="flex items-center gap-3 flex-wrap shrink-0">
          <Button
            variant={isLockdownActive ? "danger" : "outline"}
            size="sm"
            onClick={onToggleLockdown}
            className={`gap-2 rounded-xl border-rose-500/40 text-xs font-bold ${
              isLockdownActive ? "animate-pulse" : "hover:bg-rose-500/10 text-rose-400"
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>{isLockdownActive ? "LOCKDOWN ACTIVE" : "Emergency Mode"}</span>
          </Button>

          <Button
            variant="glow"
            size="sm"
            onClick={onOpenReportGenerator}
            className="gap-2 rounded-xl text-xs font-bold shadow-lg shadow-cyan-500/20 bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
            <span>Generate Report</span>
          </Button>
        </div>
      </div>

      {/* NASA / Tesla Telemetry Status Bar */}
      <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Telemetry Grid: ONLINE</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5 text-cyan-300">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>9 Buildings Synced</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5 text-purple-300">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>1,420 IoT Sensors</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Realtime Sync (0.04s latency)</span>
        </div>
      </div>
    </div>
  );
}
