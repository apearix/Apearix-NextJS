import { Metadata } from "next";
import { PageHeader } from "@/components/site/layout/PageHeader";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Start Your Software Project",
  description: "Get in touch with Apearix to discuss your web application, SaaS platform, AI automation, or mobile app project. Book an engineering consultation.",
  keywords: [
    "Contact Apearix",
    "Hire Software Developers",
    "Software Engineering Consultation",
    "AI Agency Contact",
    "SaaS Development Inquiry"
  ],
  alternates: {
    canonical: "https://www.apearix.com/company/contact",
  },
  openGraph: {
    title: "Contact Apearix | Software Engineering & AI Consultation",
    description: "Get in touch with Apearix to discuss your software project or book a consultation.",
    url: "https://www.apearix.com/company/contact",
    siteName: "Apearix",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Apearix | Software Engineering Consultation",
    description: "Get in touch with Apearix to discuss your software project or book a consultation.",
    site: "@apearix",
    creator: "@apearix",
  },
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.apearix.com/company/contact/#webpage",
  "name": "Contact Apearix",
  "url": "https://www.apearix.com/company/contact",
  "description": "Contact Apearix software engineering team for project inquiries, technical audits, and consultations.",
  "mainEntity": {
    "@type": "ContactPoint",
    "email": "contact@apearix.com",
    "telephone": "+917241131839",
    "contactType": "customer service",
    "availableLanguage": ["English"],
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  }
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      <main>
        <PageHeader
          badge="Get In Touch"
          title="Let's build software that lasts."
          subtitle="Whether you are starting with a new idea or scaling an existing product, our engineering team is ready to collaborate."
          breadcrumbs={[{ label: "Company", href: "/company/about" }, { label: "Contact", href: "/company/contact" }]}
        />
        <ContactSection /> 
      </main>
    </>
  );
}
