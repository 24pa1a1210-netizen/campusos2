"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { securityCameras } from "@/lib/mock-data";
import { SecurityCamera } from "@/types";
import { Radio, Eye, Maximize2, ShieldCheck, AlertTriangle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface LiveCameraGridProps {
  onInspectCamera?: (camera: SecurityCamera) => void;
}

export function LiveCameraGrid({ onInspectCamera }: LiveCameraGridProps) {
  const [cameras, setCameras] = useState<SecurityCamera[]>(securityCameras);

  const handleOpenCam = (cam: SecurityCamera) => {
    if (onInspectCamera) onInspectCamera(cam);
    toast.info(`Opening 4K Full-Screen Feed: ${cam.name}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <h3 className="font-extrabold text-base text-white">Live CCTV Node Matrix</h3>
        </div>
        <Badge variant="cyan" dot>
          60 FPS Feeds
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cameras.map((cam) => (
          <GlassCard
            key={cam.id}
            glow={cam.status === "warning" ? "red" : "none"}
            className="space-y-3 p-4 flex flex-col justify-between flex-1"
          >
            {/* Header */}
            <div className="flex items-center justify-between text-xs">
              <div className="truncate">
                <span className="font-bold text-white truncate block">{cam.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">📍 {cam.location}</span>
              </div>
              <Badge variant={cam.status === "warning" ? "rose" : "emerald"} dot>
                {cam.status.toUpperCase()}
              </Badge>
            </div>

            {/* Live Camera Preview Box */}
            <div className="relative h-44 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-[#070b14] border border-white/10 overflow-hidden flex items-center justify-center">
              {/* Scanline FX */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_51%)] bg-[size:100%_4px] opacity-40 pointer-events-none" />

              {cam.status === "warning" ? (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 backdrop-blur-md text-center space-y-1 max-w-[200px]">
                  <AlertTriangle className="w-6 h-6 text-rose-400 mx-auto animate-bounce" />
                  <p className="text-[11px] font-bold text-rose-200">PERIMETER BREACH</p>
                  <p className="text-[9px] text-rose-300">Motion flagged sector 4</p>
                </div>
              ) : (
                <div className="text-center space-y-1">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto">
                    <Eye className="w-5 h-5 animate-pulse" />
                  </div>
                  <p className="text-[11px] font-mono text-slate-300">4K Stream Active</p>
                  <p className="text-[9px] text-slate-500 font-mono">
                    {cam.recentDetectionType}
                  </p>
                </div>
              )}

              {/* Watermark & Resolution */}
              <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-mono text-slate-300 border border-white/10">
                {cam.resolution}
              </div>

              <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-mono text-emerald-400 border border-white/10">
                Health: 99.8%
              </div>
            </div>

            {/* AI Status & Open Button */}
            <div className="flex items-center justify-between pt-1 border-t border-white/10 text-xs">
              <div className="text-[10px] font-mono text-slate-400">
                AI Model: <span className="text-cyan-400 font-semibold">Active</span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleOpenCam(cam)}
                rightIcon={<Maximize2 className="w-3 h-3" />}
                className="text-[10px] px-2.5 py-1"
              >
                Inspect Feed
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
