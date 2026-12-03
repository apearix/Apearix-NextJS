'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Layers3,
  PencilRuler,
  Rocket,
  Search,
  Sparkles,
  Users,
  Workflow,
  CheckCircle2,
  Blocks,
} from 'lucide-react';
import { GradientText } from './AboutPrimitives';

const workflowSteps = [
  {
    id: 'discover',
    label: 'Discover',
    icon: Search,
    duration: 'Step 01',
    detail: 'Understanding business goals, bottlenecks, and user needs before writing code.',
  },
  {
    id: 'design',
    label: 'Design',
    icon: PencilRuler,
    duration: 'Step 02',
    detail: 'Clean UI/UX wireframes and scalable system architecture built for clarity.',
  },
  {
    id: 'build',
    label: 'Build',
    icon: Code2,
    duration: 'Step 03',
    detail: 'Production-grade full-stack development with fast performance and clean APIs.',
  },
  {
    id: 'improve',
    label: 'Improve',
    icon: Rocket,
    duration: 'Step 04',
    detail: 'Launch, real-world testing, speed tuning, and continuous iteration as you scale.',
  },
] as const;

const pillars = [
  { icon: Code2, label: 'Engineering-led' },
  { icon: Workflow, label: 'Business-focused' },
  { icon: Sparkles, label: 'Future-ready' },
] as const;

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [activeStep, setActiveStep] = useState<number>(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (rafRef.current) return;
    const { clientX, clientY } = e;

    rafRef.current = requestAnimationFrame(() => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        sectionRef.current.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
        sectionRef.current.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
      }

      if (cardRef.current) {
        const cRect = cardRef.current.getBoundingClientRect();
        cardRef.current.style.setProperty('--card-x', `${clientX - cRect.left}px`);
        cardRef.current.style.setProperty('--card-y', `${clientY - cRect.top}px`);
      }

      rafRef.current = null;
    });
  };

  const currentWorkflow = workflowSteps[activeStep];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="group/hero relative w-full overflow-x-clip bg-background pt-28 pb-14 sm:pt-32 sm:pb-18 lg:pb-24"
      style={
        {
          '--mouse-x': '50%',
          '--mouse-y': '50%',
        } as React.CSSProperties
      }
    >
      {/* 1. Base Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(17,24,39,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,24,39,0.035)_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_85%_75%_at_50%_30%,#000_50%,transparent_100%)]"
      />

      {/* 2. Cursor-Illuminated Purple Grid (Desktop Interactive) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(109,40,245,0.20)_1px,transparent_1px),linear-gradient(to_bottom,rgba(109,40,245,0.20)_1px,transparent_1px)] bg-size-[28px_28px] opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100"
        style={{
          maskImage:
            'radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), #000 10%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), #000 10%, transparent 80%)',
        }}
      />

      {/* 3. Lightweight Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] bg-[radial-gradient(closest-side,rgba(109,40,245,0.10),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[420px] w-[420px] bg-[radial-gradient(closest-side,rgba(109,40,245,0.06),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Story, Identity & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            <span className="mb-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold tracking-wider uppercase text-heading shadow-2xs">
              <Blocks className="h-3.5 w-3.5" />
              <span>About Apearix</span>
            </span>

            {/* Headline */}
            <h1 className="max-w-3xl pb-1.5 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-heading sm:text-5xl md:text-6xl lg:text-[3.85rem]">
              We Build Technology That{' '}
              <span className="block">
                <GradientText>Moves Businesses Forward.</GradientText>
              </span>
            </h1>

            {/* Humanized Narrative */}
            <p className="mt-4 max-w-xl text-base leading-7 text-body sm:mt-5 sm:text-lg sm:leading-8">
              Apearix is a software engineering studio focused on building practical digital products, smart AI systems, and reliable SaaS platforms that help ambitious businesses grow.
            </p>

            {/* Responsive CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row">
              <Link
                href="/services"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(109,40,245,0.22)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_12px_28px_rgba(109,40,245,0.28)] active:translate-y-0 sm:w-auto"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <a
                href="#team"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-7 text-sm font-semibold text-heading transition-[border-color,color,background-color] duration-200 hover:border-border-accent hover:bg-surface hover:text-primary sm:w-auto"
              >
                <span>Meet Our Team</span>
                <Users className="h-4 w-4" />
              </a>
            </div>

            {/* Micro Value Props */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-xs font-semibold text-muted sm:text-sm w-full max-w-xl">
              {pillars.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-light text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-heading/85">{label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Engineering System Card */}
          <div
            ref={cardRef}
            className="group/card relative mx-auto w-full max-w-lg lg:col-span-5 rounded-3xl border border-border bg-white p-5 sm:p-7 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-border-accent"
            style={
              {
                '--card-x': '50%',
                '--card-y': '50%',
              } as React.CSSProperties
            }
          >
            {/* Subtle Card Cursor Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
              style={{
                background:
                  'radial-gradient(320px circle at var(--card-x) var(--card-y), rgba(109, 40, 245, 0.06), transparent 70%)',
              }}
            />

            {/* Card Header */}
            <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white shadow-xs">
                  <Sparkles className="h-4 w-4" />
                </span>

                <div>
                  <span className="block text-sm font-bold text-heading">
                    Apearix Engineering
                  </span>
                  <span className="block text-[11px] font-medium text-muted">
                    Product &amp; AI Studio
                  </span>
                </div>
              </div>

              <span className="rounded-full border border-border-accent bg-primary-light px-3 py-1 text-[11px] font-semibold text-primary">
                Built for what&apos;s next
              </span>
            </div>

            {/* Core Capabilities Grid */}
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
              <div className="group/box rounded-2xl border border-border-accent/60 bg-primary-light/50 p-4 transition-colors duration-200 hover:border-primary/40 hover:bg-primary-light">
                <div className="flex items-center justify-between">
                  <Layers3 className="h-5 w-5 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary/80">
                    Core
                  </span>
                </div>
                <div className="mt-4 text-sm font-bold text-heading">
                  Web apps &amp; SaaS
                </div>
                <p className="mt-1 text-xs leading-5 text-body">
                  Reliable products shaped around real business workflows.
                </p>
              </div>

              <div className="group/box rounded-2xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-accent hover:bg-surface-alt">
                <div className="flex items-center justify-between">
                  <BrainCircuit className="h-5 w-5 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                    Smart
                  </span>
                </div>
                <div className="mt-4 text-sm font-bold text-heading">
                  AI &amp; automation
                </div>
                <p className="mt-1 text-xs leading-5 text-body">
                  Intelligent systems that simplify repetitive daily work.
                </p>
              </div>
            </div>

            {/* Interactive Clickable Workflow Box */}
            <div className="relative rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-heading">
                  From idea to impact
                </span>
                <span className="text-[11px] font-semibold text-primary">
                  {currentWorkflow.duration}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2">
                {workflowSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                      aria-pressed={isActive}
                      className={`relative cursor-pointer rounded-xl border px-1.5 py-2.5 text-center transition-all duration-200 ${isActive
                          ? 'border-primary bg-primary text-white shadow-sm shadow-primary/20 -translate-y-0.5'
                          : 'border-border bg-white text-muted hover:border-border-accent hover:text-primary'
                        }`}
                    >
                      <Icon
                        className={`mx-auto h-4 w-4 transition-colors ${isActive ? 'text-white' : 'text-primary'
                          }`}
                      />
                      <span
                        className={`mt-1.5 block text-[11px] font-semibold ${isActive ? 'text-white' : 'text-heading/80'
                          }`}
                      >
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Selected Step Description */}
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-border/80 bg-white px-3 py-2.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-body">
                  {currentWorkflow.detail}
                </p>
              </div>
            </div>

            {/* Dark Contrast Proof Bar */}
            <div className="relative mt-4 grid grid-cols-2 divide-x divide-white/15 rounded-2xl bg-footer px-3 py-3.5 text-center text-white">
              
              <div>
                <div className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  15+
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                  Projects
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  8+
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-purple-200">
                  Capabilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}