"use client";

import React from "react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  UserCheck,
  Sparkles,
  FileText,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

export function QuickActionsPanel() {
  const actions = [
    {
      title: "Take Attendance",
      desc: "Trigger CV Camera Scan",
      href: "/attendance",
      icon: <UserCheck className="w-4 h-4 text-cyan-400" />,
      variant: "glow" as const,
    },
    {
      title: "Open AI Assistant",
      desc: "Ask CampusOS Genius",
      href: "/ai-assistant",
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      variant: "secondary" as const,
    },
    {
      title: "Generate Report",
      desc: "NAAC / NIRF PDF Export",
      href: "/reports",
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      variant: "secondary" as const,
    },
    {
      title: "Add Student",
      desc: "Register RFID & Biometrics",
      href: "/students",
      icon: <UserPlus className="w-4 h-4 text-blue-400" />,
      variant: "outline" as const,
    },
    {
      title: "View Security",
      desc: "4K CCTV Node Matrix",
      href: "/security",
      icon: <ShieldCheck className="w-4 h-4 text-rose-400" />,
      variant: "outline" as const,
    },
    {
      title: "Manage Faculty",
      desc: "Roster & Workload Loads",
      href: "/faculty",
      icon: <GraduationCap className="w-4 h-4 text-amber-400" />,
      variant: "outline" as const,
    },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          <h3 className="font-extrabold text-base text-white">Quick Institutional Actions</h3>
        </div>
        <Badge variant="cyan">Instant Shortcuts</Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {actions.map((act) => (
          <Link key={act.title} href={act.href}>
            <div className="p-4 rounded-xl bg-white/[0.03] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between h-full group space-y-3">
              <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                {act.icon}
              </div>
              <div>
                <p className="font-bold text-xs text-white group-hover:text-cyan-300 transition-colors">
                  {act.title}
                </p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{act.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </GlassCard>
  );
}
