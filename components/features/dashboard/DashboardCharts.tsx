"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { campusAnalyticsData } from "@/lib/mock-data";
import { LineChart as LineChartIcon, BarChart3, TrendingUp, Layers } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function DashboardCharts() {
  const [activeTab, setActiveTab] = useState<"attendance" | "classroom" | "department" | "hourly">(
    "attendance"
  );

  const classroomUtilizationData = [
    { name: "Auditorium A", capacity: 450, occupied: 382, rate: 85 },
    { name: "Hall B201", capacity: 120, occupied: 114, rate: 95 },
    { name: "Quantum Lab", capacity: 35, occupied: 28, rate: 80 },
    { name: "Seminar 4", capacity: 50, occupied: 42, rate: 84 },
    { name: "Mech Lab B", capacity: 60, occupied: 52, rate: 86 },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      {/* Header & Tab Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Recharts Visual Analytics</h3>
          <p className="text-[11px] text-slate-400">Institutional metrics visualizer</p>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "attendance", label: "Attendance Trend" },
            { id: "classroom", label: "Classroom Utilization" },
            { id: "department", label: "Dept Attendance" },
            { id: "hourly", label: "Hourly Campus Activity" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold"
                  : "bg-white/[0.04] text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Render Container */}
      <div className="h-72 w-full pt-2">
        {activeTab === "attendance" && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={campusAnalyticsData.attendanceTrend}>
              <defs>
                <linearGradient id="areaActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="areaPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[85, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#06b6d4"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#areaActual)"
              />
              <Area
                type="monotone"
                dataKey="aiPredicted"
                stroke="#a855f7"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#areaPredicted)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === "classroom" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classroomUtilizationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="occupied" fill="#a855f7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="capacity" fill="#1e293b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === "department" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={campusAnalyticsData.departmentComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="dept" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="attendance" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === "hourly" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={campusAnalyticsData.hourlyOccupancy}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Line type="monotone" dataKey="students" stroke="#38bdf8" strokeWidth={3} />
              <Line type="monotone" dataKey="energyKw" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  );
}
