"use client";

import React from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { useAppStore } from "@/store/use-app-store";
import { ShieldAlert, AlertTriangle, Info, CheckCircle2, ArrowRight } from "lucide-react";
import { AlertSeverity } from "@/types";

export function RecentAlertsCard() {
  const { alerts } = useAppStore();

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case "critical":
        return <Badge variant="rose">CRITICAL</Badge>;
      case "warning":
        return <Badge variant="amber">WARNING</Badge>;
      case "info":
        return <Badge variant="cyan">INFO</Badge>;
      case "success":
        return <Badge variant="emerald">RESOLVED</Badge>;
    }
  };

  return (
    <GlassCard className="p-6 space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Recent Security & System Alerts</h3>
            <p className="text-[11px] text-slate-400">Live Incident Telemetry Stream</p>
          </div>
        </div>
        <Link href="/security">
          <span className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
            View Matrix <ArrowRight className="w-3 h-3" />
          </span>
        </Link>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {alerts.slice(0, 4).map((alert) => (
          <div
            key={alert.id}
            className={`p-3.5 rounded-xl border transition-all space-y-2 ${
              alert.severity === "critical"
                ? "bg-rose-500/10 border-rose-500/30 glow-red"
                : "bg-white/[0.03] border-white/10 hover:border-cyan-500/30"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-bold text-xs text-white">{alert.title}</span>
              {getSeverityBadge(alert.severity)}
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{alert.description}</p>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1">
              <span>📍 {alert.location}</span>
              <span>🕒 {alert.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
