"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Home, Key, ShieldCheck, UserCheck } from "lucide-react";

export default function HostelPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Dormitory & Residential Hostel Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Biometric gate pass management, curfew check-ins, and room allocation telemetry across residential blocks.
          </p>
        </div>
        <Badge variant="cyan">3,420 Residents Checked In</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard glow="cyan" className="space-y-2">
          <p className="text-xs text-slate-400">Turing Residential Tower A</p>
          <p className="text-2xl font-bold text-white">1,200 / 1,200 Resident</p>
          <Badge variant="emerald">100% Curfew Checked</Badge>
        </GlassCard>

        <GlassCard glow="purple" className="space-y-2">
          <p className="text-xs text-slate-400">Curie Women's Hostel Block B</p>
          <p className="text-2xl font-bold text-white">1,180 / 1,200 Resident</p>
          <Badge variant="cyan">20 Approved Out-Passes</Badge>
        </GlassCard>

        <GlassCard glow="emerald" className="space-y-2">
          <p className="text-xs text-slate-400">Raman International Hostel</p>
          <p className="text-2xl font-bold text-white">1,040 / 1,100 Resident</p>
          <Badge variant="emerald">Gate Sensors Nominal</Badge>
        </GlassCard>
      </div>
    </div>
  );
}
