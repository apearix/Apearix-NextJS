import { serverApi } from "@/lib/serverApi";
import type { SiteSettingsData } from "@/lib/services/admin/settings";
import { SettingsClient } from "./SettingsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin - Settings",
};

export default async function SettingsPage() {
  let initialSettings: SiteSettingsData = {};
  try {
    const response = await serverApi<any>("/api/v1/admin/settings", {
      cache: "no-store",
    });
    const raw = response?.data ?? response;
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      initialSettings = raw;
    }
  } catch (err) {
    console.error("Failed to fetch Settings:", err);
  }

  return <SettingsClient initialSettings={initialSettings} />;
}
