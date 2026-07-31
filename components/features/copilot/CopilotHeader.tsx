"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Sparkles,
  Mic,
  Search,
  Command,
  FileText,
  Users,
  Shield,
  Calendar,
  Download,
  Bell,
  ChevronDown,
  Layers,
  Building,
  GraduationCap,
  FlaskConical,
  Eye,
  Filter,
} from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/use-app-store";

interface CopilotHeaderProps {
  onOpenVoiceAssistant: () => void;
  onOpenReportGenerator: () => void;
  onQuickAction: (actionName: string, promptText?: string) => void;
  selectedSearchCategory: string;
  setSelectedSearchCategory: (cat: string) => void;
  searchFilterQuery: string;
  setSearchFilterQuery: (q: string) => void;
}

export function CopilotHeader({
  onOpenVoiceAssistant,
  onOpenReportGenerator,
  onQuickAction,
  selectedSearchCategory,
  setSelectedSearchCategory,
  searchFilterQuery,
  setSearchFilterQuery,
}: CopilotHeaderProps) {
  const { setCommandOpen } = useAppStore();
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [searchCategoryOpen, setSearchCategoryOpen] = useState(false);

  const categories = [
    { id: "everything", label: "Everything", icon: Layers },
    { id: "students", label: "Students", icon: Users },
    { id: "faculty", label: "Faculty", icon: GraduationCap },
    { id: "departments", label: "Departments", icon: Building },
    { id: "buildings", label: "Buildings", icon: Building },
    { id: "classrooms", label: "Classrooms", icon: Calendar },
    { id: "labs", label: "Labs", icon: FlaskConical },
    { id: "visitors", label: "Visitors", icon: Eye },
    { id: "reports", label: "Reports", icon: FileText },
  ];

  const quickActionItems = [
    { name: "Generate Report", icon: FileText, action: () => onOpenReportGenerator() },
    {
      name: "Notify Faculty",
      icon: Bell,
      action: () => {
        onQuickAction("Notify Faculty", "Notify all department heads regarding emergency briefing");
        toast.success("Faculty notification dispatch dialog opened");
      },
    },
    {
      name: "View Attendance",
      icon: Users,
      action: () => {
        onQuickAction("View Attendance", "Show today's attendance");
      },
    },
    {
      name: "View Security",
      icon: Shield,
      action: () => {
        onQuickAction("View Security", "Show all active security alerts");
      },
    },
    {
      name: "Schedule Classroom",
      icon: Calendar,
      action: () => {
        onQuickAction("Schedule Classroom", "Which classrooms are empty right now for scheduling?");
      },
    },
    {
      name: "Export PDF",
      icon: Download,
      action: () => {
        toast.info("Generating PDF summary of current Campus Copilot intelligence...");
        setTimeout(() => toast.success("PDF Executive Briefing downloaded!"), 1200);
      },
    },
  ];

  return (
    <div className="bg-[#090d16]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 shadow-2xl relative overflow-hidden space-y-4">
      {/* Background Accent Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
        {/* Page Title & Subtitle */}
        <div className="flex items-start sm:items-center gap-3.5">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/30"
          >
            <Sparkles className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
                Campus Copilot
              </h1>
              <Badge variant="cyan" dot>
                Decision Intelligence
              </Badge>
              <Badge variant="purple" size="sm">
                Linear SaaS UI
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-medium">
              Ask anything about your campus. Real-time telemetry, predictive analytics & action center.
            </p>
          </div>
        </div>

        {/* Top Header Controls */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
          {/* Quick Actions Dropdown Menu */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuickActionsOpen(!quickActionsOpen)}
              className="border-white/10 hover:border-cyan-500/40 text-xs gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Quick Actions</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </Button>

            <AnimatePresence>
              {quickActionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-56 p-2 rounded-2xl bg-[#0b0f19] border border-white/15 shadow-2xl z-50 backdrop-blur-2xl space-y-1"
                >
                  <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Copilot Automations
                  </p>
                  {quickActionItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        item.action();
                        setQuickActionsOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-cyan-500/15 border border-transparent hover:border-cyan-500/20 transition-all text-left group"
                    >
                      <item.icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Voice Assistant Button */}
          <Button
            variant="glow"
            size="sm"
            onClick={onOpenVoiceAssistant}
            className="text-xs gap-2 rounded-xl shadow-lg shadow-purple-500/20 bg-gradient-to-r from-purple-600 to-indigo-600"
          >
            <Mic className="w-3.5 h-3.5 text-white animate-pulse" />
            <span className="hidden sm:inline">Voice Assistant</span>
          </Button>

          {/* Command Palette Ctrl+K Trigger Button */}
          <button
            onClick={() => setCommandOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-400 hover:text-white transition-colors"
            title="Open Copilot Command Palette"
          >
            <Command className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
              Ctrl + K
            </span>
          </button>
        </div>
      </div>

      {/* Smart Search Bar with Category Filter Pills */}
      <div className="pt-2 border-t border-white/5 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Category Dropdown Selector */}
        <div className="relative shrink-0">
          <button
            onClick={() => setSearchCategoryOpen(!searchCategoryOpen)}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-cyan-300 transition-colors w-full md:w-auto"
          >
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span className="capitalize">{selectedSearchCategory}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <AnimatePresence>
            {searchCategoryOpen && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute left-0 top-full mt-1 w-48 p-1.5 rounded-xl bg-[#0b0f19] border border-white/15 shadow-2xl z-50 backdrop-blur-xl space-y-0.5"
              >
                <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Smart Search Scope
                </p>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedSearchCategory(cat.id);
                      setSearchCategoryOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-left ${
                      selectedSearchCategory === cat.id
                        ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <cat.icon className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{cat.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Field for Smart Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchFilterQuery}
            onChange={(e) => setSearchFilterQuery(e.target.value)}
            placeholder={`Smart Search across ${selectedSearchCategory} (e.g. "Aarav Sharma", "Science Block B", "CO2 sensor")...`}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
          />
        </div>
      </div>
    </div>
  );
}
