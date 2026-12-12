export const dynamic = "force-dynamic";

import React from "react";
import { notFound } from "next/navigation";
import { serverApi } from "@/lib/serverApi";
import { formatLeadItem } from "@/lib/services/admin/leads";
import { LeadForm } from "@/components/admin/leads/LeadForm";

export const metadata = {
  title: "Admin - Edit Lead",
};

export default async function EditLeadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let initialData = null;

  try {
    initialData = await serverApi<any>(`/api/v1/admin/leads/${id}`, {
      cache: "no-store",
    });
  } catch {
    notFound();
  }

  const rawItem = initialData?.data || initialData;
  if (!rawItem || !rawItem.id) {
    notFound();
  }

  const lead = formatLeadItem(rawItem);
  return <LeadForm isEdit={true} lead={lead} />;
}
