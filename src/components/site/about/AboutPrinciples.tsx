"use client";

import { ShieldCheck } from "lucide-react";
import { principles } from "./about-data";
import { SectionCenter } from "../layout/SectionCenter";

export function AboutPrinciples() {
  const rowOne = principles.slice(0, 3);
  const rowTwo = principles.slice(3, 6);

  return (
    <section
      id="principles"
      className="relative overflow-hidden bg-surface-alt py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        <SectionCenter
          badge="What Guides Us"
          badgeIcon={ShieldCheck}
          title="The Principles Behind"
          titleHighlight="Everything We Build."
          subtitle="A strong foundation of engineering integrity, transparent communication, and continuous learning defines our standard of work."
        />
      </div>

      {/* Edge Fade Masks */}
      <div className="relative mt-10 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Row 1 -> Left */}
        <div className="group flex w-max gap-5 animate-[marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          {[...rowOne, ...rowOne, ...rowOne].map((item, idx) => {
            const Icon = item.icon;
            const num = String((idx % 3) + 1).padStart(2, "0");

            return (
              <article
                key={`r1-${idx}`}
                className="w-[320px] sm:w-[390px] shrink-0 rounded-2xl border border-border bg-white p-6 transition-colors duration-200 hover:border-border-accent hover:shadow-lg hover:shadow-[#6D28F5]/10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-primary-light text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm font-bold text-muted/40">
                    {num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-heading">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Row 2 -> Right */}
        <div className="group flex w-max gap-5 animate-[marqueeReverse_34s_linear_infinite] hover:[animation-play-state:paused]">
          {[...rowTwo, ...rowTwo, ...rowTwo].map((item, idx) => {
            const Icon = item.icon;
            const num = String((idx % 3) + 4).padStart(2, "0");

            return (
              <article
                key={`r2-${idx}`}
                className="w-[320px] sm:w-[390px] shrink-0 rounded-2xl border border-border bg-white p-6 transition-colors duration-200 hover:border-border-accent hover:shadow-lg hover:shadow-[#6D28F5]/10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-primary-light text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm font-bold text-muted/40">
                    {num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-heading">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        @keyframes marqueeReverse {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  );
}