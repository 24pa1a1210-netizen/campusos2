"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Bell, X, ShieldAlert, CheckCircle, Info, AlertTriangle, Trash2, ArrowRight } from "lucide-react";
import { AlertSeverity } from "@/types";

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

  const getSeverityIcon = (severity: AlertSeverity) => {
    switch (severity) {
      case "critical":
        return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case "info":
        return <Info className="w-4 h-4 text-cyan-400" />;
      case "success":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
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
                <h3 className="font-bold text-sm text-white">Live Alert Notifications</h3>
                <p className="text-[10px] text-slate-400">
                  {unreadAlertsCount} unread system events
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
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredAlerts.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs">
                <CheckCircle className="w-8 h-8 text-emerald-500/40 mx-auto mb-2" />
                No alert notifications match the filter.
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => markAlertAsRead(alert.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    alert.isRead
                      ? "bg-white/[0.02] border-white/5 opacity-70"
                      : alert.severity === "critical"
                      ? "bg-rose-500/10 border-rose-500/30 glow-red"
                      : "bg-white/[0.05] border-white/10 hover:border-cyan-500/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      {getSeverityIcon(alert.severity)}
                      <span className="font-bold text-xs text-white">{alert.title}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {alert.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                    {alert.description}
                  </p>

                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400 font-mono">📍 {alert.location}</span>
                    {alert.actionRequired && (
                      <span className="text-cyan-400 font-medium hover:underline flex items-center gap-1">
                        {alert.actionRequired} <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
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
              <Trash2 className="w-3.5 h-3.5" /> Clear All Alerts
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
