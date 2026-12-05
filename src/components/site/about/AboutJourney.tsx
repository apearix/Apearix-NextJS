"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { Milestone } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { SectionHeader } from "../layout/SectionHeader";

interface JourneyStage {
  step: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  story: string;
  focus: string[];
  visualType: "foundation" | "system" | "intelligence";
}

const STAGES: JourneyStage[] = [
  {
    step: "01",
    navLabel: "The Beginning",
    eyebrow: "01 / WHERE IT STARTED",
    title: "It started with broken workflows.",
    story:
      "Apearix began with a straightforward observation: businesses were wasting hours on fragile spreadsheets and disconnected tools. Our first focus was writing clean, dependable software that fixed everyday operational bottlenecks.",
    focus: ["Operational Software", "Clean Foundations", "Real Utility"],
    visualType: "foundation",
  },
  {
    step: "02",
    navLabel: "Finding Our Approach",
    eyebrow: "02 / HOW WE EVOLVED",
    title: "Engineering met product thinking.",
    story:
      "Writing code wasn't enough software had to feel effortless for the people using it daily. We merged interface design, system architecture, and rapid iteration into one disciplined product workflow.",
    focus: ["Product Architecture", "Intuitive UI/UX", "Modular Systems"],
    visualType: "system",
  },
  {
    step: "03",
    navLabel: "Building What's Next",
    eyebrow: "03 / WHERE WE'RE HEADING",
    title: "From client solutions to intelligent products.",
    story:
      "Today, we're channeling everything we've learned into scalable SaaS platforms, browser tools, and AI-driven automation building products inside Apearix Labs designed for how modern teams work.",
    focus: ["AI Workflows", "SaaS Products", "Apearix Labs"],
    visualType: "intelligence",
  },
];

const AUTO_DURATION_MS = 5000;

