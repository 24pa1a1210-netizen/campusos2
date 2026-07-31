"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { UserX, Lock, Users, ShieldAlert, Activity } from "lucide-react";

export function LiveIncidentsTimeline() {
  const incidents = [
    {
      id: "inc-1",
      time: "09:05 AM",
      title: "Unknown visitor detected near Gate 2",
      category: "visitor",
      icon: <UserX className="w-4 h-4 text-amber-400" />,
      badgeVariant: "amber" as const,
    },
    {
      id: "inc-2",
      time: "09:18 AM",
      title: "Restricted lab access attempted (Server Room B)",
      category: "restricted",
      icon: <Lock className="w-4 h-4 text-rose-400" />,
      badgeVariant: "rose" as const,
    },
    {
      id: "inc-3",
      time: "09:31 AM",
      title: "Crowd density buildup detected near Auditorium",
      category: "crowd",
      icon: <Users className="w-4 h-4 text-cyan-400" />,
      badgeVariant: "cyan" as const,
    },
    {
      id: "inc-4",
      time: "09:45 AM",
      title: "Emergency help button activated in Lab 4",
      category: "emergency",
      icon: <ShieldAlert className="w-4 h-4 text-rose-400" />,
      badgeVariant: "rose" as const,
    },
  ];

  return (
    <GlassCard className="p-6 space-y-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Live Incidents Feed</h3>
            <p className="text-[11px] text-slate-400">Real-Time Threat Events</p>
          </div>
        </div>
        <Badge variant="cyan" dot>
          Live Stream
        </Badge>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
        {incidents.map((inc, i) => (
          <motion.div
            key={inc.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="relative flex items-start justify-between gap-3 text-xs"
          >
            <div className="absolute -left-[19px] top-1 w-3 h-3 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-[0_0_8px_#06b6d4]" />

            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 shrink-0">
                {inc.icon}
              </div>
              <span className="font-semibold text-slate-200 truncate">{inc.title}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[10px] text-slate-500">{inc.time}</span>
              <Badge variant={inc.badgeVariant} size="sm">
                {inc.category.toUpperCase()}
              </Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
