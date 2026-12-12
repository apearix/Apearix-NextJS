import { clientApi } from "@/lib/clientApi";
import { serverApi } from "@/lib/serverApi";
import { makeDefaultPagination } from "./common";
import type {
  CreateLeadInput,
  LeadFormValues,
  LeadPriority,
  LeadSource,
  LeadStatus,
  UpdateLeadInput,
} from "@/schemas/lead.schema";

export type {
  CreateLeadInput,
  LeadFormValues,
  LeadPriority,
  LeadSource,
  LeadStatus,
  UpdateLeadInput,
};

export interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  qualified: number;
  proposal_sent: number;
  won: number;
  lost: number;
  spam: number;
  starred: number;
}

export function formatLeadItem(item: any): LeadFormValues {
  return {
    id: item.id ? String(item.id) : undefined,
    full_name: item.full_name || item.fullName || "",
    email: item.email || "",
    phone: item.phone || "",
    company: item.company || "",
    service: item.service || "Other",
    budget: item.budget || "",
    message: item.message || "",
    status: (item.status as LeadStatus) || "new",
    priority: (item.priority as LeadPriority) || "medium",
    source: (item.source as LeadSource) || "contact_form",
    source_page: item.source_page || "",
    is_starred: Boolean(item.is_starred),
    notes: item.notes || "",
    follow_up_at: item.follow_up_at
      ? new Date(item.follow_up_at).toISOString().slice(0, 16)
      : "",
    assigned_to_id: item.assigned_to_id || item.assigned_to?.id || "",
    assigned_to: item.assigned_to || null,
    metadata: item.metadata || null,
    created_at: item.createdAt
      ? new Date(item.createdAt).toISOString()
      : item.created_at || "",
    updated_at: item.updatedAt
      ? new Date(item.updatedAt).toISOString()
      : item.updated_at || "",
  };
}

export async function index(
  params?: URLSearchParams
): Promise<{ items: LeadFormValues[]; pagination: any; total: number }> {
  const page = Number(params?.get("page")) || 1;
  const limit = Number(params?.get("limit")) || 10;
  const queryString = params?.toString() ? `?${params.toString()}` : "";

  try {
    const response = await clientApi<any>(`/api/v1/admin/leads${queryString}`);
    const rawItems = Array.isArray(response)
      ? response
      : response?.data?.items || response?.data || response?.items || [];
    const items = Array.isArray(rawItems) ? rawItems.map(formatLeadItem) : [];
    const apiPagination = response?.data?.pagination || response?.pagination;
    const pagination =
      apiPagination || makeDefaultPagination(items.length, page, limit);

    return { items, pagination, total: pagination.total ?? items.length };
  } catch (error) {
    console.error("Leads API Error:", error);
    return {
      items: [],
      pagination: makeDefaultPagination(0, page, limit),
      total: 0,
    };
  }
}

export async function getStats(): Promise<LeadStats> {
  return clientApi<LeadStats>("/api/v1/admin/leads/stats");
}

export async function show(id: string): Promise<LeadFormValues | null> {
  try {
    const response = await serverApi<any>(`/api/v1/admin/leads/${id}`);
    const item = response?.data || response;
    return item ? formatLeadItem(item) : null;
  } catch (error) {
    console.error("Lead Show Error:", error);
    return null;
  }
}

export async function store(payload: CreateLeadInput | any) {
  return clientApi<any>("/api/v1/admin/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function update(id: string, payload: UpdateLeadInput | any) {
  return clientApi<any>(`/api/v1/admin/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function destroy(id: string) {
  return clientApi<any>(`/api/v1/admin/leads/${id}`, {
    method: "DELETE",
  });
}

export async function bulkUpdateStatus(ids: string[], status: LeadStatus) {
  return clientApi<any>("/api/v1/admin/leads/bulk-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids, status }),
  });
}

export async function bulkDelete(ids: string[]) {
  return clientApi<any>("/api/v1/admin/leads/bulk-delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
  });
}

export async function bulkImport(items: any[]) {
  return clientApi<any>("/api/v1/admin/leads/bulk-import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
}
