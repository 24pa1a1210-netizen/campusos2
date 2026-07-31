"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, AlertTriangle, UserCheck, Clock, Activity } from "lucide-react";

interface RecognitionEvent {
  id: string;
  name: string;
  rollNo?: string;
  time: string;
  status: "recognized" | "unknown" | "flagged";
  avatar?: string;
}

export function LiveRecognitionPanel() {
  const recognitionStream: RecognitionEvent[] = [
    {
      id: "rec-1",
      name: "Govardhan Reddy",
      rollNo: "24PA1A1210",
      time: "09:01 AM",
      status: "recognized",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "rec-2",
      name: "Rahul S.",
      rollNo: "24PA1A1204",
      time: "09:02 AM",
      status: "recognized",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    },
    {
      id: "rec-3",
      name: "Unknown Person",
      time: "09:10 AM",
      status: "unknown",
    },
    {
      id: "rec-4",
      name: "Sophia Chen",
      rollNo: "24PA1A1288",
      time: "09:14 AM",
      status: "recognized",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <GlassCard glow="cyan" className="p-6 space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Live Recognition Stream</h3>
            <p className="text-[11px] text-slate-400">Real-Time CV Matches</p>
          </div>
        </div>
        <Badge variant="cyan" dot>
          Real-Time Stream
        </Badge>
      </div>

      {/* Stream Cards List */}
      <div className="space-y-3">
        {recognitionStream.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
              event.status === "unknown"
                ? "bg-rose-500/10 border-rose-500/30 glow-red"
                : "bg-white/[0.03] border-white/10 hover:border-cyan-500/30"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {event.status === "recognized" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 animate-bounce" />
              )}

              {event.avatar ? (
                <img
                  src={event.avatar}
                  alt={event.name}
                  className="w-8 h-8 rounded-full object-cover border border-white/20 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-slate-400 text-xs shrink-0 font-bold">
                  ?
                </div>
              )}

              <div className="truncate">
                <p
                  className={`font-bold text-xs truncate ${
                    event.status === "unknown" ? "text-rose-300" : "text-white"
                  }`}
                >
                  {event.name}
                </p>
                {event.rollNo && (
                  <p className="text-[10px] text-slate-400 font-mono">Roll: {event.rollNo}</p>
                )}
              </div>
            </div>

            <div className="text-right shrink-0">
              <Badge variant={event.status === "recognized" ? "emerald" : "rose"}>
                {event.status.toUpperCase()}
              </Badge>
              <p className="text-[10px] text-slate-500 font-mono mt-1">{event.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
