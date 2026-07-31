"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { reportItems } from "@/lib/mock-data";
import { ReportItem } from "@/types";
import {
  FileText,
  Download,
  Calendar,
  Eye,
  CheckCircle2,
  Plus,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>(reportItems);
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);

  const handleGenerateNewReport = (type: string) => {
    toast.info(`Generating ${type} Accreditation Audit Report...`);
    setTimeout(() => {
      const newReport: ReportItem = {
        id: `rep-${Date.now()}`,
        title: `${type} Real-Time Compliance Audit export`,
        type: type as any,
        generatedAt: "2026-07-31",
        size: "12.4 MB",
        format: "PDF",
        status: "ready",
        downloads: 1,
      };
      setReports((prev) => [newReport, ...prev]);
      toast.success(`${type} Accreditation PDF generated successfully!`);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Accreditation & Institutional Reports Engine
            </h1>
            <Badge variant="cyan" dot>
              NAAC / NIRF Ready
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Generate 1-click standardized compliance documents for NAAC, NIRF, ABET, and ISO 21001 audits directly from live campus telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="glow"
            size="sm"
            onClick={() => handleGenerateNewReport("NAAC")}
            leftIcon={<Sparkles className="w-4 h-4" />}
          >
            Generate NAAC A++ PDF
          </Button>
        </div>
      </div>

      {/* Preset Audit Generation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { type: "NAAC", title: "NAAC Grade A++ Audit", desc: "Institutional & AI attendance audit logs" },
          { type: "NIRF", title: "NIRF Ranking Export", desc: "National institutional ranking framework" },
          { type: "ABET", title: "ABET Engineering Log", desc: "Outcome-based education metrics" },
          { type: "ISO21001", title: "ISO 21001 Energy Audit", desc: "Educational organization management system" },
        ].map((preset) => (
          <GlassCard key={preset.type} glow="cyan" className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400">{preset.type}</span>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="font-bold text-sm text-white">{preset.title}</h3>
            <p className="text-[11px] text-slate-400">{preset.desc}</p>
            <Button
              size="sm"
              variant="outline"
              className="w-full text-xs"
              onClick={() => handleGenerateNewReport(preset.type)}
            >
              Generate Export
            </Button>
          </GlassCard>
        ))}
      </div>

      {/* Generated Reports Table */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-white">Generated Compliance Reports Repository</h3>
            <p className="text-[11px] text-slate-400">Download ready PDF and CSV documents</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.02] border-b border-white/10 text-slate-400 uppercase font-semibold text-[10px]">
              <tr>
                <th className="p-3">Report Document Name</th>
                <th className="p-3">Audit Standard</th>
                <th className="p-3">Date Generated</th>
                <th className="p-3">Format & Size</th>
                <th className="p-3">Downloads</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-3 font-semibold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>{rep.title}</span>
                  </td>
                  <td className="p-3">
                    <Badge variant="cyan">{rep.type}</Badge>
                  </td>
                  <td className="p-3 text-slate-400 font-mono">{rep.generatedAt}</td>
                  <td className="p-3 text-slate-300 font-mono">
                    {rep.format} • {rep.size}
                  </td>
                  <td className="p-3 text-slate-400 font-mono">{rep.downloads}</td>
                  <td className="p-3 text-right space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedReport(rep);
                        toast.info(`Opening preview for ${rep.title}`);
                      }}
                    >
                      <Eye className="w-3.5 h-3.5 mr-1" /> Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toast.success(`Downloading ${rep.title} (${rep.format})`)}
                    >
                      <Download className="w-3.5 h-3.5 mr-1" /> Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
