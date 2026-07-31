"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CopilotCardData } from "@/types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Sparkles,
  Check,
  Copy,
  Table as TableIcon,
  BarChart2,
  AlertCircle,
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  Cpu,
  ArrowRight,
  Code2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CopilotResponseCardProps {
  cardData: CopilotCardData;
  onApplyRecommendation?: (recText: string) => void;
}

export function CopilotResponseCard({ cardData, onApplyRecommendation }: CopilotResponseCardProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    toast.success("Code snippet copied to clipboard");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const getPriorityBadge = (priority?: "critical" | "high" | "medium" | "low") => {
    switch (priority) {
      case "critical":
        return (
          <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> Priority: Critical
          </span>
        );
      case "high":
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Priority: High
          </span>
        );
      case "medium":
        return (
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" /> Priority: Medium
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Priority: Low
          </span>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-[#0a0e1a]/95 border border-purple-500/30 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-5 backdrop-blur-xl relative overflow-hidden"
    >
      {/* Top Banner Header: Priority & Confidence Score Meter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          {getPriorityBadge(cardData.priority)}
        </div>

        {/* Confidence Score Bar */}
        {cardData.confidenceScore !== undefined && (
          <div className="flex items-center gap-3 bg-white/[0.04] px-3 py-1.5 rounded-xl border border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Confidence:</span>
              <span className="font-extrabold text-cyan-300 font-mono">
                {cardData.confidenceScore}%
              </span>
            </div>
            <div className="w-16 h-2 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${cardData.confidenceScore}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Executive Summary Callout Box */}
      {cardData.summary && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 via-purple-950/20 to-slate-900 border border-cyan-500/30 space-y-1.5">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Executive Intelligence Summary
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
            {cardData.summary}
          </p>
        </div>
      )}

      {/* Embedded Chart Visualization */}
      {cardData.chart && (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-cyan-400" /> {cardData.chart.title}
            </p>
            <span className="text-[10px] text-slate-500 font-mono">Real-time Telemetry</span>
          </div>

          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {cardData.chart.type === "area" ? (
                <AreaChart data={cardData.chart.data}>
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey={cardData.chart.xAxisKey || "name"} stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f172a", borderColor: "#06b6d4", borderRadius: "12px", fontSize: "12px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey={cardData.chart.dataKey || "value"}
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#areaGrad)"
                  />
                </AreaChart>
              ) : cardData.chart.type === "line" ? (
                <LineChart data={cardData.chart.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey={cardData.chart.xAxisKey || "name"} stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f172a", borderColor: "#a855f7", borderRadius: "12px", fontSize: "12px" }}
                  />
                  <Line
                    type="monotone"
                    dataKey={cardData.chart.dataKey || "value"}
                    stroke="#a855f7"
                    strokeWidth={3}
                    dot={{ fill: "#a855f7", r: 4 }}
                  />
                </LineChart>
              ) : (
                <BarChart data={cardData.chart.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey={cardData.chart.xAxisKey || "name"} stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f172a", borderColor: "#38bdf8", borderRadius: "12px", fontSize: "12px" }}
                  />
                  <Bar dataKey={cardData.chart.dataKey || "value"} fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Data Table Component */}
      {cardData.table && (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-white/10 space-y-3 overflow-x-auto">
          <p className="text-xs font-bold text-slate-200 flex items-center gap-2">
            <TableIcon className="w-4 h-4 text-purple-400" /> {cardData.table.title}
          </p>

          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
                {cardData.table.headers.map((h, i) => (
                  <th key={i} className="py-2 px-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {cardData.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors">
                  {row.map((cell, cIdx) => {
                    const isStatus = cardData.table?.statusColumnIndex === cIdx;
                    return (
                      <td key={cIdx} className="py-2.5 px-3 font-medium">
                        {isStatus ? (
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border",
                              String(cell).toLowerCase().includes("optimal") || String(cell).toLowerCase().includes("available") || String(cell).toLowerCase().includes("authorized") || String(cell).toLowerCase().includes("eco")
                                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                : String(cell).toLowerCase().includes("warning") || String(cell).toLowerCase().includes("high") || String(cell).toLowerCase().includes("heavy") || String(cell).toLowerCase().includes("capacity")
                                ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                                : "bg-rose-500/20 text-rose-300 border-rose-500/30"
                            )}
                          >
                            {String(cell)}
                          </span>
                        ) : (
                          <span>{String(cell)}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Code Block Renderer */}
      {cardData.codeBlock && (
        <div className="rounded-xl bg-slate-950 border border-white/15 overflow-hidden">
          <div className="px-4 py-2 bg-slate-900 border-b border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-cyan-400 flex items-center gap-1.5">
              <Code2 className="w-4 h-4" /> {cardData.codeBlock.filename || cardData.codeBlock.language}
            </span>
            <button
              onClick={() => handleCopyCode(cardData.codeBlock!.code)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? "Copied" : "Copy Code"}</span>
            </button>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
            <code>{cardData.codeBlock.code}</code>
          </pre>
        </div>
      )}

      {/* AI Recommendations Action List */}
      {cardData.recommendations && cardData.recommendations.length > 0 && (
        <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-purple-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" /> Actionable Copilot Recommendations
          </p>

          <div className="space-y-2">
            {cardData.recommendations.map((rec, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-200"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <span className="w-5 h-5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{rec}</span>
                </div>
                <button
                  onClick={() => {
                    toast.success(`Action initiated: "${rec}"`);
                    if (onApplyRecommendation) onApplyRecommendation(rec);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-white font-bold text-[10px] transition-all shrink-0 flex items-center gap-1"
                >
                  <span>Apply</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
