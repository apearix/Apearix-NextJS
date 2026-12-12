"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Sparkles,
  ChevronDown,
  Loader2,
  ArrowLeft,
  Barcode,
  Layers,
  Globe,
  TrendingUp,
  Briefcase,
  Plus,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  updateProjectSchema,
  PROJECT_TYPE_OPTIONS,
  PROJECT_DEPLOYMENT_STATUSES,
  normalizeProjectType,
  type UpdateProjectInput,
} from "@/schemas/project.schema";
import {
  update,
  fetchProjectCategories,
  uploadProjectImage,
} from "@/lib/services/admin/projects";
import TiptapEditor from "@/components/common/text-editor/TiptapEditor";
import SEOSection from "@/components/admin/common/SEOSection";
import { SectionCard } from "@/components/admin/common/SectionCard";
import { ImageUpload } from "@/components/admin/common/ImageUpload";
import { PageHeader } from "@/components/admin/common/PageHeader";

function generateSlug(text: string): string {
  let slug = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .slice(0, 220);

  while (slug.startsWith("-")) slug = slug.slice(1);
  while (slug.endsWith("-")) slug = slug.slice(0, -1);
  return slug;
}

export default function EditProjectClient({ project }: { project: any }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoSlug, setAutoSlug] = useState(!project.is_manual_slug);
  const [imageUrl, setImageUrl] = useState(
    project.image_or_thumbnail || project.featured_image || ""
  );
  const [categories, setCategories] = useState<
    { id: string; name: string; slug: string }[]
  >([]);
  const [techInput, setTechInput] = useState("");

  const initialCategoryId = project.category_id || project.category?.id || "";

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<UpdateProjectInput>({
    resolver: zodResolver(updateProjectSchema),
    defaultValues: {
      id: String(project.id),
      name: project.name || project.title || "",
      slug: project.slug || "",
      is_manual_slug: Boolean(project.is_manual_slug),
      project_type: normalizeProjectType(project.project_type),
      tagline: project.tagline || "",
      industry: project.industry || "",
      tech_stack: Array.isArray(project.tech_stack) ? project.tech_stack : [],
      impact_metric: project.impact_metric || "",
      deployment_status: project.deployment_status || "Live",
      live_url: project.live_url || "",
      client_name: project.client_name || "",
      featured: Boolean(project.featured),
      category_id: initialCategoryId,
      price: project.price !== undefined ? Number(project.price) : 0,
      compare_at_price:
        project.compare_at_price !== undefined &&
        project.compare_at_price !== null
          ? Number(project.compare_at_price)
          : null,
      sku: project.sku || "",
      stock: project.stock !== undefined ? Number(project.stock) : 0,
      image_or_thumbnail: imageUrl,
      description: project.description || "",
      order: project.order !== undefined ? Number(project.order) : 0,
      is_active:
        project.is_active !== undefined ? Boolean(project.is_active) : true,
      seo: {
        meta_title: project.seo?.meta_title || "",
        meta_description: project.seo?.meta_description || "",
        canonical_url: project.seo?.canonical_url || "",
      },
    },
  });

  const watchedName = watch("name");
  const watchedSlug = watch("slug");
  const watchedProjectType = watch("project_type");
  const watchedTechStack = watch("tech_stack") || [];
  const watchedMetaTitle = watch("seo.meta_title");
  const watchedMetaDesc = watch("seo.meta_description");
  const watchedCanonical = watch("seo.canonical_url");

  useEffect(() => {
    fetchProjectCategories()
      .then((cats) => setCategories(cats))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (autoSlug && watchedName) {
      const generated = generateSlug(watchedName);
      setValue("slug", generated, { shouldValidate: true });
    }
  }, [watchedName, autoSlug, setValue]);

  const addTechTag = () => {
    const clean = techInput.trim();
    if (!clean) return;
    if (!watchedTechStack.includes(clean)) {
      setValue("tech_stack", [...watchedTechStack, clean]);
    }
    setTechInput("");
  };

  const removeTechTag = (tag: string) => {
    setValue(
      "tech_stack",
      watchedTechStack.filter((t) => t !== tag)
    );
  };

  const onSubmit: SubmitHandler<UpdateProjectInput> = async (data) => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      await update(String(project.id), {
        ...data,
        is_manual_slug: !autoSlug,
        image_or_thumbnail: imageUrl,
      });

      toast.success("Project updated successfully!");
      setTimeout(() => {
        router.push("/admin/projects");
      }, 800);
    } catch (error: any) {
      console.error("Project Update Error:", error);
      toast.error(error?.message || "Failed to update project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onInvalid = (invalidErrors: any) => {
    console.error("Form Validation Errors:", invalidErrors);
    const firstKey = Object.keys(invalidErrors)[0];
    const firstMsg =
      invalidErrors[firstKey]?.message ||
      "Please correct the highlighted form errors.";
    toast.error(`Validation Error: ${firstMsg}`);
  };

  return (
    <main className="max-w-7xl mx-auto pb-16">
      <PageHeader
        title="Edit Project"
        subtitle={`Editing "${project.name || "Project"}"`}
        btn={
          <div className="flex items-center gap-2">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-surface hover:bg-surface-alt border border-border text-heading text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-muted" /> Back to Projects
            </Link>
            <button
              type="submit"
              form="project-edit-form"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg shadow-sm shadow-primary/20 transition-all active:scale-[0.98] cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Update Project</span>
              )}
            </button>
          </div>
        }
      />

      <form
        id="project-edit-form"
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-6">
          {/* General Information */}
          <SectionCard
            title="Project Information"
            subtitle="Core project title, URL slug, tagline, and type."
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Project Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SmartTabs or Acme CRM"
                    {...register("name")}
                    className={`w-full px-3.5 py-2.5 rounded-lg border ${
                      errors.name
                        ? "border-rose-500 ring-1 ring-rose-500/20"
                        : "border-border"
                    } bg-white text-sm text-heading placeholder:text-muted focus:outline-none focus:border-primary transition-all`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Project Type <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      {...register("project_type", { valueAsNumber: true })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none focus:outline-none focus:border-primary transition-all pr-9 cursor-pointer"
                    >
                      {PROJECT_TYPE_OPTIONS.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Slug */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-heading">
                    Slug <span className="text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoSlug;
                      setAutoSlug(next);
                      if (next && watchedName) {
                        setValue("slug", generateSlug(watchedName), {
                          shouldValidate: true,
                        });
                      }
                    }}
                    className="text-xs text-primary hover:underline flex items-center gap-1 font-medium cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    {autoSlug ? "Manual Slug" : "Auto-generate"}
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-muted font-mono select-none">
                    /portfolio/
                  </span>
                  <input
                    type="text"
                    {...register("slug")}
                    disabled={autoSlug}
                    className={`w-full pl-22 pr-3.5 py-2.5 rounded-lg border ${
                      errors.slug
                        ? "border-rose-500 ring-1 ring-rose-500/20"
                        : "border-border"
                    } ${
                      autoSlug
                        ? "bg-surface text-muted cursor-not-allowed"
                        : "bg-white text-heading"
                    } font-mono text-xs focus:outline-none focus:border-primary transition-all`}
                  />
                </div>
                {errors.slug && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.slug.message}
                  </p>
                )}
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Short Tagline / Summary
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief 1-2 sentence summary shown on portfolio cards..."
                  {...register("tagline")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading placeholder:text-muted focus:outline-none focus:border-primary transition-all"
                />
              </div>
            </div>
          </SectionCard>

          {/* Portfolio & Delivery Details */}
          <SectionCard
            title="Portfolio & Technical Metadata"
            subtitle="Fields displayed on the public portfolio cards and detail pages."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Industry / Domain
                </label>
                <input
                  type="text"
                  placeholder="e.g. FinTech & Accounting"
                  {...register("industry")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Impact / Outcome Metric
                </label>
                <div className="relative">
                  <TrendingUp className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="e.g. 70% faster billing"
                    {...register("impact_metric")}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Live URL
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    placeholder="https://example.com"
                    {...register("live_url")}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                  />
                </div>
                {errors.live_url && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.live_url.message}
                  </p>
                )}
              </div>

              {Number(watchedProjectType) === 2 && (
                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Client Name
                  </label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. Acme Corp"
                      {...register("client_name")}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Tech Stack Tags */}
            <div className="mt-4">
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
                  placeholder="Add tech (e.g. Next.js, NestJS) and press Enter"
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
              {watchedTechStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {watchedTechStack.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-primary-light text-primary border border-border-accent"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTechTag(tag)}
                        className="hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </SectionCard>

          {/* Pricing & Inventory (for Apearix Products) */}
          {Number(watchedProjectType) === 1 && (
            <SectionCard
              title="Pricing & Inventory"
              subtitle="Optional commercial pricing, SKU, and stock details for Apearix products."
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Regular Price ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...register("price")}
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Compare-at Price ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      {...register("compare_at_price")}
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    SKU / Code
                  </label>
                  <div className="relative">
                    <Barcode className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="APX-PROD-001"
                      {...register("sku")}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading font-mono focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">
                    Stock Quantity
                  </label>
                  <div className="relative">
                    <Layers className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      placeholder="0"
                      {...register("stock")}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>
            </SectionCard>
          )}

          {/* Description Editor */}
          <SectionCard
            title="Project Case Study & Description"
            subtitle="Detailed overview, architecture, and delivery highlights."
          >
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TiptapEditor
                  content={field.value || ""}
                  onChange={field.onChange}
                  placeholder="Write detailed project overview, features, and architecture..."
                />
              )}
            />
          </SectionCard>

          {/* SEO Section */}
          <SEOSection
            register={register}
            errors={errors}
            watchedValues={{
              title: watchedName,
              slug: watchedSlug,
              meta_title: watchedMetaTitle,
              meta_description: watchedMetaDesc,
              canonical_url: watchedCanonical,
            }}
            urlPrefix="portfolio/"
            fieldNamePrefix="seo."
          />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <SectionCard title="Publishing & Classification">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Category
                </label>
                <div className="relative">
                  <select
                    {...register("category_id")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none focus:outline-none focus:border-primary transition-all pr-9 cursor-pointer"
                  >
                    <option value="">Select Category (Optional)</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Deployment Status
                </label>
                <div className="relative">
                  <select
                    {...register("deployment_status")}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading appearance-none focus:outline-none focus:border-primary transition-all pr-9 cursor-pointer"
                  >
                    {PROJECT_DEPLOYMENT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-heading mb-1.5">
                  Display Order
                </label>
                <input
                  type="number"
                  {...register("order")}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-white text-sm text-heading focus:outline-none focus:border-primary transition-all"
                />
              </div>

              {/* Active Toggle */}
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-heading block">
                    Status Active
                  </span>
                  <span className="text-xs text-muted">
                    Visible in public portfolio when active
                  </span>
                </div>
                <Controller
                  name="is_active"
                  control={control}
                  render={({ field }) => (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={field.value}
                      onClick={() => field.onChange(!field.value)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        field.value ? "bg-primary" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          field.value ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  )}
                />
              </div>

              {/* Featured Toggle */}
              <div className="pt-3 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-heading block">
                    Featured Project
                  </span>
                  <span className="text-xs text-muted">
                    Highlight this project on showcase
                  </span>
                </div>
                <Controller
                  name="featured"
                  control={control}
                  render={({ field }) => (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={field.value}
                      onClick={() => field.onChange(!field.value)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        field.value ? "bg-primary" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                          field.value ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  )}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Project Thumbnail"
            subtitle="Upload main 16:9 preview image or product thumbnail."
          >
            <ImageUpload
              value={imageUrl}
              onChange={async (newUrl, file) => {
                if (file) {
                  try {
                    const res = await uploadProjectImage(file);
                    setImageUrl(res.url);
                    setValue("image_or_thumbnail", res.url);
                  } catch {
                    setImageUrl(newUrl);
                    setValue("image_or_thumbnail", newUrl);
                  }
                } else {
                  setImageUrl(newUrl);
                  setValue("image_or_thumbnail", newUrl);
                }
              }}
            />
          </SectionCard>
        </div>
      </form>
    </main>
  );
}
