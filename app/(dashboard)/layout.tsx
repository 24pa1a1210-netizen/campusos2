"use client";

import React from "react";
import { Sidebar } from "@/components/common/Sidebar";
import { Header } from "@/components/common/Header";
import { CommandPalette } from "@/components/common/CommandPalette";
import { NotificationCenter } from "@/components/common/NotificationCenter";
import { useAppStore } from "@/store/use-app-store";
import { ShieldAlert } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLockdownActive } = useAppStore();

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Emergency Lockdown Top Banner */}
      {isLockdownActive && (
        <div className="bg-rose-600 text-white px-4 py-2 text-center text-xs font-bold flex items-center justify-center gap-2 animate-pulse sticky top-0 z-50 shadow-lg shadow-rose-600/30">
          <ShieldAlert className="w-4 h-4 animate-bounce" />
          <span>CRITICAL PROTOCOL: EMERGENCY CAMPUS LOCKDOWN ACTIVE. ALL AUTOMATED PERIMETER GATES SECURED.</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>

      {/* Global Interactive Overlays */}
      <CommandPalette />
      <NotificationCenter />
    </div>
  );
}
