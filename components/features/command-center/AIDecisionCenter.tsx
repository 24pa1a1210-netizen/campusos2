"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { commandRecommendations, CommandRecommendation } from "./command-center-mock-data";
import { Sparkles, Check, ArrowRight, ShieldAlert, AlertTriangle, TrendingUp, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AIDecisionCenterProps {
  onExecuteRecommendation?: (rec: CommandRecommendation) => void;
}

export function AIDecisionCenter({ onExecuteRecommendation }: AIDecisionCenterProps) {
  const handleExecute = (rec: CommandRecommendation, e: React.MouseEvent) => {
    e.stopPropagation();
    toast.success(`Action Executed: "${rec.title}"`, {
      description: `Command dispatched to institutional telemetry controllers.`,
    });
    if (onExecuteRecommendation) onExecuteRecommendation(rec);
  };

  const getPriorityBadge = (priority: CommandRecommendation["priority"]) => {
    switch (priority) {
      case "critical":
        return <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold uppercase">Critical Priority</span>;
      case "high":
        return <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold uppercase">High Priority</span>;
      default:
        return <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold uppercase">Medium Priority</span>;
    }
  };

  return (
    <GlassCard className="p-5 border-purple-500/30 bg-[#070c18]/90 space-y-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              AI Decision Center & Executive Action Console
            </h3>
            <p className="text-[11px] text-slate-400">
              Autonomous Institutional Optimizations • 96%+ AI Confidence
            </p>
          </div>
        </div>
        <span className="text-[10px] text-purple-300 font-mono">5 High Impact Directives</span>
      </div>

      <div className="space-y-3">
        {commandRecommendations.map((rec, idx) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
          >
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                {getPriorityBadge(rec.priority)}
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono">
                  {rec.confidence}% AI Confidence
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 font-mono">
                  {rec.impact}
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors">
                {rec.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">{rec.description}</p>
            </div>

            <button
              onClick={(e) => handleExecute(rec, e)}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-1.5 shrink-0"
            >
              <Check className="w-4 h-4 text-slate-950" />
              <span>{rec.actionText}</span>
            </button>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
