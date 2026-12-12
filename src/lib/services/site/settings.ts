import { cache } from "react";
import { serverApi } from "@/lib/serverApi";
import type { SiteSettingsData } from "@/lib/services/admin/settings";

export interface SiteNavLinkItem {
  name: string;
  slug: string;
}

export interface PublicSiteSettings extends SiteSettingsData {
  services: SiteNavLinkItem[];
  products: SiteNavLinkItem[];
}

const DEFAULT_PUBLIC_SETTINGS: PublicSiteSettings = {
  site_name: "Apearix",
  tagline: "Next-Gen Digital & Cloud Solutions",
  short_description:
    "Engineering Intelligence. Building extraordinary digital experiences, intelligent automated systems, and enterprise cloud solutions.",
  contact_email: "contact@apearix.com",
  contact_phone: "+91 72411 31839",
  logo_url: "/logo.png",
  social_links: {
    linkedin: "https://www.linkedin.com/company/apearix/",
    github: "https://github.com/apearix",
    twitter: "https://x.com/apearix",
    instagram: "https://www.instagram.com/apearix/",
    facebook: "https://www.facebook.com/apearix",
  },
  services: [],
  products: [],
};

export const getSiteSettings = cache(
  async (): Promise<PublicSiteSettings> => {
    try {
      const response = await serverApi<any>(
        "/api/v1/settings",
        {
          next: { revalidate: 60, tags: ["settings"] },
        },
        false
      );
      const raw = response?.data ?? response;
      if (!raw || typeof raw !== "object") {
        return DEFAULT_PUBLIC_SETTINGS;
      }

      return {
        ...DEFAULT_PUBLIC_SETTINGS,
        ...raw,
        social_links: {
          ...DEFAULT_PUBLIC_SETTINGS.social_links,
          ...(raw.social_links || {}),
        },
        services: Array.isArray(raw.services)
          ? raw.services
              .filter((s: any) => s?.name && s?.slug)
              .map((s: any) => ({
                name: String(s.name),
                slug: String(s.slug),
              }))
          : [],
        products: Array.isArray(raw.products)
          ? raw.products
              .filter((p: any) => p?.name && p?.slug)
              .map((p: any) => ({
                name: String(p.name),
                slug: String(p.slug),
              }))
          : [],
      };
    } catch {
      return DEFAULT_PUBLIC_SETTINGS;
    }
  }
);
