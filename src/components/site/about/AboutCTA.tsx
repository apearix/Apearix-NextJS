"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, RotateCcwClock,Radar, Sparkles, MonitorSmartphone } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function AboutCTA() {
  const [copied, setCopied] = useState(false);
  const btnRef = useRef<HTMLDivElement>(null);

  // Magnetic Button Effect
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 300, damping: 20 });
  const springY = useSpring(magY, { stiffness: 300, damping: 20 });

  function handleMagneticMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    magX.set((e.clientX - centerX) * 0.22);
    magY.set((e.clientY - centerY) * 0.22);
  }

  function handleCopyEmail() {
    navigator.clipboard.writeText("hello@apearix.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section className="relative overflow-x-clip bg-background py-12 sm:py-16 lg:py-24">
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
       <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(17,24,39,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,24,39,0.035)_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_85%_75%_at_50%_30%,#000_50%,transparent_100%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl bg-footer px-6 py-16 text-center text-white shadow-[0_24px_60px_rgba(15,23,42,0.22)] sm:px-14 sm:py-20">
          {/* Animated Ambient Purple Aurora */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-136 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary blur-[110px]"
          />

          {/* Subtle Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            {/* Live Availability Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-white/90 backdrop-blur-md">
              
                          <RotateCcwClock className="h-3.5 w-3.5" />
              <span>Booking new projects for this quarter</span>
            </div>
               

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Have an idea?
              <span className="mt-2 block bg-linear-to-r from-[#C4B5FD] via-white to-[#A78BFA] bg-clip-text text-transparent">
                Let&apos;s build something meaningful.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you&apos;re architecting a new SaaS platform, custom web
              application, or intelligent AI automation, let&apos;s talk about
              what&apos;s next.
            </p>

            {/* Interactive Action Bar */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {/* Magnetic Primary Button */}
              <motion.div
                ref={btnRef}
                onMouseMove={handleMagneticMove}
                onMouseLeave={() => {
                  magX.set(0);
                  magY.set(0);
                }}
                style={{ x: springX, y: springY }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/contact?type=project"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 text-sm font-semibold text-white shadow-[0_0_30px_rgba(109,40,245,0.5)] transition-colors hover:bg-primary-hover sm:w-auto"
                >
                  <MonitorSmartphone  className="h-4 w-4" />
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* Interactive One-Click Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10 active:scale-[0.98] sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>hello@apearix.com</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}