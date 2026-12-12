import { cache } from "react";
import { serverApi } from "@/lib/serverApi";
import type { ProjectCategory, ProjectItem } from "@/components/site/cards/ProjectCard";
import type { BlogPost } from "@/lib/services/site/blogs";
import {
  normalizeProjectType,
  PROJECT_TYPE_LABELS,
  type ProjectType as ProjectTypeCode,
} from "@/schemas/project.schema";

export type SitePortfolioProject = ProjectItem & {
  projectTypeCode?: ProjectTypeCode;
  projectType: "Client Project" | "Apearix Product";
  description?: string;
  clientName?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
  };
};

const VALID_PROJECT_CATEGORIES: ProjectCategory[] = [
  "SaaS",
  "Web App",
  "Mobile App",
  "AI & Automation",
  "Browser Extension",
];

function normalizeCategory(rawCategory: any): ProjectCategory {
  const name =
    typeof rawCategory === "string"
      ? rawCategory
      : rawCategory?.name || rawCategory?.slug || "";
  const match = VALID_PROJECT_CATEGORIES.find(
    (c) => c.toLowerCase() === String(name).trim().toLowerCase()
  );
  return match || "Web App";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function mapRawSiteProject(item: any): SitePortfolioProject {
  const projectTypeCode = normalizeProjectType(item.project_type);
  const projectType = PROJECT_TYPE_LABELS[projectTypeCode];

  const status =
    item.deployment_status === "In Production"
      ? "In Production"
      : item.deployment_status === "Internal Product"
      ? "Internal Product"
      : "Live";

  const techStack = Array.isArray(item.tech_stack)
    ? item.tech_stack.map((t: unknown) => String(t).trim()).filter(Boolean)
    : [];

  return {
    id: String(item.id || item.slug || ""),
    slug: String(item.slug || ""),
    title: String(item.name || item.title || ""),
    tagline: String(item.tagline || ""),
    projectTypeCode,
    projectType,
    category: normalizeCategory(item.category),
    industry: String(item.industry || item.category?.name || "Software"),
    thumbnail: item.image_or_thumbnail || undefined,
    techStack,
    impactMetric: item.impact_metric || undefined,
    status,
    liveUrl: item.live_url || undefined,
    description: item.description || undefined,
    clientName: item.client_name || undefined,
    seo: {
      metaTitle: item.meta_title || undefined,
      metaDescription: item.meta_description || undefined,
      canonicalUrl: item.canonical_url || undefined,
    },
  };
}

export const getSiteProjects = cache(
  async (): Promise<SitePortfolioProject[]> => {
    try {
      const response = await serverApi<any>(
        "/api/v1/projects",
        {
          next: { revalidate: 60, tags: ["projects"] },
        },
        false
      );
      const rawItems = Array.isArray(response)
        ? response
        : response?.data?.items || response?.data || response?.items || [];
      return Array.isArray(rawItems) ? rawItems.map(mapRawSiteProject) : [];
    } catch (error) {
      console.error("[getSiteProjects] Failed to fetch projects:", error);
      return [];
    }
  }
);

export const getSiteProjectBySlug = cache(
  async (slug: string): Promise<SitePortfolioProject | null> => {
    try {
      const response = await serverApi<any>(
        `/api/v1/projects/${encodeURIComponent(slug)}`,
        {
          next: { revalidate: 60, tags: ["projects", `project-${slug}`] },
        },
        false
      );
      const raw = response?.data || response;
      if (!raw || (!raw.id && !raw.slug)) return null;
      return mapRawSiteProject(raw);
    } catch (error) {
      return null;
    }
  }
);

export function toPortfolioDetailPost(project: SitePortfolioProject): BlogPost {
  const safeTitle = escapeHtml(project.title);
  const safeTagline = escapeHtml(project.tagline || project.title);
  const safeIndustry = escapeHtml(project.industry);
  const safeCategory = escapeHtml(project.category);
  const safeType = escapeHtml(project.projectType);
  const safeStatus = escapeHtml(project.status);
  const techItems = project.techStack
    .map((tech) => `<li><strong>${escapeHtml(tech)}</strong></li>`)
    .join("");
  const outcomeBlock = project.impactMetric
    ? `<p><strong>Key Outcome:</strong> ${escapeHtml(project.impactMetric)}</p>`
    : "";
  const liveLinkBlock = project.liveUrl
    ? `<p><a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Visit ${safeTitle}</a></p>`
    : "";
  const richDescription = project.description?.trim()
    ? project.description
    : `<p>${safeTagline}</p>`;

  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    snippet: project.tagline,
    category: project.category,
    categorySlug: project.category.toLowerCase().replace(/\s+/g, "-"),
    date: project.status,
    publishedAt: null,
    updatedAt: null,
    readTime: project.projectType,
    contentHtml: `
      <h2 id="overview">Project Overview</h2>
      ${richDescription}
      <p>Built as a <strong>${safeType}</strong> in the <strong>${safeIndustry}</strong> domain under the <strong>${safeCategory}</strong> category (current status: <strong>${safeStatus}</strong>).</p>
      ${liveLinkBlock}
      <h2 id="architecture">Technology Stack</h2>
      <p>Core technologies powering ${safeTitle}:</p>
      <ul>${techItems || "<li><strong>Modern Full-Stack Architecture</strong></li>"}</ul>
      <h2 id="outcomes">Impact &amp; Delivery</h2>
      ${outcomeBlock || `<p>${safeTitle} is engineered for reliability, speed, and clean user experience.</p>`}
    `,
    tocItems: [
      { id: "overview", label: "Project Overview", level: 2 },
      { id: "architecture", label: "Technology Stack", level: 2 },
      { id: "outcomes", label: "Impact & Delivery", level: 2 },
    ],
    featured: false,
    coverImage: project.thumbnail || "",
    author: {
      name: project.clientName ? `${project.clientName} • Apearix` : "Apearix Engineering",
      role: `${project.projectType} • ${project.industry}`,
      avatar: "",
    },
    tags: project.techStack,
    seo: {
      metaTitle: project.seo?.metaTitle || `${project.title} | Apearix Portfolio`,
      metaDescription: project.seo?.metaDescription || project.tagline,
      canonicalUrl:
        project.seo?.canonicalUrl || `https://www.apearix.com/portfolio/${project.slug}`,
    },
  };
}
