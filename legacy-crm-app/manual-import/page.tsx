"use client";

import React, { useState } from "react";
import {
  FileText,
  Sparkles,
  ClipboardPaste,
  ArrowRight,
  ExternalLink,
  MapPin,
  Calendar,
  Users,
  Wallet,
  CheckCircle,
  AlertCircle,
  Bookmark,
  Share2,
} from "lucide-react";
import { Lead, createManualLead } from "@/lib/api";
import ReplyAssistantModal from "@/components/replies/ReplyAssistantModal";
import Link from "next/link";

const POPULAR_SOURCES = [
  "Facebook Travel Group",
  "LinkedIn Travel Post",
  "Hostelworld Community",
  "TripAdvisor Forum Mention",
  "Direct Email / WhatsApp Inquiry",
  "Word of Mouth / Walk-in",
];

export default function ManualImportPage() {
  const [sourcePlatform, setSourcePlatform] = useState("Facebook Travel Group");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [author, setAuthor] = useState("");
  const [destinationHint, setDestinationHint] = useState("");
  const [loading, setLoading] = useState(false);
  const [scoredLead, setScoredLead] = useState<Lead | null>(null);
  const [replyModalLead, setReplyModalLead] = useState<Lead | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert("Please enter both post title and inquiry text.");
      return;
    }

    try {
      setLoading(true);
      const lead = await createManualLead({
        title,
        body,
        url: url || undefined,
        author: author || "Social Traveler",
        destination_hint: destinationHint || undefined,
      });

      setScoredLead(lead);
      // Reset form
      setTitle("");
      setBody("");
      setUrl("");
      setAuthor("");
      setDestinationHint("");
    } catch (err: any) {
      alert("Failed to analyze and import lead: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFillSample = () => {
    setTitle("Looking for luxury palace stay & driver recommendation for 2 weeks in Rajasthan");
    setBody(
      "Hello everyone! Planning our anniversary trip from Melbourne, Australia to India for 14 days in February 2027. We want to do Delhi, Agra, Jaipur, Jodhpur, and Udaipur. Looking for a reliable private chauffeur and recommendations for heritage havelis. Budget is around $5,000 AUD."
    );
    setUrl("https://facebook.com/groups/indiatravelers/permalink/987654321");
    setAuthor("sarah_melbourne");
    setDestinationHint("Rajasthan Heritage Circuit");
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
          <span>Manual Import &amp; &ldquo;Paste &amp; Score&rdquo;</span>
          <span className="text-xs px-2.5 py-1 bg-sky-100 text-sky-800 rounded-full font-bold">
            Assisted Ingestion
          </span>
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Paste travel conversations found on Facebook Groups, LinkedIn, or offline inquiries. Our AI instantly scores intent, extracts travel criteria, and enters it into your CRM pipeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Form: 2 cols */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <ClipboardPaste className="w-5 h-5 text-orange-600" />
              <h2 className="font-bold text-slate-900 text-base">Paste Post / Message</h2>
            </div>
            <button
              type="button"
              onClick={handleFillSample}
              className="text-xs text-orange-600 hover:text-orange-800 font-bold underline"
            >
              Fill Sample Lead
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Source platform picker */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Source Platform / Channel</label>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SOURCES.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSourcePlatform(src)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      sourcePlatform === src
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Post Title / Inquirer Subject <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Planning Rajasthan itinerary with elderly parents..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Body */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Full Inquiry Text / Copied Discussion <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={6}
                required
                placeholder="Paste the traveler's question or message here..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full p-3.5 border border-slate-300 rounded-xl text-xs leading-relaxed focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Extra metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Post / Thread URL</label>
                <input
                  type="url"
                  placeholder="https://facebook.com/groups/..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Author Name / Handle</label>
                <input
                  type="text"
                  placeholder="@sarah_travels"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Destination Hint (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Udaipur, Kerala"
                  value={destinationHint}
                  onChange={(e) => setDestinationHint(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-xs shadow-md flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? "Analyzing Intent & Scoring..." : "Score & Ingest Lead to CRM"}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Scored Result Card & Bookmarklet tip */}
        <div className="space-y-4">
          {/* Result Card if scored */}
          {scoredLead ? (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-5 shadow-lg space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center space-x-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Ingested to CRM!</span>
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                    scoredLead.score >= 80
                      ? "bg-rose-100 text-rose-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  Score: {scoredLead.score}/100
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm text-slate-900 leading-snug">
                  {scoredLead.raw_post?.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {scoredLead.summary || scoredLead.reasoning}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 block font-semibold">Destination:</span>
                  <span className="font-bold text-slate-800">{scoredLead.destination || "General"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Traveller Type:</span>
                  <span className="font-bold text-slate-800 uppercase">{scoredLead.traveller_type}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Origin:</span>
                  <span className="font-bold text-slate-800">{scoredLead.origin_country || "India"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Budget:</span>
                  <span className="font-bold text-slate-800">{scoredLead.budget || "Flexible"}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  onClick={() => setReplyModalLead(scoredLead)}
                  className="flex-1 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft AI Reply</span>
                </button>
                <Link
                  href="/crm"
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold text-center"
                >
                  View in CRM →
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-2 text-slate-400">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-medium">
                Pasted leads will show instant AI scoring breakdown right here.
              </p>
            </div>
          )}

          {/* Compliance & Zero-scraping Guide Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs text-slate-600">
            <div className="flex items-center space-x-2 text-slate-900 font-bold">
              <Bookmark className="w-4 h-4 text-orange-600" />
              <span>Compliance &amp; Terms Note</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              In strict adherence to platform Terms of Service (e.g. LinkedIn, Facebook, Quora), TravelLead never executes automated scrapers against restricted platforms.
            </p>
            <p className="text-[11px] leading-relaxed">
              Use this &ldquo;Paste &amp; Score&rdquo; tool whenever you or your sales agents discover high-value inquiries manually during routine browsing.
            </p>
          </div>
        </div>
      </div>

      {/* Reply Assistant Modal if opened */}
      {replyModalLead && (
        <ReplyAssistantModal
          lead={replyModalLead}
          onClose={() => setReplyModalLead(null)}
        />
      )}
    </div>
  );
}
