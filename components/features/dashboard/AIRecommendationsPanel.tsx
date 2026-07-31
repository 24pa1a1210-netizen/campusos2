"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sparkles, Clock, ArrowRight, CheckCircle2, AlertTriangle, Zap, Building2, UserX, Wrench } from "lucide-react";
import { toast } from "sonner";

interface AIRecommendationItem {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  timeAgo: string;
  actionText: string;
  icon: React.ReactNode;
}

export function AIRecommendationsPanel() {
  const recommendations: AIRecommendationItem[] = [
    {
      id: "rec-1",
      title: "Room 305 Unutilized for 4 Days",
      description: "HVAC and ambient lighting remain active despite no scheduled lectures.",
      priority: "medium",
      timeAgo: "10m ago",
      actionText: "Reallocate Space",
      icon: <Building2 className="w-4 h-4 text-purple-400" />,
    },
    {
      id: "rec-2",
      title: "Attendance in CSE-2A Dropped by 12%",
      description: "Significant decline flagged in Friday morning Neural Networks module.",
      priority: "high",
      timeAgo: "25m ago",
      actionText: "Notify Counselor",
      icon: <UserX className="w-4 h-4 text-rose-400" />,
    },
    {
      id: "rec-3",
      title: "Building B Above-Average Power Draw",
      description: "Chiller 2 running at 100% capacity due to open window sensors.",
      priority: "high",
      timeAgo: "45m ago",
      actionText: "Enable Eco Mode",
      icon: <Zap className="w-4 h-4 text-amber-400" />,
    },
    {
      id: "rec-4",
      title: "Lab 4 Requires Scheduled Maintenance",
      description: "Spectrometer calibration overdue by 48 hours in Physics Block.",
      priority: "medium",
      timeAgo: "1h ago",
      actionText: "Dispatch Maintenance",
      icon: <Wrench className="w-4 h-4 text-cyan-400" />,
    },
  ];

  const handleAction = (rec: AIRecommendationItem) => {
    toast.success(`Action Triggered: "${rec.actionText}" for ${rec.title}`);
  };

  return (
    <GlassCard glow="purple" className="p-6 space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">AI Recommendations</h3>
            <p className="text-[11px] text-slate-400">Autonomous Governance Suggestions</p>
          </div>
        </div>
        <Badge variant="purple" size="sm">
          4 Actionable
        </Badge>
      </div>

      {/* List */}
      <div className="space-y-3">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all space-y-2 group"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {rec.icon}
                <span className="font-bold text-xs text-white group-hover:text-purple-300 transition-colors">
                  {rec.title}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge
                  variant={
                    rec.priority === "high"
                      ? "rose"
                      : rec.priority === "medium"
                      ? "amber"
                      : "cyan"
                  }
                  size="sm"
                >
                  {rec.priority.toUpperCase()}
                </Badge>
                <span className="text-[10px] text-slate-500 font-mono">{rec.timeAgo}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pl-6">{rec.description}</p>

            <div className="flex justify-end pt-1">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleAction(rec)}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                className="text-[11px] px-3 py-1 hover:bg-purple-500/20 hover:border-purple-500/40"
              >
                {rec.actionText}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
