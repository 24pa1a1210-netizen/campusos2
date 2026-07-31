"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { sidebarNavigation } from "@/constants/navigation";
import { IconHelper } from "@/components/ui/IconHelper";
import {
  Search,
  Command,
  X,
  ArrowRight,
  Sparkles,
  Users,
  GraduationCap,
  Building,
  FlaskConical,
  BookOpen,
  Calendar,
  FileText,
  Home,
  ShieldAlert,
  Bot,
  Brain,
  Layers,
} from "lucide-react";
import { studentsList, facultyList } from "@/lib/mock-data";
import { knowledgeDocuments, aiAgentsList } from "@/lib/campus-os-mock-data";

export function CommandPalette() {
  const router = useRouter();
  const { isCommandOpen, setCommandOpen } = useAppStore();
  const [query, setQuery] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");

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

  const q = query.toLowerCase();

  const filteredPages = sidebarNavigation.filter(
    (item) => item.title.toLowerCase().includes(q) || item.href.toLowerCase().includes(q)
  );

  const filteredStudents = studentsList.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.rollNo.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q)
  );

  const filteredFaculty = facultyList.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      f.department.toLowerCase().includes(q) ||
      f.designation.toLowerCase().includes(q)
  );

  const filteredDocs = knowledgeDocuments.filter(
    (d) =>
      d.title.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q))
  );

  const filteredAgents = aiAgentsList.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.department.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q)
  );

  const handleSelect = (href: string) => {
    setCommandOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-3xl rounded-3xl bg-[#080d1a] border border-cyan-500/40 shadow-2xl shadow-cyan-500/10 overflow-hidden z-10 space-y-0"
        >
          {/* Input Header Bar */}
          <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/[0.02]">
            <Search className="w-5 h-5 text-cyan-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Everything Search: Students, Faculty, Departments, Labs, Library, Circulars, AI Knowledge..."
              className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none font-medium"
            />
            <button
              onClick={() => setCommandOpen(false)}
              className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Scope Filter Chips */}
          <div className="px-4 py-2 border-b border-white/5 bg-slate-950/50 flex items-center gap-2 overflow-x-auto text-[11px] scrollbar-none">
            {["all", "students", "faculty", "knowledge", "agents", "pages"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg capitalize font-semibold transition-all ${
                  activeCategoryFilter === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results Area */}
          <div className="max-h-[420px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
            {/* AI Copilot Prompt Direct Trigger */}
            {query.length > 0 && (
              <button
                onClick={() => handleSelect(`/ai-assistant?prompt=${encodeURIComponent(query)}`)}
                className="w-full p-3 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-cyan-950/20 border border-purple-500/40 flex items-center justify-between text-xs text-purple-200 hover:border-purple-400 transition-all text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>
                    Ask Campus Copilot AI: <strong className="text-white">"{query}"</strong>
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-purple-400" />
              </button>
            )}

            {/* Pages Navigation */}
            {(activeCategoryFilter === "all" || activeCategoryFilter === "pages") && filteredPages.length > 0 && (
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <Layers className="w-3 h-3 text-cyan-400" /> OS Navigation Pages
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredPages.slice(0, 6).map((page) => (
                    <button
                      key={page.href}
                      onClick={() => handleSelect(page.href)}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/30 border border-transparent text-slate-300 hover:text-cyan-200 transition-all text-xs group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-slate-900 text-cyan-400 group-hover:bg-cyan-500/20">
                          <IconHelper name={page.icon} className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-white">{page.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Departmental Agents */}
            {(activeCategoryFilter === "all" || activeCategoryFilter === "agents") && filteredAgents.length > 0 && (
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <Bot className="w-3 h-3 text-purple-400" /> AI Department Agents
                </p>
                <div className="space-y-1.5">
                  {filteredAgents.slice(0, 3).map((agent) => (
                    <button
                      key={agent.id}
                      onClick={() => handleSelect(`/ai-agents?agentId=${agent.id}`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 text-slate-300 transition-colors text-xs text-left"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={agent.avatar}
                          alt={agent.name}
                          className="w-7 h-7 rounded-lg object-cover border border-white/20"
                        />
                        <div>
                          <p className="font-extrabold text-white">{agent.name}</p>
                          <p className="text-[10px] text-slate-400">{agent.role}</p>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-mono">
                        {agent.activeTasksCount} Active Tasks
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* AI Knowledge Hub Documents */}
            {(activeCategoryFilter === "all" || activeCategoryFilter === "knowledge") && filteredDocs.length > 0 && (
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <BookOpen className="w-3 h-3 text-emerald-400" /> AI Knowledge Documents
                </p>
                <div className="space-y-1.5">
                  {filteredDocs.slice(0, 3).map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => handleSelect(`/knowledge-hub?docId=${doc.id}`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 text-slate-300 transition-colors text-xs text-left"
                    >
                      <div className="space-y-0.5">
                        <p className="font-extrabold text-white">{doc.title}</p>
                        <p className="text-[10px] text-slate-400 line-clamp-1">{doc.summary}</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono shrink-0 ml-2">
                        {doc.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Students */}
            {(activeCategoryFilter === "all" || activeCategoryFilter === "students") && filteredStudents.length > 0 && (
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <Users className="w-3 h-3 text-cyan-400" /> Student AI Profiles
                </p>
                <div className="space-y-1.5">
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
                      <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                        GPA {stu.gpa}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Faculty */}
            {(activeCategoryFilter === "all" || activeCategoryFilter === "faculty") && filteredFaculty.length > 0 && (
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <GraduationCap className="w-3 h-3 text-indigo-400" /> Faculty AI Profiles
                </p>
                <div className="space-y-1.5">
                  {filteredFaculty.map((fac) => (
                    <button
                      key={fac.id}
                      onClick={() => handleSelect(`/faculty?id=${fac.id}`)}
                      className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-white/5 text-slate-300 transition-colors text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={fac.avatar}
                          alt={fac.name}
                          className="w-7 h-7 rounded-full object-cover border border-white/20"
                        />
                        <div className="text-left">
                          <p className="font-semibold text-white">{fac.name}</p>
                          <p className="text-[10px] text-slate-400">
                            {fac.designation} • {fac.department}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                        ⭐ {fac.rating}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Info Bar */}
          <div className="p-3 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-slate-500">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">ESC</kbd> to exit</span>
            <span className="text-cyan-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> CampusOS AI Everything Index Active
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
