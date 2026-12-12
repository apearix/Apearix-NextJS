export const dynamic = "force-dynamic";

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Edit3,
  ExternalLink,
  Package,
  Briefcase,
  Tag,
  Hash,
  Globe,
  Calendar,
  Barcode,
  Layers,
  TrendingUp,
  Code2,
} from "lucide-react";
import { serverApi } from "@/lib/serverApi";
import { formatProjectItem } from "@/lib/services/admin/projects";
import { PROJECT_TYPE_LABELS } from "@/schemas/project.schema";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { SectionCard } from "@/components/admin/common/SectionCard";
import { formatDateTimeInTimezone } from "@/lib/timezone";

export const metadata = {
  title: "Admin - Project Details",
};

export default async function ProjectShowPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  let initialData = null;

  try {
    initialData = await serverApi<any>(
      `/api/v1/admin/projects/${resolvedParams.id}`,
      { cache: "no-store" }
    );
  } catch (error) {
    console.error("Failed to fetch project details:", error);
    notFound();
  }

  const rawItem = initialData?.data || initialData;
  if (!rawItem || (!rawItem.id && !rawItem.name && !rawItem.title)) {
    notFound();
  }

  const project = formatProjectItem(rawItem);
  const categoryName = project.category?.name || "Uncategorized";
  const isProduct = project.project_type === 1;
  const projectTypeLabel = PROJECT_TYPE_LABELS[project.project_type];
  const inStock = (project.stock ?? 0) > 0;

  return (
    <main className="max-w-7xl mx-auto pb-16">
      <PageHeader
        title={project.name}
        subtitle={`${projectTypeLabel} • ${project.deployment_status}`}
        badge={project.is_active ? "Active" : "Inactive"}
        btn={
          <div className="flex items-center gap-2">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-surface hover:bg-surface-alt border border-border text-heading text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-muted" /> Back to Projects
            </Link>
            <Link
              href={`/admin/projects/${project.id}/edit`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary/20 transition-all active:scale-[0.98] cursor-pointer"
            >
              <Edit3 className="w-4 h-4" /> Edit Project
            </Link>
          </div>
        }
      />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard
            title="Project Overview"
            subtitle="Classification, portfolio metadata, and public endpoint"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border">
                {project.image_or_thumbnail ? (
                  <img
                    src={project.image_or_thumbnail}
                    alt={project.name}
                    className="w-16 h-16 rounded-xl object-cover border border-border shrink-0 shadow-sm"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-primary-light border border-border-accent flex items-center justify-center text-primary shrink-0">
                    {isProduct ? (
                      <Package className="w-8 h-8" />
                    ) : (
                      <Briefcase className="w-8 h-8" />
                    )}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-heading leading-snug">
                      {project.name}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        isProduct
                          ? "bg-primary-light text-primary"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {projectTypeLabel}
                    </span>
                  </div>
                  {project.tagline && (
                    <p className="text-sm text-muted mt-1">{project.tagline}</p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted font-mono mt-2">
                    <span>Slug:</span>
                    <span className="text-primary font-semibold">
                      /portfolio/{project.slug}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-surface border border-border text-heading">
                  <Tag className="w-3.5 h-3.5 text-primary" />
                  Category: <strong className="font-semibold">{categoryName}</strong>
                </span>
                {project.industry && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-surface border border-border text-heading">
                    <Globe className="w-3.5 h-3.5 text-primary" />
                    Industry:{" "}
                    <strong className="font-semibold">{project.industry}</strong>
                  </span>
                )}
                {project.impact_metric && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-primary-light/50 border border-border-accent text-primary">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Outcome:{" "}
                    <strong className="font-semibold">
                      {project.impact_metric}
                    </strong>
                  </span>
                )}
                {isProduct && project.sku && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-surface border border-border text-heading font-mono">
                    <Barcode className="w-3.5 h-3.5 text-primary" />
                    SKU: <strong className="font-semibold">{project.sku}</strong>
                  </span>
                )}
                {isProduct && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-surface border border-border text-heading">
                    <Layers className="w-3.5 h-3.5 text-primary" />
                    Stock:{" "}
                    <strong
                      className={
                        inStock
                          ? "text-emerald-600 font-semibold"
                          : "text-rose-600 font-semibold"
                      }
                    >
                      {project.stock ?? 0} units
                    </strong>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-surface border border-border text-heading">
                  <Hash className="w-3.5 h-3.5 text-primary" />
                  Order:{" "}
                  <strong className="font-semibold">{project.order ?? 0}</strong>
                </span>
              </div>

              {project.tech_stack?.length > 0 && (
                <div className="pt-2">
                  <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5" /> Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-surface border border-border text-heading"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </SectionCard>

          <SectionCard
            title="Project Description"
            subtitle="Full specifications and case study details"
          >
            <div className="bg-white p-5 rounded-xl border border-border min-h-36">
              {project.description ? (
                <div
                  className="prose prose-sm max-w-none text-heading leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
              ) : (
                <p className="text-xs text-muted italic">
                  No detailed description has been provided for this project.
                </p>
              )}
            </div>
          </SectionCard>

          <SectionCard
            title="Search Engine Optimization (SEO)"
            subtitle="Preview how this project appears in search engine results"
          >
            <div className="bg-surface p-4 rounded-xl border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Google Search Snippet Preview
                </span>
              </div>
              <div className="text-base font-medium text-[#1a0dab] line-clamp-1">
                {project.seo?.meta_title || project.name}
              </div>
              <div className="text-xs text-emerald-700 font-mono my-0.5 truncate">
                {project.seo?.canonical_url ||
                  `https://apearix.com/portfolio/${project.slug}`}
              </div>
              <p className="text-xs text-muted line-clamp-2 mt-1 leading-normal">
                {project.seo?.meta_description ||
                  project.tagline ||
                  "No meta description provided for this project."}
              </p>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Status & Publishing">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-xs font-medium text-muted">
                  Current Status
                </span>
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
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Deployment</span>
                  <span className="text-heading font-medium">
                    {project.deployment_status}
                  </span>
                </div>
                {project.client_name && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Client</span>
                    <span className="text-heading font-medium">
                      {project.client_name}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Created At
                  </span>
                  <span className="text-heading font-medium">
                    {project.created_at
                      ? formatDateTimeInTimezone(project.created_at)
                      : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Last Updated
                  </span>
                  <span className="text-heading font-medium">
                    {project.updated_at
                      ? formatDateTimeInTimezone(project.updated_at)
                      : "—"}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-border space-y-2">
                <Link
                  href={`/portfolio/${project.slug}`}
                  target="_blank"
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-surface hover:bg-surface-alt border border-border text-heading text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-primary" />
                  View Public Portfolio Page
                </Link>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-primary-light hover:bg-primary-light/80 border border-border-accent text-primary text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    Visit Live Project
                  </a>
                )}
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Project Thumbnail">
            {project.image_or_thumbnail ? (
              <div className="rounded-xl overflow-hidden aspect-video bg-surface border border-border">
                <img
                  src={project.image_or_thumbnail}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="rounded-xl aspect-video bg-surface border border-dashed border-border flex items-center justify-center text-xs text-muted">
                No thumbnail uploaded
              </div>
            )}
          </SectionCard>
        </div>
      </div>
    </main>
  );
}
