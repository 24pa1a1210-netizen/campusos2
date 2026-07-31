"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { studentsList } from "@/lib/mock-data";
import { Users, Search, AlertTriangle, ShieldCheck, Download } from "lucide-react";
import { toast } from "sonner";

export default function StudentsPage() {
  const [search, setSearch] = useState("");

  const filtered = studentsList.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Student Directory & 360 Risk Profiles
            </h1>
            <Badge variant="cyan">14,892 Enrolled</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete student directory with AI risk scores, attendance percentages, and GPA telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search student or roll no..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((stu) => (
          <GlassCard
            key={stu.id}
            glow={stu.riskLevel === "high" ? "red" : "none"}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={stu.avatar}
                alt={stu.name}
                className="w-10 h-10 rounded-full object-cover border border-white/20"
              />
              <div>
                <h3 className="font-bold text-sm text-white">{stu.name}</h3>
                <p className="text-[10px] text-slate-400">{stu.rollNo}</p>
                <span className="text-[10px] text-cyan-400">{stu.department}</span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs border-t border-white/10 pt-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Current GPA</span>
                <span className="font-bold text-white font-mono">{stu.gpa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CV Attendance</span>
                <span className="font-bold text-emerald-400 font-mono">{stu.attendanceRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Drop-out Risk</span>
                <Badge variant={stu.riskLevel === "high" ? "rose" : "emerald"}>
                  {stu.riskScore}% ({stu.riskLevel.toUpperCase()})
                </Badge>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
