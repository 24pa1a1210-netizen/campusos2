"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Bus, Navigation, Clock, ShieldCheck } from "lucide-react";

export default function TransportPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Campus Fleet GPS & Transit Telemetry
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time GPS tracking of electric campus shuttles, passenger density estimates, and route optimization.
          </p>
        </div>
        <Badge variant="emerald" dot font-mono>12 Shuttles On Route</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard glow="cyan" className="space-y-3">
          <div className="flex justify-between">
            <h3 className="font-bold text-white">Shuttle #04 - Express Loop</h3>
            <Badge variant="cyan">On Schedule (ETA 3 mins)</Badge>
          </div>
          <p className="text-xs text-slate-300">Route: <strong className="text-white">North Dorms → Science Quad → Main Library</strong></p>
          <p className="text-xs text-slate-400">Passenger Occupancy: 28 / 32 Seats</p>
        </GlassCard>

        <GlassCard glow="purple" className="space-y-3">
          <div className="flex justify-between">
            <h3 className="font-bold text-white">Shuttle #08 - Perimeter Connector</h3>
            <Badge variant="emerald">EV Battery 84%</Badge>
          </div>
          <p className="text-xs text-slate-300">Route: <strong className="text-white">East Station → Metro Transit Hub</strong></p>
          <p className="text-xs text-slate-400">Passenger Occupancy: 14 / 32 Seats</p>
        </GlassCard>
      </div>
    </div>
  );
}
