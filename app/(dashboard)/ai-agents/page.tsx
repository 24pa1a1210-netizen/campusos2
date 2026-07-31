"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { aiAgentsList, AIAgent } from "@/lib/campus-os-mock-data";
import {
  Bot,
  Sparkles,
  Cpu,
  Activity,
  CheckCircle2,
  Send,
  Terminal,
  RefreshCw,
  Search,
  Sliders,
  Layers,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function AIAgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<AIAgent>(aiAgentsList[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [agentPrompt, setAgentPrompt] = useState("");
  const [logs, setLogs] = useState<string[]>([
    `[SYS_INIT] ${selectedAgent.name} initialized with institutional neural weights.`,
    `[MEMORY_SYNC] Synced active memory state (${selectedAgent.memoryUsage}).`,
    `[LOG_EVENT] ${selectedAgent.recentLog}`,
  ]);

  const filteredAgents = aiAgentsList.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAgent = (agent: AIAgent) => {
    setSelectedAgent(agent);
    setLogs([
      `[SYS_INIT] Switched active context to ${agent.name}.`,
      `[MEMORY_SYNC] Memory utilization: ${agent.memoryUsage}.`,
      `[LOG_EVENT] ${agent.recentLog}`,
    ]);
  };

  const handleDispatchTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentPrompt.trim()) return;

    const newLog = `[USER_DIRECTIVE] ${agentPrompt}`;
    setLogs((prev) => [newLog, ...prev]);
    const promptToClear = agentPrompt;
    setAgentPrompt("");

    toast.info(`Task dispatched to ${selectedAgent.name}`, {
      description: `Processing directive: "${promptToClear}"`,
    });

    setTimeout(() => {
      setLogs((prev) => [
        `[AGENT_EXECUTE] ${selectedAgent.name} completed action: "${promptToClear}". Output logged to audit trail.`,
        ...prev,
      ]);
      toast.success(`${selectedAgent.name} finished task successfully!`);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-100 selection:bg-purple-500/30">
      {/* Header */}
      <div className="bg-[#080d1a]/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-purple-500/25 shrink-0 border border-purple-400/40">
            <Bot className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Department Agents Hub</h1>
              <Badge variant="purple" dot>
                12 Institutional Agents Active
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Every university department has its own intelligent AI agent with memory, task queues, and autonomous capabilities.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Synchronized all 12 AI Departmental Agents!");
          }}
          className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 transition-colors flex items-center gap-2 shrink-0"
        >
          <RefreshCw className="w-4 h-4 text-purple-400" />
          <span>Sync All Agents</span>
        </button>
      </div>

      {/* Main 2-Column Agent Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Agent Selector List (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 12 AI Department Agents..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {filteredAgents.map((agent) => {
              const isSelected = agent.id === selectedAgent.id;
              return (
                <div
                  key={agent.id}
                  onClick={() => handleSelectAgent(agent)}
                  className={cn(
                    "p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 group relative overflow-hidden",
                    isSelected
                      ? "bg-gradient-to-r from-purple-950/40 via-indigo-950/20 to-slate-900 border-purple-500/50 shadow-lg shadow-purple-500/10"
                      : "bg-white/[0.02] hover:bg-white/[0.06] border-white/5"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="w-9 h-9 rounded-xl object-cover border border-white/20 shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-extrabold text-xs text-white group-hover:text-purple-300 transition-colors truncate">
                        {agent.name}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{agent.department}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 block font-bold">
                      {agent.activeTasksCount} Tasks
                    </span>
                    <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1 justify-end mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Online
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Agent Interactive Console (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <GlassCard className="p-6 border-purple-500/30 bg-[#070b16]/90 space-y-6 shadow-2xl relative overflow-hidden">
            {/* Agent Header Details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src={selectedAgent.avatar}
                  alt={selectedAgent.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-400/50 shadow-xl"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-extrabold text-white">{selectedAgent.name}</h2>
                    <Badge variant="purple" dot>
                      {selectedAgent.department}
                    </Badge>
                  </div>
                  <p className="text-xs text-purple-300 font-medium mt-0.5">{selectedAgent.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 block">Memory Load</span>
                  <span className="font-bold text-cyan-300">{selectedAgent.memoryUsage}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 block">Active Tasks</span>
                  <span className="font-bold text-purple-300">{selectedAgent.activeTasksCount} Queued</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300 leading-relaxed">
              <span className="text-purple-400 font-bold">Agent Mission:</span> {selectedAgent.description}
            </div>

            {/* Agent Capabilities Tags */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-purple-400" /> Agent Capabilities & Autonomous Workflows
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedAgent.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{cap}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Agent Command Terminal & Directives */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Dispatch Directive to {selectedAgent.name}
              </h4>

              <form onSubmit={handleDispatchTask} className="flex items-center gap-2">
                <input
                  type="text"
                  value={agentPrompt}
                  onChange={(e) => setAgentPrompt(e.target.value)}
                  placeholder={`Instruct ${selectedAgent.name} (e.g. 'Audit attendance drop in CS-401', 'Generate placement roster')...`}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 focus:border-purple-400 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <Button type="submit" variant="glow" className="rounded-xl px-5 bg-gradient-to-r from-purple-600 to-indigo-600">
                  <Send className="w-4 h-4" />
                  <span>Execute</span>
                </Button>
              </form>

              {/* Agent Log Console */}
              <div className="p-4 rounded-2xl bg-black/80 border border-white/10 font-mono text-xs text-slate-300 space-y-1.5 max-h-48 overflow-y-auto">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2 font-bold flex items-center gap-1">
                  <Activity className="w-3 h-3 text-emerald-400 animate-pulse" /> Live Telemetry Log Output:
                </p>
                {logs.map((l, i) => (
                  <p key={i} className="text-cyan-300 leading-relaxed font-mono text-[11px]">
                    {l}
                  </p>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
