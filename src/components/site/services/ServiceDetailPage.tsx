import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Circle,
  Cloud,
  Code2,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ServiceOffering } from "@/app/(site)/services/data";
import { PageHeader } from "@/components/site/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";

const iconMap: Record<ServiceOffering["iconName"], LucideIcon> = {
  Sparkles,
  Cloud,
  Smartphone,
  Layers,
  Palette,
  Code2,
};

export function ServiceDetailPage({ service }: { service: ServiceOffering }) {
  const Icon = iconMap[service.iconName] ?? Layers;
  const subCapabilities = Array.isArray(service.subCapabilities)
    ? service.subCapabilities
    : [];
  const deliverables = Array.isArray(service.deliverables)
    ? service.deliverables
    : [];
  const processSteps = Array.isArray(service.process) ? service.process : [];
  const techStack = Array.isArray(service.techStack) ? service.techStack : [];
  const faqs = Array.isArray(service.faqs) ? service.faqs : [];

  return (
    <main className="w-full bg-background selection:bg-primary-light selection:text-primary">
      {/* Unified Site PageHeader */}
      <PageHeader
        badge={service.badge || "Engineering Service"}
        title={service.title}
        subtitle={service.tagline || service.shortDescription}
        cta={{ label: "Start a Project", href: "/contact?type=project" }}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />

      {/* Overview & Outcome Highlight */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 2xl:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Service Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-heading tracking-tight">
                Engineered for Production Reliability
              </h2>
              {service.shortDescription && (
                <p className="text-base sm:text-lg text-body leading-relaxed">
                  {service.shortDescription}
                </p>
              )}
              {service.fullOverview &&
                service.fullOverview !== service.shortDescription && (
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {service.fullOverview}
                  </p>
                )}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white border border-border p-6 shadow-sm space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary-light border border-border-accent flex items-center justify-center text-primary shrink-0">
                    <Icon className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-heading truncate">
                      {service.title}
                    </p>
                    <p className="text-xs text-muted truncate">
                      {service.badge || "Apearix Engineering"}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-xl bg-surface-alt border border-border flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    <Zap className="w-4 h-4 shrink-0" />
                    <span>{service.metrics?.stat || "Production Ready"}</span>
                  </div>
                  <span className="text-xs font-medium text-muted text-right">
                    {service.metrics?.label || "Delivery Standard"}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/contact?type=project"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-surface hover:bg-surface-alt border border-border text-heading text-xs font-semibold transition-colors"
                  >
                    <span>View All Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Capabilities Grid */}
      {subCapabilities.length > 0 && (
        <section className="py-14 sm:py-20 bg-background" id="capabilities">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 2xl:px-0">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Core Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-heading mt-2 tracking-tight">
                What We Build &amp; Deliver
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subCapabilities.map((item, index) => (
                <article
                  key={`${item.title}-${index}`}
                  className="rounded-2xl bg-surface border border-border hover:border-border-accent hover:shadow-xl hover:shadow-glow/40 transition-all duration-300 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light border border-border-accent text-xs font-bold font-mono text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-body leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables & Tech Stack */}
      {(deliverables.length > 0 || techStack.length > 0) && (
        <section className="py-14 sm:py-20 bg-surface border-y border-border">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 2xl:px-0 space-y-12">
            {deliverables.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Scope &amp; Deliverables
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-heading mt-2 tracking-tight">
                    Included in Every Engagement
                  </h2>
                  <p className="text-sm text-body mt-2 leading-relaxed">
                    Clean code standards, typed APIs, and production-ready
                    implementation from sprint one to launch.
                  </p>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deliverables.map((item, idx) => (
                    <div
                      key={`${item}-${idx}`}
                      className="flex items-start gap-2.5 rounded-xl bg-white border border-border p-4 text-sm text-body"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {techStack.length > 0 && (
              <div className="pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Technology Stack
                  </span>
                  <h3 className="text-xl font-bold text-heading mt-1">
                    Proven Tools &amp; Frameworks
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 max-w-2xl">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-heading"
                    >
                      <Circle className="h-2 w-2 fill-primary text-primary" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Delivery Process */}
      {processSteps.length > 0 && (
        <section className="py-14 sm:py-20 bg-background" id="approach">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 2xl:px-0">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Our Delivery Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-heading mt-2 tracking-tight">
                How We Take It to Production
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {processSteps.map((item, idx) => (
                <article
                  key={`${item.step}-${idx}`}
                  className="p-6 rounded-xl bg-surface border border-border hover:border-border-accent transition-all duration-200"
                >
                  <span className="text-2xl font-black text-primary/40 block mb-3 font-mono">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-body leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-14 sm:py-20 bg-surface border-t border-border">
          <div className="container max-w-3xl mx-auto px-4 sm:px-6 2xl:px-0">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-heading mt-2 tracking-tight">
                Common Questions
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <details
                  key={`${faq.question}-${idx}`}
                  className="group rounded-xl border border-border bg-white px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-heading [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-4 w-4 shrink-0 text-primary transition group-open:rotate-180" />
                  </summary>
                  <p className="pt-3 text-sm leading-relaxed text-body">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </main>
  );
}
