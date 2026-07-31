"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import {
  Building,
  GraduationCap,
  Users,
  FlaskConical,
  Trophy,
  BarChart2,
  Sparkles,
  Award,
  TrendingUp,
  FileText,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function DepartmentProfilePage() {
  const [selectedDept, setSelectedDept] = useState("Computer Science & AI");

  const departments = [
    {
      name: "Computer Science & AI",
      code: "CS-AI",
      facultyCount: 48,
      studentCount: 3400,
      labsCount: 8,
      placementRate: "98.4%",
      avgSalary: "$16.8k/yr",
      ranking: "Rank #1 Institutional",
      attendance: "97.8%",
      aiSummary: "Top performing department with 98.4% placement rate, 28 high-impact IEEE publications, and 97.8% attendance rating.",
      achievements: ["1st Place SIH 2025", "4 Patents Granted", "8x NVIDIA H100 AI Lab"],
    },
    {
      name: "Electronics & Communication",
      code: "ECE",
      facultyCount: 36,
      studentCount: 2800,
      labsCount: 6,
      placementRate: "94.2%",
      avgSalary: "$13.5k/yr",
      ranking: "Rank #2 Institutional",
      attendance: "95.2%",
      aiSummary: "Strong VLSI & IoT research output. 14 student projects funded by DST grants.",
      achievements: ["VLSI FPGA Lab Grant", "2 Patents Filed", "IEEE Circuit Paper Award"],
    },
    {
      name: "Biotechnology",
      code: "BIOTECH",
      facultyCount: 24,
      studentCount: 1900,
      labsCount: 5,
      placementRate: "96.1%",
      avgSalary: "$12.2k/yr",
      ranking: "Rank #3 Institutional",
      attendance: "96.1%",
      aiSummary: "Operates Grade-1 Cleanroom facility. High student satisfaction and 96.1% attendance.",
      achievements: ["Cleanroom ISO Certification", "Cancer AI Research Grant"],
    },
  ];

  const current = departments.find((d) => d.name === selectedDept) || departments[0];

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40">
            <Building className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Department AI Profile</h1>
              <Badge variant="cyan" dot>
                {current.name}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Comprehensive institutional department overview, faculty, students, placements, rankings, and AI analysis.
            </p>
          </div>
        </div>

        {/* Department Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs shrink-0">
          {departments.map((d) => (
            <button
              key={d.name}
              onClick={() => setSelectedDept(d.name)}
              className={cn(
                "px-3 py-1.5 rounded-lg font-extrabold transition-all text-xs",
                selectedDept === d.name
                  ? "bg-cyan-500 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-white"
              )}
            >
              {d.code}
            </button>
          ))}
        </div>
      </div>

      {/* Main Department Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" /> Active Faculty
          </p>
          <p className="text-xl font-extrabold text-white">{current.facultyCount} Professors</p>
        </GlassCard>

        <GlassCard className="p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-purple-400" /> Enrolled Students
          </p>
          <p className="text-xl font-extrabold text-white">{current.studentCount} Students</p>
        </GlassCard>

        <GlassCard className="p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-emerald-400" /> Placement Rate
          </p>
          <p className="text-xl font-extrabold text-emerald-300">{current.placementRate}</p>
        </GlassCard>

        <GlassCard className="p-4 border-white/10 space-y-1">
          <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
            <BarChart2 className="w-3.5 h-3.5 text-amber-400" /> Institutional Rank
          </p>
          <p className="text-xl font-extrabold text-amber-300">{current.ranking}</p>
        </GlassCard>
      </div>

      {/* AI Summary Box */}
      <GlassCard className="p-5 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900 to-purple-950/20 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-xs text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Department AI Executive Summary
          </span>
          <span className="text-[10px] font-mono text-slate-400">NIRF & NAAC Audited</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed p-3 rounded-xl bg-black/40 border border-white/5 font-medium">
          {current.aiSummary}
        </p>
      </GlassCard>

      {/* Key Department Achievements */}
      <GlassCard className="p-5 border-white/10 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-purple-400" /> Department Key Achievements & Patents
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {current.achievements.map((ach) => (
            <div key={ach} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-200 font-semibold flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{ach}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
