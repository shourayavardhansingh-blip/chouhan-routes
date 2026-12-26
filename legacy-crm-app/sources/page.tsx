"use client";

import React, { useEffect, useState } from "react";
import {
  Radio,
  Play,
  CheckCircle,
  AlertTriangle,
  Clock,
  Layers,
  Info,
  RefreshCw,
  ExternalLink,
  Save,
} from "lucide-react";
import { fetchSources, toggleSource, runSourceNow, updateSourceConfig, SourceItem } from "@/lib/api";

export default function SourcesPage() {
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningSlug, setRunningSlug] = useState<string | null>(null);
  const [runMessage, setRunMessage] = useState<string | null>(null);
  const [feedInputs, setFeedInputs] = useState<Record<string, string>>({});
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<
    Record<string, { type: "success" | "error"; message: string }>
  >({});

  const loadSources = async () => {
    try {
      setLoading(true);
      const data = await fetchSources();
      setSources(data);
      setFeedInputs((prev) => {
        const next = { ...prev };
        data.forEach((s) => {
          if (s.slug === "generic_rss" && !(s.slug in next)) {
            const urls = s.config_json?.feed_urls || [];
            next[s.slug] = urls.join("\n");
          } else if (s.slug === "google_alerts" && !(s.slug in next)) {
            const urls = s.config_json?.alert_feed_urls || [];
            next[s.slug] = urls.join("\n");
          }
        });
        return next;
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  const handleToggle = async (slug: string, current: boolean) => {
    try {
      const updated = await toggleSource(slug, !current);
      setSources((prev) => prev.map((s) => (s.slug === slug ? updated : s)));
    } catch (err) {
      alert("Failed to toggle source");
    }
  };

  const handleRunNow = async (slug: string) => {
    try {
      setRunningSlug(slug);
      setRunMessage(null);
      const res = await runSourceNow(slug);
      setRunMessage(`Source "${slug}" run finished: ${JSON.stringify(res.result)}`);
      loadSources();
    } catch (err: any) {
      setRunMessage(`Error running ${slug}: ${err.message}`);
    } finally {
      setRunningSlug(null);
    }
  };

  const handleSaveFeeds = async (slug: string) => {
    try {
      setSavingSlug(slug);
      setSaveStatus((prev) => {
        const updated = { ...prev };
        delete updated[slug];
        return updated;
      });

      const text = feedInputs[slug] ?? "";
      const urls = text
        .split("\n")
        .map((u) => u.trim())
        .filter((u) => u.length > 0);

      const currentSrc = sources.find((s) => s.slug === slug);
      const baseConfig = currentSrc?.config_json || {};

      let newConfig: Record<string, any>;
      if (slug === "generic_rss") {
        newConfig = { ...baseConfig, feed_urls: urls };
      } else if (slug === "google_alerts") {
        newConfig = { ...baseConfig, alert_feed_urls: urls };
      } else {
        return;
      }

      const updated = await updateSourceConfig(slug, newConfig);
      setSources((prev) => prev.map((s) => (s.slug === slug ? updated : s)));
      const savedUrls =
        slug === "generic_rss"
          ? updated.config_json?.feed_urls || []
          : updated.config_json?.alert_feed_urls || [];
      setFeedInputs((prev) => ({ ...prev, [slug]: savedUrls.join("\n") }));
      setSaveStatus((prev) => ({
        ...prev,
        [slug]: {
          type: "success",
          message: `Saved ${urls.length} feed URL${urls.length === 1 ? "" : "s"} successfully!`,
        },
      }));
    } catch (err: any) {
      setSaveStatus((prev) => ({
        ...prev,
        [slug]: {
          type: "error",
          message: err.message || "Failed to save feed configuration",
        },
      }));
    } finally {
      setSavingSlug(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sources &amp; Collector Plugins
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Configurable collectors that poll public feeds and travel forums on automated schedules.
        </p>
      </div>

      {runMessage && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 flex items-center justify-between">
          <span>{runMessage}</span>
          <button
            onClick={() => setRunMessage(null)}
            className="text-blue-700 hover:text-blue-900 font-bold ml-2"
          >
            &times;
          </button>
        </div>
      )}

      {/* Grid of Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sources.map((src) => {
          const isFull = src.automation_level === "full";
          const isPartial = src.automation_level === "partial";
          const isManual = src.automation_level === "manual";
          const isRunning = runningSlug === src.slug;

          return (
            <div
              key={src.slug}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4 flex flex-col justify-between"
            >
              <div>
                {/* Title & Level Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Radio className="w-5 h-5 text-orange-600" />
                    <h3 className="font-bold text-slate-900 text-base">{src.name}</h3>
                  </div>

                  {isFull && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      FULL API
                    </span>
                  )}
                  {isPartial && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-300">
                      PARTIAL / RSS
                    </span>
                  )}
                  {isManual && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      MANUAL
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mt-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      <strong>Interval:</strong>{" "}
                      {src.poll_interval_minutes > 0 ? `${src.poll_interval_minutes}m` : "Manual"}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      <strong>Fetched:</strong> {src.total_fetched_count} posts
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 col-span-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>
                      <strong>Last Run:</strong>{" "}
                      {src.last_run_at ? new Date(src.last_run_at).toLocaleString() : "Never"}
                    </span>
                  </div>
                </div>

                {src.last_error && (
                  <div className="mt-2 text-xs text-rose-600 bg-rose-50 p-2 rounded border border-rose-200">
                    <strong>Error:</strong> {src.last_error}
                  </div>
                )}

                {(src.slug === "generic_rss" || src.slug === "google_alerts") && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor={`feeds-${src.slug}`}
                        className="text-xs font-semibold text-slate-700 flex items-center space-x-1"
                      >
                        <span>{src.slug === "generic_rss" ? "RSS Feed URLs" : "Alert Feed URLs"}</span>
                        <span className="text-slate-400 font-normal">(one per line)</span>
                      </label>
                      <span className="text-[11px] text-slate-400">
                        {(feedInputs[src.slug]?.split("\n").filter((u) => u.trim().length > 0).length || 0)} configured
                      </span>
                    </div>

                    <textarea
                      id={`feeds-${src.slug}`}
                      rows={3}
                      value={feedInputs[src.slug] ?? ""}
                      onChange={(e) =>
                        setFeedInputs((prev) => ({ ...prev, [src.slug]: e.target.value }))
                      }
                      placeholder={
                        src.slug === "generic_rss"
                          ? "https://www.example.com/rss.xml\nhttps://travel.example.com/feed"
                          : "https://www.google.com/alerts/feeds/...\nhttps://www.google.com/alerts/feeds/..."
                      }
                      className="w-full text-xs font-mono p-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 text-slate-800 placeholder-slate-400 resize-y"
                    />

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => handleSaveFeeds(src.slug)}
                        disabled={savingSlug === src.slug}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-orange-600 text-white text-xs font-medium rounded-lg hover:bg-orange-700 transition disabled:opacity-50 shadow-sm"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{savingSlug === src.slug ? "Saving..." : "Save"}</span>
                      </button>

                      {saveStatus[src.slug] && (
                        <div
                          className={`text-xs flex items-center space-x-1.5 ${
                            saveStatus[src.slug].type === "success"
                              ? "text-emerald-700"
                              : "text-rose-700"
                          }`}
                        >
                          {saveStatus[src.slug].type === "success" ? (
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                          )}
                          <span>{saveStatus[src.slug].message}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <label className="flex items-center space-x-2 cursor-pointer text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={src.is_enabled}
                    onChange={() => handleToggle(src.slug, src.is_enabled)}
                    className="rounded text-orange-600 focus:ring-orange-500 w-4 h-4"
                  />
                  <span>{src.is_enabled ? "Enabled" : "Disabled"}</span>
                </label>

                <button
                  onClick={() => handleRunNow(src.slug)}
                  disabled={isRunning || !src.is_enabled}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition disabled:opacity-50 shadow-sm"
                >
                  <Play className={`w-3 h-3 ${isRunning ? "animate-spin" : ""}`} />
                  <span>{isRunning ? "Running..." : "Run Now"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compliance Note */}
      <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
        <div className="flex items-center space-x-1.5 font-semibold text-slate-800">
          <Info className="w-4 h-4 text-orange-600" />
          <span>Collector Safety &amp; Terms Compliance</span>
        </div>
        <p>
          • <strong>Reddit API:</strong> In commercial production deployments, Reddit Data API terms require an approved application with Reddit.
        </p>
        <p>
          • <strong>Google Alerts &amp; RSS:</strong> Generic RSS and Google Alerts collectors respect HTTP response headers and backoff on 429/403 status codes.
        </p>
        <p>
          • <strong>No Unofficial Scrapers:</strong> Domestic and international travel forum posts are gathered via published RSS and user-pasted text only.
        </p>
      </div>
    </div>
  );
}
