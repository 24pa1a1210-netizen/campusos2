"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { BookOpen, Users, Volume2, Search, CheckCircle } from "lucide-react";

export default function LibraryPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Smart Library Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time reading pod occupancy, acoustic noise dampening telemetry, and RFID digital book tracking.
          </p>
        </div>
        <Badge variant="cyan">610 / 800 Seats Occupied</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard glow="cyan" className="space-y-2">
          <p className="text-xs text-slate-400">Main Reading Floor 1</p>
          <p className="text-2xl font-bold text-white">280 / 300 Seats</p>
          <Badge variant="amber">93% Capacity</Badge>
        </GlassCard>
        <GlassCard glow="purple" className="space-y-2">
          <p className="text-xs text-slate-400">Quiet Study Pods Floor 2</p>
          <p className="text-2xl font-bold text-white">190 / 250 Seats</p>
          <Badge variant="emerald">76% Capacity</Badge>
        </GlassCard>
        <GlassCard glow="emerald" className="space-y-2">
          <p className="text-xs text-slate-400">Digital Research Commons</p>
          <p className="text-2xl font-bold text-white">140 / 250 Seats</p>
          <Badge variant="cyan">56% Capacity</Badge>
        </GlassCard>
      </div>
    </div>
  );
}
