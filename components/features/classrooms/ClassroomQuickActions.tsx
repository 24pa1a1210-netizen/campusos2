"use client";

import React from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DoorOpen, Calendar, UserCheck, FileText, Wrench, Zap } from "lucide-react";
import { toast } from "sonner";

export function ClassroomQuickActions() {
  const handleAction = (title: string) => {
    toast.success(`Classroom Command Executed: ${title}`);
  };

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          <h3 className="font-extrabold text-base text-white">Classroom Quick Actions</h3>
        </div>
        <Badge variant="cyan">Instant Controls</Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <Button
          variant="glow"
          onClick={() => handleAction("Open Room Door & Enable HVAC")}
          leftIcon={<DoorOpen className="w-4 h-4" />}
          className="h-auto py-3 flex-col gap-1 text-xs"
        >
          <span>Open Room</span>
          <span className="text-[10px] font-normal text-slate-900 opacity-80">Unlock Access</span>
        </Button>

        <Button
          variant="secondary"
          onClick={() => handleAction("Schedule Timetable Slot")}
          leftIcon={<Calendar className="w-4 h-4 text-purple-400" />}
          className="h-auto py-3 flex-col gap-1 text-xs"
        >
          <span>Schedule Room</span>
          <span className="text-[10px] font-normal text-slate-400">Book Lecture</span>
        </Button>

        <Link href="/attendance" className="w-full">
          <Button
            variant="outline"
            leftIcon={<UserCheck className="w-4 h-4 text-emerald-400" />}
            className="w-full h-auto py-3 flex-col gap-1 text-xs"
          >
            <span>View Attendance</span>
            <span className="text-[10px] font-normal text-slate-400">CV Camera Feed</span>
          </Button>
        </Link>

        <Link href="/reports" className="w-full">
          <Button
            variant="outline"
            leftIcon={<FileText className="w-4 h-4 text-cyan-400" />}
            className="w-full h-auto py-3 flex-col gap-1 text-xs"
          >
            <span>Generate Report</span>
            <span className="text-[10px] font-normal text-slate-400">NAAC / Utilization</span>
          </Button>
        </Link>

        <Button
          variant="outline"
          onClick={() => handleAction("Maintenance Work Order Dispatched")}
          leftIcon={<Wrench className="w-4 h-4 text-rose-400" />}
          className="h-auto py-3 flex-col gap-1 text-xs"
        >
          <span>Maintenance Request</span>
          <span className="text-[10px] font-normal text-slate-400">Dispatch Tech</span>
        </Button>
      </div>
    </GlassCard>
  );
}
