"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { knowledgeDocuments, KnowledgeDocument } from "@/lib/campus-os-mock-data";
import {
  BookOpenCheck,
  Search,
  Sparkles,
  FileText,
  Shield,
  Download,
  Filter,
  Bot,
  Send,
  CheckCircle2,
  Lock,
  Calendar,
  Award,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function KnowledgeHubPage() {
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDocument>(knowledgeDocuments[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [qaQuery, setQaQuery] = useState("");
  const [qaAnswer, setQaAnswer] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const categories = [
    "all",
    "Policies",
    "NAAC/NBA",
    "Hostel Rules",
    "Placements",
    "Academic Calendar",
  ];

  const filteredDocs = knowledgeDocuments.filter((doc) => {
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAskKnowledgeAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaQuery.trim()) return;

    setIsThinking(true);
    const q = qaQuery;
    setQaQuery("");

    setTimeout(() => {
      setIsThinking(false);
      if (q.toLowerCase().includes("attendance") || q.toLowerCase().includes("exam")) {
        setQaAnswer(
          `According to Section 4.2 of the Academic Regulation Policy: A minimum of 75% attendance is required to appear for Semester Examinations. Students with 65-74% attendance due to medical reasons require Chancellor sanction.`
        );
      } else if (q.toLowerCase().includes("curfew") || q.toLowerCase().includes("hostel")) {
        setQaAnswer(
          `Per the Official Hostel Rules Document: Inward curfew is strictly 10:00 PM. Digital outpasses must be requested via CampusOS at least 4 hours prior with SMS parent approval.`
        );
      } else if (q.toLowerCase().includes("placement") || q.toLowerCase().includes("code")) {
        setQaAnswer(
          `Per the Placement Cell Policy: CampusOS enforces a One-Student-One-Job rule once a candidate receives a salary offer exceeding $12,000/yr.`
        );
      } else {
        setQaAnswer(
          `Based on institutional NAAC & Academic dossiers: CampusOS AI verified query context against official policy vaults. All guidelines enforce strict institutional compliance.`
        );
      }
      toast.success("AI Knowledge Assistant retrieved policy answer");
    }, 700);
  };

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Page Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-400/40">
            <BookOpenCheck className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Institutional Knowledge Hub</h1>
              <Badge variant="cyan" dot>
                Institutional Vault
              </Badge>
              <Badge variant="purple" size="sm">
                NAAC / NBA Audited
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Trained on College Circulars, Handbooks, Regulations, NAAC/NBA Dossiers, Exam Rules, and Hostel Policies.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Knowledge Vault re-indexed with latest institutional circulars!");
          }}
          className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Re-index AI Knowledge</span>
        </button>
      </div>

      {/* AI Knowledge Assistant Interactive Q&A Console */}
      <GlassCard className="p-6 border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900 to-purple-950/20 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Institutional Policy & Regulation AI Assistant
            </h2>
          </div>
          <span className="text-[10px] text-cyan-300 font-mono">Answers derived strictly from verified documents</span>
        </div>

        <form onSubmit={handleAskKnowledgeAI} className="flex items-center gap-2">
          <input
            type="text"
            value={qaQuery}
            onChange={(e) => setQaQuery(e.target.value)}
            placeholder="Ask anything from college rules & policies (e.g. 'What is the attendance rule for exams?', 'What are curfew timings?')..."
            className="flex-1 px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/15 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <Button type="submit" variant="glow" className="rounded-2xl px-6 bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold">
            <Send className="w-4 h-4 text-slate-950" />
            <span>Query Vault</span>
          </Button>
        </form>

        {isThinking && (
          <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
            <span>Searching NAAC dossiers, exam handbooks, and policy circulars...</span>
          </div>
        )}

        {qaAnswer && !isThinking && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-black/60 border border-cyan-500/40 text-xs text-slate-100 leading-relaxed space-y-2"
          >
            <div className="flex items-center justify-between text-cyan-300 font-bold text-[11px]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Institutional Answer
              </span>
              <span className="font-mono">100% Policy Match</span>
            </div>
            <p>{qaAnswer}</p>
          </motion.div>
        )}
      </GlassCard>

      {/* Main Document Repository Grid */}
      <div className="space-y-4">
        {/* Search & Category Filter Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents by title, policy category, or tags..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap capitalize text-xs",
                  selectedCategory === cat
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Documents Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc) => (
            <motion.div
              key={doc.id}
              whileHover={{ y: -3 }}
              className="p-5 rounded-2xl bg-[#080d1a]/90 hover:bg-[#0c1426] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3 shadow-xl backdrop-blur-md flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    {doc.category}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{doc.size}</span>
                </div>

                <h3 className="font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                  {doc.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{doc.summary}</p>
              </div>

              <div className="pt-3 border-t border-white/5 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {doc.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-400 text-[10px]">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    toast.success(`Downloaded "${doc.title}" PDF`);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-cyan-500 text-slate-300 hover:text-slate-950 font-extrabold text-xs transition-all flex items-center justify-center gap-2 border border-white/10"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Verified PDF</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
