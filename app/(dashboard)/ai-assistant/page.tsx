"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ChatMessage, CopilotConversationSession, AIRecommendation } from "@/types";
import {
  initialSessions,
  resolveCopilotQuery,
  initialCampusInsights,
} from "@/components/features/copilot/copilot-mock-data";
import { CopilotHeader } from "@/components/features/copilot/CopilotHeader";
import { CopilotHistorySidebar } from "@/components/features/copilot/CopilotHistorySidebar";
import { CopilotRightSidebar } from "@/components/features/copilot/CopilotRightSidebar";
import { CopilotInsightsTicker } from "@/components/features/copilot/CopilotInsightsTicker";
import { CopilotRecommendations } from "@/components/features/copilot/CopilotRecommendations";
import { CopilotSuggestedQuestions } from "@/components/features/copilot/CopilotSuggestedQuestions";
import { CopilotMessageList } from "@/components/features/copilot/CopilotMessageList";
import { CopilotVoiceAssistant } from "@/components/features/copilot/CopilotVoiceAssistant";
import { CopilotReportGeneratorModal } from "@/components/features/copilot/CopilotReportGeneratorModal";
import {
  Send,
  Paperclip,
  Sparkles,
  Mic,
  ArrowUpRight,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";

export default function CampusCopilotPage() {
  const [sessions, setSessions] = useState<CopilotConversationSession[]>(initialSessions);
  const [activeSessionId, setActiveSessionId] = useState<string>("sess-1");
  const [inputQuery, setInputQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  // Layout UI Toggles
  const [isHistoryCollapsed, setIsHistoryCollapsed] = useState(false);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Search filter query & scope
  const [selectedSearchCategory, setSelectedSearchCategory] = useState("everything");
  const [searchFilterQuery, setSearchFilterQuery] = useState("");

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];

  // Handle Query Submission
  const handleSendQuery = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    // Append user message to active session
    setSessions((prev) =>
      prev.map((sess) =>
        sess.id === activeSessionId
          ? { ...sess, messages: [...sess.messages, userMessage] }
          : sess
      )
    );

    setInputQuery("");
    setIsThinking(true);

    // Simulate AI Decision Intelligence Synthesis
    setTimeout(() => {
      const responseData = resolveCopilotQuery(query);

      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        copilotCard: responseData.copilotCard,
        suggestedActions: [
          "Export report as PDF",
          "Notify Chancellor & Deans",
          "View related analytics",
        ],
      };

      setSessions((prev) =>
        prev.map((sess) =>
          sess.id === activeSessionId
            ? { ...sess, messages: [...sess.messages, aiMessage] }
            : sess
        )
      );

      setIsThinking(false);
      toast.success("Campus Copilot synthesis complete", {
        description: "Decision intelligence card generated.",
      });
    }, 700);
  };

  // Handle Session Creation
  const handleNewSession = () => {
    const newSess: CopilotConversationSession = {
      id: `sess-${Date.now()}`,
      title: "New Copilot Query Session",
      group: "today",
      isPinned: false,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      messages: [
        {
          id: `ai-init-${Date.now()}`,
          sender: "ai",
          text: "Greetings Chancellor Vance. I am Campus Copilot, your institutional AI Decision Intelligence Engine. How can I assist you with your campus today?",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
    };

    setSessions((prev) => [newSess, ...prev]);
    setActiveSessionId(newSess.id);
    toast.info("Created new Campus Copilot session");
  };

  const handleTogglePinSession = (id: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isPinned: !s.isPinned } : s))
    );
  };

  const handleDeleteSession = (id: string) => {
    if (sessions.length <= 1) {
      toast.error("Cannot delete sole remaining session.");
      return;
    }
    setSessions((prev) => prev.filter((s) => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(sessions.find((s) => s.id !== id)?.id || sessions[0].id);
    }
    toast.info("Session removed from history");
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] flex flex-col space-y-4 pb-6 font-sans text-slate-100 selection:bg-cyan-500/30">
      {/* Copilot Header */}
      <CopilotHeader
        onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
        onOpenReportGenerator={() => setIsReportModalOpen(true)}
        onQuickAction={(actionName, promptText) => {
          if (promptText) handleSendQuery(promptText);
        }}
        selectedSearchCategory={selectedSearchCategory}
        setSelectedSearchCategory={setSelectedSearchCategory}
        searchFilterQuery={searchFilterQuery}
        setSearchFilterQuery={setSearchFilterQuery}
      />

      {/* Main 3-Column SaaS Layout */}
      <div className="flex-1 flex gap-4 overflow-hidden relative">
        {/* Recent AI Conversations Sidebar */}
        <CopilotHistorySidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSelectSession={setActiveSessionId}
          onNewSession={handleNewSession}
          onTogglePinSession={handleTogglePinSession}
          onDeleteSession={handleDeleteSession}
          isCollapsed={isHistoryCollapsed}
          onToggleCollapse={() => setIsHistoryCollapsed(!isHistoryCollapsed)}
        />

        {/* Center Workspace Area */}
        <div className="flex-1 flex flex-col min-w-0 space-y-4 overflow-hidden">
          {/* AI Automated Campus Insights Ticker Bar */}
          <CopilotInsightsTicker
            onSelectInsight={(text) => handleSendQuery(text)}
          />

          {/* Chat Window Container */}
          <GlassCard className="flex-1 border-purple-500/20 bg-[#070b15]/90 flex flex-col min-h-[480px] overflow-hidden p-0 relative shadow-2xl">
            {/* Conversation Messages */}
            <CopilotMessageList
              messages={activeSession.messages}
              isThinking={isThinking}
              onSuggestedActionClick={(actionText) => handleSendQuery(actionText)}
            />

            {/* Bottom Floating Interactive Panels: Suggested Questions & Input Field */}
            <div className="p-4 bg-[#090d19]/95 border-t border-white/10 space-y-3 backdrop-blur-xl">
              {/* Suggested Questions Grid (If conversation is short or at bottom) */}
              {activeSession.messages.length <= 3 && (
                <CopilotSuggestedQuestions
                  onSelectQuestion={(qText) => handleSendQuery(qText)}
                />
              )}

              {/* Chat Input Field */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendQuery();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder="Ask Campus Copilot anything (e.g. 'Which classrooms are empty right now?', 'Show today's attendance')..."
                    className="w-full pl-4 pr-20 py-3.5 rounded-2xl bg-white/[0.04] border border-white/15 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none backdrop-blur-md shadow-inner transition-all"
                  />
                  <div className="absolute right-3 top-3.5 flex items-center gap-2 text-slate-400">
                    <button
                      type="button"
                      onClick={() => toast.info("Attachment scanner ready for document upload")}
                      className="hover:text-white transition-colors"
                      title="Attach documents / logs"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVoiceAssistantOpen(true)}
                      className="hover:text-cyan-400 transition-colors"
                      title="Voice input"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="glow"
                  className="rounded-2xl px-5 py-3.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Ask Copilot</span>
                </Button>
              </form>
            </div>
          </GlassCard>

          {/* AI Recommendations Cards Shelf */}
          <CopilotRecommendations
            onSelectRecommendation={(rec: AIRecommendation) =>
              handleSendQuery(`Execute recommendation: "${rec.title}"`)
            }
          />
        </div>

        {/* Right Sidebar (Campus Summary, Health Gauge, Active Alerts) */}
        {showRightSidebar && (
          <CopilotRightSidebar
            onQuickPrompt={(promptText) => handleSendQuery(promptText)}
          />
        )}
      </div>

      {/* Modals & Overlays */}
      <CopilotVoiceAssistant
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
        onSendVoiceQuery={(query) => handleSendQuery(query)}
      />

      <CopilotReportGeneratorModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onReportGenerated={(reportTitle) => {
          handleSendQuery(`Generate ${reportTitle} with full metrics summary.`);
        }}
      />
    </div>
  );
}
