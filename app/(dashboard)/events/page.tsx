"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Calendar,
  Sparkles,
  QrCode,
  Award,
  Users,
  DollarSign,
  Plus,
  CheckCircle2,
  Image,
  Layers,
  FileCheck,
  Check,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function EventManagementPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [qrScanned, setQrScanned] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState("");

  const events = [
    {
      id: "evt-1",
      title: "IEEE National AI & Quantum Hackathon 2026",
      date: "Today, 10:00 AM - 6:00 PM",
      location: "Grand Auditorium & AI Labs",
      registrationsCount: 420,
      checkedInCount: 385,
      budget: "$8,500",
      sponsors: ["NVIDIA", "Microsoft", "Google Cloud", "Intel"],
      winners: ["Team NeuralFlow (1st Place)", "Team QuantumByte (2nd Place)"],
      aiSummary: "Event operating at 92% attendance capacity. 385 attendees checked in via QR codes; 340 certificates queued for blockchain dispatch.",
      status: "live",
    },
    {
      id: "evt-2",
      title: "Annual University Tech Symposium & Expo",
      date: "Aug 15, 2026",
      location: "Central Quadrangle",
      registrationsCount: 1200,
      checkedInCount: 0,
      budget: "$14,000",
      sponsors: ["Adobe", "Uber India", "Amazon Web Services"],
      winners: [],
      aiSummary: "Registration count reached 1,200. Keynote speakers confirmed; volunteer duty schedules generated.",
      status: "upcoming",
    },
  ];

  const handleSimulateQrCheckin = () => {
    setQrScanned(true);
    toast.success("QR Identity Check-In Verified!", {
      description: "Student Aarav Sharma checked in to IEEE Hackathon.",
    });
    setTimeout(() => setQrScanned(false), 3000);
  };

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    toast.success(`Event Created: "${newEventTitle}"`, {
      description: "Published to student portal & AI Knowledge Hub.",
    });
    setIsCreateOpen(false);
    setNewEventTitle("");
  };

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-purple-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-purple-500/25 shrink-0 border border-purple-400/40">
            <Calendar className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Modern Event Platform</h1>
              <Badge variant="purple" dot>
                QR Check-In
              </Badge>
              <Badge variant="cyan" size="sm">
                Certificates & Sponsors
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Event creation, QR identity check-in, certificates, sponsors, volunteer management, and AI event summaries.
            </p>
          </div>
        </div>

        <Button
          variant="glow"
          size="sm"
          onClick={() => setIsCreateOpen(true)}
          className="rounded-xl px-5 bg-gradient-to-r from-purple-600 to-indigo-600 font-extrabold text-white gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>Create New Event</span>
        </Button>
      </div>

      {/* QR Check-In Simulator Card */}
      <GlassCard className="p-5 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900 to-purple-950/20 space-y-3 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Instant Live QR Check-In Scanner
            </h3>
          </div>
          <span className="text-[10px] text-cyan-300 font-mono">385 / 420 Checked In</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-black/40 border border-white/10">
          <div className="space-y-1 text-xs">
            <p className="font-extrabold text-white">IEEE National AI Hackathon Check-In Gate #1</p>
            <p className="text-[11px] text-slate-400">Point student QR code at scanner for instant attendance verification.</p>
          </div>

          <button
            onClick={handleSimulateQrCheckin}
            className={cn(
              "px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all shadow-lg flex items-center gap-2 shrink-0",
              qrScanned
                ? "bg-emerald-500 text-slate-950 shadow-emerald-500/30"
                : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20"
            )}
          >
            <QrCode className="w-4 h-4" />
            <span>{qrScanned ? "CHECK-IN VERIFIED!" : "Simulate QR Scan"}</span>
          </button>
        </div>
      </GlassCard>

      {/* Main Events List */}
      <div className="space-y-4">
        {events.map((evt) => (
          <GlassCard key={evt.id} className="p-6 border-white/10 space-y-5 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg font-extrabold text-white">{evt.title}</h2>
                  <Badge variant={evt.status === "live" ? "cyan" : "slate"} dot={evt.status === "live"}>
                    {evt.status === "live" ? "Live Event" : "Upcoming"}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  📅 {evt.date} • 📍 {evt.location}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 block">Registrations</span>
                  <span className="font-extrabold text-cyan-300">{evt.registrationsCount}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 block">Budget</span>
                  <span className="font-extrabold text-emerald-300">{evt.budget}</span>
                </div>
              </div>
            </div>

            {/* AI Summary */}
            <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-slate-300 space-y-1 font-mono">
              <span className="font-bold text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-400" /> AI Event Summary & Telemetry:
              </span>
              <p className="text-slate-200">{evt.aiSummary}</p>
            </div>

            {/* Sponsors & Winners */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="font-bold text-slate-300 text-[11px] uppercase tracking-wider block">
                  Event Corporate Sponsors
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {evt.sponsors.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-white/[0.05] text-cyan-300 font-semibold text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="font-bold text-slate-300 text-[11px] uppercase tracking-wider block">
                  Winners & Accolades
                </span>
                {evt.winners.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {evt.winners.map((w) => (
                      <span key={w} className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 font-semibold text-[10px] flex items-center gap-1">
                        <Award className="w-3 h-3 text-amber-400" /> {w}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-500 text-[10px]">To be declared upon event completion.</span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  toast.success(`Queued 340 digital certificates for "${evt.title}"`);
                }}
                className="py-2 px-4 rounded-xl bg-purple-500/20 hover:bg-purple-500 text-purple-200 hover:text-white font-extrabold text-xs transition-all flex items-center gap-1.5"
              >
                <FileCheck className="w-4 h-4" />
                <span>Dispatch Blockchain Certificates</span>
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Create Event Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsCreateOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-xl" />
          <div className="relative z-10 w-full max-w-lg bg-[#090e1c] border border-purple-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-white">Create CampusOS AI Event</h3>

            <form onSubmit={handleCreateEventSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Event Title</label>
                <input
                  type="text"
                  required
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="e.g. 'National AI Hackathon 2026'"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs shadow-lg shadow-purple-500/20"
                >
                  Publish Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
