'use client';

import { motion, useScroll } from 'framer-motion';
import { Workflow } from 'lucide-react';
import { useRef } from 'react';
import { SectionHeader } from '../site/layout/SectionHeader';
import Image from 'next/image';

const steps = [
    {
        number: '01',
        title: 'Discover',
        subtitle: 'Understand before we build.',
        description:
            'We learn about your business, goals, users, workflows, and challenges to understand what actually needs to be solved.',
        output: 'Goals · Requirements · Scope',
        src: '/process/discover.png',},
    {
        number: '02',
        title: 'Plan',
        subtitle: 'Turn the idea into a clear roadmap.',
        description:
            'We define the right solution, technology, architecture, priorities, timeline, and milestones before development begins.',
        output: 'Strategy · Architecture · Roadmap',
        src: '/process/plan.png',},
    {
        number: '03',
        title: 'Design & Build',
        subtitle: 'Turn the plan into a working product.',
        description:
            'We design intuitive experiences and develop the product in focused iterations, keeping you involved throughout the process.',
        output: 'UI/UX · Development · Iterations',
        src: '/process/design.png',},
    {
        number: '04',
        title: 'Test & Launch',
        subtitle: 'Make it ready for the real world.',
        description:
            'We test functionality, performance, responsiveness, security, and integrations before deploying the product to production.',
        output: 'QA · Optimization · Deployment',
        src: '/process/launch.png',},
    {
        number: '05',
        title: 'Grow',
        subtitle: 'Launch is the beginning, not the end.',
        description:
            'We help monitor, maintain, improve, and scale your product as your users and business grow.',
        output: 'Support · Optimization · Scaling',
        src: '/process/grow.png',},
];

export function HowWeWork() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center'],
    });

    return (
        <section id="process" className="bg-white py-10 sm:py-16 lg:py-20 overflow-x-clip">
            <div className="max-w-7xl mx-auto">
                <div className="relative px-4 sm:px-6 xl:px-0">
                    <SectionHeader
                        badge="How We Work"
                        badgeIcon={Workflow}
                        title="Apearix Process"
                        className="mb-15!"
                        titleHighlight="From Idea to Impact."
                        subtitle="A clear, collaborative process designed to turn business challenges into reliable digital products from the first conversation to launch and beyond."
                    />
                </div>

                <div ref={containerRef} className="relative max-w-7xl mx-auto px-4 md:px-6 xl:px-0">
                    {/* Base Background Line */}
                    <div className="absolute left-8.5 sm:left-11.5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

                    {/* GPU-Accelerated Progress Line */}
                    <motion.div
                        style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
                        className="absolute left-8.5 sm:left-11.5 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#6D28F5] -translate-x-1/2 will-change-transform"
                    />

                    <div className="relative">
                        {steps.map((step, index) => {
                            const isEvenIndex = index % 2 === 0;

                            return (
                                <div
                                    key={step.number}
                                    className="relative mb-12 sm:mb-16 md:mb-24 last:mb-0 flex items-start gap-4 md:gap-8 xl:gap-14"
                                >
                                    {/* Step Badge (Mobile: 1st, Desktop: Center 2nd) */}
                                    <div className="relative z-10 shrink-0 order-1 md:order-2 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white border-2 border-[#6D28F5] flex items-center justify-center font-bold text-[#6D28F5] shadow-sm text-xs sm:text-sm md:text-base">
                                        {step.number}
                                    </div>

                                    {/* Single Wrapper for Mobile Stack, Contents on Desktop */}
                                    <div className="flex-1 min-w-0 order-2 md:contents space-y-4 md:space-y-0">
                                        {/* Text Content */}
                                        <div
                                            className={`md:flex-1 md:flex md:items-center ${isEvenIndex
                                                ? 'md:order-1 md:justify-end'
                                                : 'md:order-3 md:justify-start'
                                                }`}
                                        >
                                            <StepContent step={step} />
                                        </div>

                                        {/* Image (Rendered ONLY ONCE in DOM) */}
                                        <div
                                            className={`md:flex-1 md:flex md:items-center ${isEvenIndex
                                                ? 'md:order-3 md:justify-start'
                                                : 'md:order-1 md:justify-end'
                                                }`}
                                        >
                                            <StepImage step={step} isLeft={!isEvenIndex} />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

function StepContent({ step }: { step: (typeof steps)[number] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-left will-change-[transform,opacity]"
        >
            <h3 className="text-xl md:text-2xl font-bold text-heading mb-1.5">{step.title}</h3>
            <div className="flex items-center gap-2 text-xs font-medium pb-2">
                <span className="text-[#6D28F5] font-semibold">{step.output}</span>
            </div>
            <p className="text-body text-sm md:text-base leading-relaxed">{step.description}</p>
        </motion.div>
    );
}

function StepImage({ step, isLeft }: { step: (typeof steps)[number]; isLeft: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`relative aspect-video w-full max-w-md overflow-hidden rounded-2xl border border-border bg-gray-100 shadow-sm will-change-[transform,opacity] ${isLeft ? 'md:ml-auto' : 'md:mr-auto'
                }`}
        >
            <Image
                src={step.src}
                alt={`${step.title} - ${step.subtitle}`}
                fill
                sizes="(max-width: 768px) 92vw, 448px"
                decoding="async"
                className="object-cover"
            />
        </motion.div>
    );
}