"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Search, UserCheck, Clock, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";

interface VisitorRecord {
  id: string;
  name: string;
  purpose: string;
  entryTime: string;
  exitTime: string;
  host: string;
  status: "Checked In" | "Checked Out" | "Overdue";
  passId: string;
}

export function VisitorManagementTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const visitors: VisitorRecord[] = [
    {
      id: "vis-1",
      name: "Vikram Malhotra",
      purpose: "NAAC Audit Inspector",
      entryTime: "08:30 AM",
      exitTime: "Expected 04:00 PM",
      host: "Dr. Eleanor Vance (Chancellor)",
      status: "Checked In",
      passId: "VIS-9021",
    },
    {
      id: "vis-2",
      name: "Meera Sen",
      purpose: "Guest Lecture Series",
      entryTime: "09:00 AM",
      exitTime: "11:30 AM",
      host: "Prof. Alistair (CS Chair)",
      status: "Checked Out",
      passId: "VIS-8842",
    },
    {
      id: "vis-3",
      name: "Robert Taylor",
      purpose: "HVAC System Maintenance Vendor",
      entryTime: "09:15 AM",
      exitTime: "Expected 01:00 PM",
      host: "Campus Facilities Ops",
      status: "Checked In",
      passId: "VIS-7712",
    },
    {
      id: "vis-4",
      name: "Anita Desai",
      purpose: "Parent Academic Consultation",
      entryTime: "08:15 AM",
      exitTime: "Expected 09:30 AM",
      host: "Academic Counseling Office",
      status: "Overdue",
      passId: "VIS-6523",
    },
  ];

  const filtered = visitors.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.purpose.toLowerCase().includes(search.toLowerCase()) ||
      v.host.toLowerCase().includes(search.toLowerCase()) ||
      v.passId.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = statusFilter === "all" || v.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Today's Registered Campus Visitors</h3>
          <p className="text-[11px] text-slate-400">RFID Visitor Badge Telemetry Roster</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search visitor, host, pass ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.success("Visitor roster exported to CSV")}
            leftIcon={<FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />}
          >
            Export Log
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border border-white/10 rounded-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.03] border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
            <tr>
              <th className="p-3">Visitor Name</th>
              <th className="p-3">Pass ID</th>
              <th className="p-3">Purpose</th>
              <th className="p-3">Institutional Host</th>
              <th className="p-3">Entry Time</th>
              <th className="p-3">Exit Time</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-300">
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="p-3 font-bold text-white">{v.name}</td>
                <td className="p-3 font-mono text-cyan-400">{v.passId}</td>
                <td className="p-3">{v.purpose}</td>
                <td className="p-3 text-slate-400">{v.host}</td>
                <td className="p-3 font-mono">{v.entryTime}</td>
                <td className="p-3 font-mono text-slate-400">{v.exitTime}</td>
                <td className="p-3">
                  <Badge
                    variant={
                      v.status === "Checked In"
                        ? "emerald"
                        : v.status === "Checked Out"
                        ? "slate"
                        : "rose"
                    }
                  >
                    {v.status.toUpperCase()}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
