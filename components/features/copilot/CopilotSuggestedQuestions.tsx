"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Building,
  Users,
  UserCheck,
  TrendingDown,
  ShieldAlert,
  FlaskConical,
  BarChart2,
  FileText,
  Eye,
  Zap,
  ArrowRight,
} from "lucide-react";

interface CopilotSuggestedQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

export function CopilotSuggestedQuestions({ onSelectQuestion }: CopilotSuggestedQuestionsProps) {
  const questions = [
    {
      text: "Which classrooms are empty right now?",
      category: "Classrooms",
      icon: Building,
      accent: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-300",
    },
    {
      text: "How many students are on campus?",
      category: "Telemetry",
      icon: Users,
      accent: "from-indigo-500/20 to-purple-500/10 border-indigo-500/30 text-indigo-300",
    },
    {
      text: "Show today's attendance.",
      category: "Attendance",
      icon: UserCheck,
      accent: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-300",
    },
    {
      text: "Which department has the lowest attendance?",
      category: "Analytics",
      icon: TrendingDown,
      accent: "from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-300",
    },
    {
      text: "Show all active security alerts.",
      category: "Security",
      icon: ShieldAlert,
      accent: "from-rose-500/20 to-orange-500/10 border-rose-500/30 text-rose-300",
    },
    {
      text: "Which labs are available?",
      category: "Facilities",
      icon: FlaskConical,
      accent: "from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-300",
    },
    {
      text: "Which classrooms are underutilized?",
      category: "Optimization",
      icon: BarChart2,
      accent: "from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-300",
    },
    {
      text: "Generate today's campus report.",
      category: "Reports",
      icon: FileText,
      accent: "from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-300",
    },
    {
      text: "Show visitor statistics.",
      category: "Visitors",
      icon: Eye,
      accent: "from-violet-500/20 to-purple-500/10 border-violet-500/30 text-violet-300",
    },
    {
      text: "Which building consumes the most electricity?",
      category: "Energy",
      icon: Zap,
      accent: "from-yellow-500/20 to-amber-500/10 border-yellow-500/30 text-yellow-300",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <Sparkles className="w-4 h-4 text-cyan-400" />
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
          Suggested Decision Intelligence Prompts
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2.5">
        {questions.map((q, i) => (
          <motion.button
            key={q.text}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => onSelectQuestion(q.text)}
            className={`p-3 rounded-2xl bg-gradient-to-br ${q.accent} border hover:border-cyan-400/50 transition-all duration-200 hover:scale-[1.02] text-left flex flex-col justify-between space-y-2 group shadow-lg backdrop-blur-md`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/40 text-slate-300">
                {q.category}
              </span>
              <q.icon className="w-4 h-4 opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all" />
            </div>

            <p className="text-xs font-semibold text-slate-100 group-hover:text-white leading-snug">
              {q.text}
            </p>

            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 group-hover:text-cyan-300 transition-colors pt-1">
              <span>Ask Copilot</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
