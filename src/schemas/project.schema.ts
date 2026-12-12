import { z } from "zod";

export const PROJECT_TYPES = [1, 2] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PROJECT_TYPE_LABELS: Record<
  ProjectType,
  "Apearix Product" | "Client Project"
> = {
  1: "Apearix Product",
  2: "Client Project",
};

export const PROJECT_TYPE_OPTIONS: {
  value: ProjectType;
  label: "Apearix Product" | "Client Project";
}[] = [
  { value: 1, label: "Apearix Product" },
  { value: 2, label: "Client Project" },
];

export function normalizeProjectType(raw: unknown): ProjectType {
  if (raw === 2 || raw === "2" || raw === "Client Project") return 2;
  return 1;
}
export const PROJECT_DEPLOYMENT_STATUSES = [
  "Live",
  "In Production",
  "Internal Product",
] as const;

export const baseProjectSchema = z.object({
  name: z
    .string()
    .min(1, "Project name is required")
    .max(200, "Project name must not exceed 200 characters")
    .trim(),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(220, "Slug must not exceed 220 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain only lowercase alphanumeric characters and hyphens"
    ),
  is_manual_slug: z.boolean().default(false),
  project_type: z.coerce
    .number()
    .refine((v): v is ProjectType => v === 1 || v === 2, {
      message: "Project type must be 1 (Apearix Product) or 2 (Client Project)",
    })
    .default(1),
  tagline: z
    .string()
    .max(350, "Tagline must not exceed 350 characters")
    .optional()
    .or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
  industry: z
    .string()
    .max(120, "Industry must not exceed 120 characters")
    .optional()
    .or(z.literal("")),
  tech_stack: z.array(z.string()).default([]),
  impact_metric: z
    .string()
    .max(160, "Impact metric must not exceed 160 characters")
    .optional()
    .or(z.literal("")),
  deployment_status: z.enum(PROJECT_DEPLOYMENT_STATUSES).default("Live"),
  live_url: z
    .string()
    .refine(
      (val) => !val || /^https?:\/\/.+/.test(val),
      "Live URL must start with http:// or https://"
    )
    .optional()
    .or(z.literal("")),
  client_name: z
    .string()
    .max(160, "Client name must not exceed 160 characters")
    .optional()
    .or(z.literal("")),
  featured: z.boolean().default(false),
  category_id: z.string().optional().nullable().or(z.literal("")),
  price: z.coerce.number().min(0, "Price must be at least 0").default(0),
  compare_at_price: z.coerce
    .number()
    .min(0, "Compare at price must be at least 0")
    .optional()
    .nullable(),
  sku: z
    .string()
    .max(100, "SKU must not exceed 100 characters")
    .optional()
    .or(z.literal("")),
  stock: z.coerce.number().int().min(0, "Stock must be at least 0").default(0).optional(),
  image_or_thumbnail: z
    .string()
    .refine(
      (val) => !val || /^(https?:\/\/|\/|data:).+/.test(val),
      "Valid image URL is required"
    )
    .optional()
    .or(z.literal("")),
  order: z.coerce.number().int().default(0).optional(),
  is_active: z.boolean().default(true),
  seo: z
    .object({
      meta_title: z
        .string()
        .max(100, "Meta title must be under 100 characters")
        .optional()
        .or(z.literal("")),
      meta_description: z
        .string()
        .max(255, "Meta description must be under 255 characters")
        .optional()
        .or(z.literal("")),
      canonical_url: z.string().optional().or(z.literal("")),
    })
    .optional(),
});

export const createProjectSchema = baseProjectSchema;

export const updateProjectSchema = baseProjectSchema.partial().extend({
  id: z.string().min(1, "Project ID is required"),
});

export const bulkImportProjectSchema = z.object({
  items: z.array(createProjectSchema).min(1, "At least one project is required"),
});

export type ProjectDeploymentStatus = (typeof PROJECT_DEPLOYMENT_STATUSES)[number];
export type CreateProjectInput = z.input<typeof createProjectSchema>;
export type CreateProjectOutput = z.output<typeof createProjectSchema>;
export type UpdateProjectInput = z.input<typeof updateProjectSchema>;
export type BulkImportProjectInput = z.input<typeof bulkImportProjectSchema>;

export type ProjectFormValues = CreateProjectOutput & {
  id?: string;
  category?: { id: string; name: string; slug: string } | null;
  created_at?: string;
  updated_at?: string;
};
