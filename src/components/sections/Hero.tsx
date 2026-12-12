'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Blocks } from 'lucide-react';
import Link from 'next/link';
import ApearixFlow from '@/components/common/ApearixFlow';
import React, { useRef } from 'react';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="group/hero relative w-full min-h-screen overflow-hidden bg-background flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-24 lg:pb-20 border-b border-border-subtle"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_75%_65%_at_50%_35%,#000_45%,transparent_100%)] opacity-55"
      />

      {/* 2. Interactive Cursor-Following Purple Matrix Highlight (Exact PageHeader pattern) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/hero:opacity-100 bg-[radial-gradient(#6D28F5_1.2px,transparent_1.2px)] bg-size-[16px_16px]"
        style={{
          WebkitMaskImage:
            'radial-gradient(240px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), #000 0%, transparent 100%)',
          maskImage:
            'radial-gradient(240px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), #000 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 2xl:px-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* =========================
              LEFT — HERO CONTENT
          ========================== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left"
          >


            <span className="group mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase text-heading shadow-2xs transition-colors hover:border-primary/40">
              <Blocks className="h-4 w-4 text-primary transition-transform duration-300 group-hover:scale-110" />
              <span>Websites · Web & Mobile Apps</span>
            </span>
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.05] text-heading sm:text-6xl lg:text-[4.15rem] xl:text-[4.65rem]"
            >
              We Engineer Software{' '}
              <span className="block mt-1">
                for{' '}
                <span className="relative inline-block">
                  <span className="bg-linear-to-r from-[#6D28F5] via-[#8B5CF6] to-[#5B21E6] bg-clip-text text-transparent">
                    What’s Next.
                  </span>
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-[15px] leading-7 text-body sm:text-[17px] sm:leading-8"
            >
              We design and build fast websites, custom web platforms, and mobile apps for growing businesses, with practical AI features that save time and simplify daily work.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row"
            >
              {/* Primary CTA */}
              <Link
                href="/contact"
                className="group relative inline-flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-primary px-7 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(109,40,245,0.24)] transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_14px_34px_rgba(109,40,245,0.34)] active:scale-[0.98] sm:w-auto"
              >
                <span>Let’s Build Something</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Secondary CTA */}
              <Link
                href="#WhatWeDo"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border-accent bg-white/90 backdrop-blur-xs px-7 text-sm font-medium text-heading transition-all duration-300 hover:border-primary/40 hover:bg-primary-light/50 active:scale-[0.98] sm:w-auto"
              >
                <span>
                  Explore Our Work
                </span>
                <ArrowDown className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-primary" />
              </Link>

            </motion.div>

          </motion.div>

          {/* =========================
              RIGHT — INTERACTIVE APEARIX SYSTEM STAGE
          ========================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 w-full"
          >
            <ApearixFlow />
          </motion.div>

        </div>
      </div>
    </section>
  );
}