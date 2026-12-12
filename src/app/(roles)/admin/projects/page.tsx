"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  CheckCircle,
  Trash2,
  Eye,
  Copy,
  Edit,
  ExternalLink,
  Package,
  Briefcase,
  Tag,
  Check,
  XCircle,
  X,
  Loader2,
  FolderKanban,
} from "lucide-react";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { TablePagination } from "@/components/admin/common/TablePagination";
import { TableToolbar } from "@/components/admin/common/TableToolbar";
import { BulkImportModal } from "@/components/admin/common/BulkImportModal";
import { formatDateInTimezone } from "@/lib/timezone";
import { ProjectQuickViewDrawer } from "@/components/admin/drawer/ProjectQuickViewDrawer";
import { ActionMenu } from "@/components/admin/common/ActionMenu";
import { type ProjectFormValues } from "@/schemas/project.schema";
import {
  normalizeProjectType,
  PROJECT_TYPE_LABELS,
} from "@/schemas/project.schema";
import {
  index as fetchProjectsApi,
  destroy as deleteProjectApi,
  update as updateProjectApi,
  store as createProjectApi,
  bulkUpdateStatus as bulkUpdateStatusApi,
  bulkDelete as bulkDeleteApi,
  bulkImport as bulkImportApi,
} from "@/lib/services/admin/projects";

