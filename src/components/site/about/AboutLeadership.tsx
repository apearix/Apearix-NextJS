import Image from "next/image";
import { Link2, Globe, Award } from "lucide-react";
import { SectionHeader } from "../layout/SectionHeader";

export function AboutLeadership() {
  return (
    <>
      <section className="relative bg-surface-alt overflow-x-clip border-y border-border py-12 sm:py-16 lg:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">

          <SectionHeader
            badge="The Founder"
            badgeIcon={Award}
            title="Leadership That"
            titleHighlight="Shapes Our Direction."
            subtitle="A clear point of view, uncompromising engineering standards, and a long-term approach to building durable software systems."
          />

          <article className="overflow-hidden rounded-3xl border border-border bg-white">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              {/* Founder Portrait */}
              <div className="relative min-h-90 overflow-hidden bg-primary-light sm:min-h-110 lg:min-h-120">
                <Image
                  src="/apearix/team/apearix-founder-dharmendra.png"
                  alt="Apearix founder portrait"
                  fill
                  className="object-cover object-top xl:object-center transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-footer/70 via-transparent to-primary/10" />
                <span className="absolute bottom-6 left-6 rounded-full border border-white/40 bg-white/95 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm backdrop-blur-md">
                  Founder &amp; Lead Engineer
                </span>

              </div>

              {/* Founder Details */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Leadership Profile
                </div>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl md:text-5xl">
                  Dharmendra Barman
                </h3>
                <p className="mt-2 text-sm sm:text-base font-semibold text-primary">
                  Founder &amp; Lead Engineer
                </p>

                <p className="mt-6 text-base leading-relaxed text-body sm:text-lg">
                  Dharmendra leads Apearix with a vision to engineer meaningful digital solutions through modern technology, thoughtful product design, and strong engineering foundations. His focus is on transforming complex business challenges into practical software, scalable SaaS platforms, and intelligent AI-powered systems.


                  <span className="mt-4 block  text-gray-400">
                    {/* With over 3 years of experience in software development, product engineering, and AI-driven solutions, Dharmendra has a proven track record of delivering innovative products that drive business growth and operational efficiency. */}

                    At Apearix, he believes great technology is not just about writing code. It's about understanding problems, building with purpose, and creating products that deliver lasting value.
                  </span>
                </p>

                <div className="mt-6 rounded-2xl border-l-2 border-primary bg-primary-light/50 p-4 text-sm sm:text-base italic leading-relaxed text-muted">
                  &ldquo;Great software starts with understanding the problem, engineering the right solution, and taking ownership of every detail.&rdquo;
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                <div className="flex flex-wrap gap-2">
  <span className="rounded-full border border-border-accent bg-primary-light px-3.5 py-1.5 text-xs font-semibold text-primary">
    Full-Stack Web
  </span>
  <span className="rounded-full border border-border-accent bg-primary-light px-3.5 py-1.5 text-xs font-semibold text-primary">
    Mobile Apps
  </span>
  {/* <span className="rounded-full border border-border-accent bg-primary-light px-3.5 py-1.5 text-xs font-semibold text-primary">
    AI &amp; Automation
  </span> */}
  <span className="rounded-full border border-border-accent bg-primary-light px-3.5 py-1.5 text-xs font-semibold text-primary">
    UI/UX Design Systems
  </span>
</div>
                </div>


                <div className="mt-7 flex gap-3">
                  {/* Founder LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/dharmendra-swe/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Dharmendra Barman on LinkedIn"
                    className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface text-muted transition hover:border-border-accent hover:bg-primary-light hover:text-primary"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  {/* Apearix Website */}
                  <a
                    href="https://www.apearix.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Apearix official website"
                    className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface text-muted transition hover:border-border-accent hover:bg-primary-light hover:text-primary"
                  >
                    <Globe className="h-4 w-4" />
                  </a>

                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
