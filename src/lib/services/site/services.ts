import { cache } from "react";
import { serverApi } from "@/lib/serverApi";
import type { ServiceOffering } from "@/app/(site)/services/data";

export type SiteServiceOffering = ServiceOffering & {
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
  };
};

const VALID_ICONS: ServiceOffering["iconName"][] = [
  "Sparkles",
  "Cloud",
  "Smartphone",
  "Layers",
  "Palette",
  "Code2",
];

function normalizeIconName(raw?: string | null): ServiceOffering["iconName"] {
  const trimmed = String(raw || "").trim();
  const match = VALID_ICONS.find(
    (icon) => icon.toLowerCase() === trimmed.toLowerCase()
  );
  if (match) return match;
  if (trimmed.toLowerCase() === "code") return "Code2";
  if (trimmed.toLowerCase() === "cpu") return "Sparkles";
  return "Layers";
}

function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function mapRawSiteService(item: any): SiteServiceOffering {
  const shortDesc =
    item.excerpt?.trim() ||
    stripHtml(item.description).slice(0, 240) ||
    item.tagline ||
    "";

  const fullOverview =
    stripHtml(item.description) || item.excerpt || item.tagline || "";

  return {
    id: String(item.id || item.slug || ""),
    slug: String(item.slug || "") as ServiceOffering["slug"],
    title: String(item.title || ""),
    badge: String(item.badge || item.category?.name || "Engineering Service"),
    tagline: String(item.tagline || ""),
    shortDescription: shortDesc,
    fullOverview,
    iconName: normalizeIconName(item.icon),
    featured: Boolean(item.featured),
    order: Number(item.order ?? 0),
    metrics: {
      stat: String(item.metrics_stat || "Production Ready"),
      label: String(item.metrics_label || "Engineering Standard"),
    },
    deliverables: Array.isArray(item.deliverables) ? item.deliverables : [],
    subCapabilities: Array.isArray(item.sub_capabilities)
      ? item.sub_capabilities
      : [],
    techStack: Array.isArray(item.tech_stack) ? item.tech_stack : [],
    process: Array.isArray(item.process) ? item.process : [],
    faqs: Array.isArray(item.faqs) ? item.faqs : [],
    seo: {
      metaTitle: item.meta_title || undefined,
      metaDescription: item.meta_description || undefined,
      canonicalUrl: item.canonical_url || undefined,
    },
  };
}

export const getSiteServices = cache(
  async (): Promise<SiteServiceOffering[]> => {
    try {
      const response = await serverApi<any>(
        "/api/v1/services",
        {
          next: { revalidate: 60, tags: ["services"] },
        },
        false
      );
      const rawItems = Array.isArray(response)
        ? response
        : response?.data?.items || response?.data || response?.items || [];
      return Array.isArray(rawItems) ? rawItems.map(mapRawSiteService) : [];
    } catch (error) {
      console.error("[getSiteServices] Failed to fetch services:", error);
      return [];
    }
  }
);

export const getSiteServiceBySlug = cache(
  async (slug: string): Promise<SiteServiceOffering | null> => {
    try {
      const response = await serverApi<any>(
        `/api/v1/services/${encodeURIComponent(slug)}`,
        {
          next: { revalidate: 60, tags: ["services", `service-${slug}`] },
        },
        false
      );
      const raw = response?.data || response;
      if (!raw || (!raw.id && !raw.slug)) return null;
      return mapRawSiteService(raw);
    } catch (error) {
      return null;
    }
  }
);
