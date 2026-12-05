'use client';

import React, { useRef } from 'react';
import { SearchCheck, ArrowRight, Search, Gauge, Smartphone, Binary } from 'lucide-react';
import Link from 'next/link';
import { SectionHeader } from '../site/layout/SectionHeader';

const features = [
  {
    title: 'Technical SEO',
    metric: '100% Crawlable',
    desc: 'Crawlable, search-engine native structure, dynamic sitemaps, and robots governance.',
    icon: Search,
  },
  {
    title: 'Fast Performance',
    metric: '< 100ms TTI',
    desc: 'Lightweight payloads, optimized responsive images, and sub-second renders.',
    icon: Gauge,
  },
  {
    title: 'Mobile First',
    metric: 'Fluid Grid',
    desc: 'Fluid responsiveness across every device, desktop screen, and touch display.',
    icon: Smartphone,
  },
  {
    title: 'Structured Data',
    metric: 'JSON-LD Ready',
    desc: 'Machine-readable JSON-LD schemas optimized for modern search engines and AI assistants.',
    icon: Binary,
  },
] as const;

export function PerformanceSEO() {
  const sectionRef = useRef<HTMLElement>(null);

  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        sectionRef.current.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
        sectionRef.current.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
      }
      rafRef.current = null;
    });
  };
  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="group/section relative overflow-x-clip border-b border-white/10 bg-footer py-12 sm:py-16 lg:py-20 xl:py-24"
      style={{ '--mouse-x': '50%', '--mouse-y': '50%' } as React.CSSProperties}
    >
      {/* Base Dark Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px]"
      />

      {/* Cursor-Illuminated Purple Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(109,40,245,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(109,40,245,0.28)_1px,transparent_1px)] bg-[size:44px_44px] opacity-0 transition-opacity duration-500 group-hover/section:opacity-100"
        style={{
          maskImage: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), black 10%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), black 10%, transparent 80%)',
        }}
      />

      {/* Mouse Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/section:opacity-100"
        style={{
          background: 'radial-gradient(650px circle at var(--mouse-x) var(--mouse-y), rgba(109, 40, 245, 0.22), rgba(56, 189, 248, 0.06) 40%, transparent 75%)',
        }}
      />

      {/* Ambient Breathing Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-230 -translate-x-1/2 -translate-y-1/2 animate-pulse bg-[radial-gradient(closest-side,rgba(109,40,245,0.16),transparent)] [animation-duration:6s]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 shadow-xl shadow-black/15">
          {/* Subtle Top-Right Architectural Dot Matrix */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-56 w-56 bg-[radial-gradient(#DDD6FE_1.25px,transparent_1.25px)] bg-size-[14px_14px] mask-[radial-gradient(circle_at_top_right,#000_25%,transparent_75%)] opacity-80"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative */}
            <div className="lg:col-span-6">
              <SectionHeader
                badge="Engineered for Discoverability"
                badgeIcon={SearchCheck}
                title="Built to Be Found."
                titleHighlight="Built to Be Fast."
                subtitle="We build SEO and speed directly into the core of every product from day one, never as an afterthought."
              />

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-primary/20 transition-[transform,background-color,box-shadow] duration-200  hover:shadow-md hover:shadow-primary/30 active:translate-y-0 will-change-transform"
              >
                <span>Discuss your architecture</span>
                <ArrowRight className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1 will-change-transform" />
              </Link>
            </div>

            {/* Right Interactive 2x2 Feature Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 roles-font">
              {features.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/card relative rounded-2xl bg-background border border-border p-6 space-y-3 transition-[transform,border-color,box-shadow] duration-300 hover:border-border-accent hover:shadow-lg hover:shadow-primary/8 will-change-transform"
                  >
                    <div className="flex items-center justify-between gap-2"> 
                        <Icon className="w-5 h-5 text-primary group-hover/card:text-heading" />
                      <span className="rounded-full bg-surface-alt border border-border px-2.5 py-0.5 text-[11px] font-semibold text-muted transition-colors duration-300 group-hover/card:border-border-accent group-hover/card:bg-primary-light group-hover/card:text-primary">
                        {item.metric}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="display-font font-bold text-base text-heading transition-colors duration-200 group-hover/card:text-primary">
                        {item.title}
                      </h3>
                      <p className="text-xs text-body leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
