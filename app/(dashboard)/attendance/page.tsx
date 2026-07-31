"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AttendanceStatCards } from "@/components/features/attendance/AttendanceStatCards";
import { LiveCameraFeed } from "@/components/features/attendance/LiveCameraFeed";
import { LiveRecognitionPanel } from "@/components/features/attendance/LiveRecognitionPanel";
import { AttendanceDataTable } from "@/components/features/attendance/AttendanceDataTable";
import { StudentRegistrationModal } from "@/components/features/attendance/StudentRegistrationModal";
import { AttendanceAnalyticsCharts } from "@/components/features/attendance/AttendanceAnalyticsCharts";
import { StudentProfileSheet } from "@/components/features/attendance/StudentProfileSheet";
import { UnknownPersonPanel } from "@/components/features/attendance/UnknownPersonPanel";
import { AIInsightsPanel } from "@/components/features/attendance/AIInsightsPanel";
import {
  AttendanceSkeleton,
  AttendanceEmptyState,
} from "@/components/features/attendance/AttendanceSkeleton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { attendanceLogs } from "@/lib/mock-data";
import { AttendanceRecord } from "@/types";
import { UserPlus, Bell, Clock, ShieldAlert, Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function AttendancePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [records, setRecords] = useState<AttendanceRecord[]>(attendanceLogs);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<AttendanceRecord | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Notification System Triggers
  const triggerNotification = (type: "completed" | "visitor" | "late" | "failed") => {
    switch (type) {
      case "completed":
        toast.success("✔ Attendance completed for CSE-302 (42 / 45 Verified)");
        break;
      case "visitor":
        toast.warning("⚠️ Unknown visitor detected near North Gate Corridor");
        break;
      case "late":
        toast.info("⏰ Late arrival flagged: Marcus Vance (09:35 AM)");
        break;
      case "failed":
        toast.error("❌ Recognition failed: Low lighting match confidence < 50%");
        break;
    }
  };

  const handleAddRegisteredStudent = (studentData: any) => {
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      studentId: `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: studentData.name,
      rollNo: studentData.rollNo,
      course: studentData.department,
      courseCode: "CSE-101",
      room: "AI Lab 4",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "present",
      confidenceScore: 99.8,
      snapshotUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    };

    setRecords((prev) => [newRecord, ...prev]);
  };

  if (isLoading) {
    return <AttendanceSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-16"
    >
      {/* Module Title & Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AI Vision Attendance Operating Module
            </h1>
            <Badge variant="cyan" dot>
              CV Engine v4.2 Live
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Startup-grade computer vision attendance tracking, facial recognition logs, student biometrics registration, and automated parent alerts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Notification System Action Buttons */}
          <div className="hidden lg:flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10">
            <button
              onClick={() => triggerNotification("completed")}
              className="px-2.5 py-1 text-[10px] font-semibold text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
            >
              Test Complete Alert
            </button>
            <button
              onClick={() => triggerNotification("visitor")}
              className="px-2.5 py-1 text-[10px] font-semibold text-amber-400 hover:bg-amber-500/10 rounded-lg transition-colors"
            >
              Test Visitor Alert
            </button>
            <button
              onClick={() => triggerNotification("failed")}
              className="px-2.5 py-1 text-[10px] font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            >
              Test Failed Alert
            </button>
          </div>

          <Button
            variant="glow"
            size="sm"
            onClick={() => setIsRegisterOpen(true)}
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Register Student
          </Button>
        </div>
      </div>

      {/* 1. Animated Attendance Stat Cards */}
      <AttendanceStatCards />

      {/* 2. Live Camera Feed & 3. Live Recognition Stream Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LiveCameraFeed />
        </div>
        <div>
          <LiveRecognitionStreamPanel />
        </div>
      </div>

      {/* 8. Unknown Person Panel */}
      <UnknownPersonPanel />

      {/* 9. AI Insights Panel */}
      <AIInsightsPanel />

      {/* 6. Attendance Analytics (Recharts Charts) */}
      <AttendanceAnalyticsCharts />

      {/* 4. Professional Attendance Data Table */}
      <AttendanceDataTable
        records={records}
        onSelectStudent={(student) => setSelectedStudent(student)}
      />

      {/* 5. Student Registration Modal Form */}
      <StudentRegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSave={handleAddRegisteredStudent}
      />

      {/* 7. Student Profile Slide-Over Sheet */}
      <StudentProfileSheet
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </motion.div>
  );
}

// Internal wrapper alias for LiveRecognitionPanel
function LiveRecognitionStreamPanel() {
  return <LiveRecognitionPanel />;
}
