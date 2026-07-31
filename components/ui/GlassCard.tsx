"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: "cyan" | "purple" | "emerald" | "red" | "none";
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  glow = "none",
  onClick,
}: GlassCardProps) {
  const glowClasses = {
    cyan: "hover:border-cyan-500/40 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.2)]",
    purple: "hover:border-purple-500/40 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.2)]",
    emerald: "hover:border-emerald-500/40 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.2)]",
    red: "border-red-500/40 shadow-[0_0_30px_-5px_rgba(239,68,68,0.2)]",
    none: "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hoverEffect ? { y: -2 } : undefined}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#0b0f19]/70 backdrop-blur-xl border border-white/10 p-6 shadow-xl transition-all duration-300",
        hoverEffect && "hover:border-white/20",
        glowClasses[glow],
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
