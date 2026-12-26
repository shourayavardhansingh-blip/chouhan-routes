"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  LayoutDashboard,
  Kanban,
  BarChart3,
  MessageSquareQuote,
  ClipboardPaste,
  KeyRound,
  Radio,
  Sliders,
  User,
  ShieldCheck,
} from "lucide-react";
import { fetchCurrentUser, UserOut } from "@/lib/api";

const NAV_ITEMS = [
  { name: "Leads Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mini CRM Pipeline", href: "/crm", icon: Kanban },
  { name: "Analytics & Reports", href: "/analytics", icon: BarChart3 },
  { name: "Reply Templates", href: "/replies", icon: MessageSquareQuote },
  { name: "Manual Import & Paste", href: "/manual-import", icon: ClipboardPaste },
  { name: "Destination Research", href: "/research", icon: Compass },
  { name: "Keywords & Filters", href: "/keywords", icon: KeyRound },
  { name: "Sources & Collectors", href: "/sources", icon: Radio },
  { name: "Settings", href: "/settings", icon: Sliders },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [user, setUser] = useState<UserOut | null>(null);

  useEffect(() => {
    fetchCurrentUser()
      .then(setUser)
      .catch(() => setUser(null));
  }, [pathname]);

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen flex flex-col justify-between p-4 flex-shrink-0">
      <div>
        {/* Brand */}
        <div className="flex items-center space-x-3 px-2 py-3 mb-6">
          <div className="bg-orange-500 text-white p-2 rounded-xl shadow-md">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-tight leading-none">
              TravelLead
            </h1>
            <span className="text-xs text-orange-400 font-medium">India Tour Finder</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-orange-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Auth */}
      <div className="border-t border-slate-800 pt-4 px-2 text-xs text-slate-400 space-y-2.5">
        {/* User Status */}
        <Link
          href="/login"
          className="flex items-center justify-between p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 transition-colors"
        >
          <div className="flex items-center space-x-2 truncate">
            <User className="w-4 h-4 text-orange-400 flex-shrink-0" />
            <span className="truncate text-slate-200 font-medium">
              {user ? user.full_name || user.email : "Agent Login"}
            </span>
          </div>
          {user ? (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-orange-950 text-orange-400 border border-orange-800 uppercase">
              {user.role}
            </span>
          ) : (
            <span className="text-[10px] text-slate-500">Sign In</span>
          )}
        </Link>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Mode:</span>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
            DEMO / LIVE
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Pipeline:</span>
          <span>Phase 4 (Full System)</span>
        </div>
      </div>
    </aside>
  );
}
