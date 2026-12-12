import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

interface SectionHeaderProps {
    badge?: string;
    badgeIcon?: LucideIcon | ComponentType<{ className?: string }>;
    title: string;
    titleHighlight?: string;
    subtitle?: string;
    className?: string;
    cta?: string;
    link?: string;
}

export function SectionHeader({
    badge,
    badgeIcon: BadgeIcon,
    title,
    titleHighlight,
    subtitle,
    className,
    cta,
    link,
}: SectionHeaderProps) {

    return (
        <div className={`relative mb-8 gap-6 space-y-3 ${className || ''}`}>
            <div className="max-w-4xl space-y-3">
                {badge && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold tracking-wider uppercase text-heading shadow-2xs">
                        {BadgeIcon && <BadgeIcon className="h-3.5 w-3.5" />}
                        <span>{badge}</span>
                    </span>
                )}
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-heading" >
                    {title}{' '}
                    {titleHighlight && (
                        <>
                            <br className="hidden sm:inline" />
                            <span className="bg-linear-110 from-primary via-[#9B72FF] to-accent-purple bg-clip-text text-transparent">
                                {titleHighlight}
                            </span>
                        </>
                    )}
                </h2>

                {subtitle && (
                    <p className="max-w-4xl text-base leading-relaxed text-body sm:text-lg">
                        {subtitle}
                    </p>
                )}
            </div>

            {cta && link && (
                <div className="shrink-0">
                    <Link
                        href={link}
                        className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/90 active:scale-[0.98]"
                    >
                        <span>{cta}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            )}

        </div>
    );
}