import { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogShowClient from "./client";
import {
  getSiteProjectBySlug,
  getSiteProjects,
  toPortfolioDetailPost,
} from "@/lib/services/site/projects";
import {
  getPortfolioProjectBySlug,
  portfolioProjects,
} from "../portfolio-data";

export const revalidate = 60;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const APP_BASE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://www.apearix.com").replace(/\/$/, "");

function resolveOgImageUrl(coverImage?: string): string | null {
  if (!coverImage) return null;
  if (coverImage.startsWith("http://") || coverImage.startsWith("https://")) {
    return coverImage;
  }
  if (coverImage.startsWith("/")) {
    return `${APP_BASE_URL}${coverImage}`;
  }
  return null;
}

export async function generateStaticParams() {
  const apiProjects = await getSiteProjects();
  const source = apiProjects.length > 0 ? apiProjects : portfolioProjects;
  return source
    .map((project) => project.slug)
    .filter(Boolean)
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const project =
    (await getSiteProjectBySlug(decodedSlug)) ??
    getPortfolioProjectBySlug(decodedSlug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const post = toPortfolioDetailPost(project);
  const resolvedTitle = post.seo.metaTitle
    ? /apearix/i.test(post.seo.metaTitle)
      ? { absolute: post.seo.metaTitle }
      : post.seo.metaTitle
    : `${post.title} | Portfolio`;
  const metaDescription = post.seo.metaDescription || post.snippet;
  const canonicalUrl = post.seo.canonicalUrl || `https://www.apearix.com/portfolio/${post.slug}`;
  const ogImageUrl = resolveOgImageUrl(post.coverImage);

  return {
    title: resolvedTitle,
    description: metaDescription,
    keywords: [...post.tags, post.category, project.industry, "Apearix Portfolio"].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seo.metaTitle || post.title,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "Apearix",
      type: "website",
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                width: 1200,
                height: 630,
                alt: post.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seo.metaTitle || post.title,
      description: metaDescription,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
      creator: "@apearix",
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const project =
    (await getSiteProjectBySlug(decodedSlug)) ??
    getPortfolioProjectBySlug(decodedSlug);

  if (!project) {
    notFound();
  }

  const post = toPortfolioDetailPost(project);
  const canonicalUrl = post.seo.canonicalUrl || `https://www.apearix.com/portfolio/${post.slug}`;
  const ogImageUrl = resolveOgImageUrl(post.coverImage);

  const jsonLdProject = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonicalUrl}#project`,
    name: project.title,
    applicationCategory: project.category,
    description: project.tagline,
    url: canonicalUrl,
    ...(ogImageUrl ? { image: ogImageUrl } : {}),
    publisher: {
      "@id": "https://www.apearix.com/#organization",
      name: "Apearix",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProject) }}
      />
      <main>
        <BlogShowClient post={post} relatedPosts={[]} />
      </main>
    </>
  );
}
