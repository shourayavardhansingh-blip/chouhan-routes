"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  Bookmark,
  Send,
  X,
  RefreshCw,
  Info,
} from "lucide-react";
import {
  Lead,
  ReplyDraftOut,
  ReplyTemplateOut,
  generateReplyDrafts,
  saveFinalReplyDraft,
  fetchReplyTemplates,
  renderReplyTemplate,
  updateLeadStatus,
} from "@/lib/api";

interface ReplyAssistantModalProps {
  lead: Lead;
  onClose: () => void;
  onLeadUpdated?: (updatedLead: Lead) => void;
}

export default function ReplyAssistantModal({
  lead,
  onClose,
  onLeadUpdated,
}: ReplyAssistantModalProps) {
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<ReplyDraftOut | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<number>(1);
  const [editedText, setEditedText] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [templates, setTemplates] = useState<ReplyTemplateOut[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
  const [promoWarning, setPromoWarning] = useState<string | null>(null);

  // Check if source restrictions apply
  const sourceSlug = lead.raw_post?.source_id ? "reddit" : "generic";
  const isPromoRestricted =
    lead.raw_post?.url?.includes("reddit.com") ||
    lead.raw_post?.url?.includes("indiamike.com") ||
    true;

  useEffect(() => {
    loadDraftAndTemplates();
  }, [lead.id]);

  const loadDraftAndTemplates = async () => {
    try {
      setLoading(true);
      const [draftData, templatesData] = await Promise.all([
        generateReplyDrafts(lead.id),
        fetchReplyTemplates().catch(() => []),
      ]);

      setDraft(draftData);
      setEditedText(draftData.variant_1 || "");
      setSelectedVariant(1);
      setTemplates(templatesData);

      if (isPromoRestricted) {
        setPromoWarning(
          "Source community (e.g. Reddit / Travel Forums) strictly restricts promotional links. Give helpful advice and avoid commercial links."
        );
      }
    } catch (err: any) {
      console.error("Failed to load reply drafts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectVariant = (variantNum: number, text: string) => {
    setSelectedVariant(variantNum);
    setEditedText(text);
  };

  const handleApplyTemplate = async (templateIdStr: string) => {
    setSelectedTemplateId(templateIdStr);
    if (!templateIdStr) return;
    try {
      const rendered = await renderReplyTemplate(parseInt(templateIdStr), lead.id);
      setEditedText(rendered.rendered_text);
      if (rendered.compliance_warning) {
        setPromoWarning(rendered.compliance_warning);
      }
    } catch (err) {
      alert("Failed to render template");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveAndMarkReplied = async () => {
    try {
      setSaving(true);
      await saveFinalReplyDraft(lead.id, selectedVariant, editedText);
      const updated = await updateLeadStatus(lead.id, "replied", "Drafted and verified reply via Assistant");
      if (onLeadUpdated) onLeadUpdated(updated);
      alert("Reply draft saved! Lead status updated to 'Replied'.");
      onClose();
    } catch (err) {
      alert("Failed to save draft and update status");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Sparkles className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-snug">AI Reply Assistant</h2>
              <p className="text-xs text-orange-100">
                Helpful, non-promotional reply suggestions tailored for {lead.destination || "India travel"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Community Promo Warning Alert */}
        {promoWarning && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-start space-x-2 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Community Rule Alert: </span>
              <span>{promoWarning}</span>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Post Reference Snippet */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
            <div className="flex items-center justify-between text-slate-500 font-semibold text-[11px]">
              <span>TARGET INQUIRY (Author: @{lead.raw_post?.author || "traveler"})</span>
              <a
                href={lead.raw_post?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:text-orange-800 font-bold inline-flex items-center space-x-1"
              >
                <span>Open original thread</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="font-semibold text-slate-900">{lead.raw_post?.title}</p>
            <p className="text-slate-600 line-clamp-2">{lead.raw_post?.body}</p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-3 text-slate-500">
              <RefreshCw className="w-8 h-8 animate-spin text-orange-500" />
              <p className="text-sm font-medium">Generating intelligent, helpful reply variants...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Variant Switcher Pills & Template Dropdown */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-slate-600">Select Angle:</span>
                  <button
                    onClick={() => draft?.variant_1 && handleSelectVariant(1, draft.variant_1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedVariant === 1
                        ? "bg-orange-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    Variant 1 (Detailed Guide)
                  </button>
                  {draft?.variant_2 && (
                    <button
                      onClick={() => handleSelectVariant(2, draft.variant_2!)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedVariant === 2
                          ? "bg-orange-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      Variant 2 (Local Tips)
                    </button>
                  )}
                  {draft?.variant_3 && (
                    <button
                      onClick={() => handleSelectVariant(3, draft.variant_3!)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedVariant === 3
                          ? "bg-orange-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      Variant 3 (Quick Outline)
                    </button>
                  )}
                </div>

                {/* Templates Selector */}
                {templates.length > 0 && (
                  <div className="flex items-center space-x-1.5 text-xs">
                    <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={selectedTemplateId}
                      onChange={(e) => handleApplyTemplate(e.target.value)}
                      className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-700 font-medium"
                    >
                      <option value="">Insert Saved Template...</option>
                      {templates.map((tpl) => (
                        <option key={tpl.id} value={tpl.id}>
                          {tpl.title} ({tpl.destination_tag || "All"})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Editable Response Text Area */}
              <div>
                <div className="flex items-center justify-between mb-1.5 text-xs text-slate-500 font-medium">
                  <span>Customizable Draft (Review &amp; Edit Before Copying):</span>
                  <span>{editedText.length} characters</span>
                </div>
                <textarea
                  rows={8}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full p-4 rounded-xl border border-slate-300 text-sm font-sans leading-relaxed text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-slate-50/50 resize-y"
                  placeholder="Draft your reply here..."
                />
              </div>

              {/* Compliance & Safety Notice */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600 flex items-start space-x-2">
                <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800">Compliance &amp; Platform Policy: </span>
                  Automated posting is strictly prohibited. You must review the reply, click <strong>Copy</strong>, and paste it manually into the target discussion thread on Reddit or the host forum.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-100/80 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg"
          >
            Cancel
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopy}
              disabled={!editedText}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-slate-800 border border-slate-300 hover:bg-slate-50"
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied to Clipboard!" : "Copy to Clipboard"}</span>
            </button>

            <a
              href={lead.raw_post?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 shadow-sm"
            >
              <span>Open Post Thread</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleSaveAndMarkReplied}
              disabled={saving || !editedText}
              className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-md transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : "Save & Mark as Replied"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
