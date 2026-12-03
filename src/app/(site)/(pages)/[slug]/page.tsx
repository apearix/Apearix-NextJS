import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/site/layout/PageHeader";
import { fetchPageBySlug, fetchPublishedPages } from "@/lib/services/site/pages";
import type { PageFormValues } from "@/schemas/page.schema";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const DEFAULT_SAMPLE_PAGES: Record<string, PageFormValues> = {
  "privacy-policy": {
    id: "sample-privacy-policy",
    title: "Privacy Policy",
    slug: "privacy-policy",
    is_manual_slug: true,
    status: "published",
    meta_title: "Privacy Policy | Apearix",
    meta_description:
      "Read the Apearix Privacy Policy to learn how we collect, process, and secure your personal information across our website, SaaS products, and engineering services.",
    published_at: "2026-01-01T00:00:00.000Z",
    content: ``,
  },
  "terms-and-conditions": {
    id: "sample-terms-and-conditions",
    title: "Terms and Conditions",
    slug: "terms-and-conditions",
    is_manual_slug: true,
    status: "published",
    meta_title: "Terms and Conditions | Apearix",
    meta_description:
      "Review the official Terms and Conditions for Apearix. Learn about our service agreements, software licensing, payments, and platform usage guidelines.",
    published_at: "2026-01-01T00:00:00.000Z",
    content: ``,
  },
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&amp;|&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const decodeHtmlEntities = (text: string) =>
  text
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();

export async function generateStaticParams() {
  try {
    const { items } = await fetchPublishedPages();
    const liveSlugs = items.map((p) => p.slug).filter(Boolean);
    const sampleSlugs = Object.keys(DEFAULT_SAMPLE_PAGES);
    const uniqueSlugs = Array.from(new Set([...liveSlugs, ...sampleSlugs]));
    return uniqueSlugs.map((slug) => ({ slug }));
  } catch {
    return Object.keys(DEFAULT_SAMPLE_PAGES).map((slug) => ({ slug }));
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).toLowerCase();
  const fetchedPage = await fetchPageBySlug(decodedSlug);
  const page = fetchedPage || DEFAULT_SAMPLE_PAGES[decodedSlug];

  if (!page || (page.status && page.status !== "published")) {
    return {
      title: "Page Not Found | Apearix",
      description: "The requested page could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = page.meta_title?.trim() || `${page.title} | Apearix`;
  const description =
    page.meta_description?.trim() ||
    `Official ${page.title} documentation and details by Apearix.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.apearix.com/${page.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.apearix.com/${page.slug}`,
      siteName: "Apearix",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: "@apearix",
      creator: "@apearix",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function DynamicCustomPage({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug).toLowerCase();

  const fetchedPage = await fetchPageBySlug(decodedSlug);
  const page = fetchedPage || DEFAULT_SAMPLE_PAGES[decodedSlug];

  if (!page || (page.status && page.status !== "published")) {
    notFound();
  }

  const formattedDate =
    page.updated_at || page.published_at
      ? new Date(page.updated_at || page.published_at!).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
      : null;

  const badge = decodedSlug.includes("privacy")
    ? "Legal Compliance"
    : decodedSlug.includes("term")
      ? "Legal Terms"
      : "Information";

  const subtitle = formattedDate
    ? `Last updated: ${formattedDate}. ${page.meta_description || "This document outlines official guidelines and policies."}`
    : page.meta_description || "Official documentation and information.";

  const jsonLdPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `https://www.apearix.com/${page.slug}#webpage`,
    name: page.title,
    url: `https://www.apearix.com/${page.slug}`,
    description: page.meta_description || page.title,
    publisher: {
      "@id": "https://www.apearix.com/#organization",
      name: "Apearix",
    },
    ...(page.published_at ? { datePublished: page.published_at } : {}),
    ...(page.updated_at ? { dateModified: page.updated_at } : {}),
  };

  const tocItems = page.content
    ? Array.from(page.content.matchAll(/<h3[^>]*>(.*?)<\/h3>/gi)).map((match) => {
      const rawText = decodeHtmlEntities(match[1]);
      return {
        id: slugify(rawText),
        text: rawText,
      };
    })
    : [];

  const processedContent = page.content
    ? page.content.replace(/<h3([^>]*)>(.*?)<\/h3>/gi, (_, attrs, inner) => {
      const plainText = decodeHtmlEntities(inner);
      const id = slugify(plainText);
      return `<h3${attrs} id="${id}" class="scroll-mt-28">${inner}</h3>`;
    })
    : "";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPage) }}
      />
      <main>
        <PageHeader
          badge={badge}
          title={page.title}
          subtitle={subtitle}
          breadcrumbs={[{ label: page.title, href: `/${page.slug}` }]}
        />

        <section className="overflow-x-clip border-b border-border bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
            <div className="grid grid-cols-1 items-start sm:gap-8 lg:grid-cols-12 lg:gap-12">
              {tocItems.length > 0 && (
                <aside className="lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
                  <div className="rounded-2xl border border-border bg-surface p-5">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-heading">
                        On This Page
                      </h2>
                      <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                        {tocItems.length}
                      </span>
                    </div>

                    <nav
                      aria-label="Table of contents"
                      className="mt-3 max-h-[calc(100vh-11rem)] overflow-y-auto pr-1"
                    >
                      <ul className="space-y-1 border-l border-border">
                        {tocItems.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="-ml-px block rounded-r-lg border-l-2 border-transparent py-1.5 pl-3.5 text-xs font-medium leading-snug text-body transition-colors duration-150 hover:border-primary hover:bg-primary-light/50 hover:text-primary"
                            >
                              {item.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </aside>
              )}
              <div
                className={
                  tocItems.length > 0
                    ? "lg:col-span-8 xl:col-span-9"
                    : "lg:col-span-12"
                }
              >
                <div
                  className="prose prose-slate max-w-none leading-relaxed text-body prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-heading prose-h1:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:text-2xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl prose-p:leading-relaxed prose-p:text-body prose-a:font-semibold prose-a:text-primary prose-a:underline hover:prose-a:opacity-80 prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6 prose-li:my-1.5 prose-code:rounded prose-code:bg-primary-light prose-code:px-1.5 prose-code:py-0.5 prose-code:text-xs prose-code:text-primary prose-strong:font-semibold prose-strong:text-heading"
                  dangerouslySetInnerHTML={{
                    __html: processedContent || "<p>No content available.</p>",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}