const SAMPLE_PROJECT_IMPORT = [
  {
    name: "SmartTabs",
    slug: "smarttabs-browser-extension",
    is_manual_slug: false,
    project_type: 1,
    tagline:
      "A lightweight Chrome and Edge workspace extension that groups active research tabs and restores saved sessions in one click.",
    industry: "Productivity Tools",
    tech_stack: ["TypeScript", "Manifest V3", "React", "Tailwind CSS"],
    impact_metric: "Published on Chrome Store",
    deployment_status: "Live",
    live_url:
      "https://chromewebstore.google.com/detail/smarttabs/omgcddnnahffibnkdligmgeceoflkbdl",
    price: 0,
    stock: 0,
    order: 1,
    is_active: true,
  },
];

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectFormValues[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortFilter, setSortFilter] = useState<string>("order_asc");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [drawerProject, setDrawerProject] = useState<ProjectFormValues | null>(
    null
  );
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const loadProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetchProjectsApi();
      setProjects(res.items);
    } catch (error) {
      console.error("Error loading projects:", error);
      showToast("Failed to load projects from server.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const categoriesList = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      const catName = p.category?.name;
      if (catName) set.add(catName);
    });
    return Array.from(set);
  }, [projects]);

  const counts = useMemo(
    () => ({
      all: projects.length,
      active: projects.filter((p) => p.is_active).length,
      inactive: projects.filter((p) => !p.is_active).length,
      products: projects.filter((p) => p.project_type === 1).length,
      clients: projects.filter((p) => p.project_type === 2).length,
    }),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        if (typeFilter !== "all" && String(p.project_type) !== typeFilter)
          return false;
        if (statusFilter === "active" && !p.is_active) return false;
        if (statusFilter === "inactive" && p.is_active) return false;
        if (
          categoryFilter !== "all" &&
          p.category?.name !== categoryFilter
        ) {
          return false;
        }

        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase().trim();
          const matchName = (p.name || "").toLowerCase().includes(q);
          const matchSlug = (p.slug || "").toLowerCase().includes(q);
          const matchTagline = (p.tagline || "").toLowerCase().includes(q);
          const matchIndustry = (p.industry || "").toLowerCase().includes(q);
          const matchClient = (p.client_name || "").toLowerCase().includes(q);
          const matchCat = (p.category?.name || "").toLowerCase().includes(q);
          if (
            !matchName &&
            !matchSlug &&
            !matchTagline &&
            !matchIndustry &&
            !matchClient &&
            !matchCat
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortFilter === "order_asc") {
          const orderDiff = Number(a.order ?? 0) - Number(b.order ?? 0);
          if (orderDiff !== 0) return orderDiff;
          return (
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
          );
        }
        if (sortFilter === "newest") {
          return (
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
          );
        }
        if (sortFilter === "oldest") {
          return (
            new Date(a.created_at || 0).getTime() -
            new Date(b.created_at || 0).getTime()
          );
        }
        if (sortFilter === "name_asc") {
          return (a.name || "").localeCompare(b.name || "");
        }
        return 0;
      });
  }, [projects, typeFilter, statusFilter, categoryFilter, searchQuery, sortFilter]);

  const totalItems = filteredProjects.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const validCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (validCurrentPage - 1) * pageSize;
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + pageSize
  );

  const allFilteredSelected =
    paginatedProjects.length > 0 &&
    paginatedProjects.every((p) => selectedIds.has(p.id!));
  const isIndeterminate =
    paginatedProjects.some((p) => selectedIds.has(p.id!)) &&
    !allFilteredSelected;

  const toggleSelectAll = (checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) paginatedProjects.forEach((p) => next.add(p.id!));
    else paginatedProjects.forEach((p) => next.delete(p.id!));
    setSelectedIds(next);
  };

  const toggleSelectOne = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) next.add(id);
    else next.delete(id);
    setSelectedIds(next);
  };

  const handleBulkStatusChange = async (isActive: boolean) => {
    if (selectedIds.size === 0) return;
    try {
      await bulkUpdateStatusApi(Array.from(selectedIds), isActive);
      showToast(
        `Updated ${selectedIds.size} project(s) to ${isActive ? "Active" : "Inactive"}`
      );
      setSelectedIds(new Set());
      await loadProjects();
    } catch (error: any) {
      showToast(error?.message || "Failed to update bulk status");
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (
      window.confirm(
        `Are you sure you want to delete ${selectedIds.size} selected project(s)?`
      )
    ) {
      try {
        await bulkDeleteApi(Array.from(selectedIds));
        showToast(`Deleted ${selectedIds.size} project(s)`);
        setSelectedIds(new Set());
        await loadProjects();
      } catch (error: any) {
        showToast(error?.message || "Failed to delete selected projects");
      }
    }
  };

  const updateSingleStatus = async (id: string, isActive: boolean) => {
    try {
      await updateProjectApi(id, { is_active: isActive });
      showToast(
        `Project status updated to ${isActive ? "Active" : "Inactive"}`
      );
      await loadProjects();
    } catch (error: any) {
      showToast(error?.message || "Failed to update status");
    }
  };

  const duplicateSingleProject = async (id: string) => {
    const item = projects.find((p) => p.id === id);
    if (!item) return;
    try {
      const uniqueSuffix = Date.now().toString().slice(-4);
      await createProjectApi({
        name: `${item.name} (Copy)`,
        slug: `${item.slug}-copy-${uniqueSuffix}`,
        is_manual_slug: true,
        project_type: item.project_type,
        tagline: item.tagline,
        industry: item.industry,
        tech_stack: item.tech_stack,
        impact_metric: item.impact_metric,
        deployment_status: item.deployment_status,
        live_url: item.live_url,
        client_name: item.client_name,
        featured: false,
        category_id: item.category_id || "",
        price: item.price,
        compare_at_price: item.compare_at_price,
        sku: item.sku ? `${item.sku}-COPY` : "",
        stock: item.stock,
        image_or_thumbnail: item.image_or_thumbnail,
        description: item.description,
        order: (item.order ?? 0) + 1,
        is_active: false,
        seo: item.seo,
      });
      showToast(`Duplicated: "${item.name}"`);
      await loadProjects();
    } catch (error: any) {
      showToast(error?.message || "Failed to duplicate project");
    }
  };

  const deleteSingleProject = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProjectApi(id);
        if (drawerProject?.id === id) setDrawerProject(null);
        showToast("Project deleted");
        await loadProjects();
      } catch (error: any) {
        showToast(error?.message || "Failed to delete project");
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
    let target: ProjectFormValues[] = [];
    if (type === "all_json") target = projects;
    else if (type === "filtered_json") target = filteredProjects;
    else if (type === "selected_json")
      target = projects.filter((p) => selectedIds.has(p.id!));
    else if (type === "csv") target = filteredProjects;

    if (target.length === 0) {
      showToast("No projects available to export");
      return;
    }

    if (type === "csv") {
      const headers = [
        "Name",
        "Slug",
        "Type",
        "Category",
        "Industry",
        "Deployment Status",
        "Active",
        "Created At",
      ];
      const rows = target.map((p) => [
        `"${(p.name || "").replace(/"/g, '""')}"`,
        `"${p.slug || ""}"`,
        `"${PROJECT_TYPE_LABELS[p.project_type] || ""}"`,
        `"${(p.category?.name || "").replace(/"/g, '""')}"`,
        `"${(p.industry || "").replace(/"/g, '""')}"`,
        `"${p.deployment_status || ""}"`,
        `"${p.is_active ? "Active" : "Inactive"}"`,
        `"${p.created_at || ""}"`,
      ]);
      const csvStr = [headers.join(","), ...rows.map((r) => r.join(","))].join(
        "\n"
      );
      const blob = new Blob([csvStr], { type: "text/csv;charset=utf-8;" });
      downloadFile(
        blob,
        `apearix_projects_${new Date().toISOString().slice(0, 10)}.csv`
      );
      showToast(`Exported ${target.length} projects as CSV`);
    } else {
      const cleanJson = target.map(({ id, updated_at, ...clean }) => clean);
      const jsonStr = JSON.stringify(cleanJson, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      downloadFile(
        blob,
        `apearix_projects_${type}_${new Date().toISOString().slice(0, 10)}.json`
      );
      showToast(`Exported ${target.length} projects as JSON`);
    }
  };

  const validateProjectRow = (item: any) => {
    const warnings: string[] = [];
    const errors: string[] = [];

    if (!item.name || typeof item.name !== "string" || item.name.trim() === "") {
      errors.push("Missing project name");
    }

    let slug = item.slug;
    if (!slug || typeof slug !== "string") {
      if (item.name) {
        slug = item.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        warnings.push("Auto-slugged");
      } else {
        errors.push("No slug/name");
      }
    }

    const projectType = normalizeProjectType(item.project_type);

    const deploymentStatus =
      item.deployment_status === "In Production"
        ? "In Production"
        : item.deployment_status === "Internal Product"
        ? "Internal Product"
        : "Live";

    const isValid = errors.length === 0;
    const remarks = isValid
      ? warnings.length > 0
        ? warnings.join(", ")
        : "Valid"
      : errors.join(", ");

    const projectData: ProjectFormValues = {
      name: item.name || "Untitled Project",
      slug: slug || "untitled-project",
      is_manual_slug:
        item.is_manual_slug !== undefined ? Boolean(item.is_manual_slug) : true,
      project_type: projectType,
      tagline: item.tagline || "",
      industry: item.industry || "",
      tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack : [],
      impact_metric: item.impact_metric || "",
      deployment_status: deploymentStatus,
      live_url: item.live_url || "",
      client_name: item.client_name || "",
      featured: Boolean(item.featured),
      category_id: item.category_id || "",
      price: Number(item.price) || 0,
      compare_at_price:
        item.compare_at_price !== undefined
          ? Number(item.compare_at_price)
          : null,
      sku: item.sku || "",
      stock: item.stock !== undefined ? Number(item.stock) : 0,
      image_or_thumbnail: item.image_or_thumbnail || "",
      description: item.description || "",
      order: item.order !== undefined ? Number(item.order) : 0,
      is_active: item.is_active !== undefined ? Boolean(item.is_active) : true,
      seo: {
        meta_title: item.seo?.meta_title || item.name || "",
        meta_description: item.seo?.meta_description || item.tagline || "",
        canonical_url:
          item.seo?.canonical_url || `https://apearix.com/portfolio/${slug}`,
      },
    };

    return {
      data: projectData,
      isValid,
      remarks,
    };
  };

  const handleImportCommit = async (importedProjects: ProjectFormValues[]) => {
    try {
      const res = await bulkImportApi(importedProjects);
      const count = res?.count ?? res?.items?.length ?? importedProjects.length;
      showToast(`Successfully imported ${count} project(s)!`);
      await loadProjects();
    } catch (err: any) {
      console.error("Bulk import projects error:", err);
      showToast(err?.message || "Failed to bulk import projects");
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
        title="Projects & Products"
        subtitle="Manage Apearix products and client software projects shown on your portfolio."
        badge={`${projects.length} Projects`}
        btn={
          <Link
            href="/admin/projects/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary/20 transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" /> Create Project
          </Link>
        }
      />

      <TableToolbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search projects by name, slug, industry, client or category..."
        filters={[
          {
            id: "type-filter",
            value: typeFilter,
            onChange: (val) => {
              setTypeFilter(val);
              setCurrentPage(1);
            },
            minWidth: "155px",
            options: [
              { label: `Type: All (${counts.all})`, value: "all" },
              {
                label: `Apearix Products (${counts.products})`,
                value: "1",
              },
              {
                label: `Client Projects (${counts.clients})`,
                value: "2",
              },
            ],
          },
          {
            id: "status-filter",
            value: statusFilter,
            onChange: (val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            },
            minWidth: "135px",
            options: [
              { label: `Status: All (${counts.all})`, value: "all" },
              { label: `Active (${counts.active})`, value: "active" },
              { label: `Inactive (${counts.inactive})`, value: "inactive" },
            ],
          },
          {
            id: "category-filter",
            value: categoryFilter,
            onChange: (val) => {
              setCategoryFilter(val);
              setCurrentPage(1);
            },
            minWidth: "140px",
            options: [
              { label: "Category: All", value: "all" },
              ...categoriesList.map((cat) => ({
                label: cat,
                value: cat,
              })),
            ],
          },
        ]}
        sort={{
          value: sortFilter,
          onChange: setSortFilter,
          minWidth: "155px",
          options: [
            { label: "Sort: Display Order", value: "order_asc" },
            { label: "Sort: Newest", value: "newest" },
            { label: "Sort: Oldest", value: "oldest" },
            { label: "Name: A to Z", value: "name_asc" },
          ],
        }}
        onImportClick={() => setIsImportModalOpen(true)}
        exportOptions={[
          {
            id: "all_json",
            label: "All Projects (JSON)",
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
        <div className="mb-4 bg-heading text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide">
              {selectedIds.size}{" "}
              {selectedIds.size === 1 ? "project" : "projects"} selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkStatusChange(true)}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400" /> Active
            </button>
            <button
              onClick={() => handleBulkStatusChange(false)}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5 text-amber-300" /> Inactive
            </button>
            <button
              onClick={() => handleExport("selected_json")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              Export
            </button>
            <button
              onClick={handleBulkDelete}
              className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-medium text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="p-1 rounded-md text-white/70 hover:text-white cursor-pointer"
              title="Clear selection"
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
              <span className="text-xs font-medium">Loading projects...</span>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface border-b border-border text-xs text-muted uppercase tracking-wider font-semibold select-none">
                  <th scope="col" className="py-3.5 pl-4 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={allFilteredSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = isIndeterminate;
                      }}
                      onChange={(e) => toggleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 accent-primary cursor-pointer"
                    />
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-[300px]">
                    Project
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-36">
                    Type
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-36">
                    Category
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-32">
                    Deployment
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-28">
                    Status
                  </th>
                  <th scope="col" className="py-3.5 px-3 min-w-28">
                    Created
                  </th>
                  <th scope="col" className="py-3.5 pr-4 pl-3 text-right w-16">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {paginatedProjects.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 px-4 text-center">
                      <div className="w-12 h-12 mx-auto rounded-2xl bg-primary-light text-primary flex items-center justify-center mb-3">
                        <FolderKanban className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-semibold text-heading">
                        No projects found
                      </h3>
                      <p className="text-xs text-muted max-w-sm mx-auto mt-1 mb-5">
                        No project records match your current search or filters.
                      </p>
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSearchQuery("");
                            setTypeFilter("all");
                            setStatusFilter("all");
                            setCategoryFilter("all");
                          }}
                          className="px-3 py-1.5 bg-surface hover:bg-surface-alt border border-border text-xs font-semibold text-heading rounded-lg transition-colors cursor-pointer"
                        >
                          Reset Filters
                        </button>
                        <button
                          onClick={() => setIsImportModalOpen(true)}
                          className="px-3 py-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          Import JSON
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedProjects.map((project) => {
                    const isSelected = selectedIds.has(project.id!);
                    const isProduct = project.project_type === 1;
                    return (
                      <tr
                        key={project.id}
                        onClick={() => setDrawerProject(project)}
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
                              toggleSelectOne(project.id!, e.target.checked)
                            }
                            className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 accent-primary cursor-pointer"
                          />
                        </td>
                        <td className="py-3.5 px-3 max-w-[300px]">
                          <div className="flex items-start gap-3">
                            {project.image_or_thumbnail ? (
                              <img
                                src={project.image_or_thumbnail}
                                alt={project.name}
                                className="w-10 h-10 rounded-lg object-cover border border-border shrink-0 shadow-sm mt-0.5"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-primary-light border border-border-accent flex items-center justify-center text-primary shrink-0 mt-0.5">
                                {isProduct ? (
                                  <Package className="w-4 h-4" />
                                ) : (
                                  <Briefcase className="w-4 h-4" />
                                )}
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <div
                                className="font-semibold text-heading text-sm hover:text-primary transition-colors line-clamp-2 leading-snug wrap-break-word"
                                title={project.name}
                              >
                                {project.name}
                              </div>
                              <div className="text-xs text-muted font-mono truncate mt-1 flex items-center gap-1.5">
                                <span className="truncate">
                                  /portfolio/{project.slug}
                                </span>
                                {project.is_manual_slug && (
                                  <span className="text-[10px] text-primary bg-primary-light px-1 py-0.5 rounded font-sans font-medium shrink-0">
                                    Custom
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              isProduct
                                ? "bg-primary-light text-primary"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {PROJECT_TYPE_LABELS[project.project_type]}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-alt text-heading border border-border">
                            <Tag className="w-3 h-3 text-primary" />
                            {project.category?.name || "Uncategorized"}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-xs font-medium text-heading">
                          {project.deployment_status}
                        </td>
                        <td className="py-3.5 px-3">
                          {project.is_active ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{" "}
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{" "}
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-xs text-muted">
                          {project.created_at
                            ? formatDateInTimezone(project.created_at, undefined, {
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
                                label: "Edit Project",
                                icon: <Edit className="w-3.5 h-3.5 text-muted" />,
                                onClick: () => {
                                  window.location.href = `/admin/projects/${project.id}/edit`;
                                },
                              },
                              {
                                label: "View Preview",
                                icon: <Eye className="w-3.5 h-3.5 text-muted" />,
                                onClick: () => setDrawerProject(project),
                              },
                              {
                                label: "Full Details",
                                icon: (
                                  <ExternalLink className="w-3.5 h-3.5 text-muted" />
                                ),
                                onClick: () => {
                                  window.location.href = `/admin/projects/${project.id}`;
                                },
                              },
                              {
                                label: "Duplicate",
                                icon: <Copy className="w-3.5 h-3.5 text-muted" />,
                                onClick: () => duplicateSingleProject(project.id!),
                                dividerAfter: true,
                              },
                              ...(project.is_active
                                ? [
                                    {
                                      label: "Deactivate",
                                      icon: <XCircle className="w-3.5 h-3.5" />,
                                      variant: "warning" as const,
                                      onClick: () =>
                                        updateSingleStatus(project.id!, false),
                                    },
                                  ]
                                : [
                                    {
                                      label: "Activate",
                                      icon: <Check className="w-3.5 h-3.5" />,
                                      variant: "success" as const,
                                      onClick: () =>
                                        updateSingleStatus(project.id!, true),
                                    },
                                  ]),
                              {
                                label: "Delete",
                                icon: <Trash2 className="w-3.5 h-3.5" />,
                                variant: "danger" as const,
                                onClick: () => deleteSingleProject(project.id!),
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

      <BulkImportModal<ProjectFormValues>
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        title="Import Projects"
        subtitle="Bulk upload projects conforming to the"
        badgeText="ProjectFormValues"
        sampleFileName="apearix_projects_sample.json"
        sampleData={SAMPLE_PROJECT_IMPORT}
        validateRow={validateProjectRow}
        previewColumns={[
          {
            header: "Project",
            render: (item) => (
              <span className="font-medium text-heading max-w-35 truncate block">
                {item.name}
              </span>
            ),
          },
          {
            header: "Type",
            render: (item) => (
              <span className="font-semibold text-heading text-xs">
                {PROJECT_TYPE_LABELS[normalizeProjectType(item.project_type)]}
              </span>
            ),
          },
          {
            header: "Status",
            render: (item) => (
              <span className="capitalize font-medium text-heading">
                {item.is_active ? "Active" : "Inactive"}
              </span>
            ),
          },
        ]}
        onCommit={handleImportCommit}
      />

      <ProjectQuickViewDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </main>
  );
}
