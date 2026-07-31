"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Building2, CheckCircle2, AlertTriangle, Wrench, DoorClosed, Percent } from "lucide-react";

export function ClassroomStatSummary() {
  const stats = [
    {
      title: "Total Classrooms",
      value: "42 Rooms",
      subtext: "Across 4 Blocks",
      icon: <Building2 className="w-4 h-4 text-cyan-400" />,
      badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    },
    {
      title: "Active Rooms",
      value: "28 Active",
      subtext: "Lectures Running",
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
      badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    {
      title: "Empty Rooms",
      value: "6 Unused",
      subtext: "Available Now",
      icon: <DoorClosed className="w-4 h-4 text-amber-400" />,
      badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      title: "Alert Rooms",
      value: "2 Flagged",
      subtext: "Capacity / Noise",
      icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
      badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    },
    {
      title: "Under Maintenance",
      value: "4 Rooms",
      subtext: "Scheduled Service",
      icon: <Wrench className="w-4 h-4 text-blue-400" />,
      badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      title: "Average Occupancy",
      value: "88.4%",
      subtext: "Peak Hours 10-2 PM",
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
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">{stat.subtext}</p>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
