'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Compass,
  Layers3,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const studioPillars = [
  {
    word: 'Purpose',
    tag: '01',
    desc: 'Solving real operational bottlenecks.',
  },
  {
    word: 'Clarity',
    tag: '02',
    desc: 'Clean architecture and transparent roadmaps.',
  },
  {
    word: 'Build',
    tag: '03',
    desc: 'Fast, reliable full-stack engineering.',
  },
  {
    word: 'Trust',
    tag: '04',
    desc: 'Long-term product ownership after launch.',
  },
] as const;

const principles = [
  {
    title: 'Problem-First Thinking',
    desc: 'We map workflows before writing code.',
    icon: Compass,
  },
  {
    title: 'Clean Architecture',
    desc: 'Fast, maintainable systems built to grow.',
    icon: Code2,
  },
  {
    title: 'Built for Scale',
    desc: 'Reliable web apps, SaaS, and AI tools.',
    icon: Layers3,
  },
  {
    title: 'Post-Launch Care',
    desc: 'Ongoing updates, fixes, and support.',
    icon: ShieldCheck,
  },
] as const;

export function AboutProof() {
  const mediaCardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Auto-cycle active pillar & synced principle highlight
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % studioPillars.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Zero-rerender pointer spotlight & subtle 3D tilt
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (rafRef.current) return;
    const { clientX, clientY } = e;

    rafRef.current = requestAnimationFrame(() => {
      const el = mediaCardRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const rotateY = (x / rect.width - 0.5) * 4;
        const rotateX = (0.5 - y / rect.height) * 4;

        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.style.setProperty(
          '--tilt',
          `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
        );
      }
      rafRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    setIsPaused(false);
    const el = mediaCardRef.current;
    if (el) {
      el.style.setProperty('--tilt', 'perspective(1000px) rotateX(0deg) rotateY(0deg)');
    }
  };

  const activePillar = studioPillars[activeIndex];

  return (
    <section className="relative overflow-x-clip border-y border-border bg-surface-alt py-14 sm:py-20 lg:py-24">
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[840px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(109,40,245,0.08),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        {/* Equal-height two-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Full-Height Animated SVG + Studio DNA Visual */}
          <div className="lg:col-span-6 flex">
            <div
              ref={mediaCardRef}
              onPointerEnter={() => setIsPaused(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={
                {
                  '--mx': '50%',
                  '--my': '50%',
                  '--tilt': 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                  transform: 'var(--tilt)',
                } as React.CSSProperties
              }
              className="group/media relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-footer p-6 sm:p-8 shadow-[0_28px_70px_-18px_rgba(15,23,42,0.45)] transition-transform duration-300 ease-out will-change-transform"
            >
              {/* Background Image */}
              <Image
                src="/image/about/team-collab.jpg"
                alt="Apearix engineering studio"
                fill
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-30 transition-transform duration-700 ease-out group-hover/media:scale-105"
              />

              {/* Gradient Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-footer/95 via-footer/80 to-primary/45"
              />

              {/* Pointer Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/media:opacity-100"
                style={{
                  background:
                    'radial-gradient(360px circle at var(--mx) var(--my), rgba(109, 40, 245, 0.35), transparent 70%)',
                }}
              />

              {/* Top Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-purple-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
                  </span>
                  <span>Studio DNA</span>
                </div>

                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90">
                  {activePillar.tag} / 04
                </span>
              </div>

              {/* Center Interactive Animated SVG System Diagram */}
              <div className="relative z-10 my-6 flex flex-col items-center justify-center py-2">
                <div className="relative flex h-44 w-44 sm:h-48 sm:w-48 items-center justify-center">
                  {/* Rotating Architectural SVG Rings */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 220"
                    fill="none"
                    className="absolute inset-0 h-full w-full animate-spin [animation-duration:28s]"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r="102"
                      stroke="rgba(221, 214, 254, 0.22)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="76"
                      stroke="rgba(109, 40, 245, 0.55)"
                      strokeWidth="1.5"
                      strokeDasharray="24 12"
                    />
                    {/* Orbiting Accent Nodes */}
                    <circle cx="110" cy="8" r="4" fill="#A78BFA" />
                    <circle cx="110" cy="212" r="3.5" fill="#6D28F5" />
                    <circle cx="34" cy="110" r="3.5" fill="#DDD6FE" />
                  </svg>

                  {/* Counter-Rotating Inner Pulse Ring */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 220"
                    fill="none"
                    className="absolute inset-0 h-full w-full animate-spin [animation-direction:reverse] [animation-duration:18s]"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r="52"
                      stroke="rgba(255, 255, 255, 0.16)"
                      strokeWidth="1"
                      strokeDasharray="2 5"
                    />
                  </svg>

                  {/* Center Kinetic Word */}
                  <div className="relative text-center">
                    <div
                      key={activePillar.word}
                      className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
                    >
                      {activePillar.word}
                      <span className="text-primary">.</span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-center text-sm font-medium text-purple-100/90 max-w-xs">
                  {activePillar.desc}
                </p>
              </div>

              {/* Bottom Interactive Controls + Footer Line */}
              <div className="relative z-10 space-y-5">
                <div className="grid grid-cols-4 gap-2">
                  {studioPillars.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.word}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`cursor-pointer rounded-xl border py-2 text-center text-xs font-semibold transition-all duration-200 ${
                          isActive
                            ? 'border-primary bg-primary text-white shadow-md shadow-primary/30'
                            : 'border-white/15 bg-white/5 text-white/75 hover:border-white/30 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.word}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  <span>Apearix / Engineering</span>
                  <span>Built for what&apos;s next</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Crisp Narrative + Synced 2x2 Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-accent bg-primary-light px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Apearix at a Glance</span>
              </div>

              <h2 className="text-balance text-3xl font-bold leading-[1.14] tracking-tight text-heading sm:text-4xl lg:text-[2.6rem]">
                Engineering, clarity, and digital craft in one team.
              </h2>

              <p className="mt-3.5 text-base leading-relaxed text-body">
                From early product planning to post-launch growth, we build reliable software shaped around real business goals.
              </p>

              {/* Compact 2x2 Principle Cards (Synced with Left SVG Pillar) */}
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {principles.map((item, idx) => {
                  const Icon = item.icon;
                  const isSynced = activeIndex === idx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setActiveIndex(idx);
                      }}
                      onMouseLeave={() => setIsPaused(false)}
                      onClick={() => setActiveIndex(idx)}
                      className={`group/card cursor-pointer rounded-2xl border p-4 text-left transition-[transform,border-color,box-shadow,background-color] duration-200 will-change-transform ${
                        isSynced
                          ? 'border-border-accent bg-white -translate-y-0.5 shadow-md shadow-primary/8'
                          : 'border-border bg-white/85 hover:border-border-accent hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                            isSynced
                              ? 'bg-primary text-white'
                              : 'bg-primary-light text-primary group-hover/card:bg-primary group-hover/card:text-white'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3
                          className={`text-sm font-bold transition-colors ${
                            isSynced
                              ? 'text-primary'
                              : 'text-heading group-hover/card:text-primary'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-body">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom CTA Bar */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <span className="text-xs font-medium text-muted sm:text-sm">
                End-to-end ownership from idea to launch
              </span>

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary/20 transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-md hover:shadow-primary/25 active:translate-y-0"
              >
                <span>Explore how we work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}