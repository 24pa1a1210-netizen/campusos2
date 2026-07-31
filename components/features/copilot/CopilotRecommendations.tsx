"use client";

import React from "react";
import { motion } from "framer-motion";
import { initialCopilotRecommendations } from "./copilot-mock-data";
import { AIRecommendation } from "@/types";
import { Sparkles, ArrowRight, Check, X, Shield, Calendar, Wrench, AlertTriangle, Car } from "lucide-react";
import { toast } from "sonner";

interface CopilotRecommendationsProps {
  onSelectRecommendation: (rec: AIRecommendation) => void;
}

export function CopilotRecommendations({ onSelectRecommendation }: CopilotRecommendationsProps) {
  const handleApply = (rec: AIRecommendation, e: React.MouseEvent) => {
    e.stopPropagation();
    toast.success(`Recommendation applied: "${rec.title}"`, {
      description: `Copilot executed workflow action successfully.`,
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "timetable":
        return <Calendar className="w-4 h-4 text-cyan-400" />;
      case "security":
        return <Shield className="w-4 h-4 text-rose-400" />;
      case "energy":
        return <Wrench className="w-4 h-4 text-amber-400" />;
      case "attendance":
        return <AlertTriangle className="w-4 h-4 text-purple-400" />;
      default:
        return <Car className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
            Active AI Recommendations & Decisions
          </h3>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">5 High Impact Actions</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        {initialCopilotRecommendations.map((rec, idx) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSelectRecommendation(rec)}
            className="p-3.5 rounded-2xl bg-[#090e1a]/90 hover:bg-[#0e1526] border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-3 group shadow-lg"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                  {getCategoryIcon(rec.category)}
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                  {rec.confidence}% Conf
                </span>
              </div>

              <h4 className="font-bold text-xs text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                {rec.title}
              </h4>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {rec.description}
              </p>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between">
              <span className="text-[10px] text-emerald-400 font-semibold truncate">
                {rec.savingsEstimate || "High Impact"}
              </span>
              <button
                onClick={(e) => handleApply(rec, e)}
                className="px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-bold text-[10px] transition-all flex items-center gap-1 shrink-0"
              >
                <Check className="w-3 h-3" />
                <span>Apply</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
