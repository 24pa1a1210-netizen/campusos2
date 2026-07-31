"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/use-app-store";
import { ShieldAlert, Phone, Radio, Megaphone, Flame, Stethoscope, Shield } from "lucide-react";
import { toast } from "sonner";

export function EmergencyBroadcastPanel() {
  const { isLockdownActive, toggleLockdown } = useAppStore();
  const [broadcastSent, setBroadcastSent] = useState(false);

  const contacts = [
    { name: "Police Department", number: "911 / Precinct 4", icon: <Shield className="w-4 h-4 text-cyan-400" /> },
    { name: "Campus Security Dispatch", number: "Ext 4004 (24/7)", icon: <Radio className="w-4 h-4 text-emerald-400" /> },
    { name: "Campus Medical Center", number: "Ext 101 (ER Response)", icon: <Stethoscope className="w-4 h-4 text-rose-400" /> },
    { name: "Fire & Rescue Squad", number: "Ext 909 / City Fire", icon: <Flame className="w-4 h-4 text-amber-400" /> },
  ];

  const handleBroadcast = () => {
    setBroadcastSent(true);
    toggleLockdown();
    toast.error("📢 CAMPUS-WIDE EMERGENCY BROADCAST DISPATCHED! ALL AUDIO SIRENS & DIGITAL SIGNS ACTIVATED.");
  };

  return (
    <GlassCard glow={isLockdownActive ? "red" : "none"} className="p-6 space-y-6 border-rose-500/30">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">Emergency Response & Mass Broadcast</h3>
            <p className="text-xs text-slate-400">Instant multi-channel emergency alert activation</p>
          </div>
        </div>

        <Button
          variant="danger"
          size="lg"
          onClick={handleBroadcast}
          leftIcon={<Megaphone className="w-5 h-5 animate-bounce" />}
          className={isLockdownActive ? "glow-red animate-pulse" : ""}
        >
          {isLockdownActive ? "DISENGAGE BROADCAST SIRENS" : "TRIGGER EMERGENCY BROADCAST"}
        </Button>
      </div>

      {/* Emergency Contacts Grid */}
      <div className="space-y-3 pt-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Emergency Hotlines & Direct Contacts
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((c) => (
            <div
              key={c.name}
              className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 shrink-0">
                  {c.icon}
                </div>
                <div>
                  <p className="font-bold text-white">{c.name}</p>
                  <p className="text-[11px] text-cyan-300 font-mono">{c.number}</p>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => toast.info(`Dialing ${c.name} (${c.number})...`)}
                leftIcon={<Phone className="w-3.5 h-3.5 text-cyan-400" />}
              >
                Call
              </Button>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
