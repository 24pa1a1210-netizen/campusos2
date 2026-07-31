"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";

export function AttendanceSkeleton() {
  return (
    <div className="space-y-8 animate-pulse pb-12">
      {/* Stat Cards Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-white/[0.04] border border-white/10" />
        ))}
      </div>

      {/* Main Stream Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="h-96 rounded-2xl bg-white/[0.04] border border-white/10" />
      </div>

      {/* Table Skeleton */}
      <div className="h-80 rounded-2xl bg-white/[0.04] border border-white/10" />
    </div>
  );
}

export function AttendanceEmptyState({ onReset }: { onReset?: () => void }) {
  return (
    <GlassCard className="p-12 text-center space-y-4 max-w-md mx-auto my-8">
      <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
        📹
      </div>
      <h3 className="font-bold text-lg text-white">No CV Recognition Streams Found</h3>
      <p className="text-xs text-slate-400">
        All camera feeds are currently idle or transitioning schedules.
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors"
        >
          Reset Stream Filters
        </button>
      )}
    </GlassCard>
  );
}
