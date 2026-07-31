"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { HeartPulse, CheckCircle2, ShieldCheck, Zap, UserCheck, FlaskConical, Building } from "lucide-react";

interface HealthCategory {
  name: string;
  score: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

export function CampusHealthCard() {
  const categories: HealthCategory[] = [
    {
      name: "Attendance Compliance",
      score: 96,
      icon: <UserCheck className="w-4 h-4 text-cyan-400" />,
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-400",
    },
    {
      name: "Security & Threat Level",
      score: 98,
      icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-400",
    },
    {
      name: "Infrastructure Operational",
      score: 91,
      icon: <Building className="w-4 h-4 text-purple-400" />,
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-purple-400",
    },
    {
      name: "Energy Efficiency HVAC",
      score: 88,
      icon: <Zap className="w-4 h-4 text-amber-400" />,
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-400",
    },
    {
      name: "Laboratories Safety Index",
      score: 94,
      icon: <FlaskConical className="w-4 h-4 text-rose-400" />,
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-400",
    },
  ];

  return (
    <GlassCard glow="cyan" className="p-6 space-y-6 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <HeartPulse className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Campus Health Score</h3>
            <p className="text-[11px] text-slate-400">Integrated Institutional AI Index</p>
          </div>
        </div>
        <Badge variant="cyan" size="md">
          OPTIMAL
        </Badge>
      </div>

      {/* Large Health Score Radial Graphic & Score */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Composite Score
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white">92</span>
            <span className="text-sm font-semibold text-slate-400">/ 100</span>
          </div>
          <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> ↑ +3.2% vs last month
          </p>
        </div>

        {/* Mini SVG Progress Ring */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-800"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-cyan-400"
              strokeDasharray="92, 100"
              strokeWidth="3"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <span className="absolute text-xs font-mono font-bold text-cyan-300">92%</span>
        </div>
      </div>

      {/* Category Progress Bars */}
      <div className="space-y-3 pt-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Sub-Category Health Breakdown
        </p>

        <div className="space-y-3">
          {categories.map((cat, i) => (
            <div key={cat.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-300 font-medium">
                  {cat.icon}
                  <span>{cat.name}</span>
                </span>
                <span className="font-mono font-bold text-white">{cat.score}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800/80 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`h-full bg-gradient-to-r ${cat.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
