"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";

export function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse pb-12">
      {/* Hero Skeleton */}
      <div className="h-36 rounded-2xl bg-white/[0.04] border border-white/10" />

      {/* Quick Stats Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-white/[0.04] border border-white/10" />
        ))}
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="h-80 rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="lg:col-span-2 h-80 rounded-2xl bg-white/[0.04] border border-white/10" />
      </div>

      {/* Secondary Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-72 rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="h-72 rounded-2xl bg-white/[0.04] border border-white/10" />
      </div>
    </div>
  );
}

export function DashboardEmptyState({ onRetry }: { onRetry?: () => void }) {
  return (
    <GlassCard className="p-12 text-center space-y-4 my-8 max-w-md mx-auto">
      <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
        📡
      </div>
      <h3 className="font-bold text-lg text-white">No Telemetry Stream Detected</h3>
      <p className="text-xs text-slate-400">
        The campus sensor node gateway is currently offline or reconnecting.
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors"
        >
          Reconnect Sensors
        </button>
      )}
    </GlassCard>
  );
}
