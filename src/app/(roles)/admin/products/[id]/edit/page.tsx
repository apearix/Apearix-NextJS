import { redirect } from "next/navigation";

export default async function AdminProductsEditRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/admin/projects/${id}/edit`);
}
