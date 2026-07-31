"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/use-app-store";
import { Role } from "@/types";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Sparkles, Shield, ScanFace, Lock, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentRole } = useAppStore();

  const [email, setEmail] = useState("e.vance@campusos.edu");
  const [password, setPassword] = useState("••••••••••••");
  const [selectedRole, setSelectedRole] = useState<Role>("chancellor");
  const [isFaceScanning, setIsFaceScanning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setCurrentRole(selectedRole);
      toast.success(`Welcome back! Logged in as ${selectedRole.toUpperCase()}`);
      router.push("/dashboard");
    }, 1000);
  };

  const handleDemoPreset = (role: Role, demoEmail: string) => {
    setSelectedRole(role);
    setEmail(demoEmail);
    toast.info(`Preset applied: ${role.toUpperCase()} persona`);
  };

  const handleBiometricLogin = () => {
    setIsFaceScanning(true);
    setTimeout(() => {
      setIsFaceScanning(false);
      setCurrentRole("chancellor");
      toast.success("AI Face Verification Successful: Dr. Eleanor Vance (Chancellor)");
      router.push("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center z-10">
        {/* Left Branding Panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6 hidden lg:block"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-white">CampusOS</span>
              <span className="ml-1 text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                AI
              </span>
            </div>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Institutional Intelligence <br />
            <span className="text-gradient-cyan">Secured & Automated</span>
          </h1>

          <p className="text-slate-400 text-sm leading-relaxed">
            Sign in to access your role-specific dashboard. Instant biometric AI verification enabled for university staff and board members.
          </p>

          {/* Preset Buttons Grid */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              ⚡ Quick Demo Login Presets
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDemoPreset("chancellor", "chancellor@campusos.edu")}
                className="p-3 rounded-xl bg-white/[0.03] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 text-left transition-all group"
              >
                <p className="text-xs font-bold text-white group-hover:text-cyan-400">Dr. Eleanor Vance</p>
                <p className="text-[10px] text-slate-400">Chancellor / Board</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoPreset("dean", "dean.academic@campusos.edu")}
                className="p-3 rounded-xl bg-white/[0.03] hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-left transition-all group"
              >
                <p className="text-xs font-bold text-white group-hover:text-purple-400">Prof. Alistair</p>
                <p className="text-[10px] text-slate-400">Dean of Academics</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoPreset("security", "security.head@campusos.edu")}
                className="p-3 rounded-xl bg-white/[0.03] hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 text-left transition-all group"
              >
                <p className="text-xs font-bold text-white group-hover:text-rose-400">Officer Miller</p>
                <p className="text-[10px] text-slate-400">Campus Security Head</p>
              </button>
              <button
                type="button"
                onClick={() => handleDemoPreset("student", "aarav.sharma@campusos.edu")}
                className="p-3 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-500/30 text-left transition-all group"
              >
                <p className="text-xs font-bold text-white group-hover:text-emerald-400">Aarav Sharma</p>
                <p className="text-[10px] text-slate-400">Student President</p>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Glass Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <GlassCard glow="cyan" className="p-8 space-y-6 border-cyan-500/30">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white">Sign In to CampusOS</h2>
              <p className="text-xs text-slate-400">Select your persona and authenticate</p>
            </div>

            {/* Face AI Simulation Overlay */}
            {isFaceScanning ? (
              <div className="py-12 text-center space-y-4">
                <div className="relative w-24 h-24 mx-auto rounded-2xl bg-cyan-500/10 border-2 border-cyan-400 flex items-center justify-center glow-cyan overflow-hidden">
                  <ScanFace className="w-12 h-12 text-cyan-400 animate-pulse" />
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/20 to-transparent animate-radar" />
                </div>
                <p className="text-xs font-bold text-cyan-300 animate-pulse">
                  Scanning Face Matrix & Liveness Verification...
                </p>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                {/* Role Pill Selector */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Select Access Persona
                  </label>
                  <div className="flex gap-1 overflow-x-auto pb-1">
                    {(["chancellor", "dean", "faculty", "security", "student"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setSelectedRole(r)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                          selectedRole === r
                            ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                            : "bg-white/[0.04] text-slate-400 hover:text-white border border-white/5"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Institutional Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                      placeholder="name@campusos.edu"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Security Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="glow"
                  className="w-full mt-2"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Authenticate Portal
                </Button>

                <div className="relative my-4 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <span className="relative bg-[#090d16] px-3 text-[10px] uppercase font-bold text-slate-500">
                    Or Biometric Sign In
                  </span>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleBiometricLogin}
                  leftIcon={<ScanFace className="w-4 h-4 text-cyan-400" />}
                >
                  Sign In with AI Face ID
                </Button>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
