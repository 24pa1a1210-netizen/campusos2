"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Sparkles, FileText, CheckCircle2, ShieldAlert, Zap, TrendingUp } from "lucide-react";

export function ExecutiveSummary() {
  return (
    <GlassCard className="p-5 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900 to-purple-950/20 space-y-3 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
              Executive Institutional Intelligence Briefing
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">Synthesized for Chancellor & Deans</p>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          Generated 10:45 AM
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed bg-black/30 p-3.5 rounded-xl border border-white/10">
        Today's campus is operating normally. Attendance is above average at 96.4%. Academic Building B energy usage increased by 18% due to chiller load. Three classrooms remained underutilized in Humanities. One perimeter security alert requires attention near North Sector 4.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono pt-1">
        <div className="flex items-center gap-1.5 text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5" /> 96.4% Attendance (Optimal)
        </div>
        <div className="flex items-center gap-1.5 text-amber-400">
          <Zap className="w-3.5 h-3.5" /> Building B Energy (+18%)
        </div>
        <div className="flex items-center gap-1.5 text-cyan-300">
          <TrendingUp className="w-3.5 h-3.5" /> 3 Classrooms Underutilized
        </div>
        <div className="flex items-center gap-1.5 text-rose-400">
          <ShieldAlert className="w-3.5 h-3.5" /> 1 Perimeter Security Alert
        </div>
      </div>
    </GlassCard>
  );
}
