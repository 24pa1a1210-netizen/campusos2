"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, ShieldAlert, UserCheck, EyeOff, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface UnknownPersonRecord {
  id: string;
  capturedImage: string;
  time: string;
  location: string;
  confidence: number;
}

export function UnknownPersonPanel() {
  const [unknownList, setUnknownList] = useState<UnknownPersonRecord[]>([
    {
      id: "unk-1",
      capturedImage:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      time: "09:10 AM",
      location: "Gate 2 Entrance Sector",
      confidence: 42.1,
    },
    {
      id: "unk-2",
      capturedImage:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
      time: "10:04 AM",
      location: "North Science Block Corridor",
      confidence: 38.5,
    },
  ]);

  const handleAction = (id: string, action: "visitor" | "ignore" | "report") => {
    setUnknownList((prev) => prev.filter((item) => item.id !== id));

    if (action === "visitor") {
      toast.success("Flagged person registered as Temporary Guest Visitor");
    } else if (action === "ignore") {
      toast.info("Unknown person notification dismissed");
    } else {
      toast.error("🚨 Security Alert Dispatched: Security Patrol Dispatched to Location");
    }
  };

  return (
    <GlassCard glow="red" className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Unknown Faces Flagged</h3>
            <p className="text-[11px] text-slate-400">Unregistered CV Captures</p>
          </div>
        </div>
        <Badge variant="rose">{unknownList.length} Flagged</Badge>
      </div>

      {/* Cards List */}
      {unknownList.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs">
          <CheckCircle2 className="w-8 h-8 text-emerald-400/40 mx-auto mb-2" />
          No unknown faces currently flagged. All campus entries verified.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {unknownList.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.capturedImage}
                  alt="Captured Face"
                  className="w-14 h-14 rounded-xl object-cover border border-rose-400/50 shrink-0"
                />
                <div>
                  <p className="font-bold text-xs text-rose-200">Unrecognized Face Match</p>
                  <p className="text-[10px] text-slate-400 font-mono">📍 {item.location}</p>
                  <p className="text-[10px] text-slate-400 font-mono">🕒 {item.time}</p>
                  <span className="text-[10px] text-rose-400 font-mono">
                    Match Confidence: {item.confidence}%
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1 border-t border-rose-500/20">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-[10px] px-2.5 py-1"
                  onClick={() => handleAction(item.id, "visitor")}
                >
                  Mark Visitor
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-[10px] px-2.5 py-1"
                  onClick={() => handleAction(item.id, "ignore")}
                >
                  Ignore
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  className="text-[10px] px-2.5 py-1 ml-auto"
                  onClick={() => handleAction(item.id, "report")}
                >
                  Report Security
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  );
}
