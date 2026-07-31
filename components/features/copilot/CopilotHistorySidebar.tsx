"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CopilotConversationSession } from "@/types";
import {
  MessageSquare,
  Plus,
  Pin,
  PinOff,
  Search,
  Trash2,
  Clock,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CopilotHistorySidebarProps {
  sessions: CopilotConversationSession[];
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
  onTogglePinSession: (id: string) => void;
  onDeleteSession: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function CopilotHistorySidebar({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onTogglePinSession,
  onDeleteSession,
  isCollapsed,
  onToggleCollapse,
}: CopilotHistorySidebarProps) {
  const [historySearch, setHistorySearch] = useState("");

  const filteredSessions = sessions.filter((s) =>
    s.title.toLowerCase().includes(historySearch.toLowerCase()) ||
    s.messages.some((m) => m.text.toLowerCase().includes(historySearch.toLowerCase()))
  );

  const pinnedSessions = filteredSessions.filter((s) => s.isPinned);
  const todaySessions = filteredSessions.filter((s) => s.group === "today" && !s.isPinned);
  const yesterdaySessions = filteredSessions.filter((s) => s.group === "yesterday" && !s.isPinned);
  const thisWeekSessions = filteredSessions.filter((s) => s.group === "this_week" && !s.isPinned);

  const renderGroup = (label: string, items: CopilotConversationSession[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-1">
        <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Clock className="w-3 h-3" /> {label}
        </p>
        {items.map((sess) => {
          const isActive = sess.id === activeSessionId;
          return (
            <div
              key={sess.id}
              className={cn(
                "group relative flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer border",
                isActive
                  ? "bg-gradient-to-r from-purple-500/20 to-indigo-500/10 text-purple-200 border-purple-500/40 font-semibold shadow-md shadow-purple-500/10"
                  : "bg-white/[0.02] text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] border-white/5"
              )}
              onClick={() => onSelectSession(sess.id)}
            >
              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                <MessageSquare
                  className={cn(
                    "w-4 h-4 shrink-0 transition-colors",
                    isActive ? "text-purple-400" : "text-slate-500 group-hover:text-slate-300"
                  )}
                />
                <div className="truncate">
                  <p className="truncate text-xs">{sess.title}</p>
                  <p className="text-[10px] text-slate-500 font-mono truncate">{sess.timestamp}</p>
                </div>
              </div>

              {/* Action Buttons (Pin/Unpin, Delete) */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePinSession(sess.id);
                  }}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-amber-400 transition-colors"
                  title={sess.isPinned ? "Unpin session" : "Pin session"}
                >
                  {sess.isPinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(sess.id);
                  }}
                  className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                  title="Delete session"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-[#080c16]/90 border border-white/10 rounded-2xl p-2 flex flex-col items-center gap-4 py-4 shrink-0 backdrop-blur-xl">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          title="Expand History Panel"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={onNewSession}
          className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20"
          title="New Copilot Session"
        >
          <Plus className="w-4 h-4" />
        </button>

        <div className="w-full h-[1px] bg-white/10" />

        <div className="flex-1 overflow-y-auto space-y-2 w-full flex flex-col items-center">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectSession(s.id)}
              className={cn(
                "p-2 rounded-xl text-xs font-semibold transition-all relative group",
                s.id === activeSessionId
                  ? "bg-purple-500/20 border border-purple-500/40 text-purple-300"
                  : "bg-white/[0.02] hover:bg-white/10 text-slate-400"
              )}
              title={s.title}
            >
              <MessageSquare className="w-4 h-4" />
              {s.isPinned && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside className="w-64 sm:w-72 bg-[#080c16]/90 border border-white/10 rounded-2xl p-4 flex flex-col space-y-4 shrink-0 backdrop-blur-xl shadow-2xl">
      {/* Header & Collapse */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-purple-400" />
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Recent AI History</h3>
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          title="Collapse Panel"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* New Session Button */}
      <button
        onClick={onNewSession}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold text-xs transition-all shadow-lg shadow-purple-500/20 active:scale-98"
      >
        <Plus className="w-4 h-4" />
        <span>+ New Copilot Session</span>
      </button>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
        <input
          type="text"
          value={historySearch}
          onChange={(e) => setHistorySearch(e.target.value)}
          placeholder="Search history..."
          className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
        />
      </div>

      {/* History Lists */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
        {renderGroup("Pinned Conversations", pinnedSessions)}
        {renderGroup("Today's Questions", todaySessions)}
        {renderGroup("Yesterday", yesterdaySessions)}
        {renderGroup("This Week", thisWeekSessions)}

        {filteredSessions.length === 0 && (
          <div className="text-center py-8 text-slate-500 text-xs">
            No matching conversations found
          </div>
        )}
      </div>
    </aside>
  );
}
