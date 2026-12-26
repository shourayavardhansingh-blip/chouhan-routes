"use client";

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  Sparkles,
  Plus,
  Edit,
  Trash2,
  Copy,
  Check,
  Bookmark,
  ShieldAlert,
  Info,
  RefreshCw,
  Search,
  Eye,
} from "lucide-react";
import {
  ReplyTemplateOut,
  Lead,
  fetchReplyTemplates,
  createReplyTemplate,
  updateReplyTemplate,
  deleteReplyTemplate,
  renderReplyTemplate,
  fetchLeads,
} from "@/lib/api";

const PLACEHOLDER_TAGS = [
  { tag: "{author}", desc: "Traveler handle / username" },
  { tag: "{destination}", desc: "Target city / region (e.g. Jaipur)" },
  { tag: "{dates}", desc: "Extracted travel dates" },
  { tag: "{business_name}", desc: "Your agency name" },
  { tag: "{whatsapp_link}", desc: "Direct WhatsApp chat link" },
  { tag: "{free_itinerary_link}", desc: "Free route guide lead-magnet" },
];

export default function RepliesPage() {
  const [templates, setTemplates] = useState<ReplyTemplateOut[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [destinationFilter, setDestinationFilter] = useState("");
  const [situationFilter, setSituationFilter] = useState("");

  // Create / Edit Modal
  const [showModal, setShowModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<ReplyTemplateOut | null>(null);
  const [title, setTitle] = useState("");
  const [destinationTag, setDestinationTag] = useState("");
  const [situationTag, setSituationTag] = useState("");
  const [bodyTemplate, setBodyTemplate] = useState("");
  const [isPromoAllowed, setIsPromoAllowed] = useState(true);
  const [saving, setSaving] = useState(false);

  // Live Preview Sandbox
  const [previewLeadId, setPreviewLeadId] = useState<number | null>(null);
  const [renderedPreview, setRenderedPreview] = useState<string | null>(null);
  const [previewWarning, setPreviewWarning] = useState<string | null>(null);
  const [previewingId, setPreviewingId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tplData, leadsData] = await Promise.all([
        fetchReplyTemplates({
          destination: destinationFilter || undefined,
          situation: situationFilter || undefined,
        }),
        fetchLeads().catch(() => []),
      ]);
      setTemplates(tplData);
      setLeads(leadsData);
      if (leadsData.length > 0 && !previewLeadId) {
        setPreviewLeadId(leadsData[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [destinationFilter, situationFilter]);

  const openCreateModal = () => {
    setEditingTemplate(null);
    setTitle("");
    setDestinationTag("");
    setSituationTag("Initial Helpful Touch");
    setBodyTemplate(
      "Hi {author}! Saw your question about traveling to {destination} in {dates}.\n\nHere are 2 key local tips to keep in mind:\n1. ...\n2. ...\n\nFeel free to check our free route guide at {free_itinerary_link} or WhatsApp us anytime: {whatsapp_link}."
    );
    setIsPromoAllowed(true);
    setShowModal(true);
  };

  const openEditModal = (tpl: ReplyTemplateOut) => {
    setEditingTemplate(tpl);
    setTitle(tpl.title);
    setDestinationTag(tpl.destination_tag || "");
    setSituationTag(tpl.situation_tag || "");
    setBodyTemplate(tpl.body_template);
    setIsPromoAllowed(tpl.is_promo_allowed);
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editingTemplate) {
        const updated = await updateReplyTemplate(editingTemplate.id, {
          title,
          destination_tag: destinationTag || undefined,
          situation_tag: situationTag || undefined,
          body_template: bodyTemplate,
          is_promo_allowed: isPromoAllowed,
        });
        setTemplates((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        const created = await createReplyTemplate({
          title,
          destination_tag: destinationTag || undefined,
          situation_tag: situationTag || undefined,
          body_template: bodyTemplate,
          is_promo_allowed: isPromoAllowed,
        });
        setTemplates((prev) => [created, ...prev]);
      }
      setShowModal(false);
    } catch (err) {
      alert("Failed to save template");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this template?")) return;
    try {
      await deleteReplyTemplate(id);
      setTemplates((prev) => prev.filter((t) => t.id !== id));
      if (previewingId === id) {
        setRenderedPreview(null);
        setPreviewingId(null);
      }
    } catch (err) {
      alert("Failed to delete template");
    }
  };

  const handleTestRender = async (tplId: number) => {
    if (!previewLeadId) {
      alert("No sample lead available to render placeholders against.");
      return;
    }
    try {
      setPreviewingId(tplId);
      const res = await renderReplyTemplate(tplId, previewLeadId);
      setRenderedPreview(res.rendered_text);
      setPreviewWarning(res.compliance_warning || null);
    } catch (err) {
      alert("Failed to render preview");
    }
  };

  const handleInsertTag = (tag: string) => {
    setBodyTemplate((prev) => prev + " " + tag);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
            <span>Reply Templates Library</span>
            <span className="text-xs px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full font-bold">
              Sales Enablement
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Standardized, authentic response frameworks designed for high engagement without violating forum anti-spam rules.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Reply Template</span>
        </button>
      </div>

      {/* Filter and Sandbox Selectors */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-700">Filter By:</span>
          <input
            type="text"
            placeholder="Destination tag (e.g. Rajasthan)"
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
          />
          <input
            type="text"
            placeholder="Situation (e.g. First Touch)"
            value={situationFilter}
            onChange={(e) => setSituationFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
          />
        </div>

        {/* Live Preview Test Lead Picker */}
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-slate-700">Test Against Lead:</span>
          <select
            value={previewLeadId || ""}
            onChange={(e) => setPreviewLeadId(parseInt(e.target.value))}
            className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-slate-50 font-medium"
          >
            {leads.map((l) => (
              <option key={l.id} value={l.id}>
                #{l.id} - {l.destination || "General"} (@{l.raw_post?.author || "user"})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Rendered Live Preview Sandbox Banner */}
      {renderedPreview && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-lg space-y-3 border border-slate-800 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                Live Rendered Output (Template #{previewingId})
              </span>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(renderedPreview);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy Test"}</span>
            </button>
          </div>

          {previewWarning && (
            <div className="bg-amber-950/80 border border-amber-800 p-2.5 rounded-xl text-amber-300 text-xs flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>{previewWarning}</span>
            </div>
          )}

          <div className="p-3 bg-slate-950 rounded-xl text-xs font-mono leading-relaxed text-slate-200 whitespace-pre-wrap">
            {renderedPreview}
          </div>
        </div>
      )}

      {/* Templates Grid */}
      {loading ? (
        <div className="py-16 text-center text-slate-400">Loading templates library...</div>
      ) : templates.length === 0 ? (
        <div className="py-16 text-center text-slate-400 bg-white rounded-2xl border border-slate-200">
          No reply templates found matching filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800">
                    {tpl.destination_tag || "Universal India"}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      tpl.is_promo_allowed
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {tpl.is_promo_allowed ? "Promo Link Safe" : "Strictly No Links"}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 leading-snug">{tpl.title}</h3>
                <span className="text-[11px] text-slate-500 font-medium block">
                  Scenario: {tpl.situation_tag || "First Touch"}
                </span>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs font-mono text-slate-700 whitespace-pre-wrap line-clamp-6 leading-relaxed">
                  {tpl.body_template}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleTestRender(tpl.id)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-800 flex items-center space-x-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview with Lead</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => openEditModal(tpl)}
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(tpl.id)}
                    className="p-1.5 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Template Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">
              {editingTemplate ? "Edit Reply Template" : "Create New Reply Template"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Template Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajasthan 10-Day Private Driver First Response"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Destination Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Rajasthan, Kerala, Goa"
                    value={destinationTag}
                    onChange={(e) => setDestinationTag(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Situation Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. First Touch, Solo Traveler, Family Itinerary"
                    value={situationTag}
                    onChange={(e) => setSituationTag(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Body Template</label>
                  <span className="text-[11px] text-slate-400">Click a placeholder to insert</span>
                </div>

                {/* Placeholder clickable pills */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {PLACEHOLDER_TAGS.map((p) => (
                    <button
                      key={p.tag}
                      type="button"
                      onClick={() => handleInsertTag(p.tag)}
                      className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10px] font-mono font-medium border border-slate-300"
                      title={p.desc}
                    >
                      {p.tag}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={8}
                  required
                  value={bodyTemplate}
                  onChange={(e) => setBodyTemplate(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg font-mono text-xs leading-relaxed"
                  placeholder="Type template with placeholders..."
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="promoAllowed"
                  checked={isPromoAllowed}
                  onChange={(e) => setIsPromoAllowed(e.target.checked)}
                  className="rounded text-orange-600 focus:ring-orange-500"
                />
                <label htmlFor="promoAllowed" className="font-medium text-slate-700 cursor-pointer">
                  Allows promotional/WhatsApp links (uncheck for strict forums like Reddit / SoloTravel)
                </label>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold shadow-sm disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
