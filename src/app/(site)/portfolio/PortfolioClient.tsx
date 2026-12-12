"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, FolderKanban, RotateCcw, Search } from "lucide-react";
import { ProjectCard } from "@/components/site/cards/ProjectCard";
import type { ExtendedProjectItem } from "./portfolio-data";

type PortfolioClientProps = {
  initialProjects: ExtendedProjectItem[];
};

const scopeTabs = [
  "All Projects",
  "Client Projects",
  "Apearix Products",
] as const;

const categoryOptions = [
  "All Categories",
  "SaaS",
  "Web App",
  "Mobile App",
  "AI & Automation",
  "Browser Extension",
] as const;

export function PortfolioClient({ initialProjects }: PortfolioClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawProjectType = searchParams.get("project_type");
  const selectedScope: string =
    rawProjectType === "1"
      ? "Apearix Products"
      : rawProjectType === "2"
        ? "Client Projects"
        : "All Projects";

  const rawCategory = searchParams.get("category");
  const selectedCategory: string =
    rawCategory &&
    (categoryOptions as readonly string[]).includes(rawCategory)
      ? rawCategory
      : "All Categories";

  const urlSearch = searchParams.get("search") ?? "";
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  const updateUrlParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const handleScopeChange = (scope: string) => {
    const projectTypeParam =
      scope === "Apearix Products"
        ? "1"
        : scope === "Client Projects"
          ? "2"
          : null;
    updateUrlParams({ project_type: projectTypeParam });
  };

  const handleCategoryChange = (category: string) => {
    updateUrlParams({
      category: category === "All Categories" ? null : category,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateUrlParams({ search: value.trim() ? value : null });
  };

  const getScopeCount = (scope: string) => {
    if (scope === "All Projects") return initialProjects.length;
    if (scope === "Client Projects") {
      return initialProjects.filter((p) => p.projectType === "Client Project").length;
    }
    return initialProjects.filter((p) => p.projectType === "Apearix Product").length;
  };

  const getCategoryCount = (cat: string) => {
    const scopeFiltered = initialProjects.filter((project) => {
      if (selectedScope === "All Projects") return true;
      if (selectedScope === "Client Projects") {
        return project.projectType === "Client Project";
      }
      return project.projectType === "Apearix Product";
    });

    if (cat === "All Categories") return scopeFiltered.length;
    return scopeFiltered.filter((p) => p.category === cat).length;
  };

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesScope =
        selectedScope === "All Projects"
          ? true
          : selectedScope === "Client Projects"
            ? project.projectType === "Client Project"
            : project.projectType === "Apearix Product";

      if (!matchesScope) return false;

      const matchesCategory =
        selectedCategory === "All Categories"
          ? true
          : project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!deferredQuery) return true;

      const haystack = [
        project.title,
        project.tagline,
        project.category,
        project.industry,
        project.projectType,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(deferredQuery);
    });
  }, [initialProjects, selectedScope, selectedCategory, deferredQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    updateUrlParams({
      project_type: null,
      category: null,
      search: null,
    });
  };

  return (
    <>
      {/* Sticky Filter & Search Bar */}
      <section className="sticky top-16 z-30 border-b border-border bg-background/90 py-3.5 backdrop-blur-md transition-all">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Primary Scope Pills (No Overflow) */}
            <div className="flex flex-wrap items-center gap-2">
              {scopeTabs.map((scope) => {
                const count = getScopeCount(scope);
                const isActive = selectedScope === scope;

                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => handleScopeChange(scope)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${isActive
                        ? "bg-primary text-white shadow-sm"
                        : "border border-border bg-surface text-body hover:border-border-accent hover:bg-primary-light/50 hover:text-heading"
                      }`}
                  >
                    <span>{scope}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold leading-none ${isActive
                          ? "bg-white/20 text-white"
                          : "bg-surface-alt text-muted"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Category Native Select + Search Input */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Native Select styled with global CSS + ChevronDown */}
              <div className="relative sm:w-52">
                <select
                  aria-label="Filter by category"
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="appearance-none pr-10 font-medium text-heading cursor-pointer"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({getCategoryCount(cat)})
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              </div>

              {/* Search Input styled with global CSS */}
              <div className="relative sm:w-72 lg:w-80">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search projects, Next.js, AI..."
                  className="pl-9 pr-14"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-primary hover:text-primary-hover"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <section
        id="projects"
        className="relative overflow-hidden bg-surface-alt py-12 sm:py-14"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-150 w-225 -translate-x-1/2 rounded-full bg-[#6D28F5]/5 blur-[160px]" />
        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-30"
          style={{
            backgroundImage: "radial-gradient(#E5E7EB 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
          {filteredProjects.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface-alt px-6 py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-border-accent bg-primary-light text-primary">
                <FolderKanban className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-heading">
                No matching projects found
              </h3>
              <p className="mt-1 max-w-md text-sm text-body">
                Try searching with a different keyword or reset the active filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}