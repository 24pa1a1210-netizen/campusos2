"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sparkles, DoorClosed, AlertTriangle, Monitor, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function ClassroomAIRecommendations() {
  const recommendations = [
    {
      id: "rec-c1",
      title: "Room 305 Unused For 5 Consecutive Days",
      description: "Space optimization model suggests reallocating 3 lab electives to Room 305 to reduce Quad B overcrowding.",
      priority: "high" as const,
      icon: <DoorClosed className="w-4 h-4 text-purple-400" />,
      actionText: "Reallocate Lectures",
    },
    {
      id: "rec-c2",
      title: "Move Today's AI Class to Room 102",
      description: "Room 102 has 40% higher fresh air circulation and excess seating for 65 enrolled AI students.",
      priority: "medium" as const,
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      actionText: "Execute Move",
    },
    {
      id: "rec-c3",
      title: "Room 402 Exceeded Safe Capacity",
      description: "64 students detected in a 60-seat room. Recommendation: Split into dual hybrid stream.",
      priority: "high" as const,
      icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
      actionText: "Split Section",
    },
    {
      id: "rec-c4",
      title: "Room 204 Projector Requires Servicing",
      description: "Lamp brightness telemetry dropped below 40% threshold. Automated work ticket generated.",
      priority: "medium" as const,
      icon: <Monitor className="w-4 h-4 text-amber-400" />,
      actionText: "Dispatch Technician",
    },
  ];

  const handleAction = (rec: any) => {
    toast.success(`AI Recommendation Action Applied: "${rec.actionText}" for ${rec.title}`);
  };

  return (
    <GlassCard glow="purple" className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Classroom AI Optimization Insights</h3>
            <p className="text-[11px] text-slate-400">Autonomous Room Allocation & Maintenance</p>
          </div>
        </div>
        <Badge variant="purple">4 Actionable</Badge>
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
