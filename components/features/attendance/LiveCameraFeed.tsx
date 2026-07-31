"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Camera,
  Radio,
  ScanFace,
  Activity,
  Maximize2,
  RefreshCw,
  Settings,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

export function LiveCameraFeed() {
  const [selectedNode, setSelectedNode] = useState("Lab 4 (CS-701)");
  const [isAiActive, setIsAiActive] = useState(true);

  const cameraNodes = [
    "Lab 4 (CS-701)",
    "Lecture Hall B201",
    "Auditorium A",
    "Main Gate Entrance",
  ];

  return (
    <GlassCard glow="cyan" className="p-6 space-y-4">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base text-white">Live AI Vision Camera Stream</h3>
              <Badge variant="cyan" dot>
                60 FPS Live
              </Badge>
            </div>
            <p className="text-[11px] text-slate-400">Node: {selectedNode}</p>
          </div>
        </div>

        {/* Node Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {cameraNodes.map((node) => (
            <button
              key={node}
              onClick={() => setSelectedNode(node)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                selectedNode === node
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                  : "bg-white/[0.04] text-slate-400 hover:text-white"
              }`}
            >
              {node}
            </button>
          ))}
        </div>
      </div>

      {/* Large Camera Preview Box (AI Integration Ready Placeholder) */}
      <div className="relative h-80 sm:h-96 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-[#070b14] border border-cyan-500/30 overflow-hidden flex items-center justify-center">
        {/* Cyber Grid FX */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />

        {/* Simulated Facial Scanning Box Overlay 1 */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 2.5 }}
          className="absolute top-16 left-20 p-2.5 rounded-xl border-2 border-cyan-400 bg-cyan-950/50 backdrop-blur-md text-cyan-300 font-mono text-[10px] space-y-1 shadow-[0_0_25px_rgba(6,182,212,0.35)]"
        >
          <div className="flex items-center gap-1.5 font-bold text-white">
            <ScanFace className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Govardhan Reddy</span>
          </div>
          <p>Roll: 24PA1A1210</p>
          <p>Confidence: 99.8% Match</p>
        </motion.div>

        {/* Simulated Facial Scanning Box Overlay 2 */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 3 }}
          className="absolute bottom-16 right-24 p-2.5 rounded-xl border-2 border-emerald-400 bg-emerald-950/50 backdrop-blur-md text-emerald-300 font-mono text-[10px] space-y-1 shadow-[0_0_25px_rgba(16,185,129,0.35)]"
        >
          <div className="flex items-center gap-1.5 font-bold text-white">
            <ScanFace className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Rahul S.</span>
          </div>
          <p>Roll: 24PA1A1204</p>
          <p>Confidence: 98.4% Match</p>
        </motion.div>

        {/* Central Radar Sweep Animation */}
        <div className="w-32 h-32 rounded-full border border-cyan-500/30 flex items-center justify-center relative">
          <div className="w-20 h-20 rounded-full border border-cyan-400/50 flex items-center justify-center animate-ping" />
          <Eye className="w-8 h-8 text-cyan-400 animate-pulse" />
        </div>

        {/* Top Watermark */}
        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl text-[11px] font-mono text-slate-300 border border-white/10 flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span>CAM STREAM #04 • 4K UHD</span>
        </div>

        {/* Top Right Status Pill */}
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl text-[11px] font-mono text-emerald-400 border border-white/10 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>HEALTH: 99.8% OPTIMAL</span>
        </div>

        {/* Bottom Bar Metrics */}
        <div className="absolute bottom-4 inset-x-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-slate-300 gap-2">
          <div className="flex items-center gap-4">
            <span>FPS: <strong className="text-cyan-400">60.0</strong></span>
            <span>Latency: <strong className="text-emerald-400">12ms</strong></span>
            <span>Resolution: <strong className="text-white">3840x2160</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">AI Model v4.2:</span>
            <Badge variant={isAiActive ? "emerald" : "rose"}>
              {isAiActive ? "MODEL ACTIVE" : "PAUSED"}
            </Badge>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
