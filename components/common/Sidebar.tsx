"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { sidebarNavigation } from "@/constants/navigation";
import { IconHelper } from "@/components/ui/IconHelper";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/use-app-store";
import { Sparkles, Shield, ChevronRight, Menu, X, LogOut, ChevronDown } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { user, currentRole, setCurrentRole } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const categories = [
    { id: "core", label: "OS Core" },
    { id: "agents", label: "AI Agents & Brain" },
    { id: "profiles", label: "People & Profiles" },
    { id: "intelligence", label: "Intelligence & Security" },
    { id: "facilities", label: "Infrastructure" },
  ];

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-3 left-4 z-50 p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200 shadow-xl backdrop-blur-md"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 z-40 w-64 bg-[#070b14]/90 backdrop-blur-2xl border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white">CampusOS</span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wide uppercase font-semibold">
                Enterprise v4.2
              </p>
            </div>
          </Link>
        </div>

        {/* Role Switcher Pill */}
        <div className="px-4 py-3 border-b border-white/5 relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Shield className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Active Persona
                </p>
                <p className="text-xs font-semibold text-slate-100 capitalize truncate">
                  {currentRole} Access
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* Role Menu Dropdown */}
          <AnimatePresence>
            {roleMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute top-full left-4 right-4 mt-1 z-50 p-1.5 rounded-xl bg-slate-900 border border-white/15 shadow-2xl backdrop-blur-xl"
              >
                {(["chancellor", "dean", "faculty", "security", "student"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setCurrentRole(r);
                      setRoleMenuOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3 py-2 text-xs font-medium rounded-lg capitalize transition-colors flex items-center justify-between",
                      currentRole === r
                        ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                        : "text-slate-300 hover:bg-white/5"
                    )}
                  >
                    <span>{r} View</span>
                    {currentRole === r && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {categories.map((cat) => {
            const items = sidebarNavigation.filter((item) => item.category === cat.id);
            if (items.length === 0) return null;

            return (
              <div key={cat.id} className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {cat.label}
                </p>
                {items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "group relative flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 border border-cyan-500/30 font-semibold shadow-md shadow-cyan-500/5"
                          : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <IconHelper
                          name={item.icon}
                          className={cn(
                            "w-4 h-4 transition-colors",
                            isActive
                              ? "text-cyan-400"
                              : "text-slate-400 group-hover:text-slate-200"
                          )}
                        />
                        <span>{item.title}</span>
                      </div>

                      {item.badge && (
                        <Badge
                          variant={isActive ? "cyan" : "slate"}
                          size="sm"
                          dot={item.badge.includes("Live") || item.badge.includes("Active")}
                        >
                          {item.badge}
                        </Badge>
                      )}

                      {isActive && (
                        <motion.div
                          layoutId="activeSideBarIndicator"
                          className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* User Footer Profile Card */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full border border-white/20 object-cover"
              />
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-slate-400 truncate">{user.title}</p>
              </div>
            </div>
            <Link href="/login">
              <button
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Sign out / Demo Login"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
