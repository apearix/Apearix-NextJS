import { Globe2, ShieldCheck } from "lucide-react";
import { AboutContainer, AboutIconCard, AboutIntro, AboutSection, GradientText } from "./AboutPrimitives";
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <AboutIconCard key={item.title} item={item} />
          ))}
        </div>
      </AboutContainer>
    </AboutSection>
  );
}
