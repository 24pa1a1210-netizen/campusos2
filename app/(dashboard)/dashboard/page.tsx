"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/use-app-store";

// Command Center Components
import { BuildingData, campusBuildings } from "@/components/features/command-center/command-center-mock-data";
import { CommandCenterHeader } from "@/components/features/command-center/CommandCenterHeader";
import { LiveCampusMap } from "@/components/features/command-center/LiveCampusMap";
import { BuildingDetailModal } from "@/components/features/command-center/BuildingDetailModal";
import { LiveCampusStatusCards } from "@/components/features/command-center/LiveCampusStatusCards";
import { LiveActivityTimeline } from "@/components/features/command-center/LiveActivityTimeline";
import { CampusHeatmap } from "@/components/features/command-center/CampusHeatmap";
import { LiveBuildingGrid } from "@/components/features/command-center/LiveBuildingGrid";
import { AIDecisionCenter } from "@/components/features/command-center/AIDecisionCenter";
import { ExecutiveSummary } from "@/components/features/command-center/ExecutiveSummary";
import { PredictiveInsights } from "@/components/features/command-center/PredictiveInsights";
import { CommandPanel } from "@/components/features/command-center/CommandPanel";
import { CopilotReportGeneratorModal } from "@/components/features/copilot/CopilotReportGeneratorModal";
import { EmergencyBroadcastPanel } from "@/components/features/security/EmergencyBroadcastPanel";
import { DashboardSkeleton } from "@/components/features/dashboard/DashboardSkeleton";
import { toast } from "sonner";

export default function CampusCommandCenterPage() {
  const router = useRouter();
  const { toggleLockdown, isLockdownActive } = useAppStore();

  const [isLoading, setIsLoading] = useState(true);
  const [selectedBuilding, setSelectedBuilding] = useState<BuildingData | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);

  useEffect(() => {
    // Initial NASA / Mission Control telemetry boot sequence simulation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-7 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30"
    >
      {/* CommandCenter Header */}
      <CommandCenterHeader
        onToggleLockdown={() => {
          toggleLockdown();
          toast.warning(
            isLockdownActive
              ? "Campus Lockdown Status Deactivated"
              : "EMERGENCY CAMPUS LOCKDOWN ENGAGED",
            { description: "Command Center security protocols updated." }
          );
        }}
        onOpenReportGenerator={() => setIsReportModalOpen(true)}
      />

      {/* Mission Control Command Panel */}
      <CommandPanel
        onOpenReportGenerator={() => setIsReportModalOpen(true)}
        onOpenBroadcastNotification={() => {
          setIsBroadcastOpen(true);
          toast.info("Broadcast Notification Control Panel opened");
        }}
        onToggleLockdown={() => {
          toggleLockdown();
          toast.warning(
            isLockdownActive ? "Campus Lockdown Deactivated" : "LOCKDOWN ENGAGED"
          );
        }}
      />

      {/* Live Campus Telemetry Cards */}
      <LiveCampusStatusCards
        onCardClick={(title) => {
          if (title.includes("Alerts")) router.push("/security");
          else if (title.includes("Attendance")) router.push("/attendance");
          else if (title.includes("Library")) router.push("/library");
          else if (title.includes("Parking")) router.push("/parking");
          else router.push("/ai-assistant");
        }}
      />

      {/* Executive Intelligence Briefing */}
      <ExecutiveSummary />

      {/* Live Interactive Campus Map & Realtime Activity Stream Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2">
          <LiveCampusMap onSelectBuilding={(bldg) => setSelectedBuilding(bldg)} />
        </div>
        <div className="lg:col-span-1">
          <LiveActivityTimeline />
        </div>
      </div>

      {/* Campus Visual Heatmap */}
      <CampusHeatmap />

      {/* AI Decision Center & Autonomous Recommendations */}
      <AIDecisionCenter
        onExecuteRecommendation={(rec) => {
          if (rec.title.toLowerCase().includes("block b") || rec.title.toLowerCase().includes("cse 3a")) {
            router.push("/ai-assistant?prompt=Move%20CSE%203A%20to%20Block%20B");
          }
        }}
      />

      {/* Predictive AI Intelligence Forecasts */}
      <PredictiveInsights />

      {/* Live Building Status Grid (9 Key Locations) */}
      <LiveBuildingGrid onSelectBuilding={(bldg) => setSelectedBuilding(bldg)} />

      {/* Modals & Overlays */}
      <BuildingDetailModal
        building={selectedBuilding}
        onClose={() => setSelectedBuilding(null)}
        onOpenCopilotQuery={(prompt) => {
          router.push(`/ai-assistant?prompt=${encodeURIComponent(prompt)}`);
        }}
      />

      <CopilotReportGeneratorModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onReportGenerated={(reportTitle) => {
          toast.success(`${reportTitle} generated & saved to institutional archives.`);
        }}
      />

      {/* Emergency Broadcast Modal Overlay */}
      <AnimatePresence>
        {isBroadcastOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBroadcastOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-xl bg-[#090e1c] border border-rose-500/40 rounded-3xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-extrabold text-base text-rose-400">
                  Broadcast Campus Emergency Notification
                </h3>
                <button
                  onClick={() => setIsBroadcastOpen(false)}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-400"
                >
                  ✕
                </button>
              </div>
              <EmergencyBroadcastPanel />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
