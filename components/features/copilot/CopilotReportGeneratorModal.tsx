"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  X,
  Sparkles,
  Download,
  Calendar,
  CheckCircle2,
  Users,
  Shield,
  Zap,
  Building,
  Check,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

interface CopilotReportGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReportGenerated: (reportTitle: string) => void;
}

export function CopilotReportGeneratorModal({
  isOpen,
  onClose,
  onReportGenerated,
}: CopilotReportGeneratorModalProps) {
  const [selectedType, setSelectedType] = useState<string>("Daily Report");
  const [selectedFormat, setSelectedFormat] = useState<"PDF" | "CSV" | "JSON">("PDF");
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const reportTypes = [
    {
      title: "Daily Report",
      description: "24-hour campus executive summary including attendance, security alerts, and HVAC load.",
      icon: Calendar,
      color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    },
    {
      title: "Weekly Report",
      description: "7-day trend analysis of attendance drops, classroom occupancy, and energy conservation.",
      icon: FileText,
      color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
    },
    {
      title: "Monthly Report",
      description: "30-day accreditation readiness audit for NAAC, NIRF & ABET institutional frameworks.",
      icon: Building,
      color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    },
    {
      title: "Attendance Report",
      description: "Departmental breakdown, absentee risk flags, and AI camera verification confidence rates.",
      icon: Users,
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    },
    {
      title: "Security Report",
      description: "Perimeter breach logs, CCTV AI detections, turnstile ingress telemetry, and patrol response times.",
      icon: Shield,
      color: "text-rose-400 border-rose-500/30 bg-rose-500/10",
    },
    {
      title: "Infrastructure Report",
      description: "Smart classroom utilization, CO2 air quality scores, HVAC energy savings, and lab uptime.",
      icon: Zap,
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      onReportGenerated(selectedType);
      toast.success(`${selectedType} successfully synthesized!`, {
        description: `Downloaded in ${selectedFormat} format.`,
      });
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0a0e1c] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-500/10 z-10 overflow-hidden space-y-6"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">AI Institutional Report Generator</h2>
              <p className="text-xs text-slate-400">
                Synthesize instant executive reports powered by Campus Copilot telemetry.
              </p>
            </div>
          </div>

          {/* Report Type Selector Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Select Report Scope
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reportTypes.map((type) => {
                const isSelected = selectedType === type.title;
                const IconComponent = type.icon;
                return (
                  <button
                    key={type.title}
                    onClick={() => setSelectedType(type.title)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 relative group ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-400 text-white shadow-lg shadow-cyan-500/10"
                        : "bg-white/[0.02] hover:bg-white/[0.06] border-white/10 text-slate-300"
                    }`}
                  >
                    <div className={`p-2 rounded-xl border ${type.color} shrink-0`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0 pr-4">
                      <p className="font-extrabold text-xs text-white">{type.title}</p>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {type.description}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 absolute top-3.5 right-3" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Format Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Export Format
            </label>
            <div className="flex items-center gap-3">
              {(["PDF", "CSV", "JSON"] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    selectedFormat === fmt
                      ? "bg-purple-500/20 border-purple-400 text-purple-200 shadow-md shadow-purple-500/10"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{fmt} Document</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              onClick={onClose}
              className="py-2.5 px-5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Telemetry...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Synthesize & Download {selectedFormat}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
