"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  CheckCircle,
  Trash2,
  Eye,
  Edit,
  X,
  Loader2,
  Mail,
  Building2,
  Star,
  Inbox,
  Check,
  PhoneCall,
  Award,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { TablePagination } from "@/components/admin/common/TablePagination";
import { TableToolbar } from "@/components/admin/common/TableToolbar";
import { BulkImportModal } from "@/components/admin/common/BulkImportModal";
import { ActionMenu } from "@/components/admin/common/ActionMenu";
import { LeadQuickViewDrawer } from "@/components/admin/drawer/LeadQuickViewDrawer";
import { formatDateInTimezone } from "@/lib/timezone";
import {
  LEAD_PRIORITIES,
  LEAD_STATUSES,
  type LeadFormValues,
  type LeadPriority,
  type LeadStatus,
} from "@/schemas/lead.schema";
import {
  index as fetchLeadsApi,
  getStats as fetchStatsApi,
  update as updateLeadApi,
  destroy as deleteLeadApi,
  bulkUpdateStatus as bulkUpdateStatusApi,
  bulkDelete as bulkDeleteApi,
  bulkImport as bulkImportApi,
  type LeadStats,
} from "@/lib/services/admin/leads";

const SAMPLE_LEAD_IMPORT = [
  {
    full_name: "Aarav Sharma",
    email: "aarav@acme.in",
    phone: "+91 98765 43210",
    company: "Acme Retail Pvt Ltd",
    service: "Custom Software",
    budget: "₹2,00,000 – ₹5,00,000",
    message: "Looking for an inventory and GST billing SaaS platform.",
    status: "new",
    priority: "high",
    source: "import",
  },
];

const STATUS_BADGE_STYLES: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-indigo-50 text-indigo-700 border-indigo-200",
  qualified: "bg-purple-50 text-purple-700 border-purple-200",
  proposal_sent: "bg-amber-50 text-amber-700 border-amber-200",
  won: "bg-emerald-50 text-emerald-700 border-emerald-200",
  lost: "bg-slate-100 text-slate-600 border-slate-200",
  spam: "bg-rose-50 text-rose-700 border-rose-200",
};

