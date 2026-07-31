"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ClassroomStatSummary } from "@/components/features/classrooms/ClassroomStatSummary";
import { ClassroomCardGrid, ClassroomItem } from "@/components/features/classrooms/ClassroomCardGrid";
import { InteractiveFloorMap } from "@/components/features/classrooms/InteractiveFloorMap";
import { ClassroomDetailModal } from "@/components/features/classrooms/ClassroomDetailModal";
import { ClassroomAIRecommendations } from "@/components/features/classrooms/ClassroomAIRecommendations";
import { ClassroomUtilizationAnalytics } from "@/components/features/classrooms/ClassroomUtilizationAnalytics";
import { FacultyScheduleRoster } from "@/components/features/classrooms/FacultyScheduleRoster";
import { ClassroomQuickActions } from "@/components/features/classrooms/ClassroomQuickActions";
import { ClassroomActivityTimeline } from "@/components/features/classrooms/ClassroomActivityTimeline";
import {
  ClassroomSkeleton,
  ClassroomEmptyState,
} from "@/components/features/classrooms/ClassroomSkeleton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Building2, Sparkles, Zap, Layers } from "lucide-react";

export default function ClassroomsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<ClassroomItem | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <ClassroomSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-16"
    >
      {/* Module Title & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Classroom Intelligence Operating Module
            </h1>
            <Badge variant="emerald" dot>
              42 Rooms Monitored
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time classroom occupancy gauges, IoT environmental telemetry, smart equipment health, and autonomous AI timetable optimization.
          </p>
        </div>
      </div>

      {/* 1. Summary Statistics Cards */}
      <ClassroomStatSummary />

      {/* 9. Quick Actions Panel */}
      <ClassroomQuickActions />

      {/* 3. Interactive Campus Floor Map */}
      <InteractiveFloorMap onSelectRoom={(room) => setSelectedRoom(room)} />

      {/* 2. Classroom Cards Grid with Search, Filters, and Sorting */}
      <ClassroomCardGrid onSelectRoom={(room) => setSelectedRoom(room)} />

      {/* 5. AI Recommendations Panel */}
      <ClassroomAIRecommendations />

      {/* 6. Utilization Analytics Charts (Recharts) */}
      <ClassroomUtilizationAnalytics />

      {/* 7. Faculty Schedule Roster & 8. Activity Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FacultyScheduleRoster />
        <ClassroomActivityTimeline />
      </div>

      {/* 4. Classroom Details Modal Drawer */}
      <ClassroomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </motion.div>
  );
}
