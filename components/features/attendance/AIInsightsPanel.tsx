"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sparkles, TrendingDown, Users, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export function AIInsightsPanel() {
  const insights = [
    {
      title: "Attendance in IT-3A Decreased by 7%",
      description: "Friday morning Web Development lab showed anomalous drop compared to monthly 94% average.",
      icon: <TrendingDown className="w-4 h-4 text-rose-400" />,
      badge: "Warning",
      badgeVariant: "rose" as const,
      action: "Review Class Log",
    },
    {
      title: "18 Students Below 75% Threshold",
      description: "Automated risk model flagged students requiring mandatory academic counseling intervention.",
      icon: <Users className="w-4 h-4 text-amber-400" />,
      badge: "Action Required",
      badgeVariant: "amber" as const,
      action: "Dispatch Counselor Alerts",
    },
    {
      title: "Today's Attendance Higher Than Yesterday",
      description: "Overall campus attendance surged by +2.4% following automated SMS parent notifications.",
      icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
      badge: "Positive Trend",
      badgeVariant: "emerald" as const,
      action: "View Trend Curve",
    },
  ];

  return (
    <GlassCard glow="purple" className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">AI Attendance Insights & Trends</h3>
            <p className="text-[11px] text-slate-400">Predictive Machine Learning Recommendations</p>
          </div>
        </div>
        <Badge variant="purple">3 Insights</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((ins) => (
          <div
            key={ins.title}
            className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all space-y-2 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                {ins.icon}
                <Badge variant={ins.badgeVariant} size="sm">
                  {ins.badge}
                </Badge>
              </div>
              <h4 className="font-bold text-xs text-white leading-snug">{ins.title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">{ins.description}</p>
            </div>

            <div className="pt-2 flex justify-end border-t border-white/5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.success(`Action Triggered: ${ins.action}`)}
                rightIcon={<ArrowRight className="w-3 h-3" />}
                className="text-[10px] px-2.5 py-1"
              >
                {ins.action}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
