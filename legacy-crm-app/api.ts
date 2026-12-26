const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface Lead {
  id: number;
  raw_post_id: number;
  score: number;
  intent: string;
  destination?: string | null;
  travel_dates?: string | null;
  group_size?: number | null;
  budget?: string | null;
  traveller_type: string;
  origin_country?: string | null;
  language: string;
  asking_for_help: boolean;
  summary?: string | null;
  reasoning?: string | null;
  status: string;
  consent_opt_in: boolean;
  do_not_contact: boolean;
  assigned_agent_id?: number | null;
  quote_amount?: number | null;
  booking_value?: number | null;
  lost_reason?: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
  raw_post: {
    id: number;
    source_id: number;
    external_id: string;
    content_hash: string;
    duplicate_of_id?: number | null;
    url: string;
    title: string;
    body: string;
    author?: string | null;
    published_at: string;
  };
}

export interface KeywordItem {
  id: number;
  group_id: number;
  phrase: string;
  match_mode: string;
  is_active: boolean;
}

export interface NegativeKeywordItem {
  id: number;
  group_id?: number | null;
  phrase: string;
}

export interface KeywordGroup {
  id: number;
  name: string;
  description?: string | null;
  is_active: boolean;
  keywords: KeywordItem[];
  negative_keywords: NegativeKeywordItem[];
  lead_count: number;
  created_at: string;
}

export interface SourceItem {
  id: number;
  slug: string;
  name: string;
  collector_type: string;
  automation_level: "full" | "partial" | "manual";
  is_enabled: boolean;
  poll_interval_minutes: number;
  config_json: any;
  last_run_at?: string | null;
  last_status: string;
  last_error?: string | null;
  total_fetched_count: number;
}

export async function fetchLeads(params?: {
  status?: string;
  min_score?: number;
  source_slug?: string;
  search?: string;
}): Promise<Lead[]> {
  const query = new URLSearchParams();
  if (params?.status) query.append("status", params.status);
  if (params?.min_score) query.append("min_score", params.min_score.toString());
  if (params?.source_slug) query.append("source_slug", params.source_slug);
  if (params?.search) query.append("search", params.search);

  const res = await fetch(`${API_BASE_URL}/leads?${query.toString()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch leads");
  return res.json();
}

export async function updateLeadStatus(id: number, status: string, notes?: string): Promise<Lead> {
  const res = await fetch(`${API_BASE_URL}/leads/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, notes }),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}

export async function fetchKeywordGroups(): Promise<KeywordGroup[]> {
  const res = await fetch(`${API_BASE_URL}/keywords/groups`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch keyword groups");
  return res.json();
}

export async function createKeywordGroup(data: {
  name: string;
  description?: string;
  keywords?: { phrase: string; match_mode: string }[];
  negative_keywords?: string[];
}): Promise<KeywordGroup> {
  const res = await fetch(`${API_BASE_URL}/keywords/groups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create keyword group");
  return res.json();
}

export async function seedDefaultKeywords(): Promise<KeywordGroup[]> {
  const res = await fetch(`${API_BASE_URL}/keywords/seed-defaults`, {
    method: "POST",
  });
  if (!res.ok) throw new Error("Failed to seed default keywords");
  return res.json();
}

export async function testKeywordMatch(text: string): Promise<any> {
  const res = await fetch(`${API_BASE_URL}/keywords/test-match`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("Failed to test match");
  return res.json();
}

export async function fetchSources(): Promise<SourceItem[]> {
  const res = await fetch(`${API_BASE_URL}/sources`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch sources");
  return res.json();
}

export async function toggleSource(slug: string, is_enabled: boolean): Promise<SourceItem> {
  const res = await fetch(`${API_BASE_URL}/sources/${slug}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ is_enabled }),
  });
  if (!res.ok) throw new Error("Failed to update source");
  return res.json();
}

