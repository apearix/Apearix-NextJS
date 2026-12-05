import { Globe2 } from "lucide-react";
import { AboutContainer, AboutSection } from "./AboutPrimitives";
import { industries } from "./about-data";
import { SectionHeader } from "../layout/SectionHeader";

export function AboutIndustries() {
  return (
    <AboutSection>
      <AboutContainer>
        <SectionHeader
          badge="Industry Focus"
          badgeIcon={Globe2}
          title="Technology That Adapts to"
          titleHighlight="Different Industries."
          subtitle="Flexible engineering architectures crafted around specific operational requirements, compliance standards, and user journeys."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-all duration-200 hover:border-border-accent hover:shadow-lg hover:shadow-[#6D28F5]/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-accent bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-heading group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </AboutContainer>
    </AboutSection>
  );
}