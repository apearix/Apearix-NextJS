'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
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
        // Team strategy & discovery discussion
        src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    },
    {
        number: '02',
        title: 'Plan',
        subtitle: 'Turn the idea into a clear roadmap.',
        description:
            'We define the right solution, technology, architecture, priorities, timeline, and milestones before development begins.',
        output: 'Strategy · Architecture · Roadmap',
        // System architecture, wireframes & roadmap planning
        src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    },
    {
        number: '03',
        title: 'Design & Build',
        subtitle: 'Turn the plan into a working product.',
        description:
            'We design intuitive experiences and develop the product in focused iterations, keeping you involved throughout the process.',
        output: 'UI/UX · Development · Iterations',
        // Clean code & modern software engineering workspace
        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    },
    {
        number: '04',
        title: 'Test & Launch',
        subtitle: 'Make it ready for the real world.',
        description:
            'We test functionality, performance, responsiveness, security, and integrations before deploying the product to production.',
        output: 'QA · Optimization · Deployment',
        // Performance testing, QA & deployment monitoring
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    },
    {
        number: '05',
        title: 'Grow',
        subtitle: 'Launch is the beginning, not the end.',
        description:
            'We help monitor, maintain, improve, and scale your product as your users and business grow.',
        output: 'Support · Optimization · Scaling',
        // Product analytics, scaling & continuous growth metrics
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    },
];

export function HowWeWork() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center'],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 20,
        restDelta: 1,
    });

    return (
        <section id="process" className="bg-white py-10 sm:py-16 lg:py-20">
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
                    <div className="absolute left-8 sm:left-9 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 md:-translate-x-1/2" />

                    {/* Animated Progress Line */}
                    <motion.div
                        style={{ scaleY, transformOrigin: 'top' }}
                        className="absolute left-8 sm:left-11.25 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#6D28F5] md:-translate-x-1/2"
                    />

                    <div className="relative">
                        {steps.map((step, index) => {
                            const isEvenIndex = index % 2 === 0;

                            return (
                                <div key={step.number} className="relative mb-12 sm:mb-16 md:mb-24 last:mb-0">
                                    <div className="flex items-start gap-4  md:gap-8 xl:gap-14">
                                        {/* Desktop Left Column (Text on Even, 16:9 Image on Odd) */}
                                        <div className="hidden md:flex flex-1 items-center justify-end">
                                            {isEvenIndex ? (
                                                <StepContent step={step} isLeft={true} />
                                            ) : (
                                                <StepImage step={step} isLeft={true} />
                                            )}
                                        </div>

                                        {/* Step Badge */}
                                        <div className="relative z-10 shrink-0 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-white border-2 border-[#6D28F5] flex items-center justify-center font-bold text-[#6D28F5] shadow-sm text-xs sm:text-sm md:text-base">
                                            {step.number}
                                        </div>

                                        {/* Right Column (16:9 Image on Even, Text on Odd; Mobile shows both stacked) */}
                                        <div className="flex-1 min-w-0 text-left">
                                            {!isEvenIndex ? (
                                                <div className="space-y-4">
                                                    <StepContent step={step} isLeft={false} />
                                                    <div className="md:hidden">
                                                        <StepImage step={step} isLeft={false} />
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="md:hidden space-y-4">
                                                        <StepContent step={step} isLeft={false} />
                                                        <StepImage step={step} isLeft={false} />
                                                    </div>
                                                    <div className="hidden md:flex items-center justify-start">
                                                        <StepImage step={step} isLeft={false} />
                                                    </div>
                                                </>
                                            )}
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

function StepContent({ step, isLeft }: { step: (typeof steps)[number]; isLeft: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`max-w-md ${isLeft ? 'md:mr-0' : 'md:mr-auto md:ml-0 text-left'}`}
        >
            <h3 className="text-xl md:text-2xl font-bold text-heading mb-1.5">{step.title}</h3>
            <div className={`flex items-center gap-2 text-xs font-medium pb-2 ${isLeft ? '' : 'justify-start'}`}>
                <span className="text-[#6D28F5] font-semibold">{step.output}</span>
            </div>
            <p className="text-body text-sm md:text-base leading-relaxed">
                {step.description}
            </p>
        </motion.div>
    );
}

function StepImage({ step, isLeft }: { step: (typeof steps)[number]; isLeft: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`relative aspect-video w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-sm ${isLeft ? 'md:ml-auto' : 'md:mr-auto'
                }`}
        >
            <Image
                src={step.src}
                alt={`${step.title} - ${step.subtitle}`}
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover"
            />
        </motion.div>
    );
}