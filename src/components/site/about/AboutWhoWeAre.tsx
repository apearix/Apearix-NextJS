"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SectionHeader } from "../layout/SectionHeader";

const PILLARS = [
  {
    step: "01",
    phase: "01 / UNDERSTAND",
    flowLabel: "Understand",
    title: "Business Understanding",
    desc: "We understand the business problem, users, and workflows before deciding what to build.",
    signal: "Clarity First",
    icon: Compass,
  },
  {
    step: "02",
    phase: "02 / SHAPE",
    flowLabel: "Shape",
    title: "Product Experience",
    desc: "We turn requirements into intuitive interfaces, meaningful interactions, and clear product experiences.",
    signal: "Human-First",
    icon: Layers,
  },
  {
    step: "03",
    phase: "03 / ENGINEER",
    flowLabel: "Engineer",
    title: "Engineering Foundation",
    desc: "We build dependable software with clean architecture, performance, and room to scale.",
    signal: "Built to Scale",
    icon: Terminal,
  },
] as const;

export function AboutWhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const sectionRectRef = useRef<DOMRect | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Smooth cursor-reactive section glow (desktop mouse only)
  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 30, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 30, mass: 0.5 });

  const sectionSpotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(109, 40, 245, 0.065), transparent 75%)`;

  const measureSection = useCallback(() => {
    sectionRectRef.current =
      sectionRef.current?.getBoundingClientRect() ?? null;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    measureSection();
    window.addEventListener("resize", measureSection, { passive: true });
    window.addEventListener("scroll", measureSection, { passive: true });
    return () => {
      window.removeEventListener("resize", measureSection);
      window.removeEventListener("scroll", measureSection);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [measureSection, prefersReducedMotion]);

  const handlePointerEnter = useCallback(() => {
    if (!prefersReducedMotion) measureSection();
  }, [measureSection, prefersReducedMotion]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (prefersReducedMotion || e.pointerType !== "mouse") return;
      const { clientX, clientY } = e;
      if (rafRef.current !== null) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const rect =
          sectionRectRef.current ??
          sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        rawX.set(clientX - rect.left);
        rawY.set(clientY - rect.top);
      });
    },
    [prefersReducedMotion, rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    rawX.set(-999);
    rawY.set(-999);
  }, [rawX, rawY]);

  // Progressive connector illumination ratio based on hovered stage
  const connectorProgress = (activeIndex + 1) / PILLARS.length;

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group/who relative scroll-mt-28 overflow-x-clip bg-surface-alt py-12 sm:py-16 lg:py-24"
    >
      {/* Subtle Ambient Violet Top Wash for Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-primary/[0.035] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-border to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-border to-transparent"
      />

      {/* Restrained Cursor-Following Violet Glow (Desktop Only) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 lg:block lg:group-hover/who:opacity-100"
        style={{ background: sectionSpotlight }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        {/* Section Header with Compass Icon */}
        <SectionHeader
          badge="Who We Are"
          badgeIcon={Compass}
          title="We Think Beyond Code."
          titleHighlight="We Engineer Solutions."
          subtitle="Apearix is an engineering-led product studio bringing business understanding, product design, and software engineering together to build technology that solves real problems."
        />

        {/* Unified Engineering Model Frame (Bridges Header -> Stages -> Outcome) */}
        <div className="mt-12 rounded-[2rem] border border-border-accent/80 bg-surface/70 p-4 shadow-[0_20px_50px_rgba(109,40,245,0.045)] backdrop-blur-xs sm:p-6 lg:mt-14 lg:p-8">
          {/* Model Progression Header Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-heading">
                How Apearix Thinks
              </span>
            </div>

            {/* Interactive Flow Pills */}
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              {PILLARS.map((pillar, idx) => {
                const isReached = idx <= activeIndex;
                return (
                  <div key={pillar.step} className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-md px-2 py-0.5 transition-colors ${isReached
                          ? "bg-primary-light text-primary"
                          : "text-muted hover:text-heading"
                        }`}
                    >
                      {pillar.flowLabel}
                    </button>
                    {idx < PILLARS.length - 1 && (
                      <span className="text-border-accent">→</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connected 3-Stage Progression */}
          <div className="relative">
            {/* Desktop Connector Line: Exact Icon-Center Alignment
                Card padding = p-8 (32px) + half icon height (24px) = top-[56px] */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[56px] hidden h-[2px] overflow-hidden bg-border lg:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: connectorProgress }}
                animate={{ scaleX: connectorProgress }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full will-change-transform bg-gradient-to-r from-primary via-[#9B72FF] to-primary"
              />
            </div>

            <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
              {PILLARS.map((item, idx) => (
                <StageCard
                  key={item.step}
                  item={item}
                  index={idx}
                  isActive={idx === activeIndex}
                  isCompleted={idx <= activeIndex}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                  onActivate={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>

          {/* Business-Value Outcome Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border-accent bg-background px-6 py-5 shadow-[0_10px_28px_rgba(109,40,245,0.05)] sm:px-7 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-4 sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_6px_18px_rgba(109,40,245,0.25)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                  The Result
                </div>
                <div className="mt-0.5 text-base font-bold text-heading sm:text-lg">
                  Technology that moves businesses forward.
                </div>
                <p className="mt-0.5 text-xs font-medium text-muted sm:text-sm">
                  Useful products. Reliable systems. Measurable business value.
                </p>
              </div>
            </div>

            <Link
              href="/services"
              className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_var(--color-glow)] transition-[transform,background-color] duration-200 hover:bg-primary-hover active:scale-[0.98] sm:w-auto"
            >
              <span>Explore Our Capabilities</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Individual Stage Card with Restrained Card-Level Pointer Spotlight         */
/* -------------------------------------------------------------------------- */
interface StageCardProps {
  item: (typeof PILLARS)[number];
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  prefersReducedMotion: boolean;
  onActivate: () => void;
}

function StageCard({
  item,
  index,
  isActive,
  isCompleted,
  prefersReducedMotion,
  onActivate,
}: StageCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const cardX = useMotionValue(-999);
  const cardY = useMotionValue(-999);

  const cardSpotlight = useMotionTemplate`radial-gradient(280px circle at ${cardX}px ${cardY}px, rgba(109, 40, 245, 0.08), transparent 75%)`;

  const Icon = item.icon;

  function handleCardPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !cardRef.current)
      return;
    const rect = cardRef.current.getBoundingClientRect();
    cardX.set(e.clientX - rect.left);
    cardY.set(e.clientY - rect.top);
  }

  function handleCardPointerLeave() {
    cardX.set(-999);
    cardY.set(-999);
  }

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={onActivate}
      onClick={onActivate}
      onPointerMove={handleCardPointerMove}
      onPointerLeave={handleCardPointerLeave}
      className={`group/card relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-background p-6 transition-[border-color,box-shadow] duration-300 sm:p-8 ${isActive
          ? "border-primary/45 shadow-[0_16px_38px_rgba(109,40,245,0.08)]"
          : "border-border hover:border-border-accent"
        }`}
    >
      {/* Card-Level Mouse Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 lg:block lg:group-hover/card:opacity-100"
        style={{ background: cardSpotlight }}
      />

      {/* Top Row: Icon Aligned on Connector Axis + Stage Tag */}
      <div className="relative z-10 flex items-center justify-between">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-300 ${isCompleted
              ? "border-primary bg-primary text-white shadow-[0_6px_16px_rgba(109,40,245,0.25)]"
              : "border-border-accent bg-primary-light text-primary"
            }`}
        >
          <Icon className="h-5 w-5" />
        </motion.div>

        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${isActive
              ? "border-border-accent bg-primary-light/70 text-primary"
              : "border-border bg-surface-alt text-muted"
            }`}
        >
          {item.signal}
        </span>
      </div>

      {/* Phase Eyebrow + Title */}
      <div className="relative z-10 mt-6 font-mono text-[11px] font-bold tracking-widest text-primary">
        {item.phase}
      </div>

      <h3 className="relative z-10 mt-1.5 text-xl font-bold text-heading">
        {item.title}
      </h3>

      {/* Consistent Description Spacing */}
      <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-body sm:text-base">
        {item.desc}
      </p>

      {/* Bottom Stage Progression Bar */}
      <div className="relative z-10 mt-6 flex items-center gap-2 pt-2">
        <span
          className={`h-1 rounded-full transition-all duration-300 ${isActive ? "w-14 bg-primary" : "w-8 bg-border-accent"
            }`}
        />
        <span className="font-mono text-[10px] font-semibold text-muted">
          STAGE {item.step} OF 03
        </span>
      </div>
    </motion.article>
  );
}