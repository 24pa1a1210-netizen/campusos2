"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AttendanceRecord } from "@/types";
import { X, CheckCircle2, User, BookOpen, Clock, Calendar, ShieldCheck } from "lucide-react";

interface StudentProfileSheetProps {
  student: AttendanceRecord | null;
  onClose: () => void;
}

export function StudentProfileSheet({ student, onClose }: StudentProfileSheetProps) {
  if (!student) return null;

  const subjects = [
    { name: "Neural Networks & Deep Learning (CS-701)", rate: 98.4, status: "Optimal" },
    { name: "Database Systems & Architecture (CS-302)", rate: 96.0, status: "Optimal" },
    { name: "Computer Vision & Pattern Rec (CS-408)", rate: 94.2, status: "Optimal" },
    { name: "Operating Systems & Kernels (CS-201)", rate: 99.0, status: "Optimal" },
  ];

  const recognitionHistory = [
    { date: "Today", time: student.timestamp, room: student.room, status: student.status },
    { date: "Yesterday", time: "09:02 AM", room: "AI Lab 4", status: "present" },
    { date: "2026-07-29", time: "09:05 AM", room: "Hall 302", status: "present" },
    { date: "2026-07-28", time: "09:12 AM", room: "Hall 302", status: "late" },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Drawer Container */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-[#090d16] border-l border-white/10 shadow-2xl h-full flex flex-col z-10 p-6 space-y-6 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="font-extrabold text-base text-white">Student Profile & CV History</h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Card Header */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4">
            <img
              src={
                student.snapshotUrl ||
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              }
              alt={student.studentName}
              className="w-16 h-16 rounded-2xl object-cover border border-cyan-500/40"
            />
            <div>
              <h4 className="font-extrabold text-lg text-white">{student.studentName}</h4>
              <p className="text-xs text-cyan-400 font-mono">Roll: {student.rollNo}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{student.course}</p>
              <Badge variant={student.status === "present" ? "emerald" : "amber"} size="sm" className="mt-1">
                Today: {student.status.toUpperCase()}
              </Badge>
            </div>
          </div>

          {/* Overall Attendance Progress */}
          <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">Overall Attendance Percentage</span>
              <span className="text-cyan-400 font-bold font-mono text-base">98.5%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full w-[98.5%]" />
            </div>
          </div>

          {/* Subjects Breakdown */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Subject Attendance Breakdown
            </p>
            <div className="space-y-2 text-xs">
              {subjects.map((sub) => (
                <div
                  key={sub.name}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-white truncate max-w-[220px]">{sub.name}</p>
                    <p className="text-[10px] text-emerald-400 font-mono">{sub.status}</p>
                  </div>
                  <span className="font-mono font-bold text-cyan-300">{sub.rate}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recognition History Timeline */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Recognition History Logs
            </p>
            <div className="space-y-2 text-xs">
              {recognitionHistory.map((hist, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <div>
                      <p className="font-semibold text-white">{hist.room}</p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {hist.date} • {hist.time}
                      </p>
                    </div>
                  </div>
                  <Badge variant={hist.status === "present" ? "emerald" : "amber"}>
                    {hist.status.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <Button variant="outline" className="w-full" onClick={onClose}>
            Close Profile
          </Button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
