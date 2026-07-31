"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { sampleFacultyProfile } from "@/lib/campus-os-mock-data";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  FileText,
  Award,
  Users,
  Clock,
  Building,
  CheckCircle2,
  Download,
  Star,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

export default function FacultyDigitalProfilePage() {
  const fac = sampleFacultyProfile;

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-purple-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-purple-500/25 shrink-0 border border-purple-400/40">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Faculty AI Professional Profile</h1>
              <Badge variant="purple" dot>
                {fac.designation}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Comprehensive faculty AI profile detailing Research Papers, Patents, Student Feedback Ratings, Grants, and AI Productivity Scores.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Downloaded Faculty Research & Academic Dossier PDF!");
          }}
          className="px-4 py-2 rounded-xl bg-purple-600 text-white font-extrabold text-xs transition-all shadow-lg shadow-purple-500/20 flex items-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4 text-white" />
          <span>Export Faculty Dossier</span>
        </button>
      </div>

      {/* Main Faculty Header Card */}
      <GlassCard className="p-6 border-purple-500/30 bg-[#070b16]/90 space-y-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={fac.avatar}
              alt={fac.name}
              className="w-20 h-20 rounded-3xl object-cover border-2 border-purple-400/50 shadow-2xl shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl font-extrabold text-white">{fac.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-mono text-xs font-bold">
                  {fac.title}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {fac.department} • {fac.designation}
              </p>
              <p className="text-xs text-cyan-300 font-mono mt-1 flex items-center gap-1">
                <Building className="w-3.5 h-3.5" /> Current Classroom: <strong>{fac.currentClassroom}</strong>
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">Student Rating</span>
              <span className="font-extrabold text-amber-300 text-base flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {fac.studentFeedbackRating} / 5.0
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <span className="text-[10px] text-slate-400 block uppercase font-bold">AI Productivity</span>
              <span className="font-extrabold text-purple-300 text-base">{fac.aiProductivityScore} / 100</span>
            </div>
          </div>
        </div>

        {/* AI Executive Summary Callout Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-500/40 space-y-2">
          <div className="flex items-center justify-between text-xs text-purple-300 font-extrabold uppercase tracking-wider">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" /> AI Executive Faculty Briefing
            </span>
            <span className="text-[10px] font-mono text-emerald-400">{fac.grantsAmount}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
            "{fac.aiSummary}"
          </p>
        </div>
      </GlassCard>

      {/* Grid: Research Papers, Patents, AI Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Research Papers & Patents */}
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <FileText className="w-4 h-4 text-cyan-400" /> Research & Patents
          </h3>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">IEEE Research Papers:</span>
              <span className="font-bold text-white">{fac.researchPapersCount} Published</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Patents Granted:</span>
              <span className="font-bold text-amber-300">{fac.patentsCount} Patents</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Students Mentored:</span>
              <span className="font-bold text-cyan-300">{fac.studentsMentoredCount} Scholars</span>
            </div>
          </div>
        </GlassCard>

        {/* Subjects & Office Hours */}
        <GlassCard className="p-5 border-white/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-400" /> Subjects & Office Hours
          </h3>
          <div className="space-y-1.5 text-xs">
            <p className="text-[10px] text-slate-400 font-mono">Current Semester Courses:</p>
            {fac.subjectsTaught.map((sub) => (
              <div key={sub} className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-slate-200 font-semibold text-[11px]">
                {sub}
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Productivity Suggestions */}
        <GlassCard className="p-5 border-purple-500/20 bg-purple-950/10 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" /> AI Productivity Suggestions
          </h3>
          <div className="space-y-2 text-xs">
            {fac.aiSuggestions.map((sug, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-slate-200 flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[11px]">{sug}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
