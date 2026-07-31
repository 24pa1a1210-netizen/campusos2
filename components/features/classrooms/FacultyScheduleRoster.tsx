"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { GraduationCap, MapPin, BookOpen, Clock, CheckCircle2 } from "lucide-react";

export function FacultyScheduleRoster() {
  const roster = [
    {
      name: "Dr. Rao",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
      currentRoom: "Room 201",
      subject: "Operating Systems",
      nextClass: "DBMS (11:00 AM)",
      status: "in-class",
    },
    {
      name: "Prof. Ananya",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
      currentRoom: "Room 202",
      subject: "Web Development",
      nextClass: "Cloud Computing (11:00 AM)",
      status: "in-class",
    },
    {
      name: "Dr. Alistair Sterling",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80",
      currentRoom: "Room 402",
      subject: "Deep Learning Neural Nets",
      nextClass: "ML Seminar (02:00 PM)",
      status: "in-class",
    },
    {
      name: "Prof. Kenneth Wright",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      currentRoom: "Faculty Lounge",
      subject: "Office Hours / Mentoring",
      nextClass: "Quantum Lab (01:00 PM)",
      status: "available",
    },
  ];

  return (
    <GlassCard className="p-6 space-y-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Live Faculty Schedule Roster</h3>
            <p className="text-[11px] text-slate-400">Current Room & Lecture Availability</p>
          </div>
        </div>
        <Badge variant="cyan">4 Active Roster</Badge>
      </div>

      <div className="space-y-3">
        {roster.map((fac) => (
          <div
            key={fac.name}
            className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 transition-all flex items-center justify-between gap-3 text-xs"
          >
            <div className="flex items-center gap-3">
              <img
                src={fac.avatar}
                alt={fac.name}
                className="w-9 h-9 rounded-full object-cover border border-white/20 shrink-0"
              />
              <div>
                <p className="font-bold text-white">{fac.name}</p>
                <p className="text-[11px] text-cyan-400 font-semibold">{fac.subject}</p>
                <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  <span>Current: <strong className="text-slate-200">{fac.currentRoom}</strong></span>
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <Badge variant={fac.status === "in-class" ? "emerald" : "cyan"}>
                {fac.status === "in-class" ? "IN CLASS" : "AVAILABLE"}
              </Badge>
              <p className="text-[10px] text-slate-400 font-mono mt-1">Next: {fac.nextClass}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
