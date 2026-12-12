"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { SectionCard } from "@/components/admin/common/SectionCard";

interface ServiceMetadataFieldsProps {
  register: any;
  watch: any;
  setValue: any;
}

export function ServiceMetadataFields({
  register,
  watch,
  setValue,
}: ServiceMetadataFieldsProps) {
  const [deliverableInput, setDeliverableInput] = useState("");
  const [techInput, setTechInput] = useState("");

  const deliverables: string[] = watch("deliverables") || [];
  const techStack: string[] = watch("tech_stack") || [];
  const subCapabilities: { title: string; description: string }[] =
    watch("sub_capabilities") || [];
  const processSteps: { step: string; title: string; description: string }[] =
    watch("process") || [];
  const faqs: { question: string; answer: string }[] = watch("faqs") || [];

  const addDeliverable = () => {
    const clean = deliverableInput.trim();
    if (!clean) return;
    if (!deliverables.includes(clean)) {
      setValue("deliverables", [...deliverables, clean]);
    }
    setDeliverableInput("");
  };

  const addTechTag = () => {
    const clean = techInput.trim();
    if (!clean) return;
    if (!techStack.includes(clean)) {
      setValue("tech_stack", [...techStack, clean]);
    }
    setTechInput("");
  };

  return (
    <>
      <SectionCard
        title="Service Showcase & Metrics"
        subtitle="Badge, tagline, highlight metrics, deliverables, and tech stack shown on /services."
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Badge Label
              </label>
              <input
                type="text"
                placeholder="e.g. Fast Launch • 7–10 Days"
                {...register("badge")}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                placeholder="Short one-line value proposition..."
                {...register("tagline")}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Metric Stat
              </label>
              <input
                type="text"
                placeholder="e.g. 99.9% Uptime or 7–10 Days"
                {...register("metrics_stat")}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-heading mb-1.5">
                Metric Label
              </label>
              <input
                type="text"
                placeholder="e.g. Typical Launch Turnaround"
                {...register("metrics_label")}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <label className="block text-sm font-medium text-heading mb-1.5">
              Key Deliverables
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={deliverableInput}
                onChange={(e) => setDeliverableInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addDeliverable();
                  }
                }}
                placeholder="Add deliverable item and press Enter..."
                className="flex-1 px-3.5 py-2 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
              <button
                type="button"
                onClick={addDeliverable}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-surface hover:bg-surface-alt border border-border text-xs font-semibold text-heading cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {deliverables.length > 0 && (
              <ul className="mt-2.5 space-y-1.5">
                {deliverables.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs text-heading"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "deliverables",
                          deliverables.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-muted hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-sm font-medium text-heading mb-1.5">
              Technology Stack
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTechTag();
                  }
                }}
                placeholder="Add tech (e.g. Next.js, NestJS) and press Enter..."
                className="flex-1 px-3.5 py-2 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
              />
              <button
                type="button"
                onClick={addTechTag}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-surface hover:bg-surface-alt border border-border text-xs font-semibold text-heading cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {techStack.map((tag, idx) => (
                  <span
                    key={`${tag}-${idx}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-primary-light text-primary border border-border-accent"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "tech_stack",
                          techStack.filter((_, i) => i !== idx)
                        )
                      }
                      className="hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </SectionCard>

      {/* Sub-Capabilities, Process Steps & FAQs */}
      <SectionCard
        title="Detail Page Sections (Optional)"
        subtitle="Sub-capabilities, delivery process steps, and FAQs displayed on /services/[slug]."
      >
        <div className="space-y-6">
          {/* Sub-Capabilities */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-heading">
                Sub-Capabilities ({subCapabilities.length})
              </label>
              <button
                type="button"
                onClick={() =>
                  setValue("sub_capabilities", [
                    ...subCapabilities,
                    { title: "", description: "" },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Capability
              </button>
            </div>
            <div className="space-y-3">
              {subCapabilities.map((_, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-surface border border-border space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Capability title"
                      {...register(`sub_capabilities.${idx}.title`)}
                      className="flex-1 px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "sub_capabilities",
                          subCapabilities.filter((__, i) => i !== idx)
                        )
                      }
                      className="p-1.5 text-muted hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Capability description"
                    {...register(`sub_capabilities.${idx}.description`)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Process Steps */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-heading">
                Process Steps ({processSteps.length})
              </label>
              <button
                type="button"
                onClick={() =>
                  setValue("process", [
                    ...processSteps,
                    {
                      step: String(processSteps.length + 1).padStart(2, "0"),
                      title: "",
                      description: "",
                    },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>
            <div className="space-y-3">
              {processSteps.map((_, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-surface border border-border space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="01"
                      {...register(`process.${idx}.step`)}
                      className="w-16 px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Step title"
                      {...register(`process.${idx}.title`)}
                      className="flex-1 px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "process",
                          processSteps.filter((__, i) => i !== idx)
                        )
                      }
                      className="p-1.5 text-muted hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Step description"
                    {...register(`process.${idx}.description`)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-heading">
                Service FAQs ({faqs.length})
              </label>
              <button
                type="button"
                onClick={() =>
                  setValue("faqs", [...faqs, { question: "", answer: "" }])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add FAQ
              </button>
            </div>
            <div className="space-y-3">
              {faqs.map((_, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-surface border border-border space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Question"
                      {...register(`faqs.${idx}.question`)}
                      className="flex-1 px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "faqs",
                          faqs.filter((__, i) => i !== idx)
                        )
                      }
                      className="p-1.5 text-muted hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Answer"
                    {...register(`faqs.${idx}.answer`)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white text-xs text-heading"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </>
  );
}
