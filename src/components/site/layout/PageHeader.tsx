import Link from 'next/link';
import { ChevronRight, ArrowUpRight, Sun, Clock2 } from 'lucide-react';

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs?: { label: string; href: string }[];
  cta?: { label: string; href: string };
}

export function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs,
  cta,
}: PageHeaderProps) {
  const jsonLdBreadcrumb = breadcrumbs
    ? {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.apearix.com' },
        ...breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 2,
          name: crumb.label,
          item: `https://www.apearix.com${crumb.href}`,
        })),
      ],
    }
    : null;

  return (
    <header className="relative overflow-hidden border-b border-border bg-linear-to-br from-white via-white to-[#6D28F5]/[0.05] pt-24 pb-8 sm:pt-28 sm:pb-20">
      {jsonLdBreadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
        />
      )}
 
    
      {/* Subtle Dotted Matrix Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[15px_15px] mask-[radial-gradient(ellipse_70%_60%_at_50%_20%,#000_50%,transparent_100%)] opacity-60"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 xl:px-0">

        {/* <div className="absolute top-20 right-0"> <Clock2 className="h-40 w-40 animate-spin [animation-duration:10s] text-primary/5 opacity-20" /></div> */}

        {/* Main Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-4">

            {badge && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold tracking-wider uppercase text-heading shadow-2xs">
                <Sun className="h-3.5 w-3.5 animate-spin [animation-duration:20s]" />
                <span>{badge}</span>
              </span>
            )}


            <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight bg-linear-to-r from-primary to-[#7e4caf] bg-clip-text text-transparent text-balance">
              {title}
            </h1>

            <p className="text-base sm:text-lg text-body leading-relaxed">
              {subtitle}
            </p>

            {breadcrumbs && (
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
                <Link href="/" className="hover:text-[#6D28F5] transition-colors">
                  Home
                </Link>
                {breadcrumbs.map((crumb, idx) => (
                  <span key={crumb.href} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-muted/50" />
                    {idx === breadcrumbs.length - 1 ? (
                      <span className="font-semibold text-heading" aria-current="page">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link href={crumb.href} className="hover:text-[#6D28F5] transition-colors">
                        {crumb.label}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>
            )}  </div>

          <div className="lg:col-span-4 flex lg:justify-end relative">
            {cta && (
              <Link
                href={cta.href}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-heading shadow-2xs transition-all hover:border-[#6D28F5]/40 hover:text-[#6D28F5] group"
              >
                <span>{cta.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#6D28F5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}