"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { campusAnalyticsData, studentsList } from "@/lib/mock-data";
import {
  LineChart as LineChartIcon,
  Download,
  Filter,
  Sparkles,
  TrendingDown,
  AlertTriangle,
  FileSpreadsheet,
} from "lucide-react";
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
  Legend,
} from "recharts";
import { toast } from "sonner";

export default function AnalyticsPage() {
  const atRiskStudents = studentsList.filter((s) => s.riskLevel === "high");

  const handleExportBI = () => {
    toast.success("BI Dataset Exported to CSV / Excel Format");
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Institutional Predictive Analytics
            </h1>
            <Badge variant="purple" dot>
              AI Predictive Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Deep machine-learning correlation models across student academic performance, attendance drop rates, and campus utility expenditure.
          </p>
        </div>

        <Button
          variant="glow"
          size="sm"
          onClick={handleExportBI}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Export Full BI Report (.CSV)
        </Button>
      </div>

      {/* AI Drop-Out Risk Model Banner */}
      <GlassCard glow="purple" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-base text-white">
              AI Student Retention & Drop-Out Risk Predictor
            </h3>
          </div>
          <Badge variant="rose">1 High-Risk Cohort Flagged</Badge>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Our machine-learning model analyzed attendance shifts over the last 30 days alongside assignment submission timing to flag students with a &gt;75% likelihood of midterm academic failure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {atRiskStudents.map((stu) => (
            <div
              key={stu.id}
              className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={stu.avatar}
                  alt={stu.name}
                  className="w-10 h-10 rounded-full object-cover border border-rose-400"
                />
                <div>
                  <p className="font-bold text-xs text-white">{stu.name}</p>
                  <p className="text-[10px] text-slate-400">
                    {stu.rollNo} • {stu.department}
                  </p>
                  <div className="flex gap-1 mt-1">
                    {stu.flaggedFactors.map((f, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-lg font-extrabold text-rose-400">{stu.riskScore}% Risk</p>
                <Button size="sm" variant="danger" className="mt-1 text-[10px] px-2.5 py-1">
                  Schedule Counseling
                </Button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Recharts Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Comparison Chart */}
        <GlassCard className="space-y-4">
          <div>
            <h3 className="font-bold text-base text-white">Department Performance & Attendance</h3>
            <p className="text-[11px] text-slate-400">Attendance % vs Average GPA by Department</p>
          </div>

          <div className="h-64 w-full">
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
                <Bar dataKey="attendance" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Hourly Campus Occupancy & Power Demand Chart */}
        <GlassCard className="space-y-4">
          <div>
            <h3 className="font-bold text-base text-white">Hourly Campus Demand Curve</h3>
            <p className="text-[11px] text-slate-400">Student Count vs Power Draw (kW)</p>
          </div>

          <div className="h-64 w-full">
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
                <Line type="monotone" dataKey="energyKw" stroke="#a855f7" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
