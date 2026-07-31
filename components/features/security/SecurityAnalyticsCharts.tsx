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

export function SecurityAnalyticsCharts() {
  const [tab, setTab] = useState<"daily" | "weekly" | "visitors" | "risk" | "restricted">("daily");

  const dailyAlerts = [
    { hour: "06:00 AM", alerts: 1 },
    { hour: "09:00 AM", alerts: 4 },
    { hour: "12:00 PM", alerts: 2 },
    { hour: "03:00 PM", alerts: 5 },
    { hour: "06:00 PM", alerts: 3 },
    { hour: "09:00 PM", alerts: 6 },
  ];

  const weeklyIncidents = [
    { day: "Mon", incidents: 8 },
    { day: "Tue", incidents: 5 },
    { day: "Wed", incidents: 3 },
    { day: "Thu", incidents: 7 },
    { day: "Fri", incidents: 4 },
    { day: "Sat", incidents: 2 },
  ];

  const visitorStats = [
    { day: "Mon", visitors: 42 },
    { day: "Tue", visitors: 58 },
    { day: "Wed", visitors: 64 },
    { day: "Thu", visitors: 52 },
    { day: "Fri", visitors: 48 },
  ];

  const buildingRisk = [
    { building: "Block A", risk: 15 },
    { building: "Block B", risk: 25 },
    { building: "Block C", risk: 48 },
    { building: "Library", risk: 10 },
    { building: "North Gate", risk: 78 },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Security & Threat Analytics</h3>
          <p className="text-[11px] text-slate-400">Recharts security incident analytics</p>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "daily", label: "Daily Alerts" },
            { id: "weekly", label: "Weekly Incidents" },
            { id: "visitors", label: "Visitor Stats" },
            { id: "risk", label: "Building Risk" },
            { id: "restricted", label: "Restricted Access" },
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
        {tab === "daily" && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailyAlerts}>
              <defs>
                <linearGradient id="areaAlerts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Area type="monotone" dataKey="alerts" stroke="#f43f5e" strokeWidth={3} fill="url(#areaAlerts)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {(tab === "weekly" || tab === "restricted") && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyIncidents}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Line type="monotone" dataKey="incidents" stroke="#a855f7" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        )}

        {tab === "visitors" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={visitorStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="visitors" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {tab === "risk" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={buildingRisk}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="building" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090d16",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="risk" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  );
}
