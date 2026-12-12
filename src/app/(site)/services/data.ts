export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceOffering {
  id: string;
  slug:
  | "ai-automation"
  | "cloud-devops"
  | "mobile-app-development"
  | "saas-development"
  | "ui-ux-design"
  | "web-development";
  title: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  fullOverview: string;
  iconName: "Sparkles" | "Cloud" | "Smartphone" | "Layers" | "Palette" | "Code2";
  featured?: boolean;
  order: number;
  metrics: {
    stat: string;
    label: string;
  };
  deliverables: string[];
  subCapabilities: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceOffering[] = [
  {
    id: "srv-web-development",
    slug: "web-development",
    title: "High-Converting Website",
    badge: "Fast Launch • 7–10 Days",
    tagline:
      "Fast, mobile-first business websites, landing pages, and online stores built to turn visitors into enquiries.",
    shortDescription:
      "Launch a modern, lead-focused website without agency delays. We build high-speed Next.js websites, service landing pages, and D2C storefronts with direct WhatsApp and CRM lead capture.",
    fullOverview:
      "Most business websites look fine on a laptop but lose customers on mobile due to slow loading and confusing layouts. Apearix builds clean, conversion-focused websites using Next.js, Tailwind CSS, and technical SEO foundations—giving clinics, local brands, D2C stores, and service businesses a reliable online presence that generates daily leads.",
    iconName: "Code2",
    featured: true,
    order: 1,
    metrics: {
      stat: "7–10 Days",
      label: "Typical Launch Turnaround",
    },
    deliverables: [
      "Conversion-Focused Business Website or Campaign Landing Page",
      "Direct WhatsApp Booking, Enquiry Forms & CRM Lead Routing",
      "Mobile-First Responsive UI with Sub-Second Page Speed",
      "Technical On-Page SEO, JSON-LD Schema & Google Indexing Setup",
      "Easy Admin Content Updates & Razorpay/UPI Checkout Ready",
    ],
    subCapabilities: [
      {
        title: "Lead-First Landing Pages",
        description:
          "Structured layouts with clear call-to-actions, trust signals, and instant WhatsApp/form capture designed to maximize ad and organic ROI.",
      },
      {
        title: "D2C & Catalog Storefronts",
        description:
          "Lightweight product catalogs, variant selectors, and smooth mobile checkout flows built for growing Indian and global brands.",
      },
      {
        title: "Technical SEO & Speed Optimization",
        description:
          "Clean semantic markup, compressed next-gen assets, and fast Core Web Vitals so your site ranks higher and loads cleanly on 4G/5G.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO / JSON-LD", "Vercel"],
    process: [
      {
        step: "01",
        title: "Page Structure & Copy Wireframe",
        description:
          "Mapping your core offer, target audience objections, and high-converting section flow within 24 hours.",
      },
      {
        step: "02",
        title: "Responsive Build & Lead Integrations",
        description:
          "Developing crisp desktop and mobile screens with WhatsApp actions, enquiry forms, and analytics tracking.",
      },
      {
        step: "03",
        title: "Speed Audit & Live Domain Launch",
        description:
          "Testing across Android/iOS viewports, configuring SSL and SEO metadata, and launching on your live domain.",
      },
    ],
    faqs: [
      {
        question: "How quickly can a business website or landing page go live?",
        answer:
          "Focused landing pages typically launch in 3 to 5 days, while complete multi-page business websites go live within 7 to 10 days.",
      },
      {
        question: "Can leads go directly to my WhatsApp or email?",
        answer:
          "Yes. We configure instant WhatsApp booking flows, email notifications, and Google Sheets or CRM webhooks out of the box.",
      },
    ],
  },
  {
    id: "srv-ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX & Product Design Systems",
    badge: "Design & Redesign",
    tagline:
      "Clean interfaces, interactive Figma prototypes, and reusable Tailwind design systems that elevate user trust.",
    shortDescription:
      "Upgrade outdated screens or validate your product before coding. We design intuitive user flows, clickable Figma prototypes, and scalable React/Tailwind component libraries.",
    fullOverview:
      "First impressions decide whether a user stays or bounces. Apearix pairs clean visual hierarchy with practical usability—redesigning cluttered websites, crafting mobile app interfaces, and building tokenized Figma-to-Tailwind design systems so your engineering team ships faster with consistent quality.",
    iconName: "Palette",
    featured: false,
    order: 2,
    metrics: {
      stat: "WCAG 2.1",
      label: "AA Contrast & Usability Standards",
    },
    deliverables: [
      "Website & Mobile App UI/UX Redesigns",
      "Clickable High-Fidelity Figma Prototypes & User Flows",
      "Tokenized Design Systems (Light & Dark Mode Ready)",
      "Production-Ready Tailwind CSS & React UI Components",
      "Conversion & Checkout Friction Audits",
    ],
    subCapabilities: [
      {
        title: "Website & App Makeovers",
        description:
          "Modernizing dated interfaces into crisp, trustworthy layouts modeled after top global software products.",
      },
      {
        title: "Interactive MVP Prototypes",
        description:
          "Clickable Figma flows you can test with real customers or pitch to investors before committing to full engineering.",
      },
      {
        title: "Figma-to-Code Design Tokens",
        description:
          "Synchronized typography scales, spacing rules, and color variables mapped directly to Tailwind CSS tokens.",
      },
    ],
    techStack: ["Figma", "Tailwind CSS", "Framer Motion", "Radix UI", "Design Tokens"],
    process: [
      {
        step: "01",
        title: "UX Audit & User Flow Mapping",
        description:
          "Identifying navigation bottlenecks, clarifying screen hierarchy, and wireframing key user journeys.",
      },
      {
        step: "02",
        title: "Visual Design & Component System",
        description:
          "Crafting high-contrast layouts, responsive breakpoints, and reusable UI states in Figma.",
      },
      {
        step: "03",
        title: "Interactive Prototype & Dev Handoff",
        description:
          "Delivering organized Figma libraries alongside clean, copy-ready Tailwind/React components.",
      },
    ],
    faqs: [
      {
        question: "Can I hire Apearix only for UI/UX design before development?",
        answer:
          "Yes. Many founders start with a 1-week UI/UX sprint to finalize screens and prototypes before moving into development.",
      },
      {
        question: "Will I receive full ownership of the Figma source files?",
        answer:
          "Yes, you receive complete access to organized Figma files, design tokens, and exported assets upon completion.",
      },
    ],
  },
  {
    id: "srv-ai-automation",
    slug: "ai-automation",
    title: "AI & Workflow Automation",
    badge: "AI Agents & Bots",
    tagline:
      "Automate repetitive customer replies, lead qualification, document processing, and daily operations.",
    shortDescription:
      "Cut manual busywork with practical AI systems. We build WhatsApp and web AI assistants, automated CRM follow-ups, PDF/invoice extractors, and custom LLM workflows.",
    fullOverview:
      "You do not need a massive enterprise budget to benefit from AI. Apearix builds focused, ROI-driven automations that handle repetitive tasks around the clock—from qualifying incoming WhatsApp leads and answering product FAQs from your documents to syncing orders, invoices, and reports automatically.",
    iconName: "Sparkles",
    featured: true,
    order: 3,
    metrics: {
      stat: "85%+",
      label: "Manual Effort Reduction",
    },
    deliverables: [
      "WhatsApp & Website AI Lead Qualification Assistants",
      "Custom Knowledge-Base Chatbots (Trained on Your PDFs & Docs)",
      "Automated CRM, Google Sheets & Email Follow-Up Pipelines",
      "OCR Invoice, Receipt & Document Data Extraction",
      "Guardrailed LLM API & Webhook Integrations",
    ],
    subCapabilities: [
      {
        title: "24/7 WhatsApp & Web AI Agents",
        description:
          "Instant, natural responses to customer enquiries, appointment booking, and catalog questions synced to your CRM.",
      },
      {
        title: "Document & Knowledge Search (RAG)",
        description:
          "Connect company SOPs, price lists, and PDFs so teams or customers get accurate, source-backed answers in seconds.",
      },
      {
        title: "No-Leakage Operations Sync",
        description:
          "Automated triggers connecting forms, payment gateways, sheets, and internal notifications without manual copy-pasting.",
      },
    ],
    techStack: ["OpenAI / Claude APIs", "Python", "FastAPI", "Node.js", "pgvector", "WhatsApp Cloud API"],
    process: [
      {
        step: "01",
        title: "Bottleneck & Workflow Audit",
        description:
          "Pinpointing repetitive manual tasks, lead drop-off points, and data sources ready for automation.",
      },
      {
        step: "02",
        title: "Agent & Pipeline Build",
        description:
          "Connecting LLM prompts, knowledge retrieval, and webhook triggers with strict output guardrails.",
      },
      {
        step: "03",
        title: "Live Testing & Handover",
        description:
          "Validating edge cases, setting usage caps, and deploying with a simple monitoring dashboard.",
      },
    ],
    faqs: [
      {
        question: "Can you automate WhatsApp enquiries and follow-ups for my business?",
        answer:
          "Yes. We build official WhatsApp API workflows that greet leads, answer common questions, qualify requirements, and notify your team.",
      },
      {
        question: "Is my business data kept private when using AI workflows?",
        answer:
          "Yes. We use zero-data-retention API configurations and isolated databases so your documents and customer logs stay private.",
      },
    ],
  },
  {
    id: "srv-mobile-app-dev",
    slug: "mobile-app-development",
    title: "Mobile App (Flutter / Android)",
    badge: "iOS & Android",
    tagline:
      "Smooth 60fps cross-platform Flutter and native Android apps built for daily reliability.",
    shortDescription:
      "Launch on both Android and iOS from a single clean codebase. We build customer apps, booking platforms, field-ops tools, and native Android apps with offline sync and GPS tracking.",
    fullOverview:
      "Apearix engineers fast, battery-friendly mobile apps tailored for real-world network conditions. Using Flutter and native Android Kotlin, we build responsive interfaces with offline local storage, push notifications, UPI/payment SDKs, GPS/maps integration, and complete Play Store and App Store publishing support.",
    iconName: "Smartphone",
    featured: false,
    order: 4,
    metrics: {
      stat: "60 FPS",
      label: "Fluid Native Frame Delivery",
    },
    deliverables: [
      "Cross-Platform Android & iOS Apps from One Flutter Codebase",
      "Native Android (Kotlin) Apps for Hardware & Background Services",
      "Offline-First Local Storage & Auto Cloud Synchronization",
      "Google Maps, Live GPS Tracking & Push Notification Engines",
      "Google Play Console & Apple App Store Release Handling",
    ],
    subCapabilities: [
      {
        title: "Unified Flutter Development",
        description:
          "Ship simultaneously on Android and iOS without paying twice for separate engineering teams.",
      },
      {
        title: "Offline-First & Low-Network Resilience",
        description:
          "Local SQLite/Isar caching lets users keep working seamlessly even in weak mobile coverage areas.",
      },
      {
        title: "Payments, Maps & Native Bridges",
        description:
          "Smooth integration with Razorpay/UPI, OTP login, camera/QR scanners, and location services.",
      },
    ],
    techStack: ["Flutter", "Dart", "Android Kotlin", "Firebase", "SQLite", "REST APIs"],
    process: [
      {
        step: "01",
        title: "App Flow & Screen Blueprint",
        description:
          "Finalizing user roles, screen navigation, API contracts, and offline data sync requirements.",
      },
      {
        step: "02",
        title: "Weekly APK Builds & Feature Sprints",
        description:
          "Delivering testable Android builds every week so you can track progress directly on your phone.",
      },
      {
        step: "03",
        title: "QA Testing & Store Publishing",
        description:
          "Testing across real Android/iOS devices, configuring store listings, and handling release approvals.",
      },
    ],
    faqs: [
      {
        question: "Should I choose Flutter or Native Android for my app?",
        answer:
          "For most consumer and business apps targeting both Android and iOS, Flutter saves roughly 40% in build time while delivering native speed. For specialized background/GPS utilities, we also build pure Android Kotlin.",
      },
      {
        question: "Will you help upload the app to the Google Play Store?",
        answer:
          "Yes, we handle signed AAB/IPA builds, privacy declarations, store screenshots, and review submission.",
      },
    ],
  },
  {
    id: "srv-saas-development",
    slug: "saas-development",
    title: "Custom SaaS / Web Platform",
    badge: "SaaS & Portals",
    tagline:
      "Multi-tenant SaaS products, custom ERP portals, and role-based web platforms built to scale.",
    shortDescription:
      "Turn your product idea or internal operations into a scalable web platform. We architect multi-tenant SaaS MVPs, admin dashboards, subscription billing, and custom business ERPs.",
    fullOverview:
      "When off-the-shelf tools hold your business back—or when you are launching a software product—Apearix builds the complete full-stack foundation. Using Next.js, NestJS, and PostgreSQL, we engineer secure authentication, team workspaces, Razorpay/Stripe subscriptions, and real-time analytics dashboards ready for growth.",
    iconName: "Layers",
    featured: true,
    order: 5,
    metrics: {
      stat: "4x Faster",
      label: "MVP-to-Production Delivery",
    },
    deliverables: [
      "Full-Stack SaaS MVP & Multi-Tenant Cloud Architecture",
      "Custom Business ERPs, Inventory & Operations Portals",
      "Recurring Subscription Billing (Razorpay / Stripe Integration)",
      "Role-Based Access Control (Admin, Staff & Client Portals)",
      "Real-Time Reporting Dashboards & REST/Webhook APIs",
    ],
    subCapabilities: [
      {
        title: "Rapid SaaS MVP Launch",
        description:
          "Go from validated concept to paying users in 4–6 weeks with clean, modular code you can scale easily.",
      },
      {
        title: "Custom Business Portals & ERPs",
        description:
          "Replace messy Excel sheets with tailored order, billing, QC, and partner management dashboards.",
      },
      {
        title: "Subscriptions & Access Security",
        description:
          "Automated plan upgrades, invoice generation, OTP/SSO login, and strict tenant data isolation.",
      },
    ],
    techStack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Tailwind CSS", "Razorpay / Stripe"],
    process: [
      {
        step: "01",
        title: "Database Schema & Scope Lock",
        description:
          "Defining user roles, data models, billing plans, and core MVP features to avoid scope creep.",
      },
      {
        step: "02",
        title: "Full-Stack Sprint Execution",
        description:
          "Building type-safe APIs, responsive dashboards, payment webhooks, and automated role permissions.",
      },
      {
        step: "03",
        title: "Security Hardening & Cloud Launch",
        description:
          "Configuring automated backups, rate limiting, SSL, and production monitoring for reliable uptime.",
      },
    ],
    faqs: [
      {
        question: "Can we start with a lean MVP and add features later?",
        answer:
          "Yes. We structure the database and API modules cleanly so you can launch core features fast and expand without rewriting.",
      },
      {
        question: "Do we get complete ownership of the source code?",
        answer:
          "Yes, 100% of the repository, database schemas, and deployment documentation belong to you upon handover.",
      },
    ],
  },
];

export const SERVICE_HIGHLIGHT_METRICS = [
  { value: "99.9%", label: "Uptime & Production Reliability" },
  { value: "85%+", label: "Workflow Automation Gains" },
  { value: "Sub-100ms", label: "Core API Response Times" },
  { value: "Clean-Code", label: "Type-Safe Architecture" },
];