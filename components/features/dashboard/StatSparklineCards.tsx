"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconHelper } from "@/components/ui/IconHelper";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { Users, GraduationCap, Building2, DoorClosed, ShieldAlert, HeartPulse } from "lucide-react";

export interface StatCardItem {
  id: string;
  title: string;
  value: string | number;
  change: number;
  trend: "up" | "down" | "neutral";
  iconName: string;
  sparklineData: { val: number }[];
  accentColor: string;
  badgeBg: string;
}

const statCardsData: StatCardItem[] = [
  {
    id: "stat-1",
    title: "Students on Campus",
    value: "14,892",
    change: 4.2,
    trend: "up",
    iconName: "Users",
    sparklineData: [{ val: 12 }, { val: 15 }, { val: 14 }, { val: 18 }, { val: 20 }, { val: 24 }],
    accentColor: "#06b6d4",
    badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  },
  {
    id: "stat-2",
    title: "Faculty Present",
    value: "412 / 450",
    change: 1.8,
    trend: "up",
    iconName: "GraduationCap",
    sparklineData: [{ val: 400 }, { val: 405 }, { val: 402 }, { val: 410 }, { val: 408 }, { val: 412 }],
    accentColor: "#a855f7",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  {
    id: "stat-3",
    title: "Active Classes",
    value: "42 Classes",
    change: 8.0,
    trend: "up",
    iconName: "Building2",
    sparklineData: [{ val: 30 }, { val: 32 }, { val: 36 }, { val: 38 }, { val: 40 }, { val: 42 }],
    accentColor: "#10b981",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    id: "stat-4",
    title: "Empty Classrooms",
    value: "6 Rooms",
    change: -12.5,
    trend: "down",
    iconName: "DoorClosed",
    sparklineData: [{ val: 12 }, { val: 10 }, { val: 9 }, { val: 8 }, { val: 7 }, { val: 6 }],
    accentColor: "#f59e0b",
    badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  {
    id: "stat-5",
    title: "Security Alerts",
    value: "2 Active",
    change: -15.0,
    trend: "up",
    iconName: "ShieldAlert",
    sparklineData: [{ val: 5 }, { val: 4 }, { val: 3 }, { val: 4 }, { val: 2 }, { val: 2 }],
    accentColor: "#f43f5e",
    badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  {
    id: "stat-6",
    title: "Campus Health Score",
    value: "92 / 100",
    change: 3.2,
    trend: "up",
    iconName: "HeartPulse",
    sparklineData: [{ val: 86 }, { val: 88 }, { val: 89 }, { val: 90 }, { val: 91 }, { val: 92 }],
    accentColor: "#3b82f6",
    badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
];

export function StatSparklineCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statCardsData.map((stat, i) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <GlassCard
            hoverEffect
            className="p-4 space-y-3 flex flex-col justify-between h-full group border-white/10 hover:border-cyan-500/30"
          >
            {/* Header: Title & Icon */}
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 truncate">
                {stat.title}
              </span>
              <div
                className={`w-8 h-8 rounded-xl border flex items-center justify-center ${stat.badgeBg} group-hover:scale-110 transition-transform`}
              >
                <IconHelper name={stat.iconName} className="w-4 h-4" />
              </div>
            </div>

            {/* Value & Trend */}
            <div>
              <p className="text-xl font-extrabold text-white tracking-tight">{stat.value}</p>
              <div className="flex items-center gap-1.5 mt-1 text-[10px]">
                <span
                  className={
                    stat.trend === "up"
                      ? "text-emerald-400 font-semibold"
                      : "text-rose-400 font-semibold"
                  }
                >
                  {stat.change > 0 ? `+${stat.change}%` : `${stat.change}%`}
                </span>
                <span className="text-slate-500 font-mono">vs yesterday</span>
              </div>
            </div>

            {/* Recharts Mini Sparkline */}
            <div className="h-9 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stat.sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="val"
                    stroke={stat.accentColor}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
