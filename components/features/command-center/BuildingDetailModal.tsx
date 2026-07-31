"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BuildingData } from "./command-center-mock-data";
import {
  X,
  Building2,
  Users,
  Zap,
  Shield,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Radio,
  Video,
  FileText,
  Sliders,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { toast } from "sonner";

interface BuildingDetailModalProps {
  building: BuildingData | null;
  onClose: () => void;
  onOpenCopilotQuery: (prompt: string) => void;
}

export function BuildingDetailModal({
  building,
  onClose,
  onOpenCopilotQuery,
}: BuildingDetailModalProps) {
  if (!building) return null;

  const occupancyPct = Math.round((building.occupancy / building.capacity) * 100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl bg-[#090d19] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 z-10 overflow-hidden space-y-6 max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Title Bar */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/30">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">{building.name}</h2>
                <Badge variant="cyan" dot>
                  {building.code}
                </Badge>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-mono font-bold">
                  {building.locationLabel}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{building.description}</p>
            </div>
          </div>

          {/* Top Metric Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
              <p className="text-[10px] text-slate-400 flex items-center gap-1 font-semibold">
                <Users className="w-3.5 h-3.5 text-cyan-400" /> Occupancy Rate
              </p>
              <p className="text-lg font-extrabold text-white">
                {building.occupancy} <span className="text-xs text-slate-400 font-normal">/ {building.capacity}</span>
              </p>
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1">
                <div
                  className="h-full bg-cyan-400 rounded-full"
                  style={{ width: `${occupancyPct}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
              <p className="text-[10px] text-slate-400 flex items-center gap-1 font-semibold">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Power Draw
              </p>
              <p className="text-lg font-extrabold text-white">{building.energyKw} kW</p>
              <p className="text-[10px] text-amber-400 font-semibold font-mono uppercase">
                {building.energyStatus}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
              <p className="text-[10px] text-slate-400 flex items-center gap-1 font-semibold">
                <Activity className="w-3.5 h-3.5 text-purple-400" /> Sensor Nodes
              </p>
              <p className="text-lg font-extrabold text-white">{building.activeSensorsCount}</p>
              <p className="text-[10px] text-emerald-400 font-semibold font-mono">100% Operational</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
              <p className="text-[10px] text-slate-400 flex items-center gap-1 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> AI Efficiency Score
              </p>
              <p className="text-lg font-extrabold text-white">{building.aiScore} / 100</p>
              <p className="text-[10px] text-cyan-300 font-semibold font-mono">Optimal Rating</p>
            </div>
          </div>

          {/* Environmental Telemetry & Classrooms status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Environmental Sensors Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-cyan-400" /> Environmental Telemetry
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Ambient Temperature:</span>
                  <span className="font-bold text-white font-mono">{building.temperature} °C</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">CO2 Concentration:</span>
                  <span
                    className={`font-bold font-mono ${
                      building.co2Ppm > 1000 ? "text-amber-400" : "text-emerald-400"
                    }`}
                  >
                    {building.co2Ppm} ppm
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-slate-400">Active Scheduled Classes:</span>
                  <span className="font-bold text-cyan-300 font-mono">{building.activeClassesCount} sessions</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Security Telemetry Feed:</span>
                  <span className="font-bold text-emerald-400 font-mono uppercase">{building.securityStatus}</span>
                </div>
              </div>
            </div>

            {/* Live Camera Stream Simulation Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-purple-400" /> Live AI CCTV Feed
                </h4>
                <Badge variant="emerald" size="sm" dot>
                  60 FPS Stream
                </Badge>
              </div>

              <div className="w-full h-32 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden text-center">
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 text-[9px] font-mono text-cyan-300">
                  CAM #{building.code}-01 (4K AI CV)
                </div>
                <Video className="w-8 h-8 text-cyan-400/40 mb-1 animate-pulse" />
                <span className="text-[10px] text-slate-400 font-mono">Facial Recognition & Occupancy Tracking Active</span>
              </div>
            </div>
          </div>

          {/* Action Footer Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors"
            >
              Close Inspector
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenCopilotQuery(`Analyze HVAC and energy efficiency for ${building.name}.`);
              }}
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Ask Copilot About {building.name}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
