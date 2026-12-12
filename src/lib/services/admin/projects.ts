import { clientApi } from "@/lib/clientApi";
import { serverApi } from "@/lib/serverApi";
import { revalidateProjectsCache } from "@/lib/services/actions";
import { makeDefaultPagination } from "./common";
import { uploadAdminImage } from "./media";
import {
  type ProjectFormValues,
  type CreateProjectInput,
  type UpdateProjectInput,
  type ProjectType,
  type ProjectDeploymentStatus,
} from "@/schemas/project.schema";

export type { ProjectFormValues, CreateProjectInput, UpdateProjectInput };

export interface Project extends ProjectFormValues {}

export function formatProjectItem(item: any): ProjectFormValues {
  const categoryRelation =
    item.category && typeof item.category === "object"
      ? item.category
      : item.category_relation && typeof item.category_relation === "object"
      ? item.category_relation
      : item.category
      ? {
          id: item.category_id || "",
          name: String(item.category),
          slug: String(item.category),
        }
      : null;

  const categoryId =
    item.category_id || (item.category?.id ? String(item.category.id) : "");

  const projectType: ProjectType =
    item.project_type === "Client Project" ? "Client Project" : "Apearix Product";

  const deploymentStatus: ProjectDeploymentStatus =
    item.deployment_status === "In Production"
      ? "In Production"
      : item.deployment_status === "Internal Product"
      ? "Internal Product"
      : "Live";

  const techStack = Array.isArray(item.tech_stack)
    ? item.tech_stack.map((t: unknown) => String(t).trim()).filter(Boolean)
    : [];

  return {
    id: item.id ? String(item.id) : undefined,
    name: item.name || item.title || "",
    slug: item.slug || "",
    is_manual_slug:
      item.is_manual_slug !== undefined ? Boolean(item.is_manual_slug) : false,
    project_type: projectType,
    tagline: item.tagline || "",
    description: item.description || "",
    industry: item.industry || "",
    tech_stack: techStack,
    impact_metric: item.impact_metric || "",
    deployment_status: deploymentStatus,
    live_url: item.live_url || "",
    client_name: item.client_name || "",
    featured: Boolean(item.featured),
    category_id: categoryId,
    category: categoryRelation,
    price: item.price !== undefined ? Number(item.price) : 0,
    compare_at_price:
      item.compare_at_price !== undefined && item.compare_at_price !== null
        ? Number(item.compare_at_price)
        : null,
    sku: item.sku || "",
    stock:
      item.stock !== undefined
        ? Number(item.stock)
        : item.quantity !== undefined
        ? Number(item.quantity)
        : 0,
    image_or_thumbnail:
      item.image_or_thumbnail ||
      item.featured_image ||
      item.image ||
      item.thumbnail ||
      "",
    order: item.order !== undefined ? Number(item.order) : 0,
    is_active:
      item.is_active !== undefined
        ? Boolean(item.is_active)
        : item.status === "active"
        ? true
        : item.is_published !== undefined
        ? Boolean(item.is_published)
        : true,
    seo: {
      meta_title: item.seo?.meta_title || item.meta_title || "",
      meta_description:
        item.seo?.meta_description || item.meta_description || "",
      canonical_url: item.seo?.canonical_url || item.canonical_url || "",
    },
    created_at: item.createdAt
      ? new Date(item.createdAt).toISOString()
      : item.created_at || "",
    updated_at: item.updatedAt
      ? new Date(item.updatedAt).toISOString()
      : item.updated_at || "",
  };
}

export async function fetchProjectCategories(): Promise<
  { id: string; name: string; slug: string }[]
> {
  try {
    const response = await clientApi<any>("/api/v1/admin/categories");
    const rawItems = Array.isArray(response)
      ? response
      : response?.data?.items || response?.data || response?.items || [];
    const projectCategories = rawItems.filter(
      (c: any) =>
        c.category_type?.slug === "projects" ||
        c.category_type?.slug === "products"
    );
    return projectCategories.length > 0 ? projectCategories : rawItems;
  } catch (error) {
    console.error("Failed to fetch project categories:", error);
    return [];
  }
}

export async function index(
  params?: URLSearchParams
): Promise<{ items: ProjectFormValues[]; pagination: any; total: number }> {
  const page = Number(params?.get("page")) || 1;
  const limit = Number(params?.get("limit")) || 10;
  const queryString = params?.toString() ? `?${params.toString()}` : "";

  try {
    const response = await clientApi<any>(
      `/api/v1/admin/projects${queryString}`
    );
    const rawItems =
      response?.data?.items ||
      response?.data ||
      (Array.isArray(response) ? response : response?.items || []);
    const items = Array.isArray(rawItems)
      ? rawItems.map(formatProjectItem)
      : [];
    const apiPagination = response?.data?.pagination || response?.pagination;
    const pagination =
      apiPagination || makeDefaultPagination(items.length, page, limit);

    return { items, pagination, total: pagination.total ?? items.length };
  } catch (error) {
    console.error("Projects API Error:", error);
    return {
      items: [],
      pagination: makeDefaultPagination(0, page, limit),
      total: 0,
    };
  }
}

export async function show(id: string): Promise<ProjectFormValues | null> {
  try {
    const response = await serverApi<any>(`/api/v1/admin/projects/${id}`);
    const item = response?.data || response;
    return item ? formatProjectItem(item) : null;
  } catch (error) {
    console.error("Project Show Error:", error);
    return null;
  }
}

export async function store(payload: CreateProjectInput | any) {
  const response = await clientApi<any>("/api/v1/admin/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload instanceof FormData ? payload : JSON.stringify(payload),
  });
  await revalidateProjectsCache(payload?.slug);
  return response;
}

export async function update(id: string, payload: UpdateProjectInput | any) {
  const response = await clientApi<any>(`/api/v1/admin/projects/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: payload instanceof FormData ? payload : JSON.stringify(payload),
  });
  await revalidateProjectsCache(payload?.slug);
  return response;
}

export async function destroy(id: string) {
  const response = await clientApi<any>(`/api/v1/admin/projects/${id}`, {
    method: "DELETE",
  });
  await revalidateProjectsCache();
  return response;
}

export async function bulkUpdateStatus(ids: string[], is_active: boolean) {
  const response = await clientApi<any>("/api/v1/admin/projects/bulk-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids, is_active }),
  });
  await revalidateProjectsCache();
  return response;
}

export async function bulkDelete(ids: string[]) {
  const response = await clientApi<any>("/api/v1/admin/projects/bulk-delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
  });
  await revalidateProjectsCache();
  return response;
}

export async function bulkImport(items: any[]) {
  const response = await clientApi<any>("/api/v1/admin/projects/bulk-import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
  await revalidateProjectsCache();
  return response;
}

export async function uploadProjectImage(
  file: File
): Promise<{ url: string; filename: string }> {
  return uploadAdminImage(
    "/api/v1/admin/projects/upload",
    file,
    "Failed to upload project image"
  );
}
