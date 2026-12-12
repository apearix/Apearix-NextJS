export const dynamic = "force-dynamic";

import { serverApi } from "@/lib/serverApi";
import EditProjectClient from "@/components/admin/projects/EditProjectClient";
import { notFound } from "next/navigation";
import { formatProjectItem } from "@/lib/services/admin/projects";

export const metadata = {
  title: "Admin - Edit Project",
};

export default async function EditProjectPage({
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
    console.error("Failed to fetch project for editing:", error);
    notFound();
  }

  const rawItem = initialData?.data || initialData;

  if (!rawItem || (!rawItem.id && !rawItem.name && !rawItem.title)) {
    notFound();
  }

  const project = formatProjectItem(rawItem);

  return <EditProjectClient project={project} />;
}
