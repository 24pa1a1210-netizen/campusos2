"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Users, GraduationCap, UserCheck, Car, BookOpen, FlaskConical, Radio } from "lucide-react";

export function LiveCampusStatus() {
  const statusItems = [
    {
      title: "Students Present",
      value: "14,892",
      subtext: "96.4% Attendance",
      badge: "Normal",
      badgeVariant: "emerald" as const,
      icon: <Users className="w-4 h-4 text-cyan-400" />,
    },
    {
      title: "Faculty Present",
      value: "412 / 450",
      subtext: "91.5% On Duty",
      badge: "Normal",
      badgeVariant: "emerald" as const,
      icon: <GraduationCap className="w-4 h-4 text-purple-400" />,
    },
    {
      title: "Active Visitors",
      value: "48 Passes",
      subtext: "RFID Tracked",
      badge: "Verified",
      badgeVariant: "cyan" as const,
      icon: <UserCheck className="w-4 h-4 text-blue-400" />,
    },
    {
      title: "Parking Status",
      value: "1,240 / 1,500",
      subtext: "82% Capacity",
      badge: "Busy",
      badgeVariant: "amber" as const,
      icon: <Car className="w-4 h-4 text-amber-400" />,
    },
    {
      title: "Library Occupancy",
      value: "610 / 800",
      subtext: "76% Seated",
      badge: "Optimal",
      badgeVariant: "emerald" as const,
      icon: <BookOpen className="w-4 h-4 text-teal-400" />,
    },
    {
      title: "Labs Running",
      value: "18 / 20 Labs",
      subtext: "Sensory Nominal",
      badge: "Active",
      badgeVariant: "purple" as const,
      icon: <FlaskConical className="w-4 h-4 text-rose-400" />,
    },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <h3 className="font-extrabold text-base text-white">Live Campus Status Telemetry</h3>
        </div>
        <Badge variant="cyan" dot>
          Real-Time Sensors
        </Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statusItems.map((item) => (
          <div
            key={item.title}
            className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              {item.icon}
              <Badge variant={item.badgeVariant} size="sm">
                {item.badge}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium truncate">{item.title}</p>
              <p className="text-lg font-extrabold text-white tracking-tight mt-0.5">{item.value}</p>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">{item.subtext}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
