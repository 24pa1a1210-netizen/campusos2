"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { sampleWorkflows, WorkflowPipelineItem } from "@/lib/campus-os-mock-data";
import {
  Workflow,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  FileCheck,
  Wrench,
  Shield,
  Download,
  Check,
  Send,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<WorkflowPipelineItem[]>(sampleWorkflows);
  const [selectedWf, setSelectedWf] = useState<WorkflowPipelineItem>(sampleWorkflows[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRequestType, setNewRequestType] = useState<"bonafide" | "complaint">("bonafide");

  const handleSimulateNewWorkflow = () => {
    const isBonafide = newRequestType === "bonafide";

    const newWf: WorkflowPipelineItem = {
      id: `wf-${Date.now()}`,
      title: isBonafide
        ? "Bonafide Certificate AI Fast-Track"
        : "Classroom AC & Sensor Repair Dispatch",
      type: newRequestType,
      studentName: "Aarav Sharma",
      rollNo: "2023-CS-041",
      status: "approved",
      timestamp: "Just now",
      steps: isBonafide
        ? [
            { name: "Student Application Submitted", status: "done", timestamp: "Just now" },
            { name: "AI Verification (75%+ Attendance Check)", status: "done", timestamp: "Just now" },
            { name: "HOD Approval Routing", status: "done", timestamp: "Just now" },
            { name: "Digital PKI Signature Applied", status: "done", timestamp: "Just now" },
            { name: "Student Received PDF Document", status: "done", timestamp: "Just now" },
          ]
        : [
            { name: "Complaint Filed via Campus OS", status: "done", timestamp: "Just now" },
            { name: "AI Categorization (HVAC / Air Quality)", status: "done", timestamp: "Just now" },
            { name: "Maintenance Work Order Assigned", status: "done", timestamp: "Just now" },
            { name: "Technician Repairs & Logs Status", status: "done", timestamp: "Just now" },
            { name: "Student Notification Confirmation", status: "done", timestamp: "Just now" },
          ],
      pdfUrl: isBonafide ? "bonafide_certificate_2026.pdf" : undefined,
    };

    setWorkflows((prev) => [newWf, ...prev]);
    setSelectedWf(newWf);
    setIsModalOpen(false);
    toast.success(`Automated Workflow Executed: "${newWf.title}"`, {
      description: "AI verified eligibility and completed end-to-end pipeline.",
    });
  };

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40">
            <Workflow className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Autonomous Workflow Engine</h1>
              <Badge variant="cyan" dot>
                Zero Manual Work
              </Badge>
              <Badge variant="purple" size="sm">
                PKI Signed
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Replaces manual paperwork with AI verification, HOD approvals, automated technician dispatches, and digital PDF delivery.
            </p>
          </div>
        </div>

        <Button
          variant="glow"
          size="sm"
          onClick={() => setIsModalOpen(true)}
          className="rounded-xl px-5 bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Trigger New Workflow</span>
        </Button>
      </div>

      {/* Main 2-Column Visual Pipeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Workflow List (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-1">
            Active Institutional Workflows ({workflows.length})
          </h3>

          <div className="space-y-2.5">
            {workflows.map((wf) => {
              const isSelected = wf.id === selectedWf.id;
              return (
                <div
                  key={wf.id}
                  onClick={() => setSelectedWf(wf)}
                  className={cn(
                    "p-4 rounded-2xl border transition-all cursor-pointer space-y-2 group relative overflow-hidden",
                    isSelected
                      ? "bg-gradient-to-r from-cyan-950/40 via-indigo-950/20 to-slate-900 border-cyan-400 shadow-lg shadow-cyan-500/10"
                      : "bg-white/[0.02] hover:bg-white/[0.06] border-white/10"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                      {wf.type === "bonafide" ? "Bonafide Certificate" : "Complaint Dispatch"}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{wf.timestamp}</span>
                  </div>

                  <h4 className="font-extrabold text-xs text-white group-hover:text-cyan-300 transition-colors">
                    {wf.title}
                  </h4>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/5 pt-2">
                    <span>{wf.studentName} ({wf.rollNo})</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Approved
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Pipeline Visualizer (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <GlassCard className="p-6 border-cyan-500/30 bg-[#070b16]/90 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-extrabold text-white">{selectedWf.title}</h2>
                  <Badge variant="emerald" dot>
                    Completed
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Requested by: <strong className="text-white">{selectedWf.studentName}</strong> ({selectedWf.rollNo})
                </p>
              </div>

              {selectedWf.pdfUrl && (
                <button
                  onClick={() => {
                    toast.success(`Downloaded "${selectedWf.pdfUrl}"`);
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 shrink-0"
                >
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Download Signed PDF</span>
                </button>
              )}
            </div>

            {/* Interactive Step-by-Step Pipeline Visualizer */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" /> Automated Pipeline Execution Nodes
              </h3>

              <div className="relative space-y-4 pl-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-indigo-500 before:to-emerald-500">
                {selectedWf.steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="relative flex items-start gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="absolute -left-6 top-3.5 w-5 h-5 rounded-full bg-cyan-500 border-2 border-[#070b16] flex items-center justify-center text-slate-950 font-bold text-[10px]">
                      {idx + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-extrabold text-xs text-white">{step.name}</p>
                        {step.timestamp && (
                          <span className="text-[10px] text-slate-500 font-mono">{step.timestamp}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Step Verified by AI Engine
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Trigger Workflow Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsModalOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-xl" />
          <div className="relative z-10 w-full max-w-md bg-[#090e1c] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-white">Simulate Automated AI Workflow</h3>
            <p className="text-xs text-slate-400">Choose a workflow type to execute full AI verification pipeline.</p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setNewRequestType("bonafide")}
                className={cn(
                  "p-4 rounded-2xl border text-center font-extrabold text-xs space-y-1",
                  newRequestType === "bonafide"
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-white/5 border-white/10 text-slate-400"
                )}
              >
                <FileCheck className="w-5 h-5 mx-auto text-cyan-400" />
                <span>Bonafide Certificate</span>
              </button>

              <button
                onClick={() => setNewRequestType("complaint")}
                className={cn(
                  "p-4 rounded-2xl border text-center font-extrabold text-xs space-y-1",
                  newRequestType === "complaint"
                    ? "bg-purple-500/20 border-purple-400 text-purple-200"
                    : "bg-white/5 border-white/10 text-slate-400"
                )}
              >
                <Wrench className="w-5 h-5 mx-auto text-purple-400" />
                <span>Maintenance Repair</span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSimulateNewWorkflow}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/20"
              >
                Run AI Pipeline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
