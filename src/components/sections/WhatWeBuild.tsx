'use client';

import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Globe, Code2, Cpu, ShoppingBag, Server, Workflow, Blocks } from 'lucide-react';
import Link from 'next/link';
import { SectionHeader } from '../site/layout/SectionHeader';

// --- Data Configuration ---
const services = [
    {
        id: '01',
        title: 'Custom Software',
        description:
            'Software built around how your business actually works. We replace messy spreadsheets and manual work with clean web apps and SaaS products that grow with you.',
        icon: Code2,
        tags: ['Business Web Apps', 'SaaS Products', 'Admin Dashboards', 'Custom APIs'],
    },
    {
        id: '02',
        title: 'Web & SEO',
        description:
            'Fast, mobile-friendly websites designed to show up on Google and bring you real inquiries. Cleanly built from day one so your business looks sharp online.',
        icon: Globe,
        tags: ['Business Websites', 'Google SEO', 'Mobile Friendly', 'Fast Loading'],
    },
    {
        id: '03',
        title: 'Chrome Extensions',
        description:
            'Custom browser extensions that save time on repetitive daily tasks and add handy tools right inside your team or customers browser.',
        icon: Layers,
        tags: ['Browser Tools', 'Task Automation', 'Productivity', 'Chrome Store'],
    },
    {
        id: '04',
        title: 'AI & Automation',
        description:
            'Connect your daily tools and let smart AI assistants handle repetitive tasks. We build practical chat tools and document search that save hours every week.',
        icon: Cpu,
        tags: ['AI Assistants', 'Document Search', 'Workflow Setup', 'Smart Tools'],
    },
    {
        id: '05',
        title: 'E-Commerce Stores',
        description:
            'Simple, fast online stores made for selling. Easy product management, smooth checkout, and trusted payment gateways like Razorpay and Stripe.',
        icon: ShoppingBag,
        tags: ['Online Stores', 'Razorpay & Stripe', 'Order Management', 'Easy Checkout'],
    },
    {
        id: '06',
        title: 'Maintenance & Support',
        description:
            'Ongoing improvements, bug fixes, and technical assistance after launch. We keep your website and software secure, fast, and running smoothly.',
        icon: Server,
        tags: ['Bug Fixes', 'Security Updates', 'Speed Tuning', 'Tech Support'],
    },
];

// --- Animation Variants ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1] as const,
        },
    },
};

export function WhatWeBuild() {
    return (
        <section className="bg-surface-alt py-12 sm:py-16 lg:py-24">
            {/* Subtle background glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
             w-70 h-70 sm:w-md sm:h-md md:w-150 md:h-150 lg:w-175 lg:h-175 
             max-w-[90vw] max-h-[90vw] 
             bg-glow rounded-full 
             blur-[70px] sm:blur-[100px] md:blur-[140px] 
             pointer-events-none"
            />

            <div id="WhatWeDo" className="relative scroll-mt-30 z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">

                <SectionHeader
                    badge="What We Do - Apearix Services"
                    badgeIcon={Blocks}
                    title="Technology That Solves"
                    titleHighlight="Real Business Problems."
                    subtitle="From first line of clean architecture to production scale, we craft dependable digital solutions built around your exact goals."
                />

                {/* --- Services Grid --- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {services.map((service) => {
                        const { id, title, description, icon: Icon, tags } = service;

                        return (
                            <motion.div
                                key={id}
                                variants={cardVariants}
                                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all duration-200  hover:border-border-accent hover:shadow-2xl hover:shadow-glow"
                            >
                                {/* Top metadata & Icon */}
                                <span className="absolute right-8 top-8 text-7xl font-bold  text-muted/10 group-hover:text-primary/20 transition-colors">
                                    {id}
                                </span>
                                <div>
                                    <div className="mb-3 flex items-center justify-between">
                                        <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary transition-all duration-200 group-hover:bg-primary group-hover:text-white">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                    </div>

                                    <h3 className="mb-2 text-2xl font-bold tracking-tight text-primary">
                                        {title}
                                    </h3>

                                    <p className="mb-3 text-sm leading-relaxed text-body sm:text-base">
                                        {description}
                                    </p>
                                </div>

                                {/* Capability Tags & Action Link */}
                                <div>
                                    <div className="mb-3 flex flex-wrap gap-2 pt-4 border-t border-border-subtle">
                                        {tags.map((tag) => (
                                            <span key={tag}
                                                className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface border border-border text-sm font-medium text-body transition-colors group-hover:border-border-accent/60">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-heading transition-colors group-hover:text-primary">
                                        <span>Explore Service</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* --- Bottom CTA Bar --- */}
                <div className="roles-font mt-10 p-8 sm:p-10 rounded-2xl bg-white border border-border-accent flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-1 text-center md:text-left">
                        <h3 className="display-font text-xl sm:text-2xl font-bold text-heading">Need a custom software solution tailored to your stack?</h3>
                        <p className="text-sm text-body">Let's discuss your requirements and engineer something extraordinary together.</p>
                    </div>
                    <Link
                        href="/contact"
                        className="group flex py-2.5 shrink-0 items-center gap-2 rounded-full bg-primary  px-8 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary active:scale-[0.98]"
                    >
                        <span>Start a Conversation</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

            </div>
        </section>
    );
}