export function AboutJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const rectsRef = useRef<{
    section: DOMRect | null;
    canvas: DOMRect | null;
  }>({ section: null, canvas: null });

  const isInView = useInView(sectionRef, { amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Cursor spotlight coordinates
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  // Subtle 3D tilt for the visual canvas (desktop pointer only)
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothTiltX = useSpring(useTransform(normY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 26,
  });
  const smoothTiltY = useSpring(useTransform(normX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 26,
  });

  const cursorGlow = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgba(109, 40, 245, 0.065), transparent 75%)`;

  // Cache bounding rects on resize/scroll so pointermove never forces layout reflow
  const measureRects = useCallback(() => {
    rectsRef.current.section =
      sectionRef.current?.getBoundingClientRect() ?? null;
    rectsRef.current.canvas =
      canvasRef.current?.getBoundingClientRect() ?? null;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    measureRects();
    window.addEventListener("resize", measureRects, { passive: true });
    window.addEventListener("scroll", measureRects, { passive: true });
    return () => {
      window.removeEventListener("resize", measureRects);
      window.removeEventListener("scroll", measureRects);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [measureRects, prefersReducedMotion]);

  // Auto-advance stages while section is visible and user isn't interacting
  useEffect(() => {
    if (!isInView || isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, AUTO_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isInView, isPaused, prefersReducedMotion]);

  const handleSectionPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      // Ignore touch pointers to eliminate mobile overhead
      if (prefersReducedMotion || e.pointerType !== "mouse") return;

      const { clientX, clientY } = e;
      if (rafRef.current !== null) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const sRect =
          rectsRef.current.section ??
          sectionRef.current?.getBoundingClientRect();
        const cRect =
          rectsRef.current.canvas ?? canvasRef.current?.getBoundingClientRect();

        if (sRect) {
          mouseX.set(clientX - sRect.left);
          mouseY.set(clientY - sRect.top);
        }

        if (cRect && cRect.width > 0 && cRect.height > 0) {
          normX.set((clientX - cRect.left) / cRect.width - 0.5);
          normY.set((clientY - cRect.top) / cRect.height - 0.5);
        }
      });
    },
    [mouseX, mouseY, normX, normY, prefersReducedMotion]
  );

  const handleSectionPointerEnter = useCallback(() => {
    if (!prefersReducedMotion) measureRects();
  }, [measureRects, prefersReducedMotion]);

  const handleSectionPointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    mouseX.set(-999);
    mouseY.set(-999);
    normX.set(0);
    normY.set(0);
    setIsPaused(false);
  }, [mouseX, mouseY, normX, normY]);

  const handlePause = useCallback(() => setIsPaused(true), []);
  const handleResume = useCallback(() => setIsPaused(false), []);

  const currentStage = STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="journey"
      onPointerEnter={handleSectionPointerEnter}
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="group/journey relative overflow-x-clip bg-background py-12 sm:py-16 lg:py-24"
    >
      {/* Subtle Top & Bottom Hairline Dividers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />

      {/* Restrained Cursor-Following Violet Spotlight (Desktop) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 lg:block lg:group-hover/journey:opacity-100"
        style={{ background: cursorGlow }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="border-b border-border">
          <SectionHeader
            badge="Apearix Journey"
            badgeIcon={Milestone}
            title="A Journey"
            titleHighlight="Shaped by Building."
            subtitle="From fixing everyday operational friction to engineering scalable SaaS and AI products how Apearix evolved step by step."
          />
        </div>

        {/* Interactive Horizontal Evolution Rail */}
        <div
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
        >
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className="group/node text-left focus:outline-none"
              >
                {/* Progress Track Line */}
                <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-border">
                  {isActive && (
                    <motion.div
                      key={`progress-${activeIndex}-${isPaused}`}
                      initial={{ scaleX: isPaused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: isPaused ? 0.25 : AUTO_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full will-change-transform bg-primary"
                    />
                  )}
                  {isCompleted && (
                    <div className="h-full w-full bg-primary/45" />
                  )}
                </div>

                {/* Node Meta */}
                <div className="mt-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted group-hover/node:text-heading"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`text-sm font-bold transition-colors sm:text-base ${
                        isActive
                          ? "text-heading"
                          : "text-muted group-hover/node:text-heading"
                      }`}
                    >
                      {stage.navLabel}
                    </span>
                  </div>

                  <span
                    className={`h-2 w-2 rounded-full transition-[transform,background-color,box-shadow] duration-300 ${
                      isActive
                        ? "scale-125 bg-primary ring-4 ring-primary/15"
                        : "bg-border group-hover/node:bg-primary/50"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Stage Canvas */}
        <div
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Narrative Column (min-h prevents CLS across stage swaps) */}
          <div className="min-h-[290px] sm:min-h-[270px] lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-mono text-xs font-bold tracking-widest text-primary">
                  {currentStage.eyebrow}
                </span>

                <h3 className="mt-3 text-2xl font-extrabold text-heading sm:text-3xl lg:text-4xl">
                  {currentStage.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
                  {currentStage.story}
                </p>

                {/* Focus Tags */}
                <div className="mt-7 border-t border-border pt-5">
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                    Primary Focus
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {currentStage.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border-accent bg-primary-light/60 px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Evolving Engineering Blueprint Canvas */}
          <div
            ref={canvasRef}
            className="lg:col-span-7"
            style={{ perspective: "1100px" }}
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX: smoothTiltX, rotateY: smoothTiltY }
              }
              className="relative overflow-hidden rounded-3xl border border-border-accent bg-surface p-6 will-change-transform shadow-[0_20px_50px_rgba(109,40,245,0.06)] sm:p-10"
            >
              {/* Architectural Grid Texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(109, 40, 245, 0.14) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Top Blueprint Status Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-heading">
                    THE EVOLUTION · STAGE {currentStage.step}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  {isPaused ? "PAUSED" : "AUTO-PLAYING"}
                </span>
              </div>

              {/* Dynamic Visual Stage Representation (fixed min-h prevents CLS) */}
              <div className="relative z-10 mt-6 min-h-[290px] sm:min-h-[270px]">
                <AnimatePresence mode="wait">
                  {currentStage.visualType === "foundation" && (
                    <FoundationVisual key="foundation" />
                  )}
                  {currentStage.visualType === "system" && (
                    <SystemVisual key="system" />
                  )}
                  {currentStage.visualType === "intelligence" && (
                    <IntelligenceVisual key="intelligence" />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 01 Visual: Raw Fragmented Inputs -> Clean Core Software Engine       */
/* -------------------------------------------------------------------------- */
const FOUNDATION_INPUTS = [
  "Manual Ops",
  "Fragmented Data",
  "Slow Workflows",
] as const;

const FoundationVisual = memo(function FoundationVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="grid h-full items-center gap-6 sm:grid-cols-11"
    >
      {/* Left: Raw Problems */}
      <div className="space-y-2.5 sm:col-span-4">
        {FOUNDATION_INPUTS.map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-between rounded-xl border border-dashed border-border bg-background/90 px-3.5 py-2.5 text-xs font-medium text-muted"
          >
            <span>{label}</span>
            <span className="font-mono text-[10px] text-primary">RAW</span>
          </motion.div>
        ))}
      </div>

      {/* Center: GPU-Composited Flow Connector */}
      <div className="flex items-center justify-center sm:col-span-2">
        <div className="relative h-8 w-0.5 overflow-hidden rounded-full bg-border-accent sm:h-0.5 sm:w-full">
          <motion.span
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
            className="hidden h-full w-full bg-primary sm:block"
          />
        </div>
      </div>

      {/* Right: Clean Software Foundation */}
      <div className="rounded-2xl border border-primary/35 bg-background p-5 shadow-sm sm:col-span-5">
        <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
          Core Foundation
        </div>
        <div className="mt-1 text-base font-bold text-heading">
          Purpose-Built Software
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full overflow-hidden rounded-full bg-primary-light">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 0.88 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full rounded-full bg-primary will-change-transform"
            />
          </div>
          <div className="flex justify-between font-mono text-[11px] text-muted">
            <span>Reliability</span>
            <span className="font-semibold text-heading">Production Ready</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

/* -------------------------------------------------------------------------- */
/* Stage 02 Visual: Unified Product + Design + Architecture Layers            */
/* -------------------------------------------------------------------------- */
const SYSTEM_LAYERS = [
  {
    code: "UI / UX",
    name: "Human-Centered Interface",
    detail: "Clear flows built around real daily usage",
  },
  {
    code: "PRODUCT",
    name: "Structured Business Logic",
    detail: "Workflows mapped before writing code",
  },
  {
    code: "SYSTEM",
    name: "Clean Scalable Architecture",
    detail: "Fast, maintainable full-stack foundations",
  },
] as const;

const SystemVisual = memo(function SystemVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      {SYSTEM_LAYERS.map((layer, idx) => (
        <motion.div
          key={layer.code}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.08 }}
          className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-background px-5 py-3.5 shadow-2xs sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3.5">
            <span className="rounded-md bg-primary-light px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
              {layer.code}
            </span>
            <div>
              <div className="text-sm font-bold text-heading">{layer.name}</div>
              <div className="text-xs text-muted">{layer.detail}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>SYNCED</span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
});

/* -------------------------------------------------------------------------- */
/* Stage 03 Visual: Apearix Product Ecosystem & AI Intelligence Hub           */
/* -------------------------------------------------------------------------- */
const ECOSYSTEM_NODES = [
  { name: "SmartTabs", type: "Browser Productivity" },
  { name: "ApxBill", type: "SaaS Operations" },
  { name: "AI Agents", type: "Workflow Automation" },
  { name: "Apearix Labs", type: "R&D Products" },
] as const;

const IntelligenceVisual = memo(function IntelligenceVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Central Intelligence Header */}
      <div className="flex items-center justify-between rounded-2xl border border-primary/40 bg-primary-light/50 px-5 py-3.5">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
            Apearix Product & AI Ecosystem
          </div>
          <div className="text-sm font-bold text-heading">
            Connected Software Built for Scale
          </div>
        </div>
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
        </span>
      </div>

      {/* 2x2 Connected Ecosystem Nodes */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ECOSYSTEM_NODES.map((node, idx) => (
          <motion.div
            key={node.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3"
          >
            <div>
              <div className="text-sm font-bold text-heading">{node.name}</div>
              <div className="text-xs text-muted">{node.type}</div>
            </div>
            <span className="font-mono text-[11px] font-semibold text-primary">
              ACTIVE
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
});