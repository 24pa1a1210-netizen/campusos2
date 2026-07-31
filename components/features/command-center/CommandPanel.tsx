"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  FileText,
  Radio,
  ShieldAlert,
  Video,
  UserCheck,
  Sparkles,
  Sliders,
} from "lucide-react";
import { toast } from "sonner";

interface CommandPanelProps {
  onOpenReportGenerator: () => void;
  onOpenBroadcastNotification: () => void;
  onToggleLockdown: () => void;
}

export function CommandPanel({
  onOpenReportGenerator,
  onOpenBroadcastNotification,
  onToggleLockdown,
}: CommandPanelProps) {
  const router = useRouter();

  const commandButtons = [
    {
      label: "Generate Report",
      icon: FileText,
      color: "from-cyan-500 to-blue-600 text-slate-950",
      action: () => onOpenReportGenerator(),
    },
    {
      label: "Broadcast Notification",
      icon: Radio,
      color: "from-indigo-600 to-purple-600 text-white",
      action: () => onOpenBroadcastNotification(),
    },
    {
      label: "Emergency Mode",
      icon: ShieldAlert,
      color: "from-rose-600 to-red-600 text-white",
      action: () => onToggleLockdown(),
    },
    {
      label: "View All Cameras",
      icon: Video,
      color: "from-slate-800 to-slate-900 text-cyan-300 border border-cyan-500/30",
      action: () => {
        router.push("/security");
        toast.info("Opening live CCTV security feeds");
      },
    },
    {
      label: "View Attendance",
      icon: UserCheck,
      color: "from-slate-800 to-slate-900 text-emerald-300 border border-emerald-500/30",
      action: () => {
        router.push("/attendance");
        toast.info("Opening AI attendance analytics");
      },
    },
    {
      label: "Open AI Assistant",
      icon: Sparkles,
      color: "from-purple-600 via-indigo-600 to-cyan-500 text-slate-950 font-black shadow-purple-500/30",
      action: () => {
        router.push("/ai-assistant");
        toast.info("Launching Campus Copilot Assistant");
      },
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" /> Mission Control Quick Command Console
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">6 Direct Actions</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {commandButtons.map((btn, idx) => {
          const IconComp = btn.icon;
          return (
            <motion.button
              key={btn.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.04 }}
              onClick={btn.action}
              className={`p-4 rounded-2xl bg-gradient-to-r ${btn.color} font-extrabold text-xs transition-all hover:scale-[1.03] active:scale-98 shadow-xl flex flex-col items-center justify-center text-center gap-2 group min-h-[90px]`}
            >
              <IconComp className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>{btn.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
