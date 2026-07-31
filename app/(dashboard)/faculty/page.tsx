"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { facultyList } from "@/lib/mock-data";
import { GraduationCap, Star, BookOpen, Clock, Mail } from "lucide-react";
import { toast } from "sonner";

export default function FacultyPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Faculty Directory & Workload Tracker
            </h1>
            <Badge variant="cyan">412 / 450 Active</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time status of professors, active lecture schedules, student feedback ratings, and mentoring loads.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {facultyList.map((fac) => (
          <GlassCard key={fac.id} glow="cyan" className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={fac.avatar}
                alt={fac.name}
                className="w-12 h-12 rounded-full object-cover border border-cyan-500/40"
              />
              <div>
                <h3 className="font-bold text-sm text-white">{fac.name}</h3>
                <p className="text-[11px] text-cyan-400">{fac.designation}</p>
                <span className="text-[10px] text-slate-400">{fac.department}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs border-t border-b border-white/10 py-3">
              <div>
                <p className="text-slate-400 text-[10px]">Active Classes</p>
                <p className="font-bold text-white">{fac.activeClasses} Lectures</p>
              </div>
              <div>
                <p className="text-slate-400 text-[10px]">Students Mentored</p>
                <p className="font-bold text-white">{fac.studentsMentored} Mentees</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-amber-400 font-bold">
                <Star className="w-3.5 h-3.5 fill-current" /> {fac.rating} / 5.0
              </span>
              <Badge variant={fac.status === "in-class" ? "emerald" : "cyan"}>
                {fac.status.toUpperCase()}
              </Badge>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