export async function updateSourceConfig(slug: string, config_json: Record<string, any>): Promise<SourceItem> {
  const res = await fetch(`${API_BASE_URL}/sources/${slug}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ config_json }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to update source configuration");
  }
  return res.json();
}

export async function runSourceNow(slug: string): Promise<any> {
  const res = await fetch(`${API_BASE_URL}/sources/${slug}/run-now`, {
    method: "POST",
    headers: { ...getAuthHeader() },
  });
  if (!res.ok) throw new Error("Failed to run source");
  return res.json();
}

export async function fetchSettings(): Promise<any> {
  const res = await fetch(`${API_BASE_URL}/settings`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch settings");
  return res.json();
}

export interface DestinationResearchData {
  destination: string;
  attractions: {
    name: string;
    rating: number;
    user_ratings_total: number;
    formatted_address?: string;
    types?: string[];
    source: string;
  }[];
  traveler_tips: {
    title: string;
    rating?: number;
    tip: string;
    category: string;
    source: string;
  }[];
  suggested_highlights: string[];
  itinerary_sample: string;
}

export interface PackageIdea {
  id: number;
  destination: string;
  title: string;
  duration_days: number;
  itinerary_outline: string;
  recommended_attractions: string[];
  estimated_cost?: string | null;
  notes?: string | null;
  created_at: string;
}

export async function fetchDestinationResearch(query: string): Promise<DestinationResearchData> {
  const res = await fetch(`${API_BASE_URL}/research/destination?query=${encodeURIComponent(query)}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch destination research");
  return res.json();
}

export async function fetchPackageIdeas(destination?: string): Promise<PackageIdea[]> {
  const q = destination ? `?destination=${encodeURIComponent(destination)}` : "";
  const res = await fetch(`${API_BASE_URL}/research/packages${q}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch package ideas");
  return res.json();
}

export async function createPackageIdea(data: {
  destination: string;
  title: string;
  duration_days: number;
  itinerary_outline: string;
  recommended_attractions: string[];
  estimated_cost?: string;
  notes?: string;
}): Promise<PackageIdea> {
  const res = await fetch(`${API_BASE_URL}/research/packages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create package idea");
  return res.json();
}

export async function fetchApiStatus(): Promise<any> {
  const res = await fetch(`${API_BASE_URL}/settings/api-status`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch API status");
  return res.json();
}

export async function deletePackageIdea(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/research/packages/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete package idea");
}

// ==================== PHASE 3: CRM, REPLIES, & AUTH ====================

export interface NoteOut {
  id: number;
  lead_id: number;
  user_id?: number | null;
  content: string;
  created_at: string;
}

export interface ContactOut {
  id: number;
  lead_id: number;
  phone?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  manual_notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface FollowUpOut {
  id: number;
  lead_id: number;
  user_id?: number | null;
  due_date: string;
  note?: string | null;
  reminder_sent: boolean;
  status: "pending" | "completed" | "cancelled";
  created_at: string;
}

export interface ReplyDraftOut {
  id: number;
  lead_id: number;
  variant_1: string;
  variant_2?: string | null;
  variant_3?: string | null;
  selected_variant?: number | null;
  final_edited_text?: string | null;
  created_at: string;
}

export interface ReplyTemplateOut {
  id: number;
  title: string;
  destination_tag?: string | null;
  situation_tag?: string | null;
  body_template: string;
  is_promo_allowed: boolean;
  created_at: string;
  updated_at: string;
}

export interface DailySummaryOut {
  new_leads_last_24h: number;
  hot_leads_last_24h: number;
  follow_ups_due_today: number;
  leads_by_status: Record<string, number>;
  generated_at: string;
}

export interface UserOut {
  id: number;
  email: string;
  full_name?: string | null;
  role: "admin" | "agent";
  is_active: boolean;
}

// Token helper
export function getAuthHeader(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("travellead_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Notes
export async function fetchLeadNotes(leadId: number): Promise<NoteOut[]> {
  const res = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/notes`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch notes");
  return res.json();
}

export async function addLeadNote(leadId: number, content: string): Promise<NoteOut> {
  const res = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) throw new Error("Failed to add note");
  return res.json();
}

// Contacts
export async function fetchLeadContact(leadId: number): Promise<ContactOut> {
  const res = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/contact`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch contact");
  return res.json();
}

export async function updateLeadContact(leadId: number, contact: {
  phone?: string;
  email?: string;
  whatsapp?: string;
  manual_notes?: string;
}): Promise<ContactOut> {
  const res = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/contact`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(contact),
  });
  if (!res.ok) throw new Error("Failed to update contact");
  return res.json();
}

// Follow-ups
export async function fetchTodaysFollowUps(): Promise<FollowUpOut[]> {
  const res = await fetch(`${API_BASE_URL}/crm/crm/follow-ups/today`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch today's follow-ups");
  return res.json();
}

export async function scheduleFollowUp(leadId: number, dueDate: string, note?: string): Promise<FollowUpOut> {
  const res = await fetch(`${API_BASE_URL}/crm/leads/${leadId}/follow-ups`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ due_date: dueDate, note }),
  });
  if (!res.ok) throw new Error("Failed to schedule follow-up");
  return res.json();
}

export async function updateFollowUpStatus(followUpId: number, status: "pending" | "completed" | "cancelled"): Promise<FollowUpOut> {
  const res = await fetch(`${API_BASE_URL}/crm/crm/follow-ups/${followUpId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update follow-up");
  return res.json();
}

// Lead CRM Updates (commercial values, DPDP consent)
export async function updateLeadCRM(leadId: number, data: {
  consent_opt_in?: boolean;
  do_not_contact?: boolean;
  assigned_agent_id?: number | null;
  quote_amount?: number | null;
  booking_value?: number | null;
  lost_reason?: string | null;
  tags?: string[];
}): Promise<Lead> {
  const res = await fetch(`${API_BASE_URL}/leads/${leadId}/crm`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update CRM data");
  return res.json();
}

// Delete Lead & Bulk Delete
export async function deleteLead(leadId: number): Promise<{ message?: string; id?: number; deleted?: boolean }> {
  const res = await fetch(`${API_BASE_URL}/leads/${leadId}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to delete lead");
  }
  return res.json().catch(() => ({ deleted: true }));
}

export async function bulkDeleteLeads(ids: number[]): Promise<{ deleted: number }> {
  const res = await fetch(`${API_BASE_URL}/leads/bulk-delete`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ ids }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to delete leads");
  }
  return res.json();
}

// Reply Assistant
export async function generateReplyDrafts(leadId: number): Promise<ReplyDraftOut> {
  const res = await fetch(`${API_BASE_URL}/replies/leads/${leadId}/reply-drafts`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  if (!res.ok) throw new Error("Failed to generate reply drafts");
  return res.json();
}

export async function saveFinalReplyDraft(leadId: number, selectedVariant: number, finalEditedText: string): Promise<ReplyDraftOut> {
  const res = await fetch(`${API_BASE_URL}/replies/leads/${leadId}/reply-drafts/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ selected_variant: selectedVariant, final_edited_text: finalEditedText }),
  });
  if (!res.ok) throw new Error("Failed to save final reply draft");
  return res.json();
}

// Reply Templates
export async function fetchReplyTemplates(params?: { destination?: string; situation?: string }): Promise<ReplyTemplateOut[]> {
  const query = new URLSearchParams();
  if (params?.destination) query.append("destination", params.destination);
  if (params?.situation) query.append("situation", params.situation);
  const res = await fetch(`${API_BASE_URL}/replies/reply-templates?${query.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch reply templates");
  return res.json();
}

export async function createReplyTemplate(data: {
  title: string;
  destination_tag?: string;
  situation_tag?: string;
  body_template: string;
  is_promo_allowed?: boolean;
}): Promise<ReplyTemplateOut> {
  const res = await fetch(`${API_BASE_URL}/replies/reply-templates`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create template");
  return res.json();
}

export async function updateReplyTemplate(id: number, data: {
  title: string;
  destination_tag?: string;
  situation_tag?: string;
  body_template: string;
  is_promo_allowed?: boolean;
}): Promise<ReplyTemplateOut> {
  const res = await fetch(`${API_BASE_URL}/replies/reply-templates/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update template");
  return res.json();
}

export async function deleteReplyTemplate(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/replies/reply-templates/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() },
  });
  if (!res.ok) throw new Error("Failed to delete template");
}

export async function renderReplyTemplate(templateId: number, leadId: number): Promise<{
  template_id: number;
  rendered_text: string;
  is_promo_restricted: boolean;
  compliance_warning?: string | null;
}> {
  const res = await fetch(`${API_BASE_URL}/replies/reply-templates/${templateId}/render`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lead_id: leadId }),
  });
  if (!res.ok) throw new Error("Failed to render template");
  return res.json();
}

