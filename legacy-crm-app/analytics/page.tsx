"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  Flame,
  DollarSign,
  CheckCircle2,
  Users,
  Download,
  Send,
  MessageSquare,
  Activity,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Clock,
  Radio,
  FileSpreadsheet,
} from "lucide-react";
import {
  AnalyticsOverview,
  SourceHealthOverview,
  fetchAnalyticsOverview,
  fetchSourcesHealth,
  triggerWhatsAppTest,
  getExportCsvUrl,
} from "@/lib/api";

const DEMO_COLORS = ["#0ea5e9", "#f97316", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#64748b"];

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [health, setHealth] = useState<SourceHealthOverview | null>(null);
  const [loading, setLoading] = useState(true);

  // WhatsApp Test
  const [whatsappPhone, setWhatsappPhone] = useState("+919876543210");
  const [whatsappResult, setWhatsappResult] = useState<any>(null);
  const [testingWhatsapp, setTestingWhatsapp] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [analyticsData, healthData] = await Promise.all([
        fetchAnalyticsOverview(),
        fetchSourcesHealth().catch(() => null),
      ]);
      setAnalytics(analyticsData);
      setHealth(healthData);
    } catch (err) {
      console.error("Failed to load analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTestWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setTestingWhatsapp(true);
      setWhatsappResult(null);
      const res = await triggerWhatsAppTest(undefined, whatsappPhone);
      setWhatsappResult(res);
    } catch (err: any) {
      setWhatsappResult({ success: false, error: err.message });
    } finally {
      setTestingWhatsapp(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3 text-slate-500">
        <RefreshCw className="w-8 h-8 animate-spin text-orange-500" />
        <p className="text-sm font-semibold">Aggregating social listening metrics &amp; CRM funnel...</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="py-20 text-center text-slate-500">
        Unable to load analytics data. Please ensure the backend is running.
      </div>
    );
  }

  const { overview, funnel, sources, destinations, demographics, trends } = analytics;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
            <span>Analytics &amp; Executive Reports</span>
            <span className="text-xs px-2.5 py-1 bg-purple-100 text-purple-800 rounded-full font-bold">
              Business Intelligence
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time pipeline conversion, lead source quality breakdown, destination popularity, and health audit.
          </p>
        </div>

        {/* Action Buttons: Export CSV & Refresh */}
        <div className="flex items-center space-x-2.5">
          <a
            href={getExportCsvUrl()}
            download
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Leads CSV</span>
          </a>
          <button
            onClick={loadData}
            className="p-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-semibold shadow-xs"
            title="Refresh Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Leads</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{overview.total_leads}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Public conversations ingested</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-rose-500 uppercase tracking-wider flex items-center space-x-1">
            <Flame className="w-3 h-3" />
            <span>Hot Inquiries</span>
          </div>
          <div className="text-2xl font-black text-rose-600 mt-1">{overview.hot_leads}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Score &ge; 80 (High Intent)</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">Booked Revenue</div>
          <div className="text-xl font-black text-emerald-700 mt-1">
            Rs. {overview.total_booked_revenue.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">{overview.booked_count} closed bookings</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-indigo-500 uppercase tracking-wider">Conversion Rate</div>
          <div className="text-2xl font-black text-indigo-700 mt-1">{overview.conversion_rate}%</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Inquiry &rarr; Won Booking</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-purple-500 uppercase tracking-wider">Active Quotes</div>
          <div className="text-2xl font-black text-purple-700 mt-1">{overview.quotes_sent_count}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Value: Rs. {overview.total_quote_value.toLocaleString()}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">Avg Lead Score</div>
          <div className="text-2xl font-black text-amber-600 mt-1">{overview.average_score}/100</div>
          <div className="text-[10px] text-slate-500 mt-0.5">AI Intent evaluation</div>
        </div>
      </div>

      {/* Row 1: Conversion Funnel & Ingestion Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Funnel */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-slate-900">CRM Conversion Funnel</h2>
              <p className="text-xs text-slate-500">Inquiry progression through sales milestones</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md">
              {overview.total_leads} Ingested
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnel} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="stage" type="category" tick={{ fontSize: 11, fontWeight: 500 }} width={110} />
                <Tooltip
                  formatter={(val: any) => [`${val} Inquiries`, "Count"]}
                  contentStyle={{ borderRadius: "8px", fontSize: "12px" }}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {funnel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 14-Day Ingestion & Quality Trend */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-slate-900">14-Day Inquiry Ingestion Trend</h2>
              <p className="text-xs text-slate-500">Daily total leads collected vs high-intent hot inquiries</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 bg-orange-100 text-orange-800 rounded-md">
              Activity Trend
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="totalLeadsColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="hotLeadsColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                <Area type="monotone" dataKey="total_leads" name="Total Ingested" stroke="#0ea5e9" fillOpacity={1} fill="url(#totalLeadsColor)" />
                <Area type="monotone" dataKey="hot_leads" name="Hot Leads (>=80)" stroke="#f43f5e" fillOpacity={1} fill="url(#hotLeadsColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Source Quality & Top Destinations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads by Source & Quality */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">Lead Volume &amp; Quality by Source</h2>
            <p className="text-xs text-slate-500">Comparison of Reddit, RSS, Google Alerts, and Manual Import</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sources} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="source_name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                <Bar dataKey="lead_count" name="Total Leads" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hot_leads" name="Hot Leads" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Destinations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">Top Inquired Destinations</h2>
            <p className="text-xs text-slate-500">Most requested regions and closed booking values</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={destinations} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="destination" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="count" name="Inquiry Count" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Demographics Breakdown (Traveller Type & Origin) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Traveller Type Pie */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">Traveller Demographics</h2>
            <p className="text-xs text-slate-500">Party type distribution (Solo, Couple, Family, Luxury)</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demographics.traveller_types}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  innerRadius={45}
                  paddingAngle={3}
                  label={({ name, percent }: any) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {demographics.traveller_types.map((entry, index) => (
                    <Cell key={`type-${index}`} fill={DEMO_COLORS[index % DEMO_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Domestic vs International Pie */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h2 className="font-bold text-sm text-slate-900">Domestic vs International Tourism</h2>
            <p className="text-xs text-slate-500">Origin country breakdown of potential tour clients</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demographics.origin_distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={75}
                  innerRadius={45}
                  paddingAngle={3}
                  label={({ percent }: any) => `${((percent || 0) * 100).toFixed(0)}%`}
                >
                  {demographics.origin_distribution.map((entry, index) => (
                    <Cell key={`origin-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 4: Collector Health Monitoring & WhatsApp Stub Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Source Health Monitoring (2 cols) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span>Collector Health &amp; Uptime Monitor</span>
              </h2>
              <p className="text-xs text-slate-500">Operational status and error frequencies across plugins</p>
            </div>
            {health && (
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  health.all_healthy ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                }`}
              >
                {health.all_healthy ? "All Systems Operational" : "Attention Needed"}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {health?.sources.map((src) => (
              <div
                key={src.slug}
                className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/70 text-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{src.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      src.health_status === "healthy"
                        ? "bg-emerald-100 text-emerald-800"
                        : src.health_status === "idle"
                        ? "bg-sky-100 text-sky-800"
                        : src.health_status === "disabled"
                        ? "bg-slate-200 text-slate-600"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {src.health_status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-600">
                  <div>
                    <span className="text-slate-400">Success Rate:</span>{" "}
                    <strong>{src.success_rate}%</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Total Fetched:</span>{" "}
                    <strong>{src.total_fetched}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Schedule:</span>{" "}
                    <span>Every {src.poll_interval_minutes}m</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Last Status:</span>{" "}
                    <span className="capitalize">{src.last_status}</span>
                  </div>
                </div>

                {src.last_error && (
                  <p className="text-[10px] text-rose-600 bg-rose-50 p-1.5 rounded border border-rose-200 truncate">
                    Error: {src.last_error}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Business API Stub Tester (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <h2 className="font-bold text-sm text-slate-900">WhatsApp Hot Lead Stub</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              TravelLead features an instant WhatsApp Business Cloud API notification dispatcher for high-intent leads.
            </p>

            <form onSubmit={handleTestWhatsApp} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Phone Number</label>
                <input
                  type="text"
                  required
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={testingWhatsapp}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm transition-all disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{testingWhatsapp ? "Dispatching..." : "Send Test WhatsApp Alert"}</span>
              </button>
            </form>

            {whatsappResult && (
              <div
                className={`p-3 rounded-xl border text-xs space-y-1 ${
                  whatsappResult.success
                    ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                    : "bg-rose-50 border-rose-200 text-rose-900"
                }`}
              >
                <div className="font-bold flex items-center space-x-1">
                  {whatsappResult.success ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                  <span>{whatsappResult.success ? "Notification Dispatched (Stub Mode)" : "Dispatch Failed"}</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Recipient: {whatsappResult.recipient || whatsappPhone}
                </p>
                {whatsappResult.message_preview && (
                  <p className="text-[10px] font-mono bg-white/70 p-1.5 rounded mt-1 line-clamp-3">
                    {whatsappResult.message_preview}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="text-[10px] text-slate-400 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span>Cloud API Config: Safe Dev Stub</span>
            <span>v18.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
