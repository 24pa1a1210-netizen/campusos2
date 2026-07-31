"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { AIDecisionCenter } from "@/components/features/command-center/AIDecisionCenter";
import { Brain, Sparkles, CheckCircle2, ShieldAlert, Zap, TrendingUp, Sliders } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AIDecisionCenterPage() {
  const router = useRouter();

  const decisionItems = [
    {
      title: "Open two more library floors",
      reason: "Library occupancy reached 90% peak capacity at 1:30 PM during midterm study week.",
      priority: "High Priority",
      confidence: "98% AI Confidence",
      impact: "+150 Study Bays Unlocked",
      responsible: "Chief Librarian & Operations",
      color: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    },
    {
      title: "Move AI Lab session to Block B",
      reason: "Lecture Hall B201 CO2 levels reached 1,240 ppm. Room 402 is empty with optimal climate control.",
      priority: "High Priority",
      confidence: "98% AI Confidence",
      impact: "+35% Air Quality Comfort",
      responsible: "Academic Scheduling Agent",
      color: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    },
    {
      title: "Attendance trend falling in ECE",
      reason: "14 2nd-year ECE students showed a 25%+ attendance drop over last 14 days alongside quiz score drops.",
      priority: "High Priority",
      confidence: "96% AI Confidence",
      impact: "Early Academic Intervention",
      responsible: "Head of ECE Department",
      color: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    },
    {
      title: "Increase security near hostel",
      reason: "AI camera #09 detected unusual foot traffic pattern near South Gate Sector 4 perimeter fence.",
      priority: "Critical Priority",
      confidence: "96% AI Confidence",
      impact: "100% Perimeter Coverage",
      responsible: "Campus Security Unit #2",
      color: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    },
    {
      title: "Library occupancy expected to reach 90%",
      reason: "Predictive neural model forecasts peak student inflow between 02:00 PM - 05:00 PM.",
      priority: "Medium Priority",
      confidence: "94% AI Confidence",
      impact: "Pre-emptive Space Allocation",
      responsible: "Library Facilities Agent",
      color: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    },
  ];

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-purple-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-purple-500/25 shrink-0 border border-purple-400/40">
            <Brain className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Decision Center</h1>
              <Badge variant="purple" dot>
                Actions over Dashboards
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Provides autonomous institutional decisions with explicit reasoning, impact metrics, and 1-click execution.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Executed all recommended AI campus decisions!");
          }}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs transition-all shadow-lg shadow-purple-500/20 flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>Execute All High-Impact Decisions</span>
        </button>
      </div>

      {/* Main Decisions Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 px-1">
          Active AI Decision Directives (5 High-Impact Items)
        </h3>

        <div className="space-y-4">
          {decisionItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-5 rounded-2xl bg-[#080d1a]/95 border border-white/10 hover:border-purple-500/40 transition-all space-y-3 shadow-xl backdrop-blur-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.color}`}>
                    {item.priority}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {item.confidence}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-400 font-mono">
                    {item.impact}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  Responsible: <strong className="text-slate-200">{item.responsible}</strong>
                </span>
              </div>

              <h2 className="text-base font-extrabold text-white">{item.title}</h2>

              {/* Explicit Reasoning Box */}
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300 leading-relaxed font-mono">
                <span className="text-cyan-400 font-bold">AI Reasoning:</span> {item.reason}
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  onClick={() => {
                    toast.success(`Executed directive: "${item.title}"`);
                  }}
                  className="py-2 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-purple-500/20 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-950" />
                  <span>Execute Decision</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
