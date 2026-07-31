"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Eye,
  BookOpen,
  FlaskConical,
  Car,
  ShieldAlert,
  Activity,
  Calendar,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

interface LiveCampusStatusCardsProps {
  onCardClick?: (metricTitle: string) => void;
}

export function LiveCampusStatusCards({ onCardClick }: LiveCampusStatusCardsProps) {
  const metrics = [
    {
      id: "stat-1",
      title: "Students on Campus",
      value: "14,892",
      change: "+4.2% vs avg",
      trend: "up",
      icon: Users,
      color: "from-cyan-500 to-blue-600",
      accentBorder: "border-cyan-500/30",
    },
    {
      id: "stat-2",
      title: "Faculty Present",
      value: "412 / 450",
      change: "91.5% duty rate",
      trend: "up",
      icon: GraduationCap,
      color: "from-indigo-500 to-purple-600",
      accentBorder: "border-indigo-500/30",
    },
    {
      id: "stat-3",
      title: "Visitors Logged",
      value: "184",
      change: "42 active guest badges",
      trend: "neutral",
      icon: Eye,
      color: "from-violet-500 to-purple-600",
      accentBorder: "border-purple-500/30",
    },
    {
      id: "stat-4",
      title: "Classes Running",
      value: "42 Active",
      change: "4 empty rooms ready",
      trend: "up",
      icon: Calendar,
      color: "from-emerald-500 to-teal-600",
      accentBorder: "border-emerald-500/30",
    },
    {
      id: "stat-5",
      title: "Labs Active",
      value: "12 Active",
      change: "6 open for booking",
      trend: "up",
      icon: FlaskConical,
      color: "from-teal-500 to-cyan-600",
      accentBorder: "border-teal-500/30",
    },
    {
      id: "stat-6",
      title: "Library Occupancy",
      value: "90% Peak",
      change: "1,350 / 1,500 seats",
      trend: "up",
      icon: BookOpen,
      color: "from-amber-500 to-yellow-600",
      accentBorder: "border-amber-500/30",
    },
    {
      id: "stat-7",
      title: "Parking Usage",
      value: "94% Full",
      change: "1,180 / 1,250 bays",
      trend: "up",
      icon: Car,
      color: "from-blue-500 to-indigo-600",
      accentBorder: "border-blue-500/30",
    },
    {
      id: "stat-8",
      title: "Emergency Alerts",
      value: "3 Active",
      change: "1 critical perimeter",
      trend: "down",
      icon: ShieldAlert,
      color: "from-rose-500 to-red-600",
      accentBorder: "border-rose-500/30",
    },
    {
      id: "stat-9",
      title: "Campus Health Score",
      value: "94 / 100",
      change: "Optimal operational index",
      trend: "up",
      icon: Activity,
      color: "from-cyan-400 to-emerald-500",
      accentBorder: "border-cyan-400/40",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" /> Live Campus Telemetry Overview
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">9 Realtime Parameters</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-3">
        {metrics.map((m, idx) => {
          const IconComp = m.icon;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() => onCardClick && onCardClick(m.title)}
              className={`p-3.5 rounded-2xl bg-[#080d1a]/90 hover:bg-[#0e162a] border ${m.accentBorder} transition-all cursor-pointer hover:scale-[1.03] space-y-2 shadow-lg backdrop-blur-md group`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-7 h-7 rounded-xl bg-gradient-to-tr ${m.color} flex items-center justify-center text-slate-950 shadow-md group-hover:scale-110 transition-transform`}
                >
                  <IconComp className="w-4 h-4 text-slate-950 font-bold" />
                </div>
                <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>

              <div>
                <p className="text-[10px] font-semibold text-slate-400 truncate">{m.title}</p>
                <p className="text-base font-extrabold text-white tracking-tight leading-snug">
                  {m.value}
                </p>
              </div>

              <p className="text-[9px] text-slate-400 font-mono truncate border-t border-white/5 pt-1">
                {m.change}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
