"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  X,
  Sparkles,
  RefreshCw,
  Send,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";

interface CopilotVoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onSendVoiceQuery: (query: string) => void;
}

export function CopilotVoiceAssistant({
  isOpen,
  onClose,
  onSendVoiceQuery,
}: CopilotVoiceAssistantProps) {
  const [isListening, setIsListening] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [transcript, setTranscript] = useState("Which classrooms are empty right now for scheduling?");
  const [playbackSpeed, setPlaybackSpeed] = useState<"1x" | "1.25x" | "1.5x">("1x");

  // Simulated voice recognition cycling examples
  useEffect(() => {
    if (isListening) {
      const examples = [
        "Which classrooms are empty right now for scheduling?",
        "How many students are active on campus today?",
        "Show all active security alerts in Block B",
        "Which department has the lowest attendance rate?",
        "Which building consumes the most electricity?",
      ];
      let i = 0;
      const interval = setInterval(() => {
        i = (i + 1) % examples.length;
        setTranscript(examples[i]);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [isListening]);

  if (!isOpen) return null;

  const handleConfirmSpeech = () => {
    if (!transcript.trim()) return;
    onSendVoiceQuery(transcript);
    toast.success("Voice command dispatched to Campus Copilot!");
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Voice Assistant Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#0a0e1c] border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-500/20 z-10 overflow-hidden space-y-6 text-center"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Header */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Voice Copilot Interface
            </div>
            <h2 className="text-xl font-extrabold text-white">Campus Voice Intelligence</h2>
            <p className="text-xs text-slate-400">
              Speak naturally or edit transcript below to execute instant copilot queries.
            </p>
          </div>

          {/* Pulsing Listening Microphone Ring */}
          <div className="relative py-4 flex items-center justify-center">
            {/* Animated Pulsing Rings */}
            {isListening && (
              <>
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="absolute w-28 h-28 rounded-full bg-gradient-to-r from-purple-500/30 to-cyan-500/30 blur-md pointer-events-none"
                />
                <motion.div
                  animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.4 }}
                  className="absolute w-36 h-36 rounded-full bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 blur-lg pointer-events-none"
                />
              </>
            )}

            {/* Main Interactive Mic Button */}
            <button
              onClick={() => setIsListening(!isListening)}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-105 ${
                isListening
                  ? "bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 shadow-purple-500/50"
                  : "bg-slate-800 border border-white/10 text-slate-400"
              }`}
            >
              {isListening ? (
                <Mic className="w-9 h-9 animate-pulse" />
              ) : (
                <MicOff className="w-9 h-9" />
              )}
            </button>
          </div>

          {/* Animated Audio Waveform Bars */}
          <div className="h-10 flex items-center justify-center gap-1.5 px-4">
            {[40, 75, 100, 60, 30, 85, 95, 45, 70, 90, 50, 80, 35, 65, 90].map((h, i) => (
              <motion.div
                key={i}
                animate={
                  isListening
                    ? { height: [`${Math.max(15, h * 0.2)}%`, `${h}%`, `${Math.max(15, h * 0.3)}%`] }
                    : { height: "15%" }
                }
                transition={{ repeat: Infinity, duration: 0.8 + (i % 3) * 0.2, ease: "easeInOut" }}
                className={`w-1.5 rounded-full ${
                  isListening ? "bg-gradient-to-t from-purple-500 to-cyan-400" : "bg-slate-800"
                }`}
              />
            ))}
          </div>

          {/* Voice Input Transcript Box */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-left">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Transcript:
              </span>
              <button
                onClick={() => setTranscript("")}
                className="hover:text-white flex items-center gap-1 text-[10px]"
              >
                <RefreshCw className="w-3 h-3" /> Clear
              </button>
            </div>
            <textarea
              rows={2}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Listening for voice command... (e.g. 'Which classrooms are empty right now?')"
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none resize-none font-medium"
            />
          </div>

          {/* Voice Output Card (Frontend Audio Player Simulation) */}
          <div className="p-3.5 rounded-2xl bg-purple-950/20 border border-purple-500/30 text-xs space-y-2 text-left">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-300 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-purple-400" /> Voice Output Synthesizer
              </span>
              <button
                onClick={() =>
                  setPlaybackSpeed(playbackSpeed === "1x" ? "1.25x" : playbackSpeed === "1.25x" ? "1.5x" : "1x")
                }
                className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px]"
              >
                Speed: {playbackSpeed}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setIsPlayingAudio(!isPlayingAudio);
                  toast.info(isPlayingAudio ? "Speech output paused" : "Playing voice response...");
                }}
                className="w-8 h-8 rounded-xl bg-purple-500 text-slate-950 flex items-center justify-center shrink-0 font-bold"
              >
                {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>{isPlayingAudio ? "00:04" : "00:00"}</span>
                  <span>00:12</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-purple-400 rounded-full transition-all duration-300"
                    style={{ width: isPlayingAudio ? "35%" : "0%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Action Controls */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmSpeech}
              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Execute Query</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
