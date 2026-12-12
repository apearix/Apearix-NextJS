import { serverApi } from "@/lib/serverApi";
import { clientApi } from "../../clientApi";
import { revalidateSettingsCache } from "@/lib/services/actions";

export interface SiteSocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
}

export interface SiteSettingsData {
  site_name?: string;
  tagline?: string;
  short_description?: string;
  contact_email?: string;
  contact_phone?: string;
  logo_url?: string;
  social_links?: SiteSocialLinks;
  seo?: {
    default_meta_title?: string;
    default_meta_description?: string;
  };
  maintenance_mode?: boolean;
}

/**
 * Fetches a paginated list of Settings from the API.
 */
export async function index(
  params: URLSearchParams | { [key: string]: string | string[] | undefined } = new URLSearchParams()
): Promise<{ records: any[]; total: number }> {
  try {
    const paramsString = params instanceof URLSearchParams ? params.toString() : new URLSearchParams(params as Record<string, string>).toString();
    const response = await serverApi<any>(`/api/v1/admin/settings?${paramsString}`);

    if (response?.data) {
      return {
        records: Array.isArray(response.data) ? response.data : [response.data],
        total: Array.isArray(response.data) ? response.data.length : 1,
      };
    }

    return { records: [], total: 0 };
  } catch (error) {
    console.error("Failed to fetch settings data:", error);
    return { records: [], total: 0 };
  }
}

/**
 * Fetches settings.
 */
export async function show(id: string | number): Promise<any> {
  try {
    const response = await serverApi<any>(`/api/v1/admin/settings`);
    return response?.data ?? response;
  } catch (error) {
    console.error(`Failed to fetch settings:`, error);
    throw error;
  }
}

/**
 * Creates or updates settings records.
 */
export async function update(recordData: SiteSettingsData): Promise<SiteSettingsData> {
  try {
    const response = await clientApi<any>(`/api/v1/admin/settings`, {
      method: 'PATCH',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(recordData),
    });

    await revalidateSettingsCache().catch(() => {});
    return response?.data ?? response;
  } catch (error) {
    console.error(`Failed to update settings:`, error);
    throw error;
  }
}
