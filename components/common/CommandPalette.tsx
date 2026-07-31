"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { sidebarNavigation } from "@/constants/navigation";
import { IconHelper } from "@/components/ui/IconHelper";
import { Search, Command, X, ArrowRight, Sparkles, User, ShieldAlert, FileText } from "lucide-react";
import { studentsList, facultyList } from "@/lib/mock-data";

export function CommandPalette() {
  const router = useRouter();
  const { isCommandOpen, setCommandOpen } = useAppStore();
  const [query, setQuery] = useState("");

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!isCommandOpen);
      }
      if (e.key === "Escape" && isCommandOpen) {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandOpen, setCommandOpen]);

  if (!isCommandOpen) return null;

  const filteredPages = sidebarNavigation.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredStudents = studentsList.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(query.toLowerCase()) ||
    s.department.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    setCommandOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl rounded-2xl bg-[#090d16] border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 overflow-hidden z-10"
        >
          {/* Input Header */}
          <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/[0.02]">
            <Search className="w-5 h-5 text-cyan-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages, students, faculty, CCTV cameras, or AI prompts..."
              className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={() => setCommandOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-96 overflow-y-auto p-3 space-y-4">
            {/* Pages Category */}
            {filteredPages.length > 0 && (
              <div>
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Navigation Pages
                </p>
                <div className="space-y-1">
                  {filteredPages.map((page) => (
                    <button
                      key={page.href}
                      onClick={() => handleSelect(page.href)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-transparent text-slate-300 hover:text-cyan-200 transition-all text-xs group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-slate-800 text-cyan-400 group-hover:bg-cyan-500/20">
                          <IconHelper name={page.icon} className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{page.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Students Category */}
            {query.length > 0 && filteredStudents.length > 0 && (
              <div>
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Matching Student Profiles
                </p>
                <div className="space-y-1">
                  {filteredStudents.map((stu) => (
                    <button
                      key={stu.id}
                      onClick={() => handleSelect(`/students?id=${stu.id}`)}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-white/5 text-slate-300 transition-colors text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={stu.avatar}
                          alt={stu.name}
                          className="w-7 h-7 rounded-full object-cover border border-white/20"
                        />
                        <div className="text-left">
                          <p className="font-semibold text-white">{stu.name}</p>
                          <p className="text-[10px] text-slate-400">
                            {stu.rollNo} • {stu.department}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                        GPA {stu.gpa}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Assistant Quick Actions */}
            <div>
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                AI Copilot Shortcuts
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => handleSelect("/ai-assistant?prompt=Predict%20midterm%20attendance")}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs hover:bg-purple-500/20 transition-all text-left"
                >
                  <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="truncate">Predict midterm attendance trends</span>
                </button>
                <button
                  onClick={() => handleSelect("/ai-assistant?prompt=Find%20unoccupied%20labs")}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs hover:bg-cyan-500/20 transition-all text-left"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">Find unoccupied labs now</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="p-3 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-slate-500">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">ESC</kbd> to exit</span>
            <span className="text-cyan-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> CampusOS AI Search Index Active
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