// Manual Lead Import / Paste & Score
export async function createManualLead(data: {
  title: string;
  body: string;
  url?: string;
  author?: string;
  destination_hint?: string;
}): Promise<Lead> {
  const res = await fetch(`${API_BASE_URL}/leads/manual`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create manual lead");
  return res.json();
}

// Executive Daily Summary
export async function fetchDailySummary(): Promise<DailySummaryOut> {
  const res = await fetch(`${API_BASE_URL}/crm/crm/daily-summary`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch daily summary");
  return res.json();
}

// Authentication
export async function loginUser(email: string, password: string): Promise<{ access_token: string; user: UserOut }> {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Invalid login credentials.");
  }
  return res.json();
}

export async function fetchCurrentUser(): Promise<UserOut> {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

// ==================== PHASE 4: ANALYTICS, EXPORTS, HEALTH & NOTIFICATIONS ====================

export interface AnalyticsOverview {
  overview: {
    total_leads: number;
    hot_leads: number;
    warm_leads: number;
    cold_leads: number;
    booked_count: number;
    quotes_sent_count: number;
    total_quote_value: number;
    total_booked_revenue: number;
    conversion_rate: number;
    average_score: number;
  };
  funnel: {
    stage: string;
    count: number;
    color: string;
  }[];
  sources: {
    source_slug: string;
    source_name: string;
    lead_count: number;
    hot_leads: number;
    average_score: number;
  }[];
  destinations: {
    destination: string;
    count: number;
    average_score: number;
    booked_revenue: number;
  }[];
  demographics: {
    traveller_types: { name: string; value: number }[];
    origin_distribution: { name: string; value: number; color: string }[];
  };
  trends: {
    date: string;
    total_leads: number;
    hot_leads: number;
  }[];
  generated_at: string;
}

export interface SourceHealthItem {
  source_id: number;
  slug: string;
  name: string;
  automation_level: string;
  is_enabled: boolean;
  health_status: "healthy" | "unhealthy" | "idle" | "disabled";
  poll_interval_minutes: number;
  last_run_at?: string | null;
  last_status: string;
  last_error?: string | null;
  total_runs: number;
  success_rate: number;
  total_fetched: number;
}

export interface SourceHealthOverview {
  sources: SourceHealthItem[];
  all_healthy: boolean;
  checked_at: string;
}

export async function fetchAnalyticsOverview(): Promise<AnalyticsOverview> {
  const res = await fetch(`${API_BASE_URL}/analytics/overview`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch analytics overview");
  return res.json();
}

export async function fetchSourcesHealth(): Promise<SourceHealthOverview> {
  const res = await fetch(`${API_BASE_URL}/sources/health/overview`, {
    headers: { ...getAuthHeader() },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch sources health");
  return res.json();
}

export async function triggerWhatsAppTest(leadId?: number, recipientPhone?: string): Promise<any> {
  const query = new URLSearchParams();
  if (leadId) query.append("lead_id", leadId.toString());
  if (recipientPhone) query.append("recipient_phone", recipientPhone);

  const res = await fetch(`${API_BASE_URL}/analytics/test-whatsapp?${query.toString()}`, {
    method: "POST",
    headers: { ...getAuthHeader() },
  });
  if (!res.ok) throw new Error("Failed to test WhatsApp notification");
  return res.json();
}

export function getExportCsvUrl(status?: string, minScore?: number): string {
  const query = new URLSearchParams();
  if (status) query.append("status", status);
  if (minScore !== undefined) query.append("min_score", minScore.toString());
  return `${API_BASE_URL}/analytics/export/csv?${query.toString()}`;
}


