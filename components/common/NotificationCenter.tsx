"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { Button } from "@/components/ui/Button";
import {
  Bell,
  X,
  ShieldAlert,
  CheckCircle,
  Info,
  AlertTriangle,
  Trash2,
  ArrowRight,
  User,
  HelpCircle,
  Sliders,
} from "lucide-react";
import { AlertSeverity } from "@/types";
import { toast } from "sonner";

export function NotificationCenter() {
  const {
    isNotificationOpen,
    setNotificationOpen,
    alerts,
    unreadAlertsCount,
    markAlertAsRead,
    clearAllAlerts,
  } = useAppStore();

  const [activeFilter, setActiveFilter] = useState<AlertSeverity | "all">("all");

  if (!isNotificationOpen) return null;

  const filteredAlerts = alerts.filter(
    (a) => activeFilter === "all" || a.severity === activeFilter
  );

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case "critical":
        return <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold uppercase">Priority: Critical</span>;
      case "warning":
        return <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase">Priority: High</span>;
      case "info":
        return <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold uppercase">Priority: Medium</span>;
      case "success":
        return <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold uppercase">Priority: Low</span>;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setNotificationOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-[#090d16] border-l border-white/10 shadow-2xl h-full flex flex-col z-10"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">CampusOS AI Notification Engine</h3>
                <p className="text-[10px] text-slate-400">
                  {unreadAlertsCount} unread system notifications
                </p>
              </div>
            </div>
            <button
              onClick={() => setNotificationOpen(false)}
              className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="px-5 py-3 border-b border-white/5 flex items-center gap-2 overflow-x-auto">
            {(["all", "critical", "warning", "info"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all shrink-0 ${
                  activeFilter === filter
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "bg-white/[0.04] text-slate-400 border border-white/5 hover:text-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Alert List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
            {filteredAlerts.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                <CheckCircle className="w-8 h-8 text-emerald-500/40 mx-auto mb-2" />
                No notification alerts match the filter.
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => markAlertAsRead(alert.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    alert.isRead
                      ? "bg-white/[0.02] border-white/5 opacity-70"
                      : alert.severity === "critical"
                      ? "bg-rose-500/10 border-rose-500/30 shadow-lg shadow-rose-500/10"
                      : "bg-white/[0.05] border-white/10 hover:border-cyan-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {getSeverityBadge(alert.severity)}
                    <span className="text-[10px] text-slate-500 font-mono">
                      {alert.timestamp}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-xs text-white">{alert.title}</h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>

                  {/* Explicit Notification Details: Reason, Priority, Suggested Action, Responsible Person */}
                  <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-[11px] space-y-1.5 font-mono">
                    <div className="flex items-start gap-1 text-slate-300">
                      <HelpCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-400">Reason:</strong> Telemetry threshold event at {alert.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-400">
                      <Sliders className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        <strong className="text-slate-400">Suggested Action:</strong> {alert.actionRequired || "Inspect system logs"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-purple-300">
                      <User className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        <strong className="text-slate-400">Responsible:</strong> Security Patrol / Department Head
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success(`Action Executed: "${alert.actionRequired || alert.title}"`);
                    }}
                    className="w-full py-1.5 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-bold text-[10px] transition-all flex items-center justify-center gap-1"
                  >
                    <span>Execute Suggested Action</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between">
            <button
              onClick={clearAllAlerts}
              className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All Notifications
            </button>
            <Button variant="outline" size="sm" onClick={() => setNotificationOpen(false)}>
              Close
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
