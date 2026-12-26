"use client";

import React, { useEffect, useState } from "react";
import {
  Compass,
  MapPin,
  Star,
  Search,
  BookOpen,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle,
  Lightbulb,
  Building,
  Info,
  Layers,
} from "lucide-react";
import {
  fetchDestinationResearch,
  fetchPackageIdeas,
  createPackageIdea,
  deletePackageIdea,
  DestinationResearchData,
  PackageIdea,
} from "@/lib/api";

const POPULAR_DESTINATIONS = [
  "Jaipur",
  "Udaipur",
  "Goa",
  "Kerala (Munnar & Alleppey)",
  "Varanasi",
  "Agra (Taj Mahal)",
];

export default function DestinationResearchPage() {
  const [query, setQuery] = useState("Jaipur");
  const [researchData, setResearchData] = useState<DestinationResearchData | null>(null);
  const [packages, setPackages] = useState<PackageIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingPackage, setSavingPackage] = useState(false);

  // New Package Form state
  const [showPackageForm, setShowPackageForm] = useState(false);
  const [pkgTitle, setPkgTitle] = useState("");
  const [pkgDays, setPkgDays] = useState(3);
  const [pkgCost, setPkgCost] = useState("Rs. 25,000 per couple");
  const [pkgOutline, setPkgOutline] = useState("");
  const [pkgNotes, setPkgNotes] = useState("");

  const searchDestination = async (dest: string) => {
    try {
      setLoading(true);
      const [resData, pkgData] = await Promise.all([
        fetchDestinationResearch(dest),
        fetchPackageIdeas(dest),
      ]);
      setResearchData(resData);
      setPackages(pkgData);
      setPkgOutline(resData.itinerary_sample);
      setPkgTitle(`${dest.trim()} Highlights & Heritage Tour`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchDestination(query);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      searchDestination(query);
    }
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgTitle.trim() || !researchData) return;

    try {
      setSavingPackage(true);
      const created = await createPackageIdea({
        destination: researchData.destination,
        title: pkgTitle,
        duration_days: pkgDays,
        itinerary_outline: pkgOutline,
        recommended_attractions: researchData.suggested_highlights,
        estimated_cost: pkgCost,
        notes: pkgNotes,
      });
      setPackages((prev) => [created, ...prev]);
      setShowPackageForm(false);
      setPkgNotes("");
    } catch (err) {
      alert("Failed to save package idea");
    } finally {
      setSavingPackage(false);
    }
  };

  const handleDeletePackage = async (id: number) => {
    try {
      await deletePackageIdea(id);
      setPackages((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert("Failed to delete package");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Destination Research &amp; Package Builder
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Explore attractions, ratings, traveler caveats, and draft curated itinerary package ideas.
        </p>
      </div>

      {/* Safety Notice: Research Only */}
      <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3.5 rounded-xl text-xs flex items-center space-x-2.5">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0" />
        <span>
          <strong className="font-semibold uppercase tracking-wider text-amber-800">
            Research Only — Not Leads:
          </strong>{" "}
          This page queries the Google Places API and TripAdvisor Content API exclusively for attraction details and logistics. It does not harvest leads or user contact information.
        </span>
      </div>

      {/* Search Bar & Destination Quick Pills */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Indian destination (e.g. Jaipur, Munnar, Udaipur, Goa, Varanasi)..."
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition"
          >
            {loading ? "Searching..." : "Research Destination"}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-slate-400 font-medium">Popular:</span>
          {POPULAR_DESTINATIONS.map((dest) => (
            <button
              key={dest}
              onClick={() => {
                setQuery(dest);
                searchDestination(dest);
              }}
              className="text-xs px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 border border-slate-200 transition"
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      {/* Research Results */}
      {researchData && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Top Attractions (Google Places API) */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-orange-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Top Sightseeing &amp; Attractions
                  </h2>
                </div>
                <span className="text-xs text-slate-400 font-medium">Google Places API</span>
              </div>

              <div className="space-y-3">
                {researchData.attractions.map((attr, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm text-slate-900">{attr.name}</h4>
                      <div className="flex items-center space-x-1 text-xs font-bold text-amber-600">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>{attr.rating}</span>
                        <span className="text-slate-400 font-normal">
                          ({attr.user_ratings_total.toLocaleString()})
                        </span>
                      </div>
                    </div>
                    {attr.formatted_address && (
                      <p className="text-xs text-slate-500 mt-1 flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{attr.formatted_address}</span>
                      </p>
                    )}
                    {attr.types && attr.types.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {attr.types.slice(0, 3).map((t, tidx) => (
                          <span
                            key={tidx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-white text-slate-600 border border-slate-200 uppercase"
                          >
                            {t.replace(/_/g, " ")}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: TripAdvisor Traveler Insights */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Traveler Insights &amp; Operator Caveats
                  </h2>
                </div>
                <span className="text-xs text-slate-400 font-medium">TripAdvisor Insights</span>
              </div>

              <div className="space-y-3">
                {researchData.traveler_tips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg border border-indigo-100 bg-indigo-50/40 text-xs text-slate-700 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 text-sm">{tip.title}</h4>
                      <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-semibold">
                        {tip.category}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{tip.tip}</p>
                  </div>
                ))}
              </div>

              {/* Sample Outline */}
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Standard Itinerary Outline
                </h3>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 whitespace-pre-line leading-relaxed font-mono">
                  {researchData.itinerary_sample}
                </div>
              </div>
            </div>
          </div>

          {/* Action to Save Package Idea */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Curated Tour Package Ideas for {researchData.destination}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Save packaged tour blueprints that your agents can reference when quoting travelers.
                </p>
              </div>

              <button
                onClick={() => setShowPackageForm(!showPackageForm)}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-semibold shadow-sm transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{showPackageForm ? "Close Form" : "New Package Idea"}</span>
              </button>
            </div>

            {/* Package Form */}
            {showPackageForm && (
              <form
                onSubmit={handleSavePackage}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Package Title
                    </label>
                    <input
                      type="text"
                      required
                      value={pkgTitle}
                      onChange={(e) => setPkgTitle(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Duration (Days)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={pkgDays}
                      onChange={(e) => setPkgDays(Number(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estimated Cost / Pricing Note
                  </label>
                  <input
                    type="text"
                    value={pkgCost}
                    onChange={(e) => setPkgCost(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Itinerary Outline
                  </label>
                  <textarea
                    rows={4}
                    value={pkgOutline}
                    onChange={(e) => setPkgOutline(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono bg-white"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPackageForm(false)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 bg-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingPackage}
                    className="px-4 py-1.5 bg-orange-600 text-white rounded-lg text-xs font-semibold hover:bg-orange-700"
                  >
                    {savingPackage ? "Saving..." : "Save Package Blueprint"}
                  </button>
                </div>
              </form>
            )}

            {/* List of Saved Packages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2 relative group"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{pkg.title}</h4>
                      <p className="text-xs text-orange-600 font-semibold">
                        {pkg.duration_days} Days | {pkg.estimated_cost || "Flexible Quote"}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeletePackage(pkg.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Delete package"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed font-mono">
                    {pkg.itinerary_outline}
                  </p>
                </div>
              ))}
              {packages.length === 0 && !showPackageForm && (
                <p className="text-xs text-slate-400 italic col-span-2 py-4 text-center">
                  No saved package ideas for this destination yet. Click &quot;New Package Idea&quot; to save one.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
