"use client";

import React, { useState, useEffect } from "react";
import {
  Kanban,
  List as ListIcon,
  Flame,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  DollarSign,
  UserCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Plus,
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Edit,
  Send,
  X,
  RefreshCw,
  Search,
  Download,
} from "lucide-react";
import {
  Lead,
  NoteOut,
  ContactOut,
  FollowUpOut,
  fetchLeads,
  updateLeadStatus,
  updateLeadCRM,
  fetchLeadNotes,
  addLeadNote,
  fetchLeadContact,
  updateLeadContact,
  fetchTodaysFollowUps,
  scheduleFollowUp,
  updateFollowUpStatus,
  getExportCsvUrl,
} from "@/lib/api";
import ReplyAssistantModal from "@/components/replies/ReplyAssistantModal";

const PIPELINE_COLUMNS = [
  { key: "new", title: "New Inquiries", color: "border-sky-500", bg: "bg-sky-50/50" },
  { key: "replied", title: "Replied", color: "border-indigo-500", bg: "bg-indigo-50/50" },
  { key: "in_conversation", title: "In Conversation", color: "border-amber-500", bg: "bg-amber-50/50" },
  { key: "quote_sent", title: "Quote Sent", color: "border-purple-500", bg: "bg-purple-50/50" },
  { key: "booked", title: "Booked (Won)", color: "border-emerald-500", bg: "bg-emerald-50/50" },
  { key: "lost", title: "Lost / Closed", color: "border-rose-500", bg: "bg-rose-50/50" },
];

