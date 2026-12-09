import type { ProjectItem } from "@/components/site/cards/ProjectCard";
import type { BlogPost } from "@/lib/services/site/blogs";

export type ExtendedProjectItem = ProjectItem & {
  projectType: "Client Project" | "Apearix Product";
};

export const portfolioProjects: ExtendedProjectItem[] = [
  {
    id: "01",
    slug: "smarttabs-browser-extension",
    title: "SmartTabs",
    tagline:
      "A lightweight Chrome and Edge workspace extension that groups active research tabs and restores saved sessions in one click.",
    projectType: "Apearix Product",
    category: "Browser Extension",
    industry: "Productivity Tools",
    thumbnail: "/apearix/products/smarttabs.png",
    techStack: ["TypeScript", "Manifest V3", "React", "Tailwind CSS"],
    impactMetric: "Published on Chrome Store",
    status: "Live",
    liveUrl:
      "https://chromewebstore.google.com/detail/smarttabs/omgcddnnahffibnkdligmgeceoflkbdl",
  },
  {
    id: "02",
    slug: "lenden-digital-ledger-saas",
    title: "LenDen",
    tagline:
      "Simple digital khata, automated payment reminders, and clear cashflow tracking built for Indian shopkeepers and businesses.",
    projectType: "Apearix Product",
    category: "SaaS",
    industry: "FinTech & Accounting",
    thumbnail:
      "https://res.cloudinary.com/dzay0a7sl/image/upload/v1795831599/apearix/blogs/ahfgz5eh5wjyzw3h7y3e.png",
    techStack: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS"],
    impactMetric: "Instant ledger & reminders",
    status: "Live",
    liveUrl: "https://lenden.apearix.com/",
  },
  {
    id: "03",
    slug: "apearix-draw-svg-platform",
    title: "Apearix Draw",
    tagline:
      "An open-source vector illustration library where designers and developers can customize colors and copy SVG or React JSX in one click.",
    projectType: "Apearix Product",
    category: "Web App",
    industry: "Design & Developer Tools",
    thumbnail:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1280&q=80",
    techStack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
    impactMetric: "1-click SVG & JSX export",
    status: "Live",
    liveUrl: "https://draw.apearix.com/",
  },
  {
    id: "04",
    slug: "downly-media-downloader",
    title: "Downly",
    tagline:
      "A fast, clean media utility that processes links and lets users download videos and audio in multiple resolutions with zero clutter.",
    projectType: "Apearix Product",
    category: "Web App",
    industry: "Media & Utilities",
    thumbnail:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1280&q=80",
    techStack: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    impactMetric: "Multi-format fast export",
    status: "Live",
    liveUrl: "http://downly.apearix.com/",
  },
  {
    id: "05",
    slug: "apxbill-invoicing-saas",
    title: "ApxBill",
    tagline:
      "Fast GST invoicing, customer billing, and automated payment tracking built inside Apearix Labs for growing businesses.",
    projectType: "Apearix Product",
    category: "SaaS",
    industry: "Billing & Operations",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1280&q=80",
    techStack: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS"],
    impactMetric: "70% faster billing",
    status: "In Production",
  },
  {
    id: "06",
    slug: "anjani-ai-workspace-assistant",
    title: "Anjani AI",
    tagline:
      "An upcoming AI assistant built inside Apearix Labs to answer team questions, search business documents, and automate daily workflows.",
    projectType: "Apearix Product",
    category: "AI & Automation",
    industry: "AI & Productivity",
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1280&q=80",
    techStack: ["Next.js", "NestJS", "Python", "AI Workflows"],
    impactMetric: "Launching Soon",
    status: "Internal Product",
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getPortfolioProjectBySlug(
  slug: string
): ExtendedProjectItem | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function toPortfolioDetailPost(project: ExtendedProjectItem): BlogPost {
  const safeTitle = escapeHtml(project.title);
  const safeTagline = escapeHtml(project.tagline);
  const safeIndustry = escapeHtml(project.industry);
  const safeCategory = escapeHtml(project.category);
  const safeType = escapeHtml(project.projectType);
  const safeStatus = escapeHtml(project.status);
  const techItems = project.techStack
    .map((tech) => `<li><strong>${escapeHtml(tech)}</strong></li>`)
    .join("");
  const outcomeBlock = project.impactMetric
    ? `<p><strong>Key Outcome:</strong> ${escapeHtml(project.impactMetric)}</p>`
    : "";
  const liveLinkBlock = project.liveUrl
    ? `<p><a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Visit ${safeTitle}</a></p>`
    : "";

  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    snippet: project.tagline,
    category: project.category,
    categorySlug: project.category.toLowerCase().replace(/\s+/g, "-"),
    date: project.status,
    publishedAt: null,
    updatedAt: null,
    readTime: project.projectType,
    contentHtml: `
      <h2 id="overview">Project Overview</h2>
      <p>${safeTagline}</p>
      <p>Built as a <strong>${safeType}</strong> in the <strong>${safeIndustry}</strong> domain under the <strong>${safeCategory}</strong> category (current status: <strong>${safeStatus}</strong>).</p>
      ${liveLinkBlock}
      <h2 id="architecture">Technology Stack</h2>
      <p>Core technologies powering ${safeTitle}:</p>
      <ul>${techItems}</ul>
      <h2 id="outcomes">Impact &amp; Delivery</h2>
      ${outcomeBlock || `<p>${safeTitle} is engineered for reliability, speed, and clean user experience.</p>`}
    `,
    tocItems: [
      { id: "overview", label: "Project Overview", level: 2 },
      { id: "architecture", label: "Technology Stack", level: 2 },
      { id: "outcomes", label: "Impact & Delivery", level: 2 },
    ],
    featured: false,
    coverImage: project.thumbnail || "",
    author: {
      name: "Apearix Engineering",
      role: `${project.projectType} • ${project.industry}`,
      avatar: "",
    },
    tags: project.techStack,
    seo: {
      metaTitle: `${project.title} | Apearix Portfolio`,
      metaDescription: project.tagline,
      canonicalUrl: `https://www.apearix.com/portfolio/${project.slug}`,
    },
  };
}