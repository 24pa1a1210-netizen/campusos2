"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import {
  ShieldAlert,
  Zap,
  Users,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Cpu,
} from "lucide-react";
import { liveAlerts, aiRecommendations } from "@/lib/mock-data";

interface CopilotRightSidebarProps {
  onQuickPrompt: (prompt: string) => void;
}

export function CopilotRightSidebar({ onQuickPrompt }: CopilotRightSidebarProps) {
  const healthScore = 94;

  return (
    <aside className="w-80 bg-[#080c16]/90 border border-white/10 rounded-2xl p-4 flex flex-col space-y-4 shrink-0 backdrop-blur-xl shadow-2xl overflow-y-auto max-h-[calc(100vh-8rem)] scrollbar-thin scrollbar-thumb-slate-800">
      {/* Campus Health Score Gauge Card */}
      <GlassCard className="p-4 border-cyan-500/30 bg-gradient-to-b from-cyan-950/20 to-transparent relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
              Campus Health Score
            </h3>
          </div>
          <Badge variant="cyan" size="sm" dot>
            Live AI Audit
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          {/* Circular Score Gauge */}
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                initial={{ strokeDasharray: "0, 100" }}
                animate={{ strokeDasharray: `${healthScore}, 100` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-cyan-400"
                strokeWidth="3.5"
                strokeDasharray={`${healthScore}, 100`}
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-xl font-black text-white">{healthScore}</span>
              <span className="text-[9px] text-cyan-400 font-bold block">/ 100</span>
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <p className="font-bold text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Optimal Operational Status
            </p>
            <p className="text-[11px] text-slate-400 leading-tight">
              Attendance, Energy, Security & HVAC systems operating within prime 95% efficiency parameters.
            </p>
          </div>
        </div>

        {/* Breakdown progress mini bars */}
        <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-[10px]">
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>Attendance</span>
              <span className="text-cyan-300 font-bold">96%</span>
            </div>
            <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-cyan-400 rounded-full" style={{ width: "96%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>Security</span>
              <span className="text-emerald-400 font-bold">98%</span>
            </div>
            <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: "98%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>Infrastructure</span>
              <span className="text-purple-400 font-bold">92%</span>
            </div>
            <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-purple-400 rounded-full" style={{ width: "92%" }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-slate-400 mb-0.5">
              <span>Energy HVAC</span>
              <span className="text-amber-400 font-bold">90%</span>
            </div>
            <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-amber-400 rounded-full" style={{ width: "90%" }} />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Campus Live Summary Metrics Card */}
      <GlassCard className="p-3.5 border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
            Campus Summary
          </h3>
          <Badge variant="slate" size="sm">
            Live Stream
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
              <Users className="w-3 h-3 text-cyan-400" /> On Campus
            </p>
            <p className="text-sm font-extrabold text-white">14,892</p>
            <p className="text-[10px] text-emerald-400 font-semibold">+4.2% today</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
              <Zap className="w-3 h-3 text-amber-400" /> Energy Draw
            </p>
            <p className="text-sm font-extrabold text-white">155 kW</p>
            <p className="text-[10px] text-cyan-400 font-semibold">$3.4k saved</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
              <Cpu className="w-3 h-3 text-purple-400" /> Active Sensors
            </p>
            <p className="text-sm font-extrabold text-white">1,420</p>
            <p className="text-[10px] text-purple-300 font-semibold">99.6% online</p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3 text-emerald-400" /> Attendance
            </p>
            <p className="text-sm font-extrabold text-white">96.4%</p>
            <p className="text-[10px] text-emerald-400 font-semibold">+1.8% target</p>
          </div>
        </div>
      </GlassCard>

      {/* AI Model Confidence Rating & Telemetry Card */}
      <GlassCard className="p-3.5 border-purple-500/20 bg-purple-950/10 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              AI Model Confidence
            </h3>
          </div>
          <Badge variant="purple" size="sm">
            98.6%
          </Badge>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Campus Copilot model evaluates 14,000+ data points per minute across attendance, HVAC telemetry, and security camera streams.
        </p>
        <div className="flex items-center gap-2 pt-1">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] text-emerald-400 font-mono">Neural Weights Synced (0.4s lag)</span>
        </div>
      </GlassCard>

      {/* Active Alerts Card */}
      <GlassCard className="p-3.5 border-rose-500/20 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
              Active Security Alerts ({liveAlerts.length})
            </h3>
          </div>
          <button
            onClick={() => onQuickPrompt("Show all active security alerts.")}
            className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
          >
            Audit <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {liveAlerts.slice(0, 3).map((alert) => (
            <div
              key={alert.id}
              onClick={() => onQuickPrompt(`Show details for alert: ${alert.title}`)}
              className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 transition-colors cursor-pointer space-y-1 text-xs"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                    alert.severity === "critical"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                      : alert.severity === "warning"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  }`}
                >
                  {alert.severity}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{alert.timestamp}</span>
              </div>
              <p className="font-semibold text-slate-200 line-clamp-1">{alert.title}</p>
              <p className="text-[10px] text-slate-400 line-clamp-1">{alert.location}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Recent Recommendations Card */}
      <GlassCard className="p-3.5 border-amber-500/20 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider">
              Recent Recommendations
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">3 Pending</span>
        </div>

        <div className="space-y-2">
          {aiRecommendations.map((rec) => (
            <div
              key={rec.id}
              onClick={() => onQuickPrompt(`Explain recommendation: ${rec.title}`)}
              className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 transition-colors cursor-pointer space-y-1 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-300 text-[11px] truncate">{rec.title}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono shrink-0">
                  {rec.confidence}% Conf
                </span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">{rec.description}</p>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-[10px] text-cyan-400 font-semibold">
                  {rec.savingsEstimate || "Action Required"}
                </span>
                <span className="text-[10px] text-slate-300 underline font-medium flex items-center gap-0.5">
                  {rec.actionText} <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </aside>
  );
}
