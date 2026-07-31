"use client";

import React from "react";
import { motion } from "framer-motion";
import { initialCampusInsights, CampusInsightItem } from "./copilot-mock-data";
import { Sparkles, TrendingUp, Building, Car, BookOpen, FlaskConical, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopilotInsightsTickerProps {
  onSelectInsight: (insightText: string) => void;
}

export function CopilotInsightsTicker({ onSelectInsight }: CopilotInsightsTickerProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case "attendance":
        return <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />;
      case "occupancy":
        return <Building className="w-3.5 h-3.5 text-amber-400" />;
      case "parking":
        return <Car className="w-3.5 h-3.5 text-cyan-400" />;
      case "library":
        return <BookOpen className="w-3.5 h-3.5 text-purple-400" />;
      case "lab":
        return <FlaskConical className="w-3.5 h-3.5 text-rose-400" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <div className="bg-[#0a0f1d]/80 border border-purple-500/20 rounded-2xl p-3 shadow-xl backdrop-blur-md space-y-2">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" /> AI Automated Campus Insights
          </span>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">5 Live Insights Synthesized</span>
      </div>

      {/* Horizontally scrollable insights chips */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
        {initialCampusInsights.map((insight, idx) => (
          <motion.button
            key={insight.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
            onClick={() => onSelectInsight(`Explain insight: "${insight.text}" and suggest actions.`)}
            className={cn(
              "flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium border whitespace-nowrap transition-all hover:scale-[1.02] shrink-0 group",
              insight.type === "success"
                ? "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30 text-emerald-200"
                : insight.type === "warning"
                ? "bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 text-amber-200"
                : "bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/30 text-purple-200"
            )}
          >
            <div className="p-1 rounded-lg bg-black/40">{getIcon(insight.category)}</div>
            <span>{insight.text}</span>
            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-white" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
