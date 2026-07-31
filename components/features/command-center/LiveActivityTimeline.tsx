"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { liveActivityFeed, LiveActivityItem } from "./command-center-mock-data";
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  Radio,
  UserCheck,
  Building,
  Shield,
  Eye,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function LiveActivityTimeline() {
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const filteredFeed = liveActivityFeed.filter(
    (item) => filterCategory === "all" || item.category === filterCategory
  );

  const getCategoryIcon = (cat: LiveActivityItem["category"]) => {
    switch (cat) {
      case "academic":
        return <Building className="w-3.5 h-3.5 text-cyan-400" />;
      case "attendance":
        return <UserCheck className="w-3.5 h-3.5 text-emerald-400" />;
      case "security":
        return <Shield className="w-3.5 h-3.5 text-rose-400" />;
      case "visitor":
        return <Eye className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <GlassCard className="p-5 border-cyan-500/20 bg-[#070c18]/90 space-y-4 shadow-2xl flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-cyan-400" /> Realtime Activity Stream
          </h3>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">Live Telemetry Event Log</span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
        {["all", "academic", "attendance", "security", "visitor", "facility"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={cn(
              "px-2.5 py-1 rounded-lg capitalize font-medium transition-colors whitespace-nowrap",
              filterCategory === cat
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Timeline Stream */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-80 scrollbar-thin scrollbar-thumb-slate-800">
        {filteredFeed.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.04 }}
            className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 transition-all text-xs group"
          >
            <span className="font-mono font-bold text-cyan-400 text-[11px] bg-slate-900 px-2 py-1 rounded-lg border border-white/10 shrink-0">
              {item.time}
            </span>

            <div className="p-1 rounded-lg bg-black/40 shrink-0 mt-0.5">
              {getCategoryIcon(item.category)}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-100 group-hover:text-white line-clamp-1">
                {item.event}
              </p>
              <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                <span>{item.building}</span>
                <span>•</span>
                <span className="capitalize text-cyan-300 font-semibold">{item.category}</span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
