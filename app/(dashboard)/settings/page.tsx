"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Settings,
  Sliders,
  Shield,
  Webhook,
  Palette,
  Save,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [faceConfidence, setFaceConfidence] = useState(95);
  const [noiseSensitivity, setNoiseSensitivity] = useState(70);
  const [activeTab, setActiveTab] = useState<"ai" | "rbac" | "webhooks" | "branding">("ai");

  const handleSaveSettings = () => {
    toast.success("Institutional Settings & AI Thresholds Saved Successfully");
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              System Settings & AI Model Tuning
            </h1>
            <Badge variant="cyan">Enterprise System Config</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Tune computer vision parameters, manage role permissions (RBAC), and configure third-party LMS / ERP webhooks.
          </p>
        </div>

        <Button variant="glow" size="sm" onClick={handleSaveSettings} leftIcon={<Save className="w-4 h-4" />}>
          Save All Changes
        </Button>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 border-b border-white/10 pb-3 overflow-x-auto">
        {[
          { id: "ai", label: "AI & Model Tuning", icon: Sliders },
          { id: "rbac", label: "RBAC Permissions", icon: Shield },
          { id: "webhooks", label: "LMS / ERP Webhooks", icon: Webhook },
          { id: "branding", label: "White-Label Branding", icon: Palette },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                : "bg-white/[0.04] text-slate-400 hover:text-white"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* AI Model Tuning Tab */}
      {activeTab === "ai" && (
        <GlassCard glow="cyan" className="space-y-6">
          <h3 className="font-bold text-lg text-white">Computer Vision & Sensor AI Sensitivity</h3>

          <div className="space-y-6 max-w-2xl">
            {/* Face Detection Confidence Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-200">Facial Verification Match Threshold</span>
                <span className="text-cyan-400 font-mono">{faceConfidence}% Match</span>
              </div>
              <input
                type="range"
                min={70}
                max={99}
                value={faceConfidence}
                onChange={(e) => setFaceConfidence(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2"
              />
              <p className="text-[11px] text-slate-400">
                Higher values reduce false positive attendance logs but require clear camera angles.
              </p>
            </div>

            {/* Noise Sensitivity Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-200">Acoustic Noise Anomaly Alert Threshold</span>
                <span className="text-purple-400 font-mono">{noiseSensitivity} dB</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={noiseSensitivity}
                onChange={(e) => setNoiseSensitivity(Number(e.target.value))}
                className="w-full accent-purple-400 bg-slate-800 rounded-lg h-2"
              />
              <p className="text-[11px] text-slate-400">
                Triggers an alert when ambient classroom noise exceeds set decibel level for &gt;5 seconds.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* RBAC Matrix Tab */}
      {activeTab === "rbac" && (
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-lg text-white">Role-Based Access Control (RBAC) Matrix</h3>
          <p className="text-xs text-slate-400">Configure permission boundaries for institution staff.</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.02] border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
                <tr>
                  <th className="p-3">Permission Scope</th>
                  <th className="p-3">Chancellor</th>
                  <th className="p-3">Dean</th>
                  <th className="p-3">Faculty</th>
                  <th className="p-3">Security</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="p-3 font-semibold text-white">Trigger Campus Lockdown</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                  <td className="p-3 text-rose-400">✗ Denied</td>
                  <td className="p-3 text-rose-400">✗ Denied</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-white">Override AI Attendance</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                  <td className="p-3 text-emerald-400">✓ Class Only</td>
                  <td className="p-3 text-rose-400">✗ Denied</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-white">Export NAAC / NIRF Reports</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                  <td className="p-3 text-emerald-400">✓ Full</td>
                  <td className="p-3 text-rose-400">✗ Denied</td>
                  <td className="p-3 text-rose-400">✗ Denied</td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Webhooks Tab */}
      {activeTab === "webhooks" && (
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-lg text-white">Third-Party LMS & ERP Webhook Integrations</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Canvas LMS", desc: "Syncs attendance logs automatically into Canvas Gradebook", connected: true },
              { name: "Blackboard Learn", desc: "Real-time class roster synchronization", connected: true },
              { name: "Ellucian Banner ERP", desc: "Student enrollment & tuition audit sync", connected: true },
              { name: "Workday Higher Ed", desc: "Faculty payroll & shift tracking", connected: false },
            ].map((wh) => (
              <div
                key={wh.name}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between"
              >
                <div>
                  <p className="font-bold text-xs text-white">{wh.name}</p>
                  <p className="text-[11px] text-slate-400">{wh.desc}</p>
                </div>
                <Badge variant={wh.connected ? "emerald" : "slate"}>
                  {wh.connected ? "Active" : "Connect"}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Branding Tab */}
      {activeTab === "branding" && (
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-lg text-white">White-Label Institution Branding</h3>
          <div className="space-y-4 max-w-xl">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">University / College Full Name</label>
              <input
                type="text"
                defaultValue="St. Stanford University of Technology"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Custom Domain CNAME</label>
              <input
                type="text"
                defaultValue="campusos.stanford.edu"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
