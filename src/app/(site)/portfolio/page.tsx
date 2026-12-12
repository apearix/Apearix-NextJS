import { Suspense } from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/site/layout/PageHeader";
import { getSiteProjects } from "@/lib/services/site/projects";
import { portfolioProjects } from "./portfolio-data";
import { PortfolioClient } from "./PortfolioClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Software Portfolio & Projects | Web, SaaS & AI",
  description:
    "Explore client software projects, enterprise SaaS dashboards, mobile applications, browser extensions, and AI tools built by Apearix.",
  keywords: [
    "Software Development Portfolio",
    "SaaS Project Showcase",
    "AI Automation Case Studies",
    "Mobile App Portfolio",
    "Apearix Projects",
  ],
  alternates: {
    canonical: "https://www.apearix.com/work/portfolio",
  },
  openGraph: {
    title: "Software Portfolio & Projects | Apearix",
    description:
      "Explore client projects, mobile applications, browser extensions, and AI tools engineered by Apearix.",
    url: "https://www.apearix.com/work/portfolio",
    siteName: "Apearix",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Portfolio & Projects | Apearix",
    description:
      "Explore client projects, mobile applications, browser extensions, and AI tools.",
    site: "@apearix",
    creator: "@apearix",
  },
};

export default async function PortfolioPage() {
  const apiProjects = await getSiteProjects();
  const projects = apiProjects.length > 0 ? apiProjects : portfolioProjects;

  const jsonLdPortfolio = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.apearix.com/work/portfolio/#webpage",
    name: "Apearix Projects & Products Portfolio",
    url: "https://www.apearix.com/work/portfolio",
    description:
      "Selected client software projects, mobile applications, browser extensions, and Apearix Labs products.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.title,
          applicationCategory: project.category,
          description: project.tagline,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPortfolio) }}
      />

      <main>
        <PageHeader
          badge="Our Work & Projects"
          title="Software Built to Solve Real Problems."
          subtitle="Explore the web apps, mobile tools, browser extensions, and AI systems we have built for clients and inside Apearix Labs."
          cta={{ label: "Start a Project", href: "/contact" }}
          breadcrumbs={[
            { label: "Work", href: "/work/portfolio" },
            { label: "Projects", href: "/work/portfolio" },
          ]}
        />

        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-muted">
              Loading projects...
            </div>
          }
        >
          <PortfolioClient initialProjects={projects} />
        </Suspense>
      </main>
    </>
  );
}