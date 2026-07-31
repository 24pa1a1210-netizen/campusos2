"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatMessage } from "@/types";
import { CopilotResponseCard } from "./CopilotResponseCard";
import { User, Sparkles, Bot, Copy, Check, Table as TableIcon } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CopilotMessageListProps {
  messages: ChatMessage[];
  isThinking: boolean;
  onSuggestedActionClick: (action: string) => void;
}

export function CopilotMessageList({
  messages,
  isThinking,
  onSuggestedActionClick,
}: CopilotMessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Auto Scroll to bottom whenever messages update or thinking status changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isThinking]);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Message copied to clipboard");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Helper to parse basic Markdown formatting (bold **text**, inline `code`, bullet points)
  const renderFormattedMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lIdx) => {
      // Check for bullet lines
      const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ");
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Split by ** for bold
      const parts = cleanLine.split(/(\*\*.*?\*\*|`.*?`)/g);

      const content = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={pIdx} className="font-extrabold text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={pIdx}
              className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono text-xs border border-white/10"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      });

      return (
        <React.Fragment key={lIdx}>
          {isBullet ? (
            <li className="ml-4 list-disc marker:text-cyan-400 py-0.5">{content}</li>
          ) : (
            <p className={lIdx > 0 ? "mt-2" : ""}>{content}</p>
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
    >
      <AnimatePresence initial={false}>
        {messages.map((msg) => {
          const isUser = msg.sender === "user";

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={cn(
                "flex items-start gap-3.5 max-w-4xl mx-auto",
                isUser ? "flex-row-reverse" : "flex-row"
              )}
            >
              {/* Sender Avatar */}
              <div
                className={cn(
                  "w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 border shadow-lg transition-transform",
                  isUser
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600 border-cyan-400/40 text-slate-950 font-bold"
                    : "bg-gradient-to-br from-purple-600 via-indigo-600 to-slate-900 border-purple-400/40 text-purple-200"
                )}
              >
                {isUser ? <User className="w-5 h-5" /> : <Sparkles className="w-5 h-5 text-cyan-300" />}
              </div>

              {/* Message Bubble & Content Container */}
              <div className={cn("space-y-3 flex-1 min-w-0", isUser ? "text-right" : "text-left")}>
                {/* Header info */}
                <div className={cn("flex items-center gap-2 text-[11px] font-mono text-slate-400", isUser ? "justify-end" : "justify-start")}>
                  <span className="font-semibold text-slate-300">
                    {isUser ? "Chancellor Vance" : "Campus Copilot AI"}
                  </span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Main Text Bubble */}
                <div className={cn("relative inline-block max-w-full text-xs sm:text-sm leading-relaxed rounded-2xl p-4 border backdrop-blur-md shadow-xl", isUser ? "bg-cyan-500/15 text-cyan-50 border-cyan-500/30 rounded-tr-none" : "bg-[#0b0f19]/90 text-slate-200 border-white/10 rounded-tl-none")}>
                  <div className="space-y-1">{renderFormattedMarkdown(msg.text)}</div>

                  {/* Copy Text Button */}
                  <button
                    onClick={() => handleCopyText(msg.id, msg.text)}
                    className={cn(
                      "absolute top-2 right-2 p-1.5 rounded-lg opacity-0 hover:opacity-100 transition-opacity bg-black/40 text-slate-400 hover:text-white"
                    )}
                    title="Copy response"
                  >
                    {copiedId === msg.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Rich AI Decision Intelligence Card (if present) */}
                {msg.copilotCard && (
                  <CopilotResponseCard
                    cardData={msg.copilotCard}
                    onApplyRecommendation={onSuggestedActionClick}
                  />
                )}

                {/* Legacy DataWidget backward compatibility fallback */}
                {msg.dataWidget && !msg.copilotCard && msg.dataWidget.type === "table" && (
                  <div className="p-3 rounded-xl bg-slate-900 border border-purple-500/30 space-y-2 text-xs">
                    <p className="font-bold text-purple-300 flex items-center gap-1.5">
                      <TableIcon className="w-3.5 h-3.5" /> {msg.dataWidget.title}
                    </p>
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-white/10 text-slate-400">
                        <tr>
                          <th className="p-1">Room</th>
                          <th className="p-1">Draw</th>
                          <th className="p-1">CO2</th>
                          <th className="p-1">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {msg.dataWidget.payload.map((row: any, i: number) => (
                          <tr key={i}>
                            <td className="p-1 font-bold text-white">{row.room}</td>
                            <td className="p-1 text-slate-300">{row.draw}</td>
                            <td className="p-1 text-amber-400">{row.co2}</td>
                            <td className="p-1 font-semibold text-rose-400">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Suggested Action Chips */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.suggestedActions.map((action, i) => (
                      <button
                        key={i}
                        onClick={() => onSuggestedActionClick(action)}
                        className="px-3 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-medium transition-all hover:scale-105"
                      >
                        ✨ {action}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Typing & Thinking Indicator Animation */}
      {isThinking && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 max-w-4xl mx-auto"
        >
          <div className="w-9 h-9 rounded-2xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-purple-400 animate-spin" />
          </div>
          <div className="p-3.5 rounded-2xl bg-[#0b0f19]/90 border border-purple-500/30 text-xs text-purple-300 flex items-center gap-2 rounded-tl-none shadow-xl">
            <span className="font-semibold font-mono">Campus Copilot AI is analyzing telemetry...</span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
