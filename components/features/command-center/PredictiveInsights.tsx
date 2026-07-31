"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { predictiveInsightsData } from "./command-center-mock-data";
import { Brain, TrendingUp, Car, Zap, Calendar, BookOpen, FlaskConical } from "lucide-react";

export function PredictiveInsights() {
  const insights = [
    {
      title: "Tomorrow's Attendance",
      value: predictiveInsightsData.tomorrowAttendance.value,
      sub: predictiveInsightsData.tomorrowAttendance.change,
      conf: predictiveInsightsData.tomorrowAttendance.confidence,
      icon: TrendingUp,
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    },
    {
      title: "Expected Parking Demand",
      value: predictiveInsightsData.expectedParkingDemand.value,
      sub: predictiveInsightsData.expectedParkingDemand.status,
      conf: predictiveInsightsData.expectedParkingDemand.confidence,
      icon: Car,
      color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    },
    {
      title: "Expected Energy Usage",
      value: predictiveInsightsData.expectedEnergyUsage.value,
      sub: predictiveInsightsData.expectedEnergyUsage.savings,
      conf: predictiveInsightsData.expectedEnergyUsage.confidence,
      icon: Zap,
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    },
    {
      title: "Classroom Demand",
      value: predictiveInsightsData.classroomDemand.value,
      sub: predictiveInsightsData.classroomDemand.peakTime,
      conf: predictiveInsightsData.classroomDemand.confidence,
      icon: Calendar,
      color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    },
    {
      title: "Library Rush Hours",
      value: predictiveInsightsData.libraryRushHours.value,
      sub: predictiveInsightsData.libraryRushHours.peakCapacity,
      conf: predictiveInsightsData.libraryRushHours.confidence,
      icon: BookOpen,
      color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    },
    {
      title: "Lab Occupancy",
      value: predictiveInsightsData.labOccupancy.value,
      sub: predictiveInsightsData.labOccupancy.topLab,
      conf: predictiveInsightsData.labOccupancy.confidence,
      icon: FlaskConical,
      color: "text-teal-400 border-teal-500/30 bg-teal-500/10",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-400" /> Predictive AI Campus Intelligence
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">Neural Model Forecasts</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {insights.map((item, i) => {
          const IconComp = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="p-3.5 rounded-2xl bg-[#080d1a]/90 border border-white/10 hover:border-purple-500/40 transition-all space-y-2 shadow-lg backdrop-blur-md group"
            >
              <div className="flex items-center justify-between">
                <div className={`p-1.5 rounded-xl border ${item.color}`}>
                  <IconComp className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono">
                  {item.conf}% Conf
                </span>
              </div>

              <div>
                <p className="text-[10px] text-slate-400 font-semibold truncate">{item.title}</p>
                <p className="text-sm font-extrabold text-white line-clamp-1 leading-snug">
                  {item.value}
                </p>
              </div>

              <p className="text-[10px] text-cyan-300 font-mono truncate border-t border-white/5 pt-1">
                {item.sub}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
