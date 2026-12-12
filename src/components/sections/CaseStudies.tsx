import { Cpu } from 'lucide-react';
import { SectionHeader } from '@/components/site/layout/SectionHeader';
import { ProjectCard } from '@/components/site/cards/ProjectCard';
import { getSiteProjects } from '@/lib/services/site/projects';
import { portfolioProjects } from '@/app/(site)/portfolio/portfolio-data';

export async function CaseStudies() {
  const apiProjects = await getSiteProjects();
  const allProjects = apiProjects.length > 0 ? apiProjects : portfolioProjects;
  const apearixProducts = allProjects.filter(
    (project) => project.projectType === 'Apearix Product'
  );
  const featuredProjects = (
    apearixProducts.length > 0 ? apearixProducts : allProjects
  ).slice(0, 3);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-150 w-225 -translate-x-1/2 rounded-full bg-[#6D28F5]/5 blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#E5E7EB 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
        <SectionHeader
          badge="Featured Products"
          badgeIcon={Cpu}
          title="Software Built"
          titleHighlight="Inside Apearix Labs."
          subtitle="As a key Apearix differentiator, we don't just build client software we incubate high-performance proprietary tools designed to redefine digital workflows."
          cta="View All"
          link="/portfolio?project_type=1"
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((product) => (
            <ProjectCard key={product.id} project={product} />
          ))}
        </div>
      </div>
    </section>
  );
}