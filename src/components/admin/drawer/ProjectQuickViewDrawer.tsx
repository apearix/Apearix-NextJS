"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Briefcase,
  Edit3,
  Tag,
  Hash,
  Globe,
  ExternalLink,
  DollarSign,
  Barcode,
  Layers,
  Calendar,
  TrendingUp,
  Code2,
} from "lucide-react";
import { QuickViewDrawer } from "@/components/admin/common/QuickViewDrawer";
import {
  normalizeProjectType,
  PROJECT_TYPE_LABELS,
  type ProjectFormValues,
} from "@/schemas/project.schema";
import { formatDateTimeInTimezone } from "@/lib/timezone";

export interface ProjectQuickViewDrawerProps {
  project: ProjectFormValues | null;
  onClose: () => void;
}

export function ProjectQuickViewDrawer({
  project,
  onClose,
}: Readonly<ProjectQuickViewDrawerProps>) {
  const [cachedProject, setCachedProject] = useState<ProjectFormValues | null>(
    project
  );

  useEffect(() => {
    if (project) {
      setCachedProject(project);
    }
  }, [project]);

  const activeProject = project || cachedProject;
  const categoryDisplay = activeProject?.category?.name || "Uncategorized";
  const projectTypeCode = normalizeProjectType(activeProject?.project_type);
  const isProduct = projectTypeCode === 1;

  return (
    <QuickViewDrawer
      isOpen={Boolean(project)}
      onClose={onClose}
      headerContent={
        activeProject ? (
          <div className="flex items-center gap-2 truncate">
            {activeProject.is_active ? (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase shrink-0">
                Active
              </span>
            ) : (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 uppercase shrink-0">
                Inactive
              </span>
            )}
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                isProduct
                  ? "bg-primary-light text-primary"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {PROJECT_TYPE_LABELS[projectTypeCode]}
            </span>
            <span className="text-xs text-muted font-mono truncate">
              /portfolio/{activeProject.slug}
            </span>
          </div>
        ) : null
      }
      footerActions={
        activeProject ? (
          <>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-border text-xs font-semibold rounded-lg text-heading hover:bg-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <Link
              href={`/admin/projects/${activeProject.id}`}
              className="px-3.5 py-2 bg-surface hover:bg-surface-alt border border-border text-heading text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-muted" />
              Full Page
            </Link>
            <Link
              href={`/admin/projects/${activeProject.id}/edit`}
              className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Project
            </Link>
          </>
        ) : null
      }
    >
      {activeProject && (
        <div className="space-y-6">
          {/* Header Card */}
          <div className="border border-border rounded-xl p-4 bg-surface-alt">
            <div className="flex items-start gap-3">
              {activeProject.image_or_thumbnail ? (
                <img
                  src={activeProject.image_or_thumbnail}
                  alt={activeProject.name}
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
                <h3 className="text-base font-bold text-heading leading-snug">
                  {activeProject.name}
                </h3>
                {activeProject.tagline && (
                  <p className="text-xs text-muted mt-1 line-clamp-2">
                    {activeProject.tagline}
                  </p>
                )}
                {isProduct && Number(activeProject.price || 0) > 0 && (
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-base font-bold text-heading">
                      ${Number(activeProject.price || 0).toFixed(2)}
                    </span>
                    {activeProject.compare_at_price ? (
                      <span className="text-xs text-muted line-through">
                        ${Number(activeProject.compare_at_price).toFixed(2)}
                      </span>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3 border-t border-border/60">
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-surface border border-border text-heading">
                <Tag className="w-3 h-3 text-primary" />
                {categoryDisplay}
              </span>
              {activeProject.industry && (
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-surface border border-border text-heading">
                  <Globe className="w-3 h-3 text-primary" />
                  {activeProject.industry}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-surface border border-border text-heading">
                <Hash className="w-3 h-3 text-primary" />
                {activeProject.deployment_status}
              </span>
              {activeProject.sku && (
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-surface border border-border text-heading font-mono">
                  <Barcode className="w-3 h-3 text-primary" />
                  {activeProject.sku}
                </span>
              )}
              {isProduct && (
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-surface border border-border text-heading">
                  <Layers className="w-3 h-3 text-primary" />
                  Stock: {activeProject.stock ?? 0}
                </span>
              )}
            </div>
          </div>

          {/* Tech Stack & Outcome */}
          {(activeProject.tech_stack?.length > 0 || activeProject.impact_metric) && (
            <div className="space-y-3">
              {activeProject.impact_metric && (
                <div className="flex items-center gap-2 rounded-lg border border-border-accent bg-primary-light/50 px-3 py-2 text-xs font-semibold text-primary">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span>Outcome: {activeProject.impact_metric}</span>
                </div>
              )}
              {activeProject.tech_stack?.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5" /> Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-medium bg-surface border border-border text-heading"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
              Project Description
            </h4>
            <div className="bg-surface p-3.5 rounded-xl border border-border text-xs text-heading">
              {activeProject.description ? (
                <div
                  className="prose prose-sm max-w-none leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: activeProject.description }}
                />
              ) : (
                <span className="text-muted italic">No description provided.</span>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="pt-3 border-t border-border space-y-2 text-xs text-muted">
            {activeProject.live_url && (
              <div className="flex items-center justify-between">
                <span>Live URL</span>
                <a
                  href={activeProject.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline truncate max-w-56"
                >
                  {activeProject.live_url}
                </a>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Updated
              </span>
              <span className="text-heading font-medium">
                {activeProject.updated_at
                  ? formatDateTimeInTimezone(activeProject.updated_at)
                  : "—"}
              </span>
            </div>
          </div>
        </div>
      )}
    </QuickViewDrawer>
  );
}
