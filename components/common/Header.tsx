"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useAppStore } from "@/store/use-app-store";
import {
  Search,
  Bell,
  ShieldAlert,
  Sparkles,
  Command,
  Sun,
  Moon,
  User,
  LogOut,
  ChevronDown,
  Activity,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const { theme, setTheme } = useTheme();
  const {
    user,
    setCommandOpen,
    setNotificationOpen,
    unreadAlertsCount,
    isLockdownActive,
    toggleLockdown,
    currentRole,
    setCurrentRole,
  } = useAppStore();

  const [timeString, setTimeString] = useState<string>("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#030712]/85 backdrop-blur-xl border-b border-white/10 px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Brand Logo & Search Bar */}
      <div className="flex items-center gap-4">
        {/* Mobile / Compact Brand Logo */}
        <Link href="/dashboard" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-slate-950" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-sm tracking-tight text-white">CampusOS</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                AI
              </span>
            </div>
          </div>
        </Link>

        {/* Global Search Bar Trigger */}
        <button
          onClick={() => setCommandOpen(true)}
          className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-400 hover:text-slate-200 text-xs font-medium transition-all w-40 sm:w-64 md:w-80 shadow-inner"
        >
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="flex-1 text-left truncate">Search Everything...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 font-mono border border-white/10">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>

        {/* Operational Status Pill */}
        <div className="hidden xl:flex items-center gap-2.5 border-l border-white/10 pl-4">
          <Badge variant="emerald" dot>
            AI Engine Online
          </Badge>
          <div className="flex items-center gap-1 text-xs text-slate-400 font-mono">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>{timeString}</span>
          </div>
        </div>
      </div>

      {/* Right: Actions, AI Assistant, Notifications, Dark/Light Mode, User Profile */}
      <div className="flex items-center gap-2.5">
        {/* Emergency Lockdown Toggle */}
        <Button
          variant={isLockdownActive ? "danger" : "outline"}
          size="sm"
          onClick={toggleLockdown}
          leftIcon={<ShieldAlert className={cn("w-4 h-4", isLockdownActive && "animate-bounce")} />}
          className={cn("hidden md:inline-flex", isLockdownActive && "glow-red animate-pulse border-red-500")}
        >
          {isLockdownActive ? "LOCKDOWN ACTIVE" : "Shield Protocol"}
        </Button>

        {/* AI Assistant Direct Shortcut Button */}
        <Link href="/ai-assistant">
          <Button
            variant="glow"
            size="sm"
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            className="hidden sm:inline-flex text-xs px-3"
          >
            AI Assistant
          </Button>
        </Link>

        {/* Notification Bell */}
        <button
          onClick={() => setNotificationOpen(true)}
          className="relative p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
          aria-label="Notifications"
          title="Live Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadAlertsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse shadow-md shadow-rose-500/50">
              {unreadAlertsCount}
            </span>
          )}
        </button>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
          title="Toggle Theme"
          aria-label="Toggle Theme"
        >
          {mounted && theme === "light" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-cyan-400" />
          )}
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-7 h-7 rounded-lg object-cover border border-cyan-500/30"
            />
            <span className="hidden md:inline-block text-xs font-semibold text-white max-w-[100px] truncate">
              {user.name.split(" ")[1] || user.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Profile Dropdown Menu */}
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 p-2 rounded-2xl bg-[#090d16] border border-white/15 shadow-2xl backdrop-blur-xl z-50 space-y-1">
              <div className="p-2 border-b border-white/10">
                <p className="text-xs font-bold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                <Badge variant="cyan" size="sm" className="mt-1 capitalize">
                  {currentRole} Role
                </Badge>
              </div>

              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-2 p-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                <User className="w-4 h-4 text-cyan-400" /> Account & System Settings
              </Link>

              <Link
                href="/login"
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-2 p-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out / Switch Persona
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
