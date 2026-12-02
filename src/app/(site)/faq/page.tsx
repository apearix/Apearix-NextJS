import { Metadata } from "next";
import { PageHeader } from "@/components/site/layout/PageHeader"; 
import ApxFAQSection from "@/components/sections/ApxFAQSection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | Software Engineering & Pricing",
  description: "Find answers to common questions about Apearix software development services, project timelines, 100% IP code ownership, maintenance support, and pricing models.",
  keywords: [
    "Apearix FAQ",
    "Software Development Pricing",
    "Code Ownership IP",
    "SaaS MVP Timeline",
    "Software Maintenance Support"
  ],
  alternates: {
    canonical: "https://www.apearix.com/resources/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions (FAQ) | Apearix",
    description: "Everything you need to know about partnering with Apearix, our development process, code ownership, and pricing.",
    url: "https://www.apearix.com/resources/faq",
    siteName: "Apearix",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions (FAQ) | Apearix",
    description: "Everything you need to know about partnering with Apearix, our development process, code ownership, and pricing.",
    site: "@apearix",
    creator: "@apearix",
  },
}; 

// const jsonLdFaq = {
//   "@context": "https://schema.org",
//   "@type": "FAQPage",
//   "@id": "https://www.apearix.com/resources/faq/#webpage",
//   "name": "Apearix Frequently Asked Questions",
//   "url": "https://www.apearix.com/resources/faq",
//   "mainEntity": faqs.map((f) => ({
//     "@type": "Question",
//     "name": f.q,
//     "acceptedAnswer": {
//       "@type": "Answer",
//       "text": f.a
//     }
//   }))
// };

export default function FAQPage() {
  return (
    <>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      /> */}
      <main>
        <PageHeader
          badge="Help & Answers"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about partnering with Apearix, our development process, code ownership, and pricing."
          breadcrumbs={[{ label: "Resources", href: "/resources/faq" }, { label: "FAQ", href: "/resources/faq" }]}
        />

        <section className="py-20 md:py-28 bg-white border-b border-border">
          <div className="container max-w-7xl mx-auto px-6"> 
            <ApxFAQSection />
          </div>
        </section>

        {/* <CTASection title="Have a question not answered here?" subtitle="Contact our engineering team directly and we will answer all your technical questions." ctaText="Contact Us" /> */}
      </main>
    </>
  );
}
