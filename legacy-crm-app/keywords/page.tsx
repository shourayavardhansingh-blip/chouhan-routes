"use client";

import React, { useEffect, useState } from "react";
import {
  KeyRound,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Play,
  Sparkles,
  ShieldAlert,
  HelpCircle,
} from "lucide-react";
import {
  fetchKeywordGroups,
  createKeywordGroup,
  seedDefaultKeywords,
  testKeywordMatch,
  KeywordGroup,
} from "@/lib/api";

export default function KeywordsPage() {
  const [groups, setGroups] = useState<KeywordGroup[]>([]);
  const [loading, setLoading] = useState(true);

  // New Group Modal / Form
  const [showNewModal, setShowNewModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupDesc, setNewGroupDesc] = useState("");
  const [newPhrases, setNewPhrases] = useState("");
  const [newNegativePhrases, setNewNegativePhrases] = useState("");

  // Test Match Tool
  const [testText, setTestText] = useState(
    "Hi, we are visiting Jaipur and Udaipur for 10 days in December with my wife. Need a private car and tour recommendations."
  );
  const [testResult, setTestResult] = useState<any>(null);
  const [testing, setTesting] = useState(false);

  const loadGroups = async () => {
    try {
      setLoading(true);
      const data = await fetchKeywordGroups();
      setGroups(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGroups();
  }, []);

  const handleSeedDefaults = async () => {
    try {
      setLoading(true);
      const seeded = await seedDefaultKeywords();
      setGroups(seeded);
    } catch (err) {
      alert("Failed to seed default keywords");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    const keywords = newPhrases
      .split("\n")
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
      .map((phrase) => ({ phrase, match_mode: "phrase" }));

    const negative_keywords = newNegativePhrases
      .split("\n")
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    try {
      await createKeywordGroup({
        name: newGroupName,
        description: newGroupDesc,
        keywords,
        negative_keywords,
      });
      setShowNewModal(false);
      setNewGroupName("");
      setNewGroupDesc("");
      setNewPhrases("");
      setNewNegativePhrases("");
      loadGroups();
    } catch (err) {
      alert("Failed to create group");
    }
  };

  const handleRunTest = async () => {
    if (!testText.trim()) return;
    try {
      setTesting(true);
      const res = await testKeywordMatch(testText);
      setTestResult(res);
    } catch (err) {
      alert("Test match failed");
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Keyword &amp; Filter Manager
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Organize destination keywords into groups and exclude negative terms like scams or job inquiries.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleSeedDefaults}
            className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition"
          >
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>Seed Starter India Keywords</span>
          </button>
          <button
            onClick={() => setShowNewModal(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            <span>New Keyword Group</span>
          </button>
        </div>
      </div>

      {/* Interactive Keyword Match Tester Sandbox */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center space-x-2">
          <Play className="w-4 h-4 text-orange-600" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Live Keyword Match Tester
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Paste any travel post or inquiry text below to simulate keyword filtering and negative keyword exclusion against active rules.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <textarea
            rows={3}
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            className="flex-1 p-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono text-slate-800"
            placeholder="Paste sample post text..."
          />
          <button
            onClick={handleRunTest}
            disabled={testing}
            className="self-start md:self-stretch px-5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition flex items-center justify-center space-x-2"
          >
            <span>{testing ? "Testing..." : "Evaluate Match"}</span>
          </button>
        </div>

        {testResult && (
          <div
            className={`p-3.5 rounded-lg border text-xs flex items-start space-x-3 ${
              testResult.is_match
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}
          >
            {testResult.is_match ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            )}
            <div>
              <p className="font-semibold text-sm">
                {testResult.is_match
                  ? "Post Accepted - Ingested as Lead"
                  : "Post Dropped - Filtered Out"}
              </p>
              {testResult.matched_positive_keywords?.length > 0 && (
                <p className="mt-1">
                  <strong>Matched Keywords:</strong>{" "}
                  {testResult.matched_positive_keywords.join(", ")}
                </p>
              )}
              {testResult.rejection_reason && (
                <p className="mt-1 text-rose-700">
                  <strong>Reason:</strong> {testResult.rejection_reason}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Keyword Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {groups.map((group) => (
          <div
            key={group.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <KeyRound className="w-4 h-4 text-orange-500" />
                  <h3 className="font-bold text-slate-900">{group.name}</h3>
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active
                </span>
              </div>
              {group.description && (
                <p className="text-xs text-slate-500 mt-1">{group.description}</p>
              )}

              {/* Keywords List */}
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Positive Keywords ({group.keywords.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.keywords.map((kw) => (
                    <span
                      key={kw.id}
                      className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200"
                    >
                      <span>{kw.phrase}</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        ({kw.match_mode})
                      </span>
                    </span>
                  ))}
                  {group.keywords.length === 0 && (
                    <span className="text-xs text-slate-400 italic">No keywords added yet</span>
                  )}
                </div>
              </div>

              {/* Negative Keywords List */}
              {group.negative_keywords && group.negative_keywords.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-500 mb-2">
                    Negative Keywords ({group.negative_keywords.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.negative_keywords.map((neg) => (
                      <span
                        key={neg.id}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium bg-rose-50 text-rose-800 border border-rose-200"
                      >
                        <ShieldAlert className="w-3 h-3 text-rose-500" />
                        <span>{neg.phrase}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Group Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Add Keyword Group</h2>
            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Varanasi & Spiritual Tours"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g., Ganga aarti, ghat tours, and boat ride inquiries"
                  value={newGroupDesc}
                  onChange={(e) => setNewGroupDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Positive Keywords (one per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Varanasi itinerary&#10;Ghat tour guide&#10;Varanasi boat ride"
                  value={newPhrases}
                  onChange={(e) => setNewPhrases(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-rose-600 mb-1">
                  Negative Keywords (one per line)
                </label>
                <textarea
                  rows={2}
                  placeholder="jobs&#10;hiring"
                  value={newNegativePhrases}
                  onChange={(e) => setNewNegativePhrases(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 font-mono"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 shadow-sm"
                >
                  Create Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
