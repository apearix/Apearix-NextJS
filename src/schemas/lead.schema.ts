import { z } from "zod";

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "proposal_sent",
  "won",
  "lost",
  "spam",
] as const;

export const LEAD_PRIORITIES = ["low", "medium", "high"] as const;

export const LEAD_SOURCES = [
  "contact_form",
  "manual",
  "import",
  "referral",
] as const;

export const LEAD_SERVICE_OPTIONS = [
  "Website & SEO",
  "Custom Software",
  "Chrome Extensions",
  "AI & Automation",
  "E-commerce",
  "Cloud & Maintenance",
  "Other",
] as const;

export const LEAD_BUDGET_OPTIONS = [
  "Under ₹50,000",
  "₹50,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "To be discussed",
] as const;

export const baseLeadSchema = z.object({
  full_name: z
    .string()
    .min(1, "Full name is required")
    .max(160, "Full name must not exceed 160 characters")
    .trim(),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(180, "Email must not exceed 180 characters"),
  phone: z
    .string()
    .max(40, "Phone must not exceed 40 characters")
    .optional()
    .nullable()
    .or(z.literal("")),
  company: z
    .string()
    .max(160, "Company must not exceed 160 characters")
    .optional()
    .nullable()
    .or(z.literal("")),
  service: z.string().min(1, "Service is required").default("Other"),
  budget: z
    .string()
    .max(120)
    .optional()
    .nullable()
    .or(z.literal("")),
  message: z.string().min(1, "Project description / message is required"),
  status: z.enum(LEAD_STATUSES).default("new"),
  priority: z.enum(LEAD_PRIORITIES).default("medium"),
  source: z.enum(LEAD_SOURCES).default("manual"),
  source_page: z.string().max(255).optional().nullable().or(z.literal("")),
  is_starred: z.boolean().default(false),
  notes: z.string().optional().nullable().or(z.literal("")),
  follow_up_at: z.string().optional().nullable().or(z.literal("")),
  assigned_to_id: z.string().optional().nullable().or(z.literal("")),
});

export const createLeadSchema = baseLeadSchema;

export const updateLeadSchema = baseLeadSchema.partial().extend({
  id: z.string().min(1, "Lead ID is required"),
});

export type LeadStatus = (typeof LEAD_STATUSES)[number];
export type LeadPriority = (typeof LEAD_PRIORITIES)[number];
export type LeadSource = (typeof LEAD_SOURCES)[number];
export type CreateLeadInput = z.input<typeof createLeadSchema>;
export type CreateLeadOutput = z.output<typeof createLeadSchema>;
export type UpdateLeadInput = z.input<typeof updateLeadSchema>;

export type LeadFormValues = CreateLeadOutput & {
  id?: string;
  assigned_to?: {
    id: string;
    first_name?: string;
    last_name?: string;
    email?: string;
  } | null;
  metadata?: Record<string, any> | null;
  created_at?: string;
  updated_at?: string;
};
