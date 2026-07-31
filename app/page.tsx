"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Building2,
  Users,
  LineChart,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Play,
  Cpu,
  Lock,
  Globe,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "attendance" | "classrooms" | "security">("dashboard");
  const [studentCount, setStudentCount] = useState(12000);
  const [facultyCount, setFacultyCount] = useState(450);

  // ROI Math
  const annualSavings = Math.round(studentCount * 42 + facultyCount * 180);
  const hoursSavedPerFaculty = 6.4;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans">
      {/* Background Neon Gradients */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-blue-500/10 blur-[140px] pointer-events-none -z-10" />

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-white/10 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Sparkles className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-white">CampusOS</span>
            <span className="ml-1 text-xs font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              AI
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
          <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
          <a href="#demo" className="hover:text-cyan-400 transition-colors">Live OS Demo</a>
          <a href="#roi" className="hover:text-cyan-400 transition-colors">ROI Calculator</a>
          <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="glow" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Launch Portal
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-16 pt-20 pb-16 max-w-7xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold backdrop-blur-md shadow-lg shadow-cyan-500/10"
        >
          <Badge variant="cyan" dot>
            Next-Gen University Intelligence
          </Badge>
          <span>Series A Institutional Operating System</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-tight"
        >
          The AI Operating System for{" "}
          <span className="text-gradient-cyan">Modern Universities</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          Replace fragmented legacy university software with an unified, startup-grade AI platform. Computer-vision attendance, IoT classroom optimization, real-time perimeter security, and predictive student risk modeling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <Link href="/dashboard">
            <Button variant="glow" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Explore Live System
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg" leftIcon={<Play className="w-4 h-4 fill-current" />}>
              Watch Interactive Demo
            </Button>
          </Link>
        </motion.div>

        {/* Live Campus Telemetry Ticker */}
        <div className="pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <p className="text-2xl sm:text-3xl font-extrabold text-cyan-400">99.8%</p>
            <p className="text-xs text-slate-400 mt-1">Computer Vision Accuracy</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">18.4%</p>
            <p className="text-xs text-slate-400 mt-1">Energy Reduction / Campus</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <p className="text-2xl sm:text-3xl font-extrabold text-purple-400">6.4 Hrs</p>
            <p className="text-xs text-slate-400 mt-1">Saved Per Faculty / Week</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-400">&lt; 50ms</p>
            <p className="text-xs text-slate-400 mt-1">Edge Threat AI Detection</p>
          </div>
        </div>
      </section>

      {/* Interactive Live Demo Preview Section */}
      <section id="demo" className="px-6 lg:px-16 py-16 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-white">Experience CampusOS Intelligence</h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Switch between core modules to preview how CampusOS AI transforms campus infrastructure in real time.
          </p>
        </div>

        {/* Tab Switchers */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-2">
          {[
            { id: "dashboard", label: "Executive Dashboard", icon: LineChart },
            { id: "attendance", label: "AI Attendance Stream", icon: UserCheck },
            { id: "classrooms", label: "Classroom IoT", icon: Building2 },
            { id: "security", label: "CCTV Security Matrix", icon: ShieldCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25"
                  : "bg-white/[0.04] text-slate-400 hover:text-white border border-white/10"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Preview Frame */}
        <GlassCard className="p-2 sm:p-4 border-cyan-500/30 glow-cyan">
          <div className="rounded-xl overflow-hidden bg-[#070b14] border border-white/10 p-6 min-h-[400px] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  campusos://system-core/{activeTab}.live
                </span>
              </div>
              <Badge variant="cyan" dot>
                Live Simulated Telemetry
              </Badge>
            </div>

            {/* Tab Specific Interactive Previews */}
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <p className="text-xs text-slate-400">Campus Health Score</p>
                  <p className="text-3xl font-bold text-cyan-400">96.8 / 100</p>
                  <p className="text-[11px] text-emerald-400">↑ 3.2% vs last month</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <p className="text-xs text-slate-400">Active Students On-Campus</p>
                  <p className="text-3xl font-bold text-white">14,892</p>
                  <p className="text-[11px] text-cyan-400">CV Verified</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <p className="text-xs text-slate-400">Active Security AI Cameras</p>
                  <p className="text-3xl font-bold text-emerald-400">128 Nodes</p>
                  <p className="text-[11px] text-slate-400">0 Critical Threats</p>
                </div>
              </div>
            )}

            {activeTab === "attendance" && (
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 my-auto">
                <div className="w-full md:w-1/2 p-4 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 animate-pulse" /> LIVE CAMERA FEED - LAB 4
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">FPS: 60</span>
                  </div>
                  <div className="h-40 rounded-lg bg-gradient-to-br from-slate-950 to-slate-900 flex items-center justify-center border border-white/10 relative overflow-hidden">
                    <div className="absolute inset-4 border border-cyan-400/40 rounded flex items-center justify-center">
                      <span className="text-[10px] bg-cyan-500 text-slate-950 px-1 font-mono font-bold absolute top-1 left-1">
                        Aarav Sharma (99.4%)
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">CV Facial Recognition Active</span>
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-2 text-xs">
                  <p className="font-bold text-slate-200">Real-Time Recognition Stream</p>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between">
                    <span>Aarav Sharma (CS-041)</span>
                    <span className="text-emerald-400">Verified • 10:35 AM</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 flex justify-between">
                    <span>Sophia Chen (EC-109)</span>
                    <span className="text-emerald-400">Verified • 10:34 AM</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "classrooms" && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-auto text-xs">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-slate-400">Auditorium A</span>
                  <p className="text-lg font-bold text-white">382 / 450 Seats</p>
                  <span className="text-emerald-400 font-mono">CO2: 780 ppm</span>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-slate-400">Lecture Hall B201</span>
                  <p className="text-lg font-bold text-amber-400">114 / 120 Seats</p>
                  <span className="text-amber-400 font-mono">CO2: 1240 ppm ⚠️</span>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-slate-400">Quantum Lab</span>
                  <p className="text-lg font-bold text-white">28 / 35 Seats</p>
                  <span className="text-cyan-400 font-mono">Temp: 18.2°C</span>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-slate-400">Seminar Room 4</span>
                  <p className="text-lg font-bold text-white">42 / 50 Seats</p>
                  <span className="text-emerald-400 font-mono">HVAC Eco</span>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="grid grid-cols-2 gap-4 my-auto">
                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300 font-semibold">Gate #1 Perimeter</span>
                    <span className="text-emerald-400 font-mono">ONLINE</span>
                  </div>
                  <div className="h-28 bg-slate-900 rounded-lg flex items-center justify-center text-xs text-slate-500">
                    CCTV Feed #01 (4K)
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300 font-semibold">North Fence Sensor</span>
                    <span className="text-rose-400 font-mono">WARNING</span>
                  </div>
                  <div className="h-28 bg-rose-950/30 border border-rose-500/30 rounded-lg flex items-center justify-center text-xs text-rose-300">
                    Motion Detection Flagged
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-white/10">
              <Link href="/dashboard">
                <Button size="sm" variant="glow" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Open Full Screen Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* ROI & Cost Calculator Section */}
      <section id="roi" className="px-6 lg:px-16 py-16 max-w-7xl mx-auto">
        <GlassCard className="p-8 sm:p-12 border-cyan-500/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="cyan">Institutional ROI Calculator</Badge>
              <h2 className="text-3xl font-extrabold text-white leading-tight">
                Calculate Impact & Annual Savings For Your Campus
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Adjust student body and faculty size to estimate energy cost reduction, eliminated administrative proxy overhead, and faculty hours saved per semester.
              </p>

              {/* Sliders */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">Total Enrolled Students</span>
                    <span className="text-cyan-400 font-mono">{studentCount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={50000}
                    step={500}
                    value={studentCount}
                    onChange={(e) => setStudentCount(Number(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">Full-Time Faculty</span>
                    <span className="text-cyan-400 font-mono">{facultyCount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={2000}
                    step={10}
                    value={facultyCount}
                    onChange={(e) => setFacultyCount(Number(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2"
                  />
                </div>
              </div>
            </div>

            {/* Result Box */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 space-y-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Estimated Annual Impact
              </p>
              <div>
                <p className="text-4xl sm:text-5xl font-extrabold text-gradient-cyan">
                  ${new Intl.NumberFormat("en-US").format(annualSavings)}
                </p>
                <p className="text-xs text-slate-400 mt-1">Projected Annual Savings & Efficiency Gain</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs">
                <div>
                  <p className="font-extrabold text-lg text-emerald-400">{hoursSavedPerFaculty} hrs/wk</p>
                  <p className="text-slate-400">Saved per Faculty Member</p>
                </div>
                <div>
                  <p className="font-extrabold text-lg text-cyan-400">99.4%</p>
                  <p className="text-slate-400">Proxy Attendance Removal</p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Feature Grid */}
      <section id="features" className="px-6 lg:px-16 py-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <Badge variant="cyan">Feature Capabilities</Badge>
          <h2 className="text-3xl font-extrabold text-white">Built For Multi-Department Excellence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard glow="cyan" className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">Computer Vision Attendance</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Eliminate roll-calls and proxy sign-ins. High-speed camera recognition logs entire lecture halls in under 3 seconds.
            </p>
          </GlassCard>

          <GlassCard glow="purple" className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">Smart Classroom HVAC</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              IoT sensors monitor CO2, temperature, and seat occupancy to automate ventilation and save thousands in power.
            </p>
          </GlassCard>

          <GlassCard glow="emerald" className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-white">Security Command Matrix</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              4K camera feeds with AI perimeter breach detection, instant blacklist matching, and 1-click campus lockdown.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-6 lg:px-16 py-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <Badge variant="cyan">Transparent Pricing</Badge>
          <h2 className="text-3xl font-extrabold text-white">Scalable Plans For Every Institution</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Single College</span>
              <p className="text-3xl font-extrabold text-white">$2,499 <span className="text-xs font-normal text-slate-400">/ mo</span></p>
              <p className="text-xs text-slate-400">Up to 5,000 students and 50 AI cameras.</p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> AI Attendance Engine</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Basic Security Alerts</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> NAAC / NIRF Exports</li>
              </ul>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">Get Started</Button>
            </Link>
          </GlassCard>

          <GlassCard glow="cyan" className="space-y-6 flex flex-col justify-between border-cyan-500/50">
            <div className="space-y-4">
              <Badge variant="cyan" dot>Most Popular</Badge>
              <span className="block text-xs font-bold text-cyan-400 uppercase tracking-wider">University System</span>
              <p className="text-3xl font-extrabold text-white">$5,999 <span className="text-xs font-normal text-slate-400">/ mo</span></p>
              <p className="text-xs text-slate-400">Up to 25,000 students and unlimited AI nodes.</p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Everything in Single College</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Smart HVAC IoT Automation</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> CampusOS Genius Copilot</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 1-Click Lockdown Protocol</li>
              </ul>
            </div>
            <Link href="/dashboard">
              <Button variant="glow" className="w-full">Deploy Platform</Button>
            </Link>
          </GlassCard>

          <GlassCard className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">State / Multi-Campus</span>
              <p className="text-3xl font-extrabold text-white">Custom</p>
              <p className="text-xs text-slate-400">Dedicated cloud infrastructure & custom models.</p>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> On-Premise Edge Deployment</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 24/7 SLA & Dedicated AI Team</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Custom ERP Integrations</li>
              </ul>
            </div>
            <Link href="/login">
              <Button variant="outline" className="w-full">Contact Enterprise Team</Button>
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-16 py-12 border-t border-white/10 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white">CampusOS AI</span>
          <span>© 2026 CampusOS Inc. All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          <a href="#features" className="hover:text-white transition-colors">Security Audit</a>
        </div>
      </footer>
    </div>
  );
}
