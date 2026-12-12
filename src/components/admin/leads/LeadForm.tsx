"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  createLeadSchema,
  updateLeadSchema,
  LEAD_BUDGET_OPTIONS,
  LEAD_PRIORITIES,
  LEAD_SERVICE_OPTIONS,
  LEAD_SOURCES,
  LEAD_STATUSES,
  type CreateLeadInput,
  type LeadFormValues,
  type UpdateLeadInput,
} from "@/schemas/lead.schema";
import { store, update } from "@/lib/services/admin/leads";
import { PageHeader } from "@/components/admin/common/PageHeader";
import { SectionCard } from "@/components/admin/common/SectionCard";

interface LeadFormProps {
  isEdit?: boolean;
  lead?: LeadFormValues;
}

export function LeadForm({ isEdit = false, lead }: LeadFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateLeadInput | UpdateLeadInput>({
    resolver: zodResolver(isEdit ? updateLeadSchema : createLeadSchema),
    defaultValues: isEdit && lead
      ? {
          id: String(lead.id),
          full_name: lead.full_name || "",
          email: lead.email || "",
          phone: lead.phone || "",
          company: lead.company || "",
          service: lead.service || "Other",
          budget: lead.budget || "",
          message: lead.message || "",
          status: lead.status || "new",
          priority: lead.priority || "medium",
          source: lead.source || "manual",
          source_page: lead.source_page || "",
          is_starred: Boolean(lead.is_starred),
          notes: lead.notes || "",
          follow_up_at: lead.follow_up_at || "",
        }
      : {
          full_name: "",
          email: "",
          phone: "",
          company: "",
          service: "Custom Software",
          budget: "",
          message: "",
          status: "new",
          priority: "medium",
          source: "manual",
          source_page: "/admin/leads",
          is_starred: false,
          notes: "",
          follow_up_at: "",
        },
  });

  const onSubmit: SubmitHandler<CreateLeadInput | UpdateLeadInput> = async (
    data
  ) => {
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      if (isEdit && lead?.id) {
        const { id: _id, ...payload } = data as UpdateLeadInput;
        await update(String(lead.id), payload);
        toast.success("Lead updated successfully!");
      } else {
        await store(data);
        toast.success("Lead created successfully!");
      }
      setTimeout(() => {
        router.push("/admin/leads");
      }, 700);
    } catch (error: any) {
      toast.error(error?.message || "Failed to save lead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto pb-16">
      <PageHeader
        title={isEdit ? "Edit Lead" : "Create Lead"}
        subtitle={
          isEdit
            ? `Updating inquiry from "${lead?.full_name}"`
            : "Manually log a client inquiry or referral lead."
        }
        btn={
          <div className="flex items-center gap-2">
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-surface hover:bg-surface-alt border border-border text-heading text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-muted" /> Back to Leads
            </Link>
            <button
              type="submit"
              form="lead-form"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary/20 transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEdit ? "Update Lead" : "Save Lead"}</span>
              )}
            </button>
          </div>
        }
      />

      <form
        id="lead-form"
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-6">
          <SectionCard
            title="Contact Information"
            subtitle="Client name, email, phone, and organization."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("full_name")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
                {errors.full_name && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.full_name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Work Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  {...register("email")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  {...register("phone")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Acme Technologies"
                  {...register("company")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Project Inquiry & Scope"
            subtitle="Requested service, budget range, and client message."
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Service Required <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      {...register("service")}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none pr-9"
                    >
                      {LEAD_SERVICE_OPTIONS.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Project Budget
                  </label>
                  <div className="relative">
                    <select
                      {...register("budget")}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none pr-9"
                    >
                      <option value="">Prefer not to say</option>
                      {LEAD_BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Project Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={5}
                  placeholder="Client project requirements..."
                  {...register("message")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Internal Follow-Up Notes"
            subtitle="Private team notes, call summaries, and proposal links."
          >
            <textarea
              rows={4}
              placeholder="Add internal notes visible only to admins..."
              {...register("notes")}
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
            />
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Pipeline & Tracking">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Lead Status
                </label>
                <div className="relative">
                  <select
                    {...register("status")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none pr-9 capitalize"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Priority
                </label>
                <div className="relative">
                  <select
                    {...register("priority")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none pr-9 uppercase"
                  >
                    {LEAD_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Lead Source
                </label>
                <div className="relative">
                  <select
                    {...register("source")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none pr-9 capitalize"
                  >
                    {LEAD_SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Follow-Up Date &amp; Time
                </label>
                <input
                  type="datetime-local"
                  {...register("follow_up_at")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading"
                />
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-heading block">
                    Starred Lead
                  </span>
                  <span className="text-xs text-muted">
                    Pin high-priority lead to top
                  </span>
                </div>
                <Controller
                  name="is_starred"
                  control={control}
                  render={({ field }) => (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={field.value}
                      onClick={() => field.onChange(!field.value)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                        field.value ? "bg-primary" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition duration-200 ease-in-out ${
                          field.value ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  )}
                />
              </div>
            </div>
          </SectionCard>
        </div>
      </form>
    </main>
  );
}
