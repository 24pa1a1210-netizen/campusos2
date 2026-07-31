"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { Sparkles, Calendar, Zap, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function DashboardHero() {
  const { user } = useAppStore();

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900/80 to-purple-950/40 border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-cyan-400">
              Good Morning, {user.name.split(" ")[1] || "Admin"} 👋
            </span>
            <Badge variant="cyan" dot>
              System Operational
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Welcome back to <span className="text-gradient-cyan">CampusOS AI</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Here is today's real-time campus summary. <strong>14,892 students</strong> on campus, <strong>412 faculty active</strong>, and <strong>0 critical security breaches</strong> logged.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs font-mono text-slate-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <span>{formattedDate}</span>
          </div>

          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Campus Health: 92/100</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
