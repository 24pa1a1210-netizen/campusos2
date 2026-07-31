"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { sampleStudentProfile, DetailedStudentProfile } from "@/lib/campus-os-mock-data";
import {
  Users,
  Search,
  Sparkles,
  QrCode,
  GraduationCap,
  Trophy,
  Globe,
  Code2,
  Code,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Shield,
  FileText,
  CheckCircle2,
  Download,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function StudentDigitalProfilePage() {
  const student = sampleStudentProfile;

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40">
            <Users className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Student Digital AI Profile</h1>
              <Badge variant="cyan" dot>
                360° AI Profile
              </Badge>
              <Badge variant="purple" size="sm">
                QR Identity Active
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Comprehensive AI-evaluated student profile including Placement Readiness, LeetCode/GitHub stats, skills, certificates, and AI summary.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Downloaded Student Official AI Dossier & Resume!");
          }}
          className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4 text-slate-950" />
          <span>Export Student Dossier PDF</span>
        </button>
      </div>

      {/* Main Student Header Card */}
      <GlassCard className="p-6 border-cyan-500/30 bg-[#070b16]/90 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-20 h-20 rounded-3xl object-cover border-2 border-cyan-400/50 shadow-2xl"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#070b16] flex items-center justify-center text-slate-950 font-bold text-[10px]">
                ✓
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl font-extrabold text-white">{student.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono text-xs font-bold">
                  {student.rollNo}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {student.department} • {student.year} ({student.section})
              </p>

              {/* External Links */}
              <div className="flex items-center gap-3 mt-3 text-xs">
                <a href={student.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" /> GitHub
                </a>
                <a href={student.linkedInUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" /> LinkedIn
                </a>
                <a href={student.portfolioUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors">
                  <Globe className="w-3.5 h-3.5 text-purple-400" /> Portfolio
                </a>
              </div>
            </div>
          </div>

          {/* Digital ID & QR Identity Card */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4 text-xs">
            <div className="p-2 rounded-xl bg-white text-slate-950">
              <QrCode className="w-12 h-12 text-slate-950" />
            </div>
            <div className="space-y-0.5 font-mono">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Digital Identity Badge</span>
              <span className="font-extrabold text-white text-xs block">{student.rollNo}</span>
              <span className="text-emerald-400 text-[10px] block font-bold">Biometric Verified</span>
            </div>
          </div>
        </div>

        {/* AI Summary Callout Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-500/40 space-y-2">
          <div className="flex items-center justify-between text-xs text-purple-300 font-extrabold uppercase tracking-wider">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" /> AI Executive Student Summary
            </span>
            <span className="text-[10px] font-mono text-cyan-300">Placement Readiness: {student.placementReadinessScore}%</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
            "{student.aiSummary}"
          </p>
          <div className="pt-1 text-[11px] font-mono text-cyan-300 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Career Match: <strong>{student.aiCareerRecommendation}</strong></span>
          </div>
        </div>
      </GlassCard>

      {/* Grid Details: Coding Stats, Academic Performance & Skills */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LeetCode & Coding Statistics */}
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" /> LeetCode & Coding Statistics
          </h3>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Problems Solved:</span>
              <span className="font-extrabold text-cyan-300 font-mono">{student.leetCodeStats.solved} Problems</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Global Ranking:</span>
              <span className="font-extrabold text-purple-300 font-mono">{student.leetCodeStats.ranking}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Contest Rating:</span>
              <span className="font-extrabold text-emerald-300 font-mono">{student.leetCodeStats.contestRating}</span>
            </div>
          </div>
        </GlassCard>

        {/* Academic Performance */}
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-purple-400" /> Academic Performance
          </h3>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Cumulative CGPA:</span>
              <span className="font-extrabold text-white font-mono">{student.gpa} / 4.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">AI Verified Attendance:</span>
              <span className="font-extrabold text-emerald-400 font-mono">{student.attendanceRate}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Placement Score:</span>
              <span className="font-extrabold text-cyan-300 font-mono">{student.placementReadinessScore} / 100</span>
            </div>
          </div>
        </GlassCard>

        {/* AI Skill Analysis */}
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Verified Skills & Tech Stack
          </h3>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {student.skills.map((sk) => (
              <span key={sk} className="px-2.5 py-1 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-semibold">
                {sk}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Internships & Hackathons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-indigo-400" /> Industry Internships
          </h3>
          <div className="space-y-2 text-xs">
            {student.internships.map((int, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-0.5">
                <div className="flex justify-between font-bold text-white">
                  <span>{int.role}</span>
                  <span className="text-cyan-400">{int.company}</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">{int.duration}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" /> Hackathons & Awards
          </h3>
          <div className="space-y-2 text-xs">
            {student.hackathons.map((h, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-0.5">
                <div className="flex justify-between font-bold text-white">
                  <span>{h.name}</span>
                  <span className="text-amber-300">{h.position}</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">{h.year}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
