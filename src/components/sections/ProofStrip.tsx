'use client';

import {
  Building2,
  ShoppingBag,
  Stethoscope,
  Factory,
  Hotel,
  Wallet,
  Rocket,
  Workflow,
  Zap,
  ShieldCheck,
  Sparkles,
  Layers,
} from 'lucide-react';

const metrics = [
  {
    icon: Zap,
    value: '< 100ms TTI',
    label: 'Performance-first web & apps',
  },
  {
    icon: ShieldCheck,
    value: '100% Custom',
    label: 'Zero bloated templates, full ownership',
  },
  {
    icon: Sparkles,
    value: 'AI-Native',
    label: 'Practical automation built into workflows',
  },
  {
    icon: Layers,
    value: 'Full-Cycle',
    label: 'Design, engineering, launch & support',
  },
];

const industries = [
  { name: 'SaaS & Tech Startups', icon: Rocket },
  { name: 'E-Commerce & D2C Brands', icon: ShoppingBag },
  { name: 'Manufacturing & ERP', icon: Factory },
  { name: 'Healthcare & Clinics', icon: Stethoscope },
  { name: 'Hospitality & Real Estate', icon: Hotel },
  { name: 'FinTech & Operations', icon: Wallet },
  { name: 'B2B Enterprise Portals', icon: Building2 },
  { name: 'Internal AI Workflows', icon: Workflow },
];

export function ProofStrip() {
  return (
    <section className="relative pt-8 pb-16 sm:py-10 overflow-hidden bg-linear-to-b from-slate-50/90 via-purple-50/30 to-background">
      {/* 1. Subtle Tech Dot-Grid that fades out smoothly at the bottom */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(124, 58, 237, 0.18) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'linear-gradient(to bottom, black 40%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 40%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 2xl:px-0 relative z-10">
        <div className="flex flex-col items-center gap-7">
          {/* Top: 4 Elevated Proof Metrics */}
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {metrics.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.value}
                  className="group flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-sm shadow-[0_2px_12px_-3px_rgba(124,58,237,0.08)] ring-1 ring-slate-200/70 hover:ring-primary/40 hover:shadow-[0_8px_24px_-6px_rgba(124,58,237,0.16)] transition-all duration-300"
                >
                  <div className="shrink-0 p-2.5 rounded-xl bg-primary-light text-primary group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-heading leading-tight">
                      {item.value}
                    </p>
                    <p className="text-xs text-muted mt-0.5 truncate">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom: Industries Marquee */}
          <div className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-5 pt-1">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted shrink-0">
              Built For Teams In
            </span>

            <div
              className="w-full relative overflow-hidden py-1.5"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div className="animate-marquee flex items-center gap-3">
                {[...industries, ...industries].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={`${item.name}-${index}`}
                      className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 shadow-xs ring-1 ring-slate-200/70 text-body hover:text-primary hover:ring-primary/40 hover:bg-primary-light/40 transition-colors shrink-0 select-none"
                    >
                      <Icon className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs sm:text-sm font-medium">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Modern Section Transition: Soft Center Aura + Curved Architectural Horizon */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-50 flex items-end justify-center overflow-hidden">
        {/* Ambient Purple Spotlight leading into the Services Badge */}
        <div className="w-105 h-24 bg-primary/15 blur-3xl rounded-full translate-y-10" />
        {/* Ultra-thin Light Beam fading at both edges */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </section>
  );
}