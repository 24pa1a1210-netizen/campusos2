"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { LogIn, CheckCircle2, UserX, FlaskConical, Clock, Activity } from "lucide-react";

interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  category: "access" | "attendance" | "security" | "labs";
  icon: React.ReactNode;
  badgeVariant: "cyan" | "emerald" | "rose" | "purple";
}

export function ActivityTimeline() {
  const events: TimelineEvent[] = [
    {
      id: "ev-1",
      time: "09:01 AM",
      title: "Govardhan entered Classroom A",
      category: "access",
      icon: <LogIn className="w-4 h-4 text-cyan-400" />,
      badgeVariant: "cyan",
    },
    {
      id: "ev-2",
      time: "09:15 AM",
      title: "Automated CV Attendance completed (CSE-302)",
      category: "attendance",
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
      badgeVariant: "emerald",
    },
    {
      id: "ev-3",
      time: "09:22 AM",
      title: "Unknown visitor detected near Gate 2 Perimeter",
      category: "security",
      icon: <UserX className="w-4 h-4 text-rose-400" />,
      badgeVariant: "rose",
    },
    {
      id: "ev-4",
      time: "09:40 AM",
      title: "Lab 2 occupied by Quantum Computing Seminar",
      category: "labs",
      icon: <FlaskConical className="w-4 h-4 text-purple-400" />,
      badgeVariant: "purple",
    },
  ];

  return (
    <GlassCard className="p-6 space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Live Activity Timeline</h3>
            <p className="text-[11px] text-slate-400">Chronological Event Stream</p>
          </div>
        </div>
        <Badge variant="cyan" dot>
          Live Feed
        </Badge>
      </div>

      {/* Timeline Stream */}
      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
        {events.map((ev, i) => (
          <motion.div
            key={ev.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="relative flex items-start justify-between gap-3 text-xs"
          >
            {/* Timeline Dot */}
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
