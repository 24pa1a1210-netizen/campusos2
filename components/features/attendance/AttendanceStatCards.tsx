"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconHelper } from "@/components/ui/IconHelper";
import { Users, UserCheck, UserX, Clock, Percent, Calendar } from "lucide-react";

export function AttendanceStatCards() {
  const stats = [
    {
      title: "Today's Attendance",
      value: "14,355 / 14,892",
      change: "+2.4%",
      trend: "up",
      icon: <Calendar className="w-4 h-4 text-cyan-400" />,
      badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    },
    {
      title: "Total Students",
      value: "14,892",
      change: "+4.2%",
      trend: "up",
      icon: <Users className="w-4 h-4 text-blue-400" />,
      badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      title: "Present",
      value: "14,355",
      change: "+1.8%",
      trend: "up",
      icon: <UserCheck className="w-4 h-4 text-emerald-400" />,
      badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
      title: "Absent",
      value: "385",
      change: "-5.1%",
      trend: "down",
      icon: <UserX className="w-4 h-4 text-rose-400" />,
      badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    },
    {
      title: "Late Arrivals",
      value: "152",
      change: "-8.4%",
      trend: "down",
      icon: <Clock className="w-4 h-4 text-amber-400" />,
      badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      title: "Attendance Rate",
      value: "96.4%",
      change: "+3.1%",
      trend: "up",
      icon: <Percent className="w-4 h-4 text-purple-400" />,
      badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <GlassCard
            hoverEffect
            className="p-4 space-y-2 flex flex-col justify-between h-full group border-white/10 hover:border-cyan-500/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 truncate">
                {stat.title}
              </span>
              <div
                className={`w-8 h-8 rounded-xl border flex items-center justify-center ${stat.badgeBg} group-hover:scale-110 transition-transform`}
              >
                {stat.icon}
              </div>
            </div>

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
                  {stat.change}
                </span>
                <span className="text-slate-500 font-mono">vs last week</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
