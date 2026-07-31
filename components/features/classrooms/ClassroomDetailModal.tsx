"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ClassroomItem } from "./ClassroomCardGrid";
import {
  X,
  Building2,
  Users,
  GraduationCap,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Monitor,
  Video,
  Wind,
  Mic,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

interface ClassroomDetailModalProps {
  room: ClassroomItem | null;
  onClose: () => void;
}

export function ClassroomDetailModal({ room, onClose }: ClassroomDetailModalProps) {
  if (!room) return null;

  const occupancyRate = Math.round((room.studentsPresent / room.capacity) * 100);

  const todaySchedule = [
    { time: "09:00 - 10:30 AM", subject: room.subject, faculty: room.facultyName, status: "Active Now" },
    { time: "11:00 - 12:30 PM", subject: room.nextClass, faculty: "Dr. Maria Gonzales", status: "Upcoming" },
    { time: "02:00 - 03:30 PM", subject: "Lab Seminar / Discussion", faculty: "Prof. Kenneth", status: "Upcoming" },
  ];

  const equipmentStatus = [
    { name: "4K CV Camera Node #04", status: "Optimal (60 FPS)", ok: true, icon: <Video className="w-4 h-4 text-cyan-400" /> },
    { name: "Laser Smart Projector", status: room.status === "maintenance" ? "Maintenance Required" : "Operational", ok: room.status !== "maintenance", icon: <Monitor className="w-4 h-4 text-purple-400" /> },
    { name: "HVAC Air Purge System", status: "Eco Cycle Active (780 ppm)", ok: true, icon: <Wind className="w-4 h-4 text-emerald-400" /> },
    { name: "Acoustic Mic Array", status: "Connected (48 dB)", ok: true, icon: <Mic className="w-4 h-4 text-blue-400" /> },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#090d16] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 p-6 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">
                  {room.roomNumber} Telemetry Breakdown
                </h3>
                <p className="text-xs text-slate-400">
                  {room.building} • {room.floor} • {room.department}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Top Occupancy Gauge & Live Session Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Animated Occupancy Radial Gauge */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Live Occupancy Gauge
              </span>
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={occupancyRate > 100 ? "text-rose-400" : "text-cyan-400"}
                    strokeDasharray={`${Math.min(100, occupancyRate)}, 100`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute font-mono font-extrabold text-sm text-white">
                  {occupancyRate}%
                </span>
              </div>
              <p className="text-xs text-slate-300">
                <strong className="text-white">{room.studentsPresent}</strong> / {room.capacity} Seats
              </p>
            </div>

            {/* Current Active Session Info */}
            <div className="md:col-span-2 p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <Badge variant="cyan" dot>
                  Active Session
                </Badge>
                <span className="text-xs font-mono text-cyan-300">{room.sessionTime}</span>
              </div>
              <div>
                <h4 className="font-extrabold text-base text-white">{room.subject}</h4>
                <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span>Faculty: <strong className="text-white">{room.facultyName}</strong></span>
                </p>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-white/10 pt-2 text-slate-400">
                <span>Next Class: <strong className="text-slate-200">{room.nextClass}</strong></span>
              </div>
            </div>
          </div>

          {/* Today's Schedule Timeline */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Today's Classroom Schedule
            </p>
            <div className="space-y-2 text-xs">
              {todaySchedule.map((slot, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <p className="font-bold text-white">{slot.subject}</p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {slot.time} • Faculty: {slot.faculty}
                      </p>
                    </div>
                  </div>
                  <Badge variant={slot.status === "Active Now" ? "cyan" : "slate"}>
                    {slot.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Status Grid */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Smart Equipment Health Index
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {equipmentStatus.map((eq) => (
                <div
                  key={eq.name}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    {eq.icon}
                    <div>
                      <p className="font-semibold text-white">{eq.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{eq.status}</p>
                    </div>
                  </div>
                  <Badge variant={eq.ok ? "emerald" : "rose"}>
                    {eq.ok ? "OK" : "CHECK"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Footer */}
          <div className="flex flex-wrap items-center justify-end gap-2 pt-4 border-t border-white/10">
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.success(`Maintenance Service Ticket Dispatched for ${room.roomNumber}`)}
            >
              Request Maintenance
            </Button>
            <Button
              size="sm"
              variant="glow"
              onClick={() => toast.success(`Viewing live attendance verification for ${room.roomNumber}`)}
            >
              View Live Attendance
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
