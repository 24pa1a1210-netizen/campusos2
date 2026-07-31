"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AlertTriangle, UserCheck, EyeOff, ShieldAlert, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface UnknownPersonCard {
  id: string;
  image: string;
  location: string;
  time: string;
  confidence: number;
  status: "unverified" | "flagged";
}

export function UnknownPersonsPanel() {
  const [persons, setPersons] = useState<UnknownPersonCard[]>([
    {
      id: "unk-p1",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      location: "Gate 2 Entrance Barrier",
      time: "09:05 AM",
      confidence: 41.2,
      status: "unverified",
    },
    {
      id: "unk-p2",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      time: "09:42 AM",
      location: "North Quad Science Corridor",
      confidence: 38.0,
      status: "flagged",
    },
  ]);

  const handleAction = (id: string, action: "register" | "ignore" | "notify") => {
    setPersons((prev) => prev.filter((p) => p.id !== id));

    if (action === "register") {
      toast.success("Person profile converted to Guest Visitor Registration Form");
    } else if (action === "ignore") {
      toast.info("Unknown face capture notification dismissed");
    } else {
      toast.error("🚨 Campus Security Patrol #1 Dispatched to Location");
    }
  };

  return (
    <GlassCard glow="red" className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white">Unrecognized Facial Captures</h3>
            <p className="text-[11px] text-slate-400">CV Facial Recognition Anomaly Stream</p>
          </div>
        </div>
        <Badge variant="rose">{persons.length} Unresolved</Badge>
      </div>

      {persons.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs">
          <CheckCircle2 className="w-8 h-8 text-emerald-400/40 mx-auto mb-2" />
          All facial captures verified. No unknown faces detected.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {persons.map((person) => (
            <div
              key={person.id}
              className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={person.image}
                  alt="Captured Face"
                  className="w-14 h-14 rounded-xl object-cover border border-rose-400/50 shrink-0"
                />
                <div>
                  <p className="font-bold text-xs text-rose-200">Unrecognized Person Match</p>
                  <p className="text-[10px] text-slate-400 font-mono">📍 {person.location}</p>
                  <p className="text-[10px] text-slate-400 font-mono">🕒 {person.time}</p>
                  <span className="text-[10px] text-rose-400 font-mono">
                    Match Confidence: {person.confidence}%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-rose-500/20">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-[10px] px-2.5 py-1"
                  onClick={() => handleAction(person.id, "register")}
                >
                  Register
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-[10px] px-2.5 py-1"
                  onClick={() => handleAction(person.id, "ignore")}
                >
                  Ignore
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  className="text-[10px] px-2.5 py-1 ml-auto"
                  onClick={() => handleAction(person.id, "notify")}
                >
                  Notify Security
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  );
}
