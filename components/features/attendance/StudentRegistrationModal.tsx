"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { X, Camera, ScanFace, CheckCircle2, UserPlus, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface StudentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: any) => void;
}

export function StudentRegistrationModal({
  isOpen,
  onClose,
  onSave,
}: StudentRegistrationModalProps) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [department, setDepartment] = useState("Computer Science & Engineering");
  const [year, setYear] = useState("2nd Year");
  const [section, setSection] = useState("Section A");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isCapturing, setIsCapturing] = useState(false);
  const [faceCaptured, setFaceCaptured] = useState(false);

  if (!isOpen) return null;

  const handleCaptureFace = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      setFaceCaptured(true);
      toast.success("AI Face Vector & 128 Landmark Matrix Captured Successfully!");
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faceCaptured) {
      toast.error("Please capture student face preview before saving.");
      return;
    }

    const newStudent = {
      name,
      rollNo,
      department,
      year,
      section,
      email,
      phone,
      faceCaptured: true,
    };

    if (onSave) onSave(newStudent);
    toast.success(`Student Registered: ${name} (${rollNo})`);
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
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#090d16] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden z-10 p-6 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">
                  Student Biometric & AI Registration
                </h3>
                <p className="text-[11px] text-slate-400">
                  Register new student profile & facial recognition vector
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Student Name */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Student Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Govardhan Reddy"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Roll Number */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Roll Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 24PA1A1210"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Department */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090d16] border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>Computer Science & Engineering</option>
                  <option>Information Technology</option>
                  <option>Electronics & Communication</option>
                  <option>Mechanical Engineering</option>
                  <option>Data Science & AI</option>
                </select>
              </div>

              {/* Year & Section */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Year</label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090d16] border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Section</label>
                  <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090d16] border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Section A</option>
                    <option>Section B</option>
                    <option>Section C</option>
                  </select>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Institutional Email</label>
                <input
                  type="email"
                  required
                  placeholder="student@campusos.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 019-2834"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Face Capture Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl bg-slate-900 border border-white/20 overflow-hidden flex items-center justify-center relative">
                  {faceCaptured ? (
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                      alt="Captured Face"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ScanFace className="w-8 h-8 text-cyan-400 animate-pulse" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-white">AI Face Vector Mapping</p>
                  <p className="text-[10px] text-slate-400">
                    {faceCaptured
                      ? "✓ 128 Landmark Matrix Stored"
                      : "Align student face in camera frame"}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant={faceCaptured ? "secondary" : "glow"}
                isLoading={isCapturing}
                onClick={handleCaptureFace}
                leftIcon={<Camera className="w-4 h-4" />}
              >
                {faceCaptured ? "Recapture Face" : "Capture Face"}
              </Button>
            </div>

            {/* Footer Submit */}
            <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="glow" rightIcon={<Sparkles className="w-4 h-4" />}>
                Save Student Profile
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