const PRIORITY_BADGE_STYLES: Record<LeadPriority, string> = {
  high: "bg-rose-50 text-rose-700 border-rose-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  low: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadFormValues[]>([]);
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    new: 0,
    contacted: 0,
    qualified: 0,
    proposal_sent: 0,
    won: 0,
    lost: 0,
    spam: 0,
    starred: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [sortFilter, setSortFilter] = useState<string>("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [drawerLead, setDrawerLead] = useState<LeadFormValues | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [leadsRes, statsRes] = await Promise.all([
        fetchLeadsApi(),
        fetchStatsApi().catch(() => null),
      ]);
      setLeads(leadsRes.items || []);
      if (statsRes) setStats(statsRes);
    } catch (err) {
      console.error("Failed to load leads:", err);
      showToast("Failed to load leads from server.");
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const servicesList = useMemo(() => {
    const set = new Set<string>();
    leads.forEach((l) => {
      if (l.service) set.add(l.service);
    });
    return Array.from(set);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads
      .filter((l) => {
        if (statusFilter !== "all" && l.status !== statusFilter) return false;
        if (priorityFilter !== "all" && l.priority !== priorityFilter)
          return false;
        if (serviceFilter !== "all" && l.service !== serviceFilter) return false;

        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase().trim();
          const matchName = (l.full_name || "").toLowerCase().includes(q);
          const matchEmail = (l.email || "").toLowerCase().includes(q);
          const matchCompany = (l.company || "").toLowerCase().includes(q);
          const matchService = (l.service || "").toLowerCase().includes(q);
          const matchMsg = (l.message || "").toLowerCase().includes(q);
          if (
            !matchName &&
            !matchEmail &&
            !matchCompany &&
            !matchService &&
            !matchMsg
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortFilter === "starred_first") {
          if (a.is_starred !== b.is_starred) return a.is_starred ? -1 : 1;
        }
        if (sortFilter === "oldest") {
          return (
            new Date(a.created_at || 0).getTime() -
            new Date(b.created_at || 0).getTime()
          );
        }
        if (sortFilter === "name_asc") {
          return (a.full_name || "").localeCompare(b.full_name || "");
        }
        return (
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
        );
      });
  }, [leads, statusFilter, priorityFilter, serviceFilter, searchQuery, sortFilter]);

  const totalItems = filteredLeads.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (validCurrentPage - 1) * pageSize;
  const paginatedLeads = filteredLeads.slice(startIndex, startIndex + pageSize);

  const allSelected =
    paginatedLeads.length > 0 &&
    paginatedLeads.every((l) => selectedIds.has(l.id!));
  const isIndeterminate =
    paginatedLeads.some((l) => selectedIds.has(l.id!)) && !allSelected;

  const toggleSelectAll = (checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) paginatedLeads.forEach((l) => next.add(l.id!));
    else paginatedLeads.forEach((l) => next.delete(l.id!));
    setSelectedIds(next);
  };

  const toggleSelectOne = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id);
    else next.delete(id);
    setSelectedIds(next);
  };

  const handleToggleStar = async (lead: LeadFormValues) => {
    if (!lead.id) return;
    try {
      await updateLeadApi(lead.id, { is_starred: !lead.is_starred });
      await loadData();
    } catch (error: any) {
      showToast(error?.message || "Failed to update star status");
    }
  };

  const handleSingleStatus = async (id: string, status: LeadStatus) => {
    try {
      await updateLeadApi(id, { status });
      showToast(`Lead marked as ${status.replace("_", " ")}`);
      await loadData();
    } catch (error: any) {
      showToast(error?.message || "Failed to update lead status");
    }
  };

  const handleDeleteSingle = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      try {
        await deleteLeadApi(id);
        if (drawerLead?.id === id) setDrawerLead(null);
        showToast("Lead deleted");
        await loadData();
      } catch (error: any) {
        showToast(error?.message || "Failed to delete lead");
      }
    }
  };

  const handleBulkStatus = async (status: LeadStatus) => {
    if (selectedIds.size === 0) return;
    try {
      await bulkUpdateStatusApi(Array.from(selectedIds), status);
      showToast(
        `Updated ${selectedIds.size} lead(s) to ${status.replace("_", " ")}`
      );
      setSelectedIds(new Set());
      await loadData();
    } catch (error: any) {
      showToast(error?.message || "Failed to update bulk status");
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (
      window.confirm(
        `Are you sure you want to delete ${selectedIds.size} selected lead(s)?`
      )
    ) {
      try {
        await bulkDeleteApi(Array.from(selectedIds));
        showToast(`Deleted ${selectedIds.size} lead(s)`);
        setSelectedIds(new Set());
        await loadData();
      } catch (error: any) {
        showToast(error?.message || "Failed to delete leads");
      }
    }
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleExport = (
    type: "all_json" | "filtered_json" | "selected_json" | "csv"
  ) => {
    let target: LeadFormValues[] = [];
    if (type === "all_json") target = leads;
    else if (type === "filtered_json") target = filteredLeads;
    else if (type === "selected_json")
      target = leads.filter((l) => selectedIds.has(l.id!));
    else if (type === "csv") target = filteredLeads;

    if (target.length === 0) {
      showToast("No leads available to export");
      return;
    }

    if (type === "csv") {
      const headers = [
        "Full Name",
        "Email",
        "Phone",
        "Company",
        "Service",
        "Budget",
        "Status",
        "Priority",
        "Message",
        "Created At",
      ];
      const rows = target.map((l) => [
        `"${(l.full_name || "").replace(/"/g, '""')}"`,
        `"${l.email || ""}"`,
        `"${l.phone || ""}"`,
        `"${(l.company || "").replace(/"/g, '""')}"`,
        `"${(l.service || "").replace(/"/g, '""')}"`,
        `"${(l.budget || "").replace(/"/g, '""')}"`,
        `"${l.status || ""}"`,
        `"${l.priority || ""}"`,
        `"${(l.message || "").replace(/"/g, '""')}"`,
        `"${l.created_at || ""}"`,
      ]);
      const csvStr = [headers.join(","), ...rows.map((r) => r.join(","))].join(
        "\n"
      );
      const blob = new Blob([csvStr], { type: "text/csv;charset=utf-8;" });
      downloadFile(
        blob,
        `apearix_leads_${new Date().toISOString().slice(0, 10)}.csv`
      );
      showToast(`Exported ${target.length} leads as CSV`);
    } else {
      const cleanJson = target.map(({ id, updated_at, ...clean }) => clean);
      const blob = new Blob([JSON.stringify(cleanJson, null, 2)], {
        type: "application/json",
      });
      downloadFile(
        blob,
        `apearix_leads_${type}_${new Date().toISOString().slice(0, 10)}.json`
      );
      showToast(`Exported ${target.length} leads as JSON`);
    }
  };

  const validateLeadRow = (item: any) => {
    const errors: string[] = [];
    const name = item.full_name || item.fullName;
    if (!name || typeof name !== "string" || !name.trim()) {
      errors.push("Missing full_name");
    }
    if (!item.email || typeof item.email !== "string") {
      errors.push("Missing email");
    }
    if (!item.message || typeof item.message !== "string") {
      errors.push("Missing message");
    }

    const status: LeadStatus = LEAD_STATUSES.includes(item.status)
      ? item.status
      : "new";
    const priority: LeadPriority = LEAD_PRIORITIES.includes(item.priority)
      ? item.priority
      : "medium";

    const leadData: LeadFormValues = {
      full_name: String(name || "").trim(),
      email: String(item.email || "").trim().toLowerCase(),
      phone: item.phone || "",
      company: item.company || "",
      service: item.service || "Other",
      budget: item.budget || "",
      message: String(item.message || "").trim(),
      status,
      priority,
      source: "import",
      source_page: item.source_page || "/admin/leads",
      is_starred: Boolean(item.is_starred),
      notes: item.notes || "",
      follow_up_at: item.follow_up_at || "",
      assigned_to_id: "",
    };

    return {
      data: leadData,
      isValid: errors.length === 0,
      remarks: errors.length === 0 ? "Valid" : errors.join(", "),
    };
  };

  const handleImportCommit = async (importedLeads: LeadFormValues[]) => {
    try {
      const res = await bulkImportApi(importedLeads);
      const count = res?.count ?? res?.items?.length ?? importedLeads.length;
      showToast(`Successfully imported ${count} lead(s)!`);
      await loadData();
    } catch (err: any) {
      showToast(err?.message || "Failed to import leads");
    }
  };

  return (
    <main>
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-heading text-white text-xs font-semibold rounded-xl shadow-2xl border border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <PageHeader
        title="Leads & Inquiries"
        subtitle="Manage client inquiries from your website contact form and track pipeline status."
        badge={`${stats.total} Leads • ${stats.new} New`}
        btn={
          <Link
            href="/admin/leads/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary/20 transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" /> Add Lead
          </Link>
        }
      />

      {/* Pipeline Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="p-3.5 rounded-xl bg-white border border-border">
          <span className="text-xs text-muted font-medium">New Inquiries</span>
          <p className="text-xl font-bold text-blue-600 mt-0.5">{stats.new}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-border">
          <span className="text-xs text-muted font-medium">Qualified</span>
          <p className="text-xl font-bold text-purple-600 mt-0.5">
            {stats.qualified}
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-border">
          <span className="text-xs text-muted font-medium">Won Deals</span>
          <p className="text-xl font-bold text-emerald-600 mt-0.5">
            {stats.won}
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-border">
          <span className="text-xs text-muted font-medium">Starred</span>
          <p className="text-xl font-bold text-amber-600 mt-0.5">
            {stats.starred}
          </p>
        </div>
      </div>

      <TableToolbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search leads by name, email, company, service or message..."
        filters={[
          {
            id: "status-filter",
            value: statusFilter,
            onChange: (val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            },
            minWidth: "145px",
            options: [
              { label: `Status: All (${leads.length})`, value: "all" },
              { label: `New (${stats.new})`, value: "new" },
              { label: `Contacted (${stats.contacted})`, value: "contacted" },
              { label: `Qualified (${stats.qualified})`, value: "qualified" },
              {
                label: `Proposal Sent (${stats.proposal_sent})`,
                value: "proposal_sent",
              },
              { label: `Won (${stats.won})`, value: "won" },
              { label: `Lost (${stats.lost})`, value: "lost" },
              { label: `Spam (${stats.spam})`, value: "spam" },
            ],
          },
          {
            id: "priority-filter",
            value: priorityFilter,
            onChange: (val) => {
              setPriorityFilter(val);
              setCurrentPage(1);
            },
            minWidth: "130px",
            options: [
              { label: "Priority: All", value: "all" },
              { label: "High", value: "high" },
              { label: "Medium", value: "medium" },
              { label: "Low", value: "low" },
            ],
          },
          {
            id: "service-filter",
            value: serviceFilter,
            onChange: (val) => {
              setServiceFilter(val);
              setCurrentPage(1);
            },
            minWidth: "145px",
            options: [
              { label: "Service: All", value: "all" },
              ...servicesList.map((s) => ({ label: s, value: s })),
            ],
          },
        ]}
        sort={{
          value: sortFilter,
          onChange: setSortFilter,
          minWidth: "155px",
          options: [
            { label: "Sort: Newest", value: "newest" },
            { label: "Sort: Starred First", value: "starred_first" },
            { label: "Sort: Oldest", value: "oldest" },
            { label: "Name: A to Z", value: "name_asc" },
          ],
        }}
        onImportClick={() => setIsImportModalOpen(true)}
        exportOptions={[
          {
            id: "all_json",
            label: "All Leads (JSON)",
            badge: ".json",
            onClick: () => handleExport("all_json"),
          },
          {
            id: "filtered_json",
            label: "Filtered View (JSON)",
            badge: ".json",
            onClick: () => handleExport("filtered_json"),
          },
          {
            id: "csv",
            label: "Export as CSV",
            badge: ".csv",
            onClick: () => handleExport("csv"),
          },
        ]}
      />

      {selectedIds.size > 0 && (
        <div className="mb-4 bg-heading text-white px-4 py-3 rounded-xl shadow-lg flex flex-wrap items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-wide">
              {selectedIds.size} {selectedIds.size === 1 ? "lead" : "leads"}{" "}
              selected
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleBulkStatus("contacted")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5 text-indigo-300" /> Contacted
            </button>
            <button
              onClick={() => handleBulkStatus("qualified")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5 text-purple-300" /> Qualified
            </button>
            <button
              onClick={() => handleBulkStatus("won")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer flex items-center gap-1"
            >
              <Award className="w-3.5 h-3.5 text-emerald-400" /> Won
            </button>
            <button
              onClick={() => handleExport("selected_json")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white cursor-pointer"
            >
              Export
            </button>
            <button
              onClick={handleBulkDelete}
              className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-medium text-white cursor-pointer flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="p-1 rounded-md text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto min-h-95">
          {isLoading ? (
            <div className="py-20 text-center text-muted flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <span className="text-xs font-medium">Loading leads...</span>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-border text-xs text-muted uppercase tracking-wider font-semibold select-none">
                  <th scope="col" className="py-3.5 pl-4 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = isIndeterminate;
                      }}
                      onChange={(e) => toggleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
                    />
                  </th>
                  <th scope="col" className="py-3.5 px-2 w-8"></th>
                  <th scope="col" className="py-3.5 px-3 min-w-[240px]">
                    Lead / Contact
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-36">
                    Service &amp; Budget
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-28">
                    Status
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-24">
                    Priority
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-28">
                    Received
                  </th>
                  <th scope="col" className="py-3.5 pr-4 pl-3 text-right w-16">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {paginatedLeads.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 px-4 text-center">
                      <div className="w-12 h-12 mx-auto rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-3">
                        <Inbox className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-semibold text-heading">
                        No leads found
                      </h3>
                      <p className="text-xs text-muted max-w-sm mx-auto mt-1 mb-5">
                        Inquiries submitted from your Contact page will appear
                        here automatically.
                      </p>
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setStatusFilter("all");
                          setPriorityFilter("all");
                          setServiceFilter("all");
                        }}
                        className="px-3 py-1.5 bg-surface hover:bg-surface-alt border border-border text-xs font-semibold text-heading rounded-lg cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  paginatedLeads.map((lead) => {
                    const isSelected = selectedIds.has(lead.id!);
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setDrawerLead(lead)}
                        className={`group hover:bg-surface transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-primary-light/40 border-l-4 border-l-primary"
                            : ""
                        }`}
                      >
                        <td
                          className="py-3.5 pl-4 pr-2 w-10"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) =>
                              toggleSelectOne(lead.id!, e.target.checked)
                            }
                            className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
                          />
                        </td>
                        <td
                          className="py-3.5 px-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleStar(lead)}
                            className="text-muted hover:text-amber-500 cursor-pointer"
                            title="Toggle star"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                lead.is_starred
                                  ? "fill-amber-400 text-amber-500"
                                  : ""
                              }`}
                            />
                          </button>
                        </td>
                        <td className="py-3.5 px-3 max-w-[260px]">
                          <div className="font-semibold text-heading text-sm truncate">
                            {lead.full_name}
                          </div>
                          <div className="text-xs text-muted flex items-center gap-1.5 mt-0.5 truncate">
                            <Mail className="w-3 h-3 text-primary shrink-0" />
                            <span className="truncate">{lead.email}</span>
                          </div>
                          {lead.company && (
                            <div className="text-[11px] text-muted flex items-center gap-1 mt-0.5 truncate">
                              <Building2 className="w-3 h-3 shrink-0" />
                              <span className="truncate">{lead.company}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="text-xs font-semibold text-heading">
                            {lead.service}
                          </div>
                          <div className="text-[11px] text-muted mt-0.5">
                            {lead.budget || "Budget not specified"}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${
                              STATUS_BADGE_STYLES[lead.status] ||
                              STATUS_BADGE_STYLES.new
                            }`}
                          >
                            {lead.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border uppercase ${
                              PRIORITY_BADGE_STYLES[lead.priority] ||
                              PRIORITY_BADGE_STYLES.medium
                            }`}
                          >
                            {lead.priority}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-xs text-muted">
                          {lead.created_at
                            ? formatDateInTimezone(lead.created_at, undefined, {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
                        <td
                          className="py-3.5 pr-4 pl-3 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ActionMenu
                            items={[
                              {
                                label: "Quick View & Notes",
                                icon: <Eye className="w-3.5 h-3.5 text-muted" />,
                                onClick: () => setDrawerLead(lead),
                              },
                              {
                                label: "Edit Lead",
                                icon: <Edit className="w-3.5 h-3.5 text-muted" />,
                                onClick: () => {
                                  window.location.href = `/admin/leads/${lead.id}/edit`;
                                },
                                dividerAfter: true,
                              },
                              {
                                label: "Mark Contacted",
                                icon: (
                                  <PhoneCall className="w-3.5 h-3.5 text-indigo-600" />
                                ),
                                onClick: () =>
                                  handleSingleStatus(lead.id!, "contacted"),
                              },
                              {
                                label: "Mark Won",
                                icon: (
                                  <Award className="w-3.5 h-3.5 text-emerald-600" />
                                ),
                                variant: "success" as const,
                                onClick: () =>
                                  handleSingleStatus(lead.id!, "won"),
                              },
                              {
                                label: "Mark Spam",
                                icon: <XCircle className="w-3.5 h-3.5" />,
                                variant: "warning" as const,
                                onClick: () =>
                                  handleSingleStatus(lead.id!, "spam"),
                              },
                              {
                                label: "Delete",
                                icon: <Trash2 className="w-3.5 h-3.5" />,
                                variant: "danger" as const,
                                onClick: () => handleDeleteSingle(lead.id!),
                              },
                            ]}
                          />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>

        <TablePagination
          currentPage={validCurrentPage}
          totalItems={totalItems}
          pageSize={pageSize}
          pageSizeOptions={[10, 25, 50]}
          onPageChange={(page) => setCurrentPage(page)}
          onPageSizeChange={(newSize) => {
            setPageSize(newSize);
            setCurrentPage(1);
          }}
        />
      </div>

      <BulkImportModal<LeadFormValues>
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        title="Import Leads"
        subtitle="Bulk upload leads conforming to the"
        badgeText="LeadFormValues"
        sampleFileName="apearix_leads_sample.json"
        sampleData={SAMPLE_LEAD_IMPORT}
        validateRow={validateLeadRow}
        previewColumns={[
          {
            header: "Name",
            render: (item) => (
              <span className="font-medium text-heading">{item.full_name}</span>
            ),
          },
          {
            header: "Email",
            render: (item) => (
              <span className="text-xs text-muted">{item.email}</span>
            ),
          },
          {
            header: "Service",
            render: (item) => (
              <span className="text-xs font-medium text-heading">
                {item.service}
              </span>
            ),
          },
        ]}
        onCommit={handleImportCommit}
      />

      <LeadQuickViewDrawer
        lead={drawerLead}
        onClose={() => setDrawerLead(null)}
        onUpdated={loadData}
      />
    </main>
  );
}
