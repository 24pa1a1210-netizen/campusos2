"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { LineChart as LineChartIcon, BarChart2, TrendingUp } from "lucide-react";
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

export function AttendanceAnalyticsCharts() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly" | "department" | "trend">(
    "daily"
  );

  const dailyData = [
    { time: "08:00 AM", present: 3200, late: 120 },
    { time: "09:00 AM", present: 11400, late: 240 },
    { time: "10:00 AM", present: 14200, late: 180 },
    { time: "11:00 AM", present: 14892, late: 152 },
    { time: "12:00 PM", present: 14600, late: 110 },
    { time: "02:00 PM", present: 13900, late: 90 },
  ];

  const weeklyData = [
    { day: "Mon", rate: 95.8, target: 90 },
    { day: "Tue", rate: 96.4, target: 90 },
    { day: "Wed", rate: 97.2, target: 90 },
    { day: "Thu", rate: 96.0, target: 90 },
    { day: "Fri", rate: 94.2, target: 90 },
  ];

  const monthlyData = [
    { month: "Jan", rate: 94.1 },
    { month: "Feb", rate: 95.5 },
    { month: "Mar", rate: 96.8 },
    { month: "Apr", rate: 95.2 },
    { month: "May", rate: 97.4 },
    { month: "Jun", rate: 96.4 },
  ];

  const deptData = [
    { dept: "CS & AI", rate: 97.8 },
    { dept: "Electronics", rate: 95.2 },
    { dept: "Mechanical", rate: 93.8 },
    { dept: "Biotech", rate: 96.1 },
    { dept: "IT & Software", rate: 94.5 },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Attendance Analytics Visualizer</h3>
          <p className="text-[11px] text-slate-400">Multi-period trend analysis</p>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "daily", label: "Daily" },
            { id: "weekly", label: "Weekly" },
            { id: "monthly", label: "Monthly" },
            { id: "department", label: "Department Comparison" },
            { id: "trend", label: "Attendance Trend" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTimeframe(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                timeframe === tab.id
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                  : "bg-white/[0.04] text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full pt-2">
        {timeframe === "daily" && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="areaPresent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area type="monotone" dataKey="present" stroke="#06b6d4" strokeWidth={3} fill="url(#areaPresent)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {(timeframe === "weekly" || timeframe === "trend") && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[80, 100]} />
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

        {timeframe === "monthly" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="rate" fill="#a855f7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {timeframe === "department" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptData}>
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
              <Bar dataKey="rate" fill="#38bdf8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  );
}
