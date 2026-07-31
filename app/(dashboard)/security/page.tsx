"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SecurityOverviewStats } from "@/components/features/security/SecurityOverviewStats";
import { LiveCameraGrid } from "@/components/features/security/LiveCameraGrid";
import { LiveIncidentsTimeline } from "@/components/features/security/LiveIncidentsTimeline";
import { UnknownPersonsPanel } from "@/components/features/security/UnknownPersonsPanel";
import { RestrictedAreaMonitoring } from "@/components/features/security/RestrictedAreaMonitoring";
import { VisitorManagementTable } from "@/components/features/security/VisitorManagementTable";
import { InteractiveSecurityMap } from "@/components/features/security/InteractiveSecurityMap";
import { SecurityAIRecommendations } from "@/components/features/security/SecurityAIRecommendations";
import { SecurityAnalyticsCharts } from "@/components/features/security/SecurityAnalyticsCharts";
import { EmergencyBroadcastPanel } from "@/components/features/security/EmergencyBroadcastPanel";
import {
  SecuritySkeleton,
  SecurityEmptyState,
} from "@/components/features/security/SecuritySkeleton";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, Sparkles, Search, Filter } from "lucide-react";

export default function SecurityPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SecuritySkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-16"
    >
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Security Intelligence
            </h1>
            <Badge variant="emerald" dot>
              Command Matrix Active
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor campus security, incidents and AI alerts in real time across 128 4K CCTV camera nodes and biometric locks.
          </p>
        </div>
      </div>

      {/* 2. Security Overview Animated Stat Cards */}
      <SecurityOverviewStats />

      {/* 12. Emergency Response Panel */}
      <EmergencyBroadcastPanel />

      {/* 3. Live Camera Grid */}
      <LiveCameraGrid />

      {/* 8. Interactive Campus Security Map */}
      <InteractiveSecurityMap />

      {/* 5. Unknown Persons & 6. Restricted Area Monitoring Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UnknownPersonsPanel />
        <RestrictedAreaMonitoring />
      </div>

      {/* 9. Security AI Recommendations */}
      <SecurityAIRecommendations />

      {/* 10. Security Analytics Charts (Recharts) */}
      <SecurityAnalyticsCharts />

      {/* 4. Live Incidents Timeline & 7. Visitor Management Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LiveIncidentsTimeline />
        <VisitorManagementTable />
      </div>
    </motion.div>
  );
}
