'use client';

import { Cpu } from 'lucide-react';
import { SectionHeader } from '@/components/site/layout/SectionHeader';
import { ProductCard, type ProductItem } from '@/components/site/cards/ProductCard';

const products: ProductItem[] = [
  {
    title: 'SmartTabs',
    category: 'Browser Workspace OS',
    tagline: 'Browser Workspace Operating System',
    description:
      'A revolutionary workspace operating system for Chrome that transforms chaotic browsing into structured, lightning-fast productivity spaces.',
    status: 'Live on Web Store',
    statusType: 'active',
    technologies: ['Chrome Extension', 'Manifest V3', 'React', 'Zustand'],
    href: '#smarttabs',
    ctaLabel: 'Explore SmartTabs Workspace',
    featured: true,
    image: '/products/smarttabs.png',
    imageAlt: 'SmartTabs Chrome Extension Workspace UI',
  },
  {
    title: 'ApxBill',
    category: 'Billing & Invoicing',
    tagline: 'Simple, powerful billing and invoicing for modern businesses.',
    description:
      'Automate recurring subscriptions, generate clean PDF invoices, and track revenue health with an uncompromising user interface.',
    status: 'Early Access',
    statusType: 'building',
    technologies: ['Next.js 14', 'Stripe API', 'Tailwind', 'PostgreSQL'],
    href: '#apxbill',
    ctaLabel: 'Explore ApxBill Platform',
    featured: false,
    image: '/images/products/apxbill.png',
    imageAlt: 'ApxBill Billing and Invoicing Dashboard',
  },
  {
    title: 'Apearix Labs',
    category: 'Experimental Tech',
    tagline: 'Next-gen AI modules and developer utilities.',
    description:
      'An incubation ground for experimental SaaS products, AI workflows, and developer tools built to push the limits of modern software.',
    status: 'In Development',
    statusType: 'soon',
    technologies: ['AI Agents', 'OpenAI', 'Python', 'TypeScript'],
    href: '#apearix-labs',
    ctaLabel: 'Explore Apearix Labs',
    featured: false,
    image: '/images/products/apearix-labs.png',
    imageAlt: 'Apearix Labs AI Sandbox Interface',
  },
];

export function CaseStudies() {
  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-150 w-225 -translate-x-1/2 rounded-full bg-[#6D28F5]/5 blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#E5E7EB 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        <SectionHeader
          badge="Featured Products"
          badgeIcon={Cpu}
          title="Software Built "
          titleHighlight="Inside Apearix Labs."
          subtitle="As a key Apearix differentiator, we don't just build client software we incubate high-performance proprietary tools designed to redefine digital workflows."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.title} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}