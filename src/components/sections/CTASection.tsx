
'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Layers3,
  Sparkles,
  Smartphone,
  Workflow,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the idea and the real business challenge.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Engineer',
    description: 'Design and build the right digital solution.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'Launch',
    description: 'Deliver a product ready to grow and evolve.',
    icon: Workflow,
  },
];

const capabilities = [
  { label: 'Web Platforms', icon: Layers3 },
  { label: 'AI Solutions', icon: BrainCircuit },
  { label: 'Mobile Apps', icon: Smartphone },
];

export function CTASection() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-70px' },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#0F172A] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* Architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(rgba(196,181,253,0.15) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          maskImage:
            'radial-gradient(ellipse at 75% 50%, black 0%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 75% 50%, black 0%, transparent 72%)',
        }}
      />

      {/* Ambient brand light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 h-[550px] w-[550px] -translate-y-1/2 rounded-full bg-[#6D28F5]/15 blur-[130px]"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 2xl:px-0">

        {/* Section introduction */}
        <motion.div
          {...reveal()}
          className="mb-12 flex items-center gap-3 lg:mb-16"
        >
          <span className="h-px w-9 bg-[#A78BFA]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
            The next step starts here
          </span>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">

          {/* LEFT — CONVERSION CONTENT */}
          <div className="lg:col-span-7">

            <motion.h2
              id="cta-heading"
              {...reveal(0.08)}
              className="max-w-3xl text-balance text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[4.5rem]"
            >
              Big ideas deserve
              <br className="hidden sm:block" />
              better engineering.

              <span className="mt-2 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#7C3AED] bg-clip-text text-transparent">
                Let's build what's next.
              </span>
            </motion.h2>

            <motion.p
              {...reveal(0.16)}
              className="mt-7 max-w-xl text-[15px] leading-7 text-slate-300 sm:text-lg sm:leading-8"
            >
              Have a business challenge, a product idea, or a vision worth
              building? Let's turn it into a scalable digital solution
              with thoughtful design and intelligent engineering.
            </motion.p>

            {/* CTA */}
            <motion.div
              {...reveal(0.24)}
              className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
            >
              <Link
                href="/contact?type=project"
                className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#6D28F5] px-8 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(109,40,245,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#5B21E6] hover:shadow-[0_16px_40px_rgba(109,40,245,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0F172A] active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <span className="text-xs leading-5 text-slate-400">
                Let's discuss what you're building.
              </span>
            </motion.div>

            {/* Capability labels */}
            <motion.div
              {...reveal(0.32)}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-7"
            >
              {capabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-300"
                  >
                    <Icon className="h-4 w-4 text-[#A78BFA]" />
                    {item.label}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT — ENGINEERING JOURNEY */}
          <motion.div
            {...reveal(0.2)}
            className="relative lg:col-span-5"
          >
            {/* Decorative orbital frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[32px] border border-dashed border-white/[0.08]"
            />

            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-7">

              {/* Panel heading */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A78BFA]">
                    Our approach
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    From idea to impact.
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#6D28F5]/10">
                  <Workflow className="h-5 w-5 text-[#C4B5FD]" />
                </div>
              </div>

              {/* Journey timeline */}
              <div className="relative mt-7 space-y-7">

                {/* Connecting line */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 left-[19px] top-7 w-px bg-gradient-to-b from-[#A78BFA] via-[#6D28F5]/50 to-transparent"
                />

                {steps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <motion.div
                      key={step.number}
                      initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.5,
                        delay: reduceMotion ? 0 : 0.15 + index * 0.12,
                      }}
                      className="group relative flex gap-4"
                    >
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#21183D] transition-colors duration-300 group-hover:border-[#A78BFA] group-hover:bg-[#6D28F5]/20">
                        <Icon className="h-[17px] w-[17px] text-[#C4B5FD]" />
                      </div>

                      <div className="min-w-0 flex-1 pb-1">
                        <div className="flex items-center gap-3">
                          <h4 className="text-sm font-semibold text-white">
                            {step.title}
                          </h4>

                          <span className="font-mono text-[10px] text-[#A78BFA]/70">
                            {step.number}
                          </span>
                        </div>

                        <p className="mt-1.5 max-w-xs text-xs leading-6 text-slate-400">
                          {step.description}
                        </p>
                      </div>

                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#C4B5FD]" />
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom brand signature */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Engineered for what's next
                </span>

                <span className="text-xs font-bold tracking-wide text-[#C4B5FD]">
                  APEARIX<span className="text-[#6D28F5]">.</span>
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
