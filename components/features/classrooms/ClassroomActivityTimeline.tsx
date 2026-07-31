"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Play, CheckCircle2, Monitor, Users, Activity } from "lucide-react";

export function ClassroomActivityTimeline() {
  const events = [
    {
      id: "ev-c1",
      time: "09:01 AM",
      title: "Room 201 Started (Operating Systems)",
      category: "session",
      icon: <Play className="w-4 h-4 text-emerald-400" />,
      badgeVariant: "emerald" as const,
    },
    {
      id: "ev-c2",
      time: "09:12 AM",
      title: "CV Attendance Completed (54 / 60 Verified)",
      category: "attendance",
      icon: <CheckCircle2 className="w-4 h-4 text-cyan-400" />,
      badgeVariant: "cyan" as const,
    },
    {
      id: "ev-c3",
      time: "09:18 AM",
      title: "Projector & Air Purge Connected",
      category: "hardware",
      icon: <Monitor className="w-4 h-4 text-purple-400" />,
      badgeVariant: "purple" as const,
    },
    {
      id: "ev-c4",
      time: "09:30 AM",
      title: "Room Occupancy Reached 95%",
      category: "telemetry",
      icon: <Users className="w-4 h-4 text-amber-400" />,
      badgeVariant: "amber" as const,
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
            <h3 className="font-extrabold text-base text-white">Classroom Activity Log Timeline</h3>
            <p className="text-[11px] text-slate-400">Real-Time Session Telemetry Events</p>
          </div>
        </div>
        <Badge variant="cyan" dot>
          Live Feed
        </Badge>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
        {events.map((ev, i) => (
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="relative flex items-start justify-between gap-3 text-xs"
          >
            <div className="absolute -left-[19px] top-1 w-3 h-3 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-[0_0_8px_#06b6d4]" />

            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 shrink-0">
                {ev.icon}
              </div>
              <span className="font-semibold text-slate-200 truncate">{ev.title}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[10px] text-slate-500">{ev.time}</span>
              <Badge variant={ev.badgeVariant} size="sm">
                {ev.category.toUpperCase()}
              </Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
