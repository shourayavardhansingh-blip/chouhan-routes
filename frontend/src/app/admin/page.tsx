"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TOURS, DESTINATIONS, HOTELS } from "@/data/seedData";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Users,
  Compass,
  Bed,
  CheckCircle2,
  Clock,
  ArrowRight,
  Filter,
  Search,
} from "lucide-react";

interface Lead {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  destinationInterest: string;
  durationNights: number;
  guestCount: number;
  status: "new" | "contacted" | "proposal_sent" | "booked";
  createdAt: string;
}

const INITIAL_LEADS: Lead[] = [
  {
    id: "CT-PROP-84291",
    clientName: "Lord Julian & Lady Eleanor Vance",
    clientEmail: "j.vance@example.co.uk",
    clientPhone: "+44 20 7946 0192",
    destinationInterest: "Udaipur & Jawai Leopard Safari",
    durationNights: 12,
    guestCount: 2,
    status: "proposal_sent",
    createdAt: "Nov 3, 2026",
  },
  {
    id: "CT-PROP-84292",
    clientName: "Dr. Arthur & Claire Pendelton",
    clientEmail: "pendelton.a@example.com",
    clientPhone: "+1 (415) 555-0819",
    destinationInterest: "Golden Triangle & Ranthambore Tigers",
    durationNights: 8,
    guestCount: 4,
    status: "new",
    createdAt: "Nov 3, 2026",
  },
  {
    id: "CT-PROP-84293",
    clientName: "Henri & Beatrice de Montmirail",
    clientEmail: "montmirail@example.fr",
    clientPhone: "+33 1 42 68 00 11",
    destinationInterest: "Grand Rajasthan Circuit (15D)",
    durationNights: 15,
    guestCount: 2,
    status: "contacted",
    createdAt: "Nov 2, 2026",
  },
];

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const updateLeadStatus = (id: string, newStatus: Lead["status"]) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
    );
  };

  const filteredLeads = leads.filter(
    (l) => statusFilter === "all" || l.status === statusFilter
  );

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo p-6 sm:p-10 font-sans">
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-jali/60 pb-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold">
              Operational Management
            </span>
            <h1 className="text-3xl font-serif text-indigo font-normal">
              Chouhan Travels Concierge Admin &amp; CRM-Lite
            </h1>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm" className="text-xs">
              &larr; View Live Site
            </Button>
          </Link>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-palace bg-marble border border-jali/80 shadow-2xs space-y-1">
            <span className="text-xs text-charcoal">Active Tours</span>
            <div className="text-2xl font-serif font-bold text-indigo">
              {TOURS.length}
            </div>
            <span className="text-[10px] text-gold-dark">
              {TOURS.filter((t) => t.isFeatured).length} Featured on Homepage
            </span>
          </div>

          <div className="p-5 rounded-palace bg-marble border border-jali/80 shadow-2xs space-y-1">
            <span className="text-xs text-charcoal">Territory Footprint</span>
            <div className="text-2xl font-serif font-bold text-indigo">
              {DESTINATIONS.length}
            </div>
            <span className="text-[10px] text-terracotta">
              Delhi, Agra &amp; 5 Rajasthan Zones
            </span>
          </div>

          <div className="p-5 rounded-palace bg-marble border border-jali/80 shadow-2xs space-y-1">
            <span className="text-xs text-charcoal">Curated Palaces</span>
            <div className="text-2xl font-serif font-bold text-indigo">
              {HOTELS.length}
            </div>
            <span className="text-[10px] text-emerald-700">
              Contracted Heritage Partners
            </span>
          </div>

          <div className="p-5 rounded-palace bg-indigo text-marble border border-indigo-light shadow-2xs space-y-1">
            <span className="text-xs text-gold-light">New Inquiries</span>
            <div className="text-2xl font-serif font-bold text-marble">
              {leads.filter((l) => l.status === "new").length}
            </div>
            <span className="text-[10px] text-gold-light">
              Pending Designer Callback
            </span>
          </div>
        </div>

        {/* Lead Pipeline Table */}
        <div className="bg-marble rounded-palace-lg border border-jali/80 shadow-palace-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-jali/60 pb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-gold-dark" />
              <h2 className="text-xl font-serif text-indigo">
                High-Net-Worth Lead Pipeline
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 flex-wrap text-xs">
              {(["all", "new", "contacted", "proposal_sent", "booked"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-2.5 py-1 rounded-full capitalize transition-colors ${
                      statusFilter === st
                        ? "bg-indigo text-marble font-semibold"
                        : "bg-haveli text-charcoal hover:bg-gold/20"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="border-b border-jali/60 text-charcoal uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-3">Reference / Guest</th>
                  <th className="py-3 px-3">Contact</th>
                  <th className="py-3 px-3">Route / Duration</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-jali/40">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-haveli/50">
                    <td className="py-3 px-3">
                      <span className="font-semibold text-indigo block">
                        {lead.clientName}
                      </span>
                      <span className="text-[10px] text-charcoal/70">
                        {lead.id} &bull; {lead.createdAt}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="text-indigo">{lead.clientEmail}</div>
                      <div className="text-[11px] text-charcoal">{lead.clientPhone}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-medium text-indigo">
                        {lead.destinationInterest}
                      </div>
                      <div className="text-[11px] text-charcoal">
                        {lead.durationNights} Nights &bull; {lead.guestCount} Guests
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <Badge
                        variant={
                          lead.status === "booked"
                            ? "sage"
                            : lead.status === "new"
                            ? "gold"
                            : "outline"
                        }
                        size="sm"
                        className="capitalize text-[10px]"
                      >
                        {lead.status.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 text-right space-x-1.5">
                      {lead.status === "new" && (
                        <Button
                          variant="gold"
                          size="sm"
                          onClick={() => updateLeadStatus(lead.id, "contacted")}
                          className="text-[10px] py-1 px-2.5"
                        >
                          Mark Contacted
                        </Button>
                      )}
                      {lead.status === "contacted" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateLeadStatus(lead.id, "proposal_sent")}
                          className="text-[10px] py-1 px-2.5"
                        >
                          Mark Proposal Sent
                        </Button>
                      )}
                      {lead.status === "proposal_sent" && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => updateLeadStatus(lead.id, "booked")}
                          className="text-[10px] py-1 px-2.5"
                        >
                          Confirm Booking
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
