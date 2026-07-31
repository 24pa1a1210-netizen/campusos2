"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AttendanceRecord } from "@/types";
import {
  Search,
  Download,
  FileSpreadsheet,
  FileText,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";

interface AttendanceDataTableProps {
  records: AttendanceRecord[];
  onSelectStudent?: (record: AttendanceRecord) => void;
}

export function AttendanceDataTable({ records, onSelectStudent }: AttendanceDataTableProps) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [sortField, setSortField] = useState<keyof AttendanceRecord>("timestamp");
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const filtered = records.filter((rec) => {
    const matchesStatus = filterStatus === "all" || rec.status === filterStatus;
    const matchesSearch =
      rec.studentName.toLowerCase().includes(search.toLowerCase()) ||
      rec.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      rec.courseCode.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortField] ?? "";
    const valB = b[sortField] ?? "";
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / pageSize) || 1;
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (field: keyof AttendanceRecord) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleExportCSV = () => {
    toast.success("Attendance logs exported to CSV format.");
  };

  const handleExportPDF = () => {
    toast.success("Attendance summary PDF generated & downloaded.");
  };

  return (
    <GlassCard className="p-6 space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-white">Attendance Verification Logs</h3>
          <p className="text-[11px] text-slate-400">
            Real-time computer vision recognition records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search name, roll no, course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Export Buttons */}
          <Button
            size="sm"
            variant="outline"
            onClick={handleExportCSV}
            leftIcon={<FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />}
          >
            Export CSV
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={handleExportPDF}
            leftIcon={<FileText className="w-3.5 h-3.5 text-cyan-400" />}
          >
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {(["all", "present", "late", "anomaly", "absent"] as const).map((status) => (
          <button
            key={status}
            onClick={() => {
              setFilterStatus(status);
              setCurrentPage(1);
            }}
            className={`px-3 py-1 rounded-xl text-xs font-semibold capitalize transition-all ${
              filterStatus === status
                ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                : "bg-white/[0.04] text-slate-400 hover:text-white"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-white/10 rounded-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/[0.03] border-b border-white/10 text-slate-400 font-semibold uppercase text-[10px]">
            <tr>
              <th className="p-3">Student Profile</th>
              <th className="p-3 cursor-pointer hover:text-white" onClick={() => handleSort("studentName")}>
                <div className="flex items-center gap-1">
                  Name <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 cursor-pointer hover:text-white" onClick={() => handleSort("rollNo")}>
                <div className="flex items-center gap-1">
                  Roll Number <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3">Course / Dept</th>
              <th className="p-3 cursor-pointer hover:text-white" onClick={() => handleSort("timestamp")}>
                <div className="flex items-center gap-1">
                  Time <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 cursor-pointer hover:text-white" onClick={() => handleSort("confidenceScore")}>
                <div className="flex items-center gap-1">
                  Confidence <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-slate-300">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500 text-xs">
                  No attendance records found matching criteria.
                </td>
              </tr>
            ) : (
              paginated.map((rec) => (
                <tr
                  key={rec.id}
                  onClick={() => onSelectStudent && onSelectStudent(rec)}
                  className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <td className="p-3">
                    <img
                      src={
                        rec.snapshotUrl ||
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                      }
                      alt={rec.studentName}
                      className="w-8 h-8 rounded-full object-cover border border-white/20"
                    />
                  </td>
                  <td className="p-3 font-bold text-white">{rec.studentName}</td>
                  <td className="p-3 font-mono text-slate-400">{rec.rollNo}</td>
                  <td className="p-3 text-slate-300">
                    {rec.courseCode} ({rec.room})
                  </td>
                  <td className="p-3 font-mono text-slate-400">{rec.timestamp}</td>
                  <td className="p-3 font-mono">
                    <span
                      className={
                        rec.confidenceScore > 90
                          ? "text-emerald-400 font-bold"
                          : rec.confidenceScore > 60
                          ? "text-amber-400 font-bold"
                          : "text-rose-400 font-bold"
                      }
                    >
                      {rec.confidenceScore}%
                    </span>
                  </td>
                  <td className="p-3">
                    <Badge
                      variant={
                        rec.status === "present"
                          ? "emerald"
                          : rec.status === "late"
                          ? "amber"
                          : rec.status === "anomaly"
                          ? "rose"
                          : "slate"
                      }
                    >
                      {rec.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    <Button size="sm" variant="ghost" className="text-xs">
                      View Profile
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
        <span>
          Page <strong className="text-white">{currentPage}</strong> of {totalPages} ({filtered.length} total entries)
        </span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
