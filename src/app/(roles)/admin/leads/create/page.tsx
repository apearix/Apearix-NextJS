import React from "react";
import { LeadForm } from "@/components/admin/leads/LeadForm";

export const metadata = {
  title: "Admin - Create Lead",
};

export default function CreateLeadPage() {
  return <LeadForm isEdit={false} />;
}
