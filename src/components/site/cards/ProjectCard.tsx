"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  ExternalLink,
  Globe,
  Layers3,
  Puzzle,
  Smartphone,
  TrendingUp,
} from "lucide-react";

export type ProjectCategory =
  | "SaaS"
  | "Web App"
  | "Mobile App"
  | "AI & Automation"
  | "Browser Extension";

export type ProjectItem = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  projectType?: "Client Project" | "Apearix Product";
  category: ProjectCategory;
  industry: string;
  thumbnail?: string;
  techStack: string[];
  impactMetric?: string;
  status: "Live" | "In Production" | "Internal Product";
  liveUrl?: string;
};

type ProjectCardProps = {
  project: ProjectItem;
};

const statusDotStyles: Record<ProjectItem["status"], string> = {
  Live: "bg-emerald-500",
  "In Production": "bg-[#6D28F5]",
  "Internal Product": "bg-slate-400",
};

const categoryIcons: Record<ProjectCategory, typeof Code2> = {
  SaaS: Layers3,
  "Web App": Globe,
  "Mobile App": Smartphone,
  "AI & Automation": BrainCircuit,
  "Browser Extension": Puzzle,
};

export function ProjectCard({ project }: ProjectCardProps) {
  const {
    slug,
    title,
    tagline,
    projectType = "Client Project",
    category,
    industry,
    thumbnail,
    techStack,
    impactMetric,
    status,
    liveUrl,
  } = project;

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [thumbnail]);

  const isApearixProduct = projectType === "Apearix Product";
  const hasValidImage = Boolean(thumbnail && thumbnail.trim()) && !imgError;
  const CategoryIcon = categoryIcons[category] ?? Code2;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-border-accent hover:shadow-[0_20px_50px_-15px_rgba(109,40,245,0.16)]">
      <div>
        {/* Framed Showcase Preview */}
        <Link
          href={`/portfolio/${slug}`}
          className="block bg-surface-alt/80 transition-colors group-hover:bg-primary-light/30"
        >
          <div className="overflow-hidden rounded-t-xl bg-white shadow-sm">
            {/* Minimal Browser Top Bar */}
            <div className="flex items-center justify-between border-b border-border/70 bg-surface px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${isApearixProduct
                    ? "bg-primary-light text-primary"
                    : "bg-slate-100 text-slate-600"
                  }`}
              >
                {projectType}
              </span>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[status]}`}
                />
                {status}
              </span>
            </div>

            {/* 16:9 Screenshot or Branded Placeholder */}
            <div className="relative aspect-video w-full overflow-hidden bg-surface-alt">
              {hasValidImage ? (
                <>
                  <Image
                    src={thumbnail!}
                    alt={`${title} preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    onError={() => setImgError(true)}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-linear-to-br from-primary-light/70 via-surface to-surface-alt px-6 text-center">
                  {/* Subtle Dot Pattern */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      backgroundImage:
                        "radial-gradient(#DDD6FE 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />

                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-border-accent bg-white text-primary shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <CategoryIcon className="h-5 w-5" />
                  </div>

                  <p className="relative z-10 mt-3 text-sm font-bold text-heading">
                    {title}
                  </p>
                  <span className="relative z-10 mt-1 rounded-full border border-border-accent/70 bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                    {category} Preview
                  </span>
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* Content Body */}
        <div className="p-6 pb-4">
          {/* Unified Category + Industry Meta Line */}
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-primary">
            <span>{category}</span>
            <span className="text-border">•</span>
            <span className="font-medium text-muted">{industry}</span>
          </div>

          <Link href={`/portfolio/${slug}`}>
            <h3 className="text-xl font-bold tracking-tight text-heading transition-colors group-hover:text-primary sm:text-2xl">
              {title}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body">
            {tagline}
          </p>

          {/* Highlighted Impact Strip */}
          {impactMetric && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border-accent/60 bg-primary-light/60 px-3 py-1.5 text-xs font-semibold text-primary">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
              <span>Outcome: {impactMetric}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Tech Stack & Action Bar */}
      <div className="px-6 pb-6 pt-2">
        <div className="mb-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-body transition-colors group-hover:border-border-accent/50 group-hover:bg-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/portfolio/${slug}`}
            className="group/link inline-flex items-center gap-2 text-sm font-semibold text-heading transition-colors group-hover:text-primary"
          >
            <span>View Case Study</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live site`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted transition-colors hover:border-border-accent hover:bg-primary-light hover:text-primary"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}