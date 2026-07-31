"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

export function ClassroomUtilizationAnalytics() {
  const [tab, setTab] = useState<"daily" | "weekly" | "department" | "occupancy" | "peak">("daily");

  const dailyUsage = [
    { hour: "08:00 AM", roomsUsed: 12 },
    { hour: "09:00 AM", roomsUsed: 38 },
    { hour: "10:00 AM", roomsUsed: 42 },
    { hour: "11:00 AM", roomsUsed: 40 },
    { hour: "12:00 PM", roomsUsed: 28 },
    { hour: "02:00 PM", roomsUsed: 36 },
    { hour: "04:00 PM", roomsUsed: 18 },
  ];

  const weeklyUsage = [
    { day: "Mon", rate: 92 },
    { day: "Tue", rate: 95 },
    { day: "Wed", rate: 96 },
    { day: "Thu", rate: 94 },
    { day: "Fri", rate: 82 },
  ];

  const deptUsage = [
    { dept: "CS & AI", utilization: 96 },
    { dept: "IT & Software", utilization: 92 },
    { dept: "ECE", utilization: 88 },
    { dept: "Mech Eng", utilization: 85 },
    { dept: "Biotech", utilization: 90 },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Classroom Utilization & Peak Hours</h3>
          <p className="text-[11px] text-slate-400">Recharts utilization telemetry</p>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "daily", label: "Daily Usage" },
            { id: "weekly", label: "Weekly Usage" },
            { id: "department", label: "Dept Utilization" },
            { id: "occupancy", label: "Avg Occupancy" },
            { id: "peak", label: "Peak Hours" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                tab === t.id
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                  : "bg-white/[0.04] text-slate-400 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full pt-2">
        {(tab === "daily" || tab === "peak") && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyUsage}>
              <defs>
                <linearGradient id="areaRooms" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 50]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Area type="monotone" dataKey="roomsUsed" stroke="#06b6d4" strokeWidth={3} fill="url(#areaRooms)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {(tab === "weekly" || tab === "occupancy") && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[70, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {tab === "department" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="dept" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[70, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="utilization" fill="#a855f7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  );
}
