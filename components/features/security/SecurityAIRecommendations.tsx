"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sparkles, ShieldAlert, Users, Lock, Car, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export function SecurityAIRecommendations() {
  const recommendations = [
    {
      id: "sec-rec-1",
      title: "Increase Security Patrol Near Block C",
      description: "Motion sensors flagged 3 unverified perimeter crossings between 02:00 AM - 04:00 AM.",
      priority: "high" as const,
      icon: <ShieldAlert className="w-4 h-4 text-rose-400" />,
      actionText: "Dispatch Patrol Unit",
    },
    {
      id: "sec-rec-2",
      title: "Visitor Count Unusually High Today",
      description: "48 registered guest passes active simultaneously. Recommend opening auxiliary check-in lane.",
      priority: "medium" as const,
      icon: <Users className="w-4 h-4 text-amber-400" />,
      actionText: "Open Gate Lane 3",
    },
    {
      id: "sec-rec-3",
      title: "Restricted Lab Accessed After Working Hours",
      description: "Bio-Safety Lab A swipe card used at 10:14 PM. AI cross-referenced face ID match required.",
      priority: "high" as const,
      icon: <Lock className="w-4 h-4 text-rose-400" />,
      actionText: "Verify Face Log",
    },
    {
      id: "sec-rec-4",
      title: "Parking Gate #2 Needs Monitoring",
      description: "Unregistered vehicle license plate (KA-01-MJ-9921) attempted barrier entry twice.",
      priority: "medium" as const,
      icon: <Car className="w-4 h-4 text-cyan-400" />,
      actionText: "Lock Barrier #2",
    },
  ];

  const handleAction = (rec: any) => {
    toast.success(`Security Action Dispatched: "${rec.actionText}" for ${rec.title}`);
  };

  return (
    <GlassCard glow="purple" className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Security AI Threat Recommendations</h3>
            <p className="text-[11px] text-slate-400">Autonomous Threat Classification & Dispatch</p>
          </div>
        </div>
        <Badge variant="purple">4 Priority Recommendations</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                {rec.icon}
                <Badge variant={rec.priority === "high" ? "rose" : "amber"} size="sm">
                  {rec.priority.toUpperCase()}
                </Badge>
              </div>
              <h4 className="font-bold text-xs text-white leading-snug">{rec.title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">{rec.description}</p>
            </div>

            <div className="pt-2 flex justify-end border-t border-white/5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleAction(rec)}
                rightIcon={<ArrowRight className="w-3 h-3" />}
                className="text-[10px] px-2.5 py-1"
              >
                {rec.actionText}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
