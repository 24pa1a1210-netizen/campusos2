"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Car, Zap, ShieldCheck } from "lucide-react";

export default function ParkingPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Smart Campus Parking & EV Charging Fleet
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            License plate recognition (ANPR), space occupancy sensors, and EV charging station telemetry.
          </p>
        </div>
        <Badge variant="cyan">1,240 / 1,500 Spots Occupied</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard glow="cyan" className="space-y-2">
          <p className="text-xs text-slate-400">North Multi-Level Lot A</p>
          <p className="text-2xl font-bold text-white">480 / 500 Spots</p>
          <Badge variant="amber">96% Full</Badge>
        </GlassCard>
        <GlassCard glow="emerald" className="space-y-2">
          <p className="text-xs text-slate-400">Faculty & Staff Reserved Lot B</p>
          <p className="text-2xl font-bold text-white">310 / 400 Spots</p>
          <Badge variant="emerald">77% Full</Badge>
        </GlassCard>
        <GlassCard glow="purple" className="space-y-2">
          <p className="text-xs text-slate-400">EV Supercharger Hub</p>
          <p className="text-2xl font-bold text-white">24 / 24 Charging</p>
          <Badge variant="purple">100% Charging Draw</Badge>
        </GlassCard>
      </div>
    </div>
  );
}
