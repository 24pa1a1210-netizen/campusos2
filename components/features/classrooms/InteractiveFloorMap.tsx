"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Layers, MapPin, Building2, Users } from "lucide-react";
import { ClassroomItem, RoomStatus } from "./ClassroomCardGrid";

interface InteractiveFloorMapProps {
  onSelectRoom: (room: ClassroomItem) => void;
}

export function InteractiveFloorMap({ onSelectRoom }: InteractiveFloorMapProps) {
  const [selectedFloor, setSelectedFloor] = useState<string>("Floor 2");

  const floorLayouts: Record<string, ClassroomItem[]> = {
    "Floor 1": [
      {
        id: "rm-101",
        roomNumber: "Room 101 (Auditorium)",
        building: "Academic Block A",
        floor: "Floor 1",
        department: "Humanities",
        status: "active",
        studentsPresent: 382,
        capacity: 450,
        facultyName: "Dr. Eleanor Vance",
        subject: "University Senate & Orientation",
        nextClass: "Guest Lecture Series",
        sessionTime: "09:00 AM - 11:30 AM",
      },
      {
        id: "rm-102",
        roomNumber: "Room 102 (Seminar)",
        building: "Academic Block A",
        floor: "Floor 1",
        department: "Computer Science",
        status: "empty",
        studentsPresent: 0,
        capacity: 50,
        facultyName: "Unassigned",
        subject: "Vacant",
        nextClass: "AI Ethics (02:00 PM)",
        sessionTime: "Vacant",
      },
    ],
    "Floor 2": [
      {
        id: "rm-201",
        roomNumber: "Room 201",
        building: "Academic Block A",
        floor: "Floor 2",
        department: "Computer Science",
        status: "active",
        studentsPresent: 54,
        capacity: 60,
        facultyName: "Dr. Rao",
        subject: "Operating Systems",
        nextClass: "DBMS",
        sessionTime: "09:00 AM - 10:30 AM",
      },
      {
        id: "rm-202",
        roomNumber: "Room 202",
        building: "Academic Block A",
        floor: "Floor 2",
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
        id: "rm-204",
        roomNumber: "Room 204",
        building: "Academic Block A",
        floor: "Floor 2",
        department: "Mechanical Eng",
        status: "maintenance",
        studentsPresent: 0,
        capacity: 45,
        facultyName: "Maintenance Ops",
        subject: "Projector Servicing",
        nextClass: "Thermodynamics II",
        sessionTime: "Servicing",
      },
    ],
    "Floor 3": [
      {
        id: "rm-305",
        roomNumber: "Room 305",
        building: "Engineering Block B",
        floor: "Floor 3",
        department: "Electronics & Comm",
        status: "empty",
        studentsPresent: 0,
        capacity: 60,
        facultyName: "Unassigned",
        subject: "Vacant",
        nextClass: "Digital Signal Processing",
        sessionTime: "Vacant",
      },
    ],
    "Floor 4": [
      {
        id: "rm-402",
        roomNumber: "Room 402",
        building: "Science Pavilion",
        floor: "Floor 4",
        department: "Data Science & AI",
        status: "alert",
        studentsPresent: 64,
        capacity: 60,
        facultyName: "Dr. Alistair",
        subject: "Deep Learning Neural Nets",
        nextClass: "Machine Learning Seminar",
        sessionTime: "09:30 AM - 11:00 AM",
      },
    ],
  };

  const getStatusBorder = (status: RoomStatus) => {
    switch (status) {
      case "active":
        return "border-emerald-500/50 bg-emerald-950/20 text-emerald-300";
      case "empty":
        return "border-amber-500/50 bg-amber-950/20 text-amber-300";
      case "alert":
        return "border-rose-500/50 bg-rose-950/30 text-rose-300 animate-pulse";
      case "maintenance":
        return "border-cyan-500/50 bg-cyan-950/20 text-cyan-300";
      case "offline":
        return "border-slate-700 bg-slate-900/50 text-slate-400";
    }
  };

  return (
    <GlassCard glow="cyan" className="p-6 space-y-4">
      {/* Header & Floor Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Interactive Campus Floor Map</h3>
            <p className="text-[11px] text-slate-400">Click any classroom block to inspect telemetry</p>
          </div>
        </div>

        {/* Floor Tabs */}
        <div className="flex items-center gap-2">
          {["Floor 1", "Floor 2", "Floor 3", "Floor 4"].map((fl) => (
            <button
              key={fl}
              onClick={() => setSelectedFloor(fl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedFloor === fl
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                  : "bg-white/[0.04] text-slate-400 hover:text-white"
              }`}
            >
              {fl}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Architectural Floor Plan Grid */}
      <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-[#070b14] border border-white/10 relative overflow-hidden space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-3">
          <span>ARCHITECTURAL SCHEMATIC: {selectedFloor.toUpperCase()} BLOCK A</span>
          <Badge variant="cyan" dot>
            Sensors Active
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {floorLayouts[selectedFloor]?.map((room) => (
            <motion.div
              key={room.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => onSelectRoom(room)}
              className={`p-4 rounded-xl border backdrop-blur-md cursor-pointer transition-all space-y-3 shadow-lg ${getStatusBorder(
                room.status
              )}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-white">{room.roomNumber}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
                  {room.status}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <p className="font-bold truncate text-slate-100">{room.subject}</p>
                <p className="text-[11px] text-slate-400">Faculty: {room.facultyName}</p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono pt-1 border-t border-white/10">
                <span>Occupancy:</span>
                <strong className="text-white">
                  {room.studentsPresent} / {room.capacity}
                </strong>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