export default function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [searchQuery, setSearchQuery] = useState("");

  // CRM Drawer & Reply Modal
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [replyModalLead, setReplyModalLead] = useState<Lead | null>(null);

  // Today's Follow-ups
  const [followUps, setFollowUps] = useState<FollowUpOut[]>([]);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newDueDate, setNewDueDate] = useState("");
  const [newDueNote, setNewDueNote] = useState("");

  // Lead Drawer Details
  const [notes, setNotes] = useState<NoteOut[]>([]);
  const [newNote, setNewNote] = useState("");
  const [contact, setContact] = useState<ContactOut | null>(null);
  const [editContact, setEditContact] = useState({ phone: "", email: "", whatsapp: "", manual_notes: "" });
  const [quoteAmount, setQuoteAmount] = useState<string>("");
  const [bookingValue, setBookingValue] = useState<string>("");
  const [lostReason, setLostReason] = useState<string>("");
  const [savingDrawer, setSavingDrawer] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [leadsData, followUpsData] = await Promise.all([
        fetchLeads(),
        fetchTodaysFollowUps().catch(() => []),
      ]);
      setLeads(leadsData);
      setFollowUps(followUpsData);
    } catch (err) {
      console.error("Failed to load CRM data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // When drawer opens, load lead notes & contact
  const openLeadDrawer = async (lead: Lead) => {
    setSelectedLead(lead);
    setQuoteAmount(lead.quote_amount ? lead.quote_amount.toString() : "");
    setBookingValue(lead.booking_value ? lead.booking_value.toString() : "");
    setLostReason(lead.lost_reason || "");

    try {
      const [notesData, contactData] = await Promise.all([
        fetchLeadNotes(lead.id).catch(() => []),
        fetchLeadContact(lead.id).catch(() => null),
      ]);
      setNotes(notesData);
      if (contactData) {
        setContact(contactData);
        setEditContact({
          phone: contactData.phone || "",
          email: contactData.email || "",
          whatsapp: contactData.whatsapp || "",
          manual_notes: contactData.manual_notes || "",
        });
      } else {
        setEditContact({ phone: "", email: "", whatsapp: "", manual_notes: "" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, leadId: number) => {
    e.dataTransfer.setData("leadId", leadId.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetStatus: string) => {
    e.preventDefault();
    const leadIdStr = e.dataTransfer.getData("leadId");
    if (!leadIdStr) return;
    const leadId = parseInt(leadIdStr);

    try {
      const updated = await updateLeadStatus(leadId, targetStatus, `Moved via CRM Kanban to ${targetStatus}`);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
    } catch (err) {
      alert("Failed to move lead status");
    }
  };

  // Status progression
  const handleQuickStatusMove = async (leadId: number, nextStatus: string) => {
    try {
      const updated = await updateLeadStatus(leadId, nextStatus);
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
      if (selectedLead?.id === leadId) setSelectedLead(updated);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  // Follow-up actions
  const handleCompleteFollowUp = async (id: number) => {
    try {
      await updateFollowUpStatus(id, "completed");
      setFollowUps((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      alert("Failed to mark follow-up completed");
    }
  };

  const handleCreateFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newDueDate) return;
    try {
      const fu = await scheduleFollowUp(selectedLead.id, newDueDate, newDueNote);
      setFollowUps((prev) => [...prev, fu]);
      setShowScheduleModal(false);
      setNewDueDate("");
      setNewDueNote("");
      alert("Follow-up reminder set!");
    } catch (err) {
      alert("Failed to schedule follow-up");
    }
  };

  // Drawer note submission
  const handleAddNote = async () => {
    if (!selectedLead || !newNote.trim()) return;
    try {
      const added = await addLeadNote(selectedLead.id, newNote);
      setNotes((prev) => [added, ...prev]);
      setNewNote("");
    } catch (err) {
      alert("Failed to add note");
    }
  };

  // Drawer CRM save
  const handleSaveCRMDetails = async () => {
    if (!selectedLead) return;
    try {
      setSavingDrawer(true);
      const [updatedLead, updatedContact] = await Promise.all([
        updateLeadCRM(selectedLead.id, {
          quote_amount: quoteAmount ? parseFloat(quoteAmount) : null,
          booking_value: bookingValue ? parseFloat(bookingValue) : null,
          lost_reason: lostReason || null,
          consent_opt_in: selectedLead.consent_opt_in,
          do_not_contact: selectedLead.do_not_contact,
        }),
        updateLeadContact(selectedLead.id, editContact),
      ]);
      setSelectedLead(updatedLead);
      setContact(updatedContact);
      setLeads((prev) => prev.map((l) => (l.id === updatedLead.id ? updatedLead : l)));
      alert("CRM & Contact details saved successfully!");
    } catch (err) {
      alert("Failed to save CRM details");
    } finally {
      setSavingDrawer(false);
    }
  };

  const filteredLeads = leads.filter((l) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      l.raw_post?.title?.toLowerCase().includes(q) ||
      l.destination?.toLowerCase().includes(q) ||
      l.summary?.toLowerCase().includes(q)
    );
  });

  // Calculate totals
  const totalBookedValue = leads
    .filter((l) => l.status === "booked" && l.booking_value)
    .reduce((sum, l) => sum + (l.booking_value || 0), 0);
  const totalQuotesSent = leads.filter((l) => l.status === "quote_sent").length;

  return (
    <div className="space-y-6">
      {/* Header and CRM Metrics */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center space-x-2">
            <span>Sales &amp; Inquiry CRM</span>
            <span className="text-xs px-2.5 py-1 bg-orange-100 text-orange-800 rounded-full font-bold">
              Mini CRM Pipeline
            </span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track inquiries from initial social listening through quote generation to booking closure.
          </p>
        </div>

        {/* View Switcher & Search */}
        <div className="flex items-center space-x-3">
          <div className="relative w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search in pipeline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <a
            href={getExportCsvUrl()}
            download
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </a>

          <div className="bg-slate-200 p-1 rounded-xl flex items-center space-x-1">
            <button
              onClick={() => setViewMode("kanban")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all ${
                viewMode === "kanban" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all ${
                viewMode === "list" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ListIcon className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>
        </div>
      </div>

      {/* CRM Metric Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-sky-100 text-sky-700 rounded-xl">
            <Kanban className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{leads.length}</div>
            <div className="text-xs text-slate-500 font-medium">Total Inquiries</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-700">{totalQuotesSent}</div>
            <div className="text-xs text-slate-500 font-medium">Active Quotes Sent</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-700">
              Rs. {totalBookedValue.toLocaleString()}
            </div>
            <div className="text-xs text-slate-500 font-medium">Closed Bookings Value</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-700">{followUps.length}</div>
            <div className="text-xs text-slate-500 font-medium">Follow-ups Due Today</div>
          </div>
        </div>
      </div>

      {/* Today's Follow-ups Action Card */}
      {followUps.length > 0 && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-sm">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Today&apos;s Follow-up Tasks ({followUps.length})</span>
            </div>
            <span className="text-xs text-amber-700">Reach out promptly to maintain high booking conversion</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {followUps.map((fu) => {
              const relatedLead = leads.find((l) => l.id === fu.lead_id);
              return (
                <div
                  key={fu.id}
                  className="bg-white p-3 rounded-xl border border-amber-200/80 shadow-xs flex items-start justify-between space-x-2"
                >
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-slate-900 truncate">
                      Lead #{fu.lead_id}: {relatedLead?.destination || "Travel Inquiry"}
                    </p>
                    <p className="text-slate-600 italic">&ldquo;{fu.note || "Scheduled touchpoint"}&rdquo;</p>
                    <p className="text-[11px] text-slate-400">
                      Due: {new Date(fu.due_date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleCompleteFollowUp(fu.id)}
                      className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold"
                      title="Mark Completed"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    {relatedLead && (
                      <button
                        onClick={() => openLeadDrawer(relatedLead)}
                        className="p-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs"
                        title="View Lead"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main CRM View: Kanban Board */}
      {viewMode === "kanban" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
          {PIPELINE_COLUMNS.map((col) => {
            const colLeads = filteredLeads.filter((l) => l.status === col.key);
            return (
              <div
                key={col.key}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, col.key)}
                className={`rounded-2xl border-t-4 ${col.color} ${col.bg} p-3 flex flex-col min-h-[580px] bg-slate-50/70 border border-slate-200/60 shadow-xs transition-colors`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 mb-3">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                    {col.title}
                  </h3>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-slate-700 shadow-xs">
                    {colLeads.length}
                  </span>
                </div>

                {/* Lead Cards List */}
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {colLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lead.id)}
                      className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-grab active:cursor-grabbing space-y-2 group"
                    >
                      {/* Top Badges */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            lead.score >= 80
                              ? "bg-rose-100 text-rose-800"
                              : lead.score >= 50
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          ★ {lead.score}/100
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {lead.origin_country || "India"}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                        {lead.raw_post?.title}
                      </h4>

                      {/* Destination & Pax */}
                      <div className="text-[11px] text-slate-600 space-y-0.5">
                        <p className="truncate">
                          📍 <strong>{lead.destination || "India Trip"}</strong>
                        </p>
                        <p className="text-slate-500">
                          👥 {lead.traveller_type} • {lead.group_size || 1} pax
                        </p>
                        {lead.quote_amount && (
                          <p className="text-purple-700 font-bold">
                            💰 Quote: Rs. {lead.quote_amount.toLocaleString()}
                          </p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <button
                          onClick={() => setReplyModalLead(lead)}
                          className="text-[11px] text-orange-600 hover:text-orange-800 font-bold flex items-center space-x-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Reply</span>
                        </button>
                        <button
                          onClick={() => openLeadDrawer(lead)}
                          className="text-[11px] text-slate-600 hover:text-slate-900 font-medium"
                        >
                          Manage →
                        </button>
                      </div>
                    </div>
                  ))}

                  {colLeads.length === 0 && (
                    <div className="h-28 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs">
                      Drop leads here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Inquiry &amp; Source</th>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Traveller Type</th>
                  <th className="px-4 py-3">Quote / Value</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-bold">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] ${
                          lead.score >= 80
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {lead.score}/100
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900 max-w-sm truncate">
                        {lead.raw_post?.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        @{lead.raw_post?.author || "anonymous"} • {new Date(lead.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {lead.destination || "General India"}
                    </td>
                    <td className="px-4 py-3 uppercase">
                      {lead.traveller_type} ({lead.group_size || 1}pax)
                    </td>
                    <td className="px-4 py-3">
                      {lead.quote_amount ? (
                        <span className="font-bold text-purple-700">Rs. {lead.quote_amount.toLocaleString()}</span>
                      ) : (
                        <span className="text-slate-400 italic">None</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => handleQuickStatusMove(lead.id, e.target.value)}
                        className="px-2 py-1 bg-white border border-slate-300 rounded-md text-[11px] font-semibold text-slate-700"
                      >
                        {PIPELINE_COLUMNS.map((col) => (
                          <option key={col.key} value={col.key}>
                            {col.title}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        onClick={() => setReplyModalLead(lead)}
                        className="px-2.5 py-1 bg-orange-50 text-orange-700 hover:bg-orange-100 rounded-lg font-bold text-[11px] inline-flex items-center space-x-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Draft Reply</span>
                      </button>
                      <button
                        onClick={() => openLeadDrawer(lead)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium text-[11px]"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Slide-over CRM Lead Management Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl p-6 overflow-y-auto space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-800">
                      Lead #{selectedLead.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Status: {selectedLead.status}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900 mt-1 line-clamp-2">
                    {selectedLead.raw_post?.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Progression Bar */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                  Advance Pipeline Stage
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {PIPELINE_COLUMNS.map((col) => (
                    <button
                      key={col.key}
                      onClick={() => handleQuickStatusMove(selectedLead.id, col.key)}
                      className={`py-1.5 px-2 rounded-lg text-[10px] font-bold text-center border transition-all ${
                        selectedLead.status === col.key
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {col.title.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* DPDP Compliance & Consent Section */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                <span className="font-bold text-slate-800 block text-[11px] uppercase tracking-wider">
                  Compliance &amp; Privacy (DPDP Act 2023 / GDPR)
                </span>
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedLead.consent_opt_in}
                      onChange={(e) =>
                        setSelectedLead({ ...selectedLead, consent_opt_in: e.target.checked })
                      }
                      className="rounded text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-slate-700 font-medium">Explicit Contact Consent Logged</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedLead.do_not_contact}
                      onChange={(e) =>
                        setSelectedLead({ ...selectedLead, do_not_contact: e.target.checked })
                      }
                      className="rounded text-rose-600 focus:ring-rose-500"
                    />
                    <span className="text-rose-700 font-bold">Do Not Contact (DNC)</span>
                  </label>
                </div>
              </div>

              {/* Contact Details (Entered Manually by Human) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>Client Contact Info (Human Verified Only)</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-500 text-[11px] mb-1">Phone Number</label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={editContact.phone}
                      onChange={(e) => setEditContact({ ...editContact, phone: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-[11px] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="traveler@example.com"
                      value={editContact.email}
                      onChange={(e) => setEditContact({ ...editContact, email: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-[11px] mb-1">WhatsApp Direct</label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      value={editContact.whatsapp}
                      onChange={(e) => setEditContact({ ...editContact, whatsapp: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-[11px] mb-1">Quote Amount (INR)</label>
                    <input
                      type="number"
                      placeholder="e.g. 45000"
                      value={quoteAmount}
                      onChange={(e) => setQuoteAmount(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Booked / Lost Details */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-500 text-[11px] mb-1 font-semibold text-emerald-700">
                    Final Booking Value (if Won)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 60000"
                    value={bookingValue}
                    onChange={(e) => setBookingValue(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 text-[11px] mb-1 font-semibold text-rose-700">
                    Lost Reason (if Closed)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Price too high / dates cancelled"
                    value={lostReason}
                    onChange={(e) => setLostReason(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              {/* Action Buttons to Schedule Follow-up */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setShowScheduleModal(true)}
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-lg text-xs font-bold flex items-center space-x-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>Schedule Follow-up</span>
                </button>

                <button
                  onClick={() => setReplyModalLead(selectedLead)}
                  className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft AI Reply</span>
                </button>
              </div>

              {/* Notes Timeline */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                  <span>Notes Timeline ({notes.length})</span>
                </h4>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Add an internal note or call summary..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                    className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <button
                    onClick={handleAddNote}
                    className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {notes.map((n) => (
                    <div key={n.id} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 text-xs">
                      <p className="text-slate-800 leading-relaxed">{n.content}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        {new Date(n.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  {notes.length === 0 && (
                    <p className="text-xs text-slate-400 italic">No notes logged yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Drawer Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg"
              >
                Close
              </button>

              <button
                onClick={handleSaveCRMDetails}
                disabled={savingDrawer}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all disabled:opacity-50"
              >
                {savingDrawer ? "Saving..." : "Save CRM Details"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Follow-up Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Schedule Follow-up Reminder</h3>
            <form onSubmit={handleCreateFollowUp} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Due Date &amp; Time</label>
                <input
                  type="datetime-local"
                  required
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Reminder Note</label>
                <input
                  type="text"
                  placeholder="e.g. Send revised itinerary with 4-star hotels"
                  value={newDueNote}
                  onChange={(e) => setNewDueNote(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-3 py-1.5 text-slate-600 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700"
                >
                  Set Reminder
                </button>
              </div>
            </form>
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
    </div>
  );
}
