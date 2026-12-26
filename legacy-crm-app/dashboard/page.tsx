"use client";

import React, { useEffect, useState } from "react";
import {
  Flame,
  Zap,
  Snowflake,
  ExternalLink,
  MapPin,
  Calendar,
  Users,
  Wallet,
  Globe,
  Filter,
  Search,
  RefreshCw,
  Copy,
  Check,
  Tag,
  AlertCircle,
  HelpCircle,
  X,
  ShieldCheck,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  Download,
  Trash2,
  Clock,
} from "lucide-react";
import { fetchLeads, updateLeadStatus, deleteLead, bulkDeleteLeads, Lead, getExportCsvUrl } from "@/lib/api";
import ReplyAssistantModal from "@/components/replies/ReplyAssistantModal";

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Selected lead for Detail Drawer & Reply Assistant
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [replyModalLead, setReplyModalLead] = useState<Lead | null>(null);

  // Deletion & Bulk Selection State
  const [selectedLeadIds, setSelectedLeadIds] = useState<number[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    type: "single" | "bulk";
    leadId?: number;
    count?: number;
  } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [minScoreFilter, setMinScoreFilter] = useState<number | undefined>(undefined);
  const [sourceFilter, setSourceFilter] = useState<string>("");
  const [originFilter, setOriginFilter] = useState<string>("");
  const [intentFilter, setIntentFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    if (feedbackMessage) {
      const timer = setTimeout(() => setFeedbackMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [feedbackMessage]);

  const handleSingleDelete = async (leadId: number) => {
    try {
      setActionLoading(true);
      await deleteLead(leadId);
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      setSelectedLeadIds((prev) => prev.filter((id) => id !== leadId));
      if (selectedLead?.id === leadId) {
        setSelectedLead(null);
      }
      setFeedbackMessage({ type: "success", text: "Lead deleted" });
      setDeleteConfirm(null);
      await loadData();
    } catch (err: any) {
      setFeedbackMessage({ type: "error", text: err.message || "Failed to delete lead" });
      setDeleteConfirm(null);
    } finally {
      setActionLoading(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedLeadIds.length === 0) return;
    try {
      setActionLoading(true);
      const count = selectedLeadIds.length;
      const res = await bulkDeleteLeads(selectedLeadIds);
      const deletedCount = res.deleted ?? count;
      setLeads((prev) => prev.filter((l) => !selectedLeadIds.includes(l.id)));
      if (selectedLead && selectedLeadIds.includes(selectedLead.id)) {
        setSelectedLead(null);
      }
      setSelectedLeadIds([]);
      setFeedbackMessage({
        type: "success",
        text: `${deletedCount} lead${deletedCount === 1 ? "" : "s"} deleted`,
      });
      setDeleteConfirm(null);
      await loadData();
    } catch (err: any) {
      setFeedbackMessage({ type: "error", text: err.message || "Failed to delete leads" });
      setDeleteConfirm(null);
    } finally {
      setActionLoading(false);
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = new URLSearchParams();
      if (statusFilter) queryParams.append("status", statusFilter);
      if (minScoreFilter !== undefined) queryParams.append("min_score", minScoreFilter.toString());
      if (sourceFilter) queryParams.append("source_slug", sourceFilter);
      if (originFilter) queryParams.append("origin_country", originFilter);
      if (intentFilter) queryParams.append("intent", intentFilter);
      if (searchQuery) queryParams.append("search", searchQuery);

      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
      const res = await fetch(`${API_URL}/leads?${queryParams.toString()}`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch leads");
      const data = await res.json();
      setLeads(data);
    } catch (err: any) {
      setError("Unable to connect to TravelLead backend. Make sure the FastAPI backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter, minScoreFilter, sourceFilter, originFilter, intentFilter]);

  const handleStatusChange = async (leadId: number, newStatus: string) => {
    try {
      const updated = await updateLeadStatus(leadId, newStatus);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
      if (selectedLead?.id === leadId) {
        setSelectedLead(updated);
      }
    } catch (err) {
      alert("Failed to update status");
    }
  };

  // Metrics
  const totalLeads = leads.length;
  const hotLeads = leads.filter((l) => l.score >= 80).length;
  const warmLeads = leads.filter((l) => l.score >= 50 && l.score < 80).length;
  const internationalLeads = leads.filter(
    (l) => l.origin_country && !l.origin_country.toLowerCase().includes("india")
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Social Listening &amp; Lead Feed
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time India travel inquiries scored by AI for commercial intent.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <a
            href={getExportCsvUrl()}
            download
            className="inline-flex items-center space-x-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </a>

          <button
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh Feed</span>
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
            Total Scored Leads
          </p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalLeads}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-rose-200 shadow-sm bg-gradient-to-br from-rose-50/50 to-white">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-rose-700 tracking-wider">
              Hot Leads (&gt;=80)
            </p>
            <Flame className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-rose-700 mt-1">{hotLeads}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm bg-gradient-to-br from-amber-50/50 to-white">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-amber-700 tracking-wider">
              Warm Leads (50-79)
            </p>
            <Zap className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-700 mt-1">{warmLeads}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-indigo-200 shadow-sm bg-gradient-to-br from-indigo-50/50 to-white">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase text-indigo-700 tracking-wider">
              International Tourists
            </p>
            <Globe className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-bold text-indigo-700 mt-1">{internationalLeads}</p>
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search destination, author, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && loadData()}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-700 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Status: All</option>
              <option value="new">New</option>
              <option value="replied">Replied</option>
              <option value="in_conversation">In Conversation</option>
              <option value="quote_sent">Quote Sent</option>
              <option value="booked">Booked</option>
              <option value="lost">Lost</option>
              <option value="dismissed">Dismissed</option>
            </select>

            {/* Score Filter */}
            <select
              value={minScoreFilter === undefined ? "" : minScoreFilter}
              onChange={(e) =>
                setMinScoreFilter(e.target.value ? Number(e.target.value) : undefined)
              }
              className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-700 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Scores: All</option>
              <option value="80">Hot Only (&gt;=80)</option>
              <option value="50">Warm &amp; Hot (&gt;=50)</option>
            </select>

            {/* Tourist Origin Filter */}
            <select
              value={originFilter}
              onChange={(e) => setOriginFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-700 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Origin: All</option>
              <option value="international">International Foreign</option>
              <option value="domestic">Domestic India</option>
            </select>

            {/* Intent Filter */}
            <select
              value={intentFilter}
              onChange={(e) => setIntentFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-700 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Intent: All</option>
              <option value="actively_planning">Actively Planning</option>
              <option value="researching">Researching</option>
              <option value="general_discussion">General Discussion</option>
            </select>

            {/* Source Filter */}
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white text-slate-700 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Source: All</option>
              <option value="reddit">Reddit (PRAW)</option>
              <option value="generic_rss">Generic RSS (IndiaMike)</option>
              <option value="google_alerts">Google Alerts</option>
              <option value="manual_import">Manual Import</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-center space-x-3 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading state */}
      {loading && leads.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <RefreshCw className="w-8 h-8 mx-auto text-orange-500 animate-spin mb-3" />
          <p className="text-slate-600 font-medium">Loading qualified travel leads...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && leads.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
          <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-900">No leads match your criteria</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-1">
            Try adjusting your score filter or search keywords, or trigger a manual run in the Sources tab.
          </p>
        </div>
      )}

      {/* Feedback Alert */}
      {feedbackMessage && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-sm transition-all shadow-sm ${
            feedbackMessage.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-rose-50 border border-rose-200 text-rose-800"
          }`}
        >
          <div className="flex items-center space-x-2">
            {feedbackMessage.type === "success" ? (
              <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            )}
            <span>{feedbackMessage.text}</span>
          </div>
          <button
            onClick={() => setFeedbackMessage(null)}
            className="p-1 rounded hover:bg-black/5 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bulk Selection Toolbar */}
      {leads.length > 0 && (
        <div className="bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <input
              type="checkbox"
              id="select-all"
              checked={leads.length > 0 && selectedLeadIds.length === leads.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedLeadIds(leads.map((l) => l.id));
                } else {
                  setSelectedLeadIds([]);
                }
              }}
              className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
            />
            <label htmlFor="select-all" className="text-xs font-semibold text-slate-700 cursor-pointer select-none">
              Select all
            </label>
            {selectedLeadIds.length > 0 && (
              <span className="text-xs text-slate-500 font-medium">
                ({selectedLeadIds.length} of {leads.length} selected)
              </span>
            )}
          </div>

          {selectedLeadIds.length > 0 && (
            <button
              onClick={() =>
                setDeleteConfirm({
                  isOpen: true,
                  type: "bulk",
                  count: selectedLeadIds.length,
                })
              }
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold transition shadow-sm"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete selected ({selectedLeadIds.length})</span>
            </button>
          )}
        </div>
      )}

      {/* Leads Cards Grid */}
      <div className="space-y-4">
        {leads.map((lead) => {
          const isHot = lead.score >= 80;
          const isWarm = lead.score >= 50 && lead.score < 80;

          return (
            <div
              key={lead.id}
              onClick={() => setSelectedLead(lead)}
              className={`bg-white rounded-xl border transition-all cursor-pointer hover:shadow-md p-5 ${
                isHot
                  ? "border-rose-300 shadow-sm"
                  : isWarm
                  ? "border-amber-300"
                  : "border-slate-200"
              }`}
            >
              {/* Header: Badges & Source */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedLeadIds.includes(lead.id)}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedLeadIds((prev) => [...prev, lead.id]);
                      } else {
                        setSelectedLeadIds((prev) => prev.filter((id) => id !== lead.id));
                      }
                    }}
                    className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer mr-1"
                  />

                  {/* Score badge */}
                  {isHot && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
                      <Flame className="w-3.5 h-3.5 text-rose-600" />
                      <span>HOT ({lead.score}/100)</span>
                    </span>
                  )}
                  {isWarm && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      <Zap className="w-3.5 h-3.5 text-amber-600" />
                      <span>WARM ({lead.score}/100)</span>
                    </span>
                  )}
                  {!isHot && !isWarm && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                      <Snowflake className="w-3.5 h-3.5 text-slate-500" />
                      <span>COLD ({lead.score}/100)</span>
                    </span>
                  )}

                  {/* Intent Badge */}
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {lead.intent.replace(/_/g, " ").toUpperCase()}
                  </span>

                  {/* Origin */}
                  {lead.origin_country && (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      <Globe className="w-3 h-3 text-indigo-500" />
                      <span>{lead.origin_country}</span>
                    </span>
                  )}

                  {/* Cross-source duplicate indicator */}
                  {lead.raw_post.duplicate_of_id && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-purple-50 text-purple-700 border border-purple-200">
                      Cross-source duplicate
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                  {/* Status Dropdown */}
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="new">Status: New</option>
                    <option value="replied">Replied</option>
                    <option value="in_conversation">In Conversation</option>
                    <option value="quote_sent">Quote Sent</option>
                    <option value="booked">Booked</option>
                    <option value="lost">Lost</option>
                    <option value="dismissed">Dismissed</option>
                  </select>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setReplyModalLead(lead);
                    }}
                    className="inline-flex items-center space-x-1 text-xs text-orange-600 hover:text-orange-800 font-bold px-2 py-1 rounded hover:bg-orange-50 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Draft Reply</span>
                  </button>

                  <a
                    href={lead.raw_post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1 rounded hover:bg-slate-100 transition"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteConfirm({ isOpen: true, type: "single", leadId: lead.id });
                    }}
                    className="inline-flex items-center text-xs text-slate-400 hover:text-rose-600 font-medium p-1.5 rounded hover:bg-rose-50 transition"
                    title="Delete lead"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Title & Excerpt */}
              <h2 className="text-base font-semibold text-slate-900 leading-snug">
                {lead.raw_post.title}
              </h2>

              {/* Post Original Date & Author */}
              <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1 mb-1">
                <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>
                  Post Date:{" "}
                  {new Date(lead.raw_post.published_at).toLocaleString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                {lead.raw_post.author && (
                  <>
                    <span className="text-slate-300">•</span>
                    <span>by @{lead.raw_post.author}</span>
                  </>
                )}
              </div>

              <p className="text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                {lead.raw_post.body}
              </p>

              {/* Extracted Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                  <span className="truncate">
                    <strong>Dest:</strong> {lead.destination || "General India"}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span className="truncate">
                    <strong>Dates:</strong> {lead.travel_dates || "Unspecified"}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span className="truncate">
                    <strong>Party:</strong> {lead.traveller_type.toUpperCase()} ({lead.group_size || 1}pax)
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Wallet className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                  <span className="truncate">
                    <strong>Budget:</strong> {lead.budget || "Flexible"}
                  </span>
                </div>
              </div>

              {/* AI Summary / Reasoning Box */}
              {lead.summary && (
                <div className="mt-3 bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-xs text-slate-600 flex items-start justify-between">
                  <div>
                    <span className="font-semibold text-slate-700 mr-1.5">AI Summary:</span>
                    <span>{lead.summary}</span>
                  </div>
                  <span className="text-orange-600 font-semibold text-[11px] flex items-center space-x-0.5 flex-shrink-0 ml-2">
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lead Detail Drawer / Slide-over Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl p-6 overflow-y-auto space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      selectedLead.score >= 80
                        ? "bg-rose-100 text-rose-800 border border-rose-300"
                        : "bg-amber-100 text-amber-800 border border-amber-300"
                    }`}
                  >
                    Score: {selectedLead.score}/100
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                    {selectedLead.intent.replace(/_/g, " ").toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title & Post Metadata */}
              <div>
                <h2 className="text-lg font-bold text-slate-900 leading-snug">
                  {selectedLead.raw_post.title}
                </h2>
                <div className="flex items-center space-x-3 text-xs text-slate-500 mt-2">
                  <span>
                    Posted by <strong className="text-slate-700">@{selectedLead.raw_post.author || "anonymous"}</strong>
                  </span>
                  <span>•</span>
                  <span>{new Date(selectedLead.raw_post.published_at).toLocaleString()}</span>
                </div>
              </div>

              {/* Full Original Post Text */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <p className="font-semibold text-slate-800 text-[11px] uppercase tracking-wider">
                  Original Post Excerpt:
                </p>
                <p className="whitespace-pre-line leading-relaxed">{selectedLead.raw_post.body}</p>
                <div className="pt-2">
                  <a
                    href={selectedLead.raw_post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-orange-600 hover:text-orange-800 font-semibold"
                  >
                    <span>Open full thread on original platform</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* AI Reasoning Breakdown */}
              <div className="bg-orange-50/60 border border-orange-200 p-4 rounded-xl text-xs space-y-2">
                <p className="font-bold text-orange-900 text-xs uppercase tracking-wider flex items-center space-x-1">
                  <span>AI Lead Reasoning</span>
                </p>
                <p className="text-orange-950 leading-relaxed font-medium">
                  {selectedLead.reasoning || selectedLead.summary}
                </p>
              </div>

              {/* Extracted Details Grid */}
              <div>
                <p className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
                  Extracted Travel Parameters
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Destination</span>
                    <span className="font-semibold text-slate-800">{selectedLead.destination || "Not specified"}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Travel Dates</span>
                    <span className="font-semibold text-slate-800">{selectedLead.travel_dates || "Tentative"}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Traveller Type</span>
                    <span className="font-semibold text-slate-800">{selectedLead.traveller_type.toUpperCase()}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Estimated Budget</span>
                    <span className="font-semibold text-slate-800">{selectedLead.budget || "Flexible"}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Origin Country</span>
                    <span className="font-semibold text-slate-800">{selectedLead.origin_country || "Unknown"}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Party Size</span>
                    <span className="font-semibold text-slate-800">{selectedLead.group_size || 1} Persons</span>
                  </div>
                </div>
              </div>

              {/* Compliance Controls */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
                <span className="font-semibold text-slate-800 block text-[11px] uppercase tracking-wider">
                  Compliance Flags (DPDP Act 2023)
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Opt-in Consent Logged:</span>
                  <span className="font-semibold text-slate-800">
                    {selectedLead.consent_opt_in ? "Yes (Explicit)" : "No (Public Inquiry Only)"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Do Not Contact Flag:</span>
                  <span className={selectedLead.do_not_contact ? "text-rose-600 font-bold" : "text-emerald-600 font-semibold"}>
                    {selectedLead.do_not_contact ? "Active (Do Not Message)" : "Clear"}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500">Pipeline Status:</span>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                  className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="new">New</option>
                  <option value="replied">Replied</option>
                  <option value="in_conversation">In Conversation</option>
                  <option value="quote_sent">Quote Sent</option>
                  <option value="booked">Booked</option>
                  <option value="lost">Lost</option>
                  <option value="dismissed">Dismissed</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setReplyModalLead(selectedLead)}
                  className="px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft AI Reply</span>
                </button>

                <button
                  onClick={() => setSelectedLead(null)}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
                >
                  Close Drawer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reply Assistant Modal */}
      {replyModalLead && (
        <ReplyAssistantModal
          lead={replyModalLead}
          onClose={() => setReplyModalLead(null)}
          onLeadUpdated={(updated) => {
            setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
            if (selectedLead?.id === updated.id) setSelectedLead(updated);
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && deleteConfirm.isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center space-x-3 text-rose-600">
              <div className="p-2.5 bg-rose-50 rounded-full border border-rose-200">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {deleteConfirm.type === "bulk"
                  ? `Delete ${deleteConfirm.count || selectedLeadIds.length} leads?`
                  : "Delete this lead?"}
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              {deleteConfirm.type === "bulk"
                ? `Delete these ${deleteConfirm.count || selectedLeadIds.length} leads? This can’t be undone.`
                : "Delete this lead? This can’t be undone."}
            </p>
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => {
                  if (deleteConfirm.type === "bulk") {
                    handleBulkDelete();
                  } else if (deleteConfirm.leadId) {
                    handleSingleDelete(deleteConfirm.leadId);
                  }
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-semibold transition flex items-center space-x-2"
              >
                {actionLoading && <RefreshCw className="w-4 h-4 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
