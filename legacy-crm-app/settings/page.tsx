"use client";

import React, { useEffect, useState } from "react";
import {
  Sliders,
  CheckCircle,
  XCircle,
  Save,
  Moon,
  Flame,
  Zap,
  Building,
  Shield,
} from "lucide-react";
import { fetchSettings, fetchApiStatus } from "@/lib/api";

export default function SettingsPage() {
  const [settings, setSettings] = useState<any>({});
  const [apiStatus, setApiStatus] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [sData, aData] = await Promise.all([fetchSettings(), fetchApiStatus()]);
        setSettings(sData);
        setApiStatus(aData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Settings &amp; Configuration</h1>
        <p className="text-sm text-slate-500 mt-1">
          Adjust lead thresholds, daily AI quotas, quiet hours, and review connected APIs.
        </p>
      </div>

      {/* Thresholds & Scoring */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Flame className="w-5 h-5 text-orange-600" />
          <h2 className="text-base font-bold text-slate-900">Lead Scoring &amp; Alert Thresholds</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Hot Lead Threshold
            </label>
            <input
              type="number"
              value={settings.hot_threshold || 80}
              readOnly
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800 font-semibold"
            />
            <p className="text-[11px] text-slate-400 mt-1">Triggers instant Telegram alert</p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Warm Lead Threshold
            </label>
            <input
              type="number"
              value={settings.warm_threshold || 50}
              readOnly
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800 font-semibold"
            />
            <p className="text-[11px] text-slate-400 mt-1">Marked for dashboard review</p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Max LLM Calls / Day
            </label>
            <input
              type="number"
              value={settings.max_llm_calls_per_day || 500}
              readOnly
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800 font-semibold"
            />
            <p className="text-[11px] text-slate-400 mt-1">Caps daily AI spend</p>
          </div>
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Moon className="w-5 h-5 text-indigo-600" />
          <h2 className="text-base font-bold text-slate-900">Notification Quiet Hours</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Quiet Hours Status
            </label>
            <span className="inline-block px-3 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg">
              {settings.quiet_hours?.enabled ? "Enabled" : "Disabled (24/7 Alerts)"}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Start Time
            </label>
            <input
              type="text"
              value={settings.quiet_hours?.start || "22:00"}
              readOnly
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              End Time
            </label>
            <input
              type="text"
              value={settings.quiet_hours?.end || "08:00"}
              readOnly
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* API Integrations Status */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Shield className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">API Connection &amp; Key Status</h2>
        </div>
        <p className="text-xs text-slate-500">
          Raw secret keys are never exposed in responses or UI. Status indicates whether valid credentials are detected in the environment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
            <span className="font-medium text-slate-700">Reddit API (PRAW)</span>
            {apiStatus.reddit_api_configured ? (
              <span className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Connected</span>
              </span>
            ) : (
              <span className="text-slate-500 text-xs">Demo Mode</span>
            )}
          </div>

          <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
            <span className="font-medium text-slate-700">Gemini LLM API</span>
            {apiStatus.gemini_api_configured ? (
              <span className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Connected</span>
              </span>
            ) : (
              <span className="text-slate-500 text-xs">Demo Scorer</span>
            )}
          </div>

          <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
            <span className="font-medium text-slate-700">Telegram Alert Bot</span>
            {apiStatus.telegram_bot_configured ? (
              <span className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Configured</span>
              </span>
            ) : (
              <span className="text-slate-500 text-xs">Console / Log Only</span>
            )}
          </div>

          <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-slate-50">
            <span className="font-medium text-slate-700">SMTP Email Alerts</span>
            {apiStatus.smtp_configured ? (
              <span className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Configured</span>
              </span>
            ) : (
              <span className="text-slate-500 text-xs">Not Configured</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
