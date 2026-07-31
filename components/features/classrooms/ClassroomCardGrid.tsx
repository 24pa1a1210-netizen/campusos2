"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Search, Filter, ArrowUpDown, Users, GraduationCap, BookOpen, Clock, Building2 } from "lucide-react";

export type RoomStatus = "active" | "empty" | "alert" | "maintenance" | "offline";

export interface ClassroomItem {
  id: string;
  roomNumber: string;
  building: string;
  floor: string;
  department: string;
  status: RoomStatus;
  studentsPresent: number;
  capacity: number;
  facultyName: string;
  subject: string;
  nextClass: string;
  sessionTime: string;
}

const mockClassrooms: ClassroomItem[] = [
  {
    id: "rm-201",
    roomNumber: "Room 201",
    building: "Academic Block A",
    floor: "2nd Floor",
    department: "Computer Science",
    status: "active",
    studentsPresent: 54,
    capacity: 60,
    facultyName: "Dr. Rao",
    subject: "Operating Systems",
    nextClass: "Database Management Systems (DBMS)",
    sessionTime: "09:00 AM - 10:30 AM",
  },
  {
    id: "rm-202",
    roomNumber: "Room 202",
    building: "Academic Block A",
    floor: "2nd Floor",
    department: "Information Technology",
    status: "active",
    studentsPresent: 48,
    capacity: 50,
    facultyName: "Prof. Ananya",
    subject: "Web Development",
    nextClass: "Cloud Computing",
    sessionTime: "09:00 AM - 10:30 AM",
  },
  {
    id: "rm-305",
    roomNumber: "Room 305",
    building: "Engineering Block B",
    floor: "3rd Floor",
    department: "Electronics & Comm",
    status: "empty",
    studentsPresent: 0,
    capacity: 60,
    facultyName: "Unassigned",
    subject: "No Active Lecture",
    nextClass: "Digital Signal Processing (02:00 PM)",
    sessionTime: "Vacant",
  },
  {
    id: "rm-402",
    roomNumber: "Room 402",
    building: "Science Pavilion",
    floor: "4th Floor",
    department: "Data Science & AI",
    status: "alert",
    studentsPresent: 64,
    capacity: 60,
    facultyName: "Dr. Alistair",
    subject: "Deep Learning Neural Nets",
    nextClass: "Machine Learning Seminar",
    sessionTime: "09:30 AM - 11:00 AM",
  },
  {
    id: "rm-204",
    roomNumber: "Room 204",
    building: "Academic Block A",
    floor: "2nd Floor",
    department: "Mechanical Eng",
    status: "maintenance",
    studentsPresent: 0,
    capacity: 45,
    facultyName: "Maintenance Ops",
    subject: "Projector Calibration",
    nextClass: "Thermodynamics II (Tomorrow)",
    sessionTime: "Servicing Active",
  },
  {
    id: "rm-101",
    roomNumber: "Room 101",
    building: "Main Administration",
    floor: "1st Floor",
    department: "Humanities",
    status: "offline",
    studentsPresent: 0,
    capacity: 40,
    facultyName: "Offline",
    subject: "Sensor Gateway Disconnected",
    nextClass: "Ethics in AI",
    sessionTime: "Offline",
  },
];

interface ClassroomCardGridProps {
  onSelectRoom: (room: ClassroomItem) => void;
}

export function ClassroomCardGrid({ onSelectRoom }: ClassroomCardGridProps) {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState<RoomStatus | "all">("all");
  const [selectedFloor, setSelectedFloor] = useState("all");

  const getStatusBadge = (status: RoomStatus) => {
    switch (status) {
      case "active":
        return <Badge variant="emerald" dot>🟢 ACTIVE</Badge>;
      case "empty":
        return <Badge variant="amber" dot>🟡 EMPTY</Badge>;
      case "alert":
        return <Badge variant="rose" dot>🔴 ALERT</Badge>;
      case "maintenance":
        return <Badge variant="cyan" dot>🔵 MAINTENANCE</Badge>;
      case "offline":
        return <Badge variant="slate" dot font-mono>⚪ OFFLINE</Badge>;
    }
  };

  const filtered = mockClassrooms.filter((rm) => {
    const matchesSearch =
      rm.roomNumber.toLowerCase().includes(search.toLowerCase()) ||
      rm.facultyName.toLowerCase().includes(search.toLowerCase()) ||
      rm.subject.toLowerCase().includes(search.toLowerCase()) ||
      rm.department.toLowerCase().includes(search.toLowerCase());
    const matchesDept = selectedDept === "all" || rm.department === selectedDept;
    const matchesStatus = selectedStatus === "all" || rm.status === selectedStatus;
    const matchesFloor = selectedFloor === "all" || rm.floor === selectedFloor;
    return matchesSearch && matchesDept && matchesStatus && matchesFloor;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filtering Controls */}
      <GlassCard className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by Room Number, Faculty, Subject, Dept..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">🟢 Active</option>
              <option value="empty">🟡 Empty</option>
              <option value="alert">🔴 Alert</option>
              <option value="maintenance">🔵 Maintenance</option>
              <option value="offline">⚪ Offline</option>
            </select>

            {/* Department Filter */}
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Data Science & AI">Data Science & AI</option>
              <option value="Electronics & Comm">Electronics & Comm</option>
              <option value="Mechanical Eng">Mechanical Eng</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Classroom Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((room) => {
          const occupancyRate = Math.round((room.studentsPresent / room.capacity) * 100);

          return (
            <motion.div key={room.id} whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
              <GlassCard
                glow={room.status === "alert" ? "red" : room.status === "active" ? "cyan" : "none"}
                onClick={() => onSelectRoom(room)}
                className="p-5 space-y-4 cursor-pointer hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                {/* Header: Room Number & Status */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {room.building} • {room.floor}
                    </span>
                    <h3 className="font-extrabold text-xl text-white tracking-tight">
                      {room.roomNumber}
                    </h3>
                  </div>
                  {getStatusBadge(room.status)}
                </div>

                {/* Subject & Faculty */}
                <div className="space-y-1 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="truncate">{room.subject}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                    <span>Faculty: <strong className="text-slate-200">{room.facultyName}</strong></span>
                  </p>
                </div>

                {/* Live Occupancy Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 font-semibold flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-cyan-400" /> Occupancy
                    </span>
                    <span
                      className={`font-mono font-extrabold ${
                        occupancyRate > 100
                          ? "text-rose-400"
                          : occupancyRate > 80
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {room.studentsPresent} / {room.capacity} ({occupancyRate}%)
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        occupancyRate > 100
                          ? "bg-rose-500"
                          : occupancyRate > 80
                          ? "bg-emerald-400"
                          : "bg-amber-400"
                      }`}
                      style={{ width: `${Math.min(100, occupancyRate)}%` }}
                    />
                  </div>
                </div>

                {/* Footer Info */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Next: {room.nextClass}</span>
                  <span className="text-cyan-400 font-semibold">Inspect Telemetry →</span>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
