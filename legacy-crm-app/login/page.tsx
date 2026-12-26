"use client";

import React, { useState, useEffect } from "react";
import {
  Lock,
  Mail,
  User,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Compass,
} from "lucide-react";
import { UserOut, loginUser, fetchCurrentUser } from "@/lib/api";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@travellead.com");
  const [password, setPassword] = useState("Admin@TravelLead2026!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<UserOut | null>(null);

  useEffect(() => {
    checkActiveSession();
  }, []);

  const checkActiveSession = async () => {
    const token = localStorage.getItem("travellead_token");
    if (token) {
      try {
        const u = await fetchCurrentUser();
        setCurrentUser(u);
      } catch (err) {
        localStorage.removeItem("travellead_token");
        setCurrentUser(null);
      }
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const res = await loginUser(email, password);
      localStorage.setItem("travellead_token", res.access_token);
      setCurrentUser(res.user);
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("travellead_token");
    setCurrentUser(null);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 max-w-md w-full p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-orange-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Compass className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">TravelLead Finder</h1>
          <p className="text-xs text-slate-500">
            Secure Authentication &amp; Multi-User Access
          </p>
        </div>

        {currentUser ? (
          /* Logged In View */
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">{currentUser.full_name || "Agent"}</h2>
              <p className="text-xs text-slate-500">{currentUser.email}</p>
            </div>

            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 border border-orange-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ROLE: {currentUser.role.toUpperCase()}</span>
            </div>

            <div className="pt-2 flex items-center justify-center space-x-3 text-xs">
              <Link
                href="/dashboard"
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-sm transition-all"
              >
                Go to Dashboard →
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-300 rounded-xl flex items-center space-x-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        ) : (
          /* Login Form */
          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-orange-500"
                  placeholder="admin@travellead.com"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Sign In to TravelLead"}
            </button>

            {/* Demo Credentials Helper */}
            <div className="pt-2 border-t border-slate-100 text-center">
              <span className="text-[11px] text-slate-400">
                Default Seed Admin: <code className="text-slate-600">admin@travellead.com</code> / <code className="text-slate-600">Admin@TravelLead2026!</code>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
