"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";

export async function revalidateBlogsCache(slug?: string) {
  updateTag("blogs");
  updateTag("blog-categories");
  if (slug?.trim()) {
    updateTag(`blog-${slug.trim()}`);
  }
  revalidatePath("/blogs");
  revalidatePath("/blogs/[slug]", "page");
}

export async function revalidateProjectsCache(slug?: string) {
  updateTag("projects");
  updateTag("settings");
  if (slug?.trim()) {
    updateTag(`project-${slug.trim()}`);
  }
  revalidatePath("/portfolio");
  revalidatePath("/portfolio/[slug]", "page");
}

export async function revalidateServicesCache(slug?: string) {
  updateTag("services");
  updateTag("settings");
  if (slug?.trim()) {
    updateTag(`service-${slug.trim()}`);
  }
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
}

export async function revalidateSettingsCache() {
  updateTag("settings");
  revalidatePath("/", "layout");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  cookieStore.delete("token");
  cookieStore.delete("user_role");
  // Keep user_language: it is the existing UI preference and must survive logout.
  cookieStore.delete("user_data");
  cookieStore.delete("user_progress");
  cookieStore.delete("temp_user_id");
  cookieStore.delete("auth_user_id");
  cookieStore.delete("user_timezone");
    redirect("/");

}
