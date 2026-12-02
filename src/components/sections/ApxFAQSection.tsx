'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUpRight, Plus, Minus, FileQuestionIcon } from 'lucide-react';
import Link from 'next/link';
import { SectionHeader } from '../site/layout/SectionHeader';

export interface FAQItem {
    q: string;
    a: string;
}

const faqs: FAQItem[] = [
    {
        q: 'What services does Apearix provide?',
        a: 'We work across website and SEO development, custom software and web applications, Chrome extensions, AI and workflow automation, e-commerce, and cloud infrastructure.',
    },
    {
        q: 'How much does custom software development cost?',
        a: 'Cost depends on scope, complexity, integrations and delivery requirements. Share your goals and requirements with us for a project discussion and estimate.',
    },
    {
        q: 'Does Apearix work with startups?',
        a: 'We can discuss projects at different stages, from early product planning and MVP development to improving an existing platform.',
    },
    {
        q: 'Who owns the source code?',
        a: 'Ownership and licensing are defined in the project agreement. The terms describe transfer of custom client deliverables after full and final payment, subject to retained pre-existing components.',
    },
    {
        q: 'Can you deploy applications on our own servers?',
        a: 'Deployment requirements can be discussed during project planning, including your hosting environment and infrastructure preferences.',
    },
    {
        q: 'Do you provide ongoing maintenance?',
        a: 'Yes. Ongoing technical support, maintenance, security updates and improvements can be scoped as part of an engagement.',
    },
    {
        q: 'Can you integrate AI into existing applications?',
        a: 'We can explore AI and LLM integrations, RAG workflows and automation opportunities based on your current application, data and use case.',
    },
    {
        q: 'How long does a software development project take?',
        a: 'Timelines vary with scope, complexity, integrations and feedback cycles. We define milestones and an expected roadmap after understanding the requirements.',
    },
];

function FAQAccordion({ items }: { items: FAQItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div>
            {items.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                    <div key={faq.q} className="border-b border-border">
                        <button
                            type="button"
                            onClick={() => setOpenIndex(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                        >
                            <span
                                className={`text-base font-medium transition-colors sm:text-lg ${isOpen ? 'text-[#6D28F5]' : 'text-heading group-hover:text-[#6D28F5]'
                                    }`}
                            >
                                {faq.q}
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center     text-[#6D28F5]">
                                {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                            </span>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-5 pr-10 text-sm leading-7 text-body sm:text-base">
                                        {faq.a}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}

export function ApxFAQSection() {
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    };

    return (
        <section
            id="faq"
            className="relative overflow-hidden border-t border-border bg-linear-to-b from-surface to-white py-10 sm:py-16"
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
                <div className="grid items-start gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
                    <div className="lg:sticky lg:top-8">
                        <SectionHeader
                            badge="Got Questions?"
                            badgeIcon={FileQuestionIcon}
                            title="Quick"
                            titleHighlight="Answers."
                            subtitle="Clear answers about how we collaborate, build, deploy and support digital products."
                        />


                        <p className="text-sm text-muted">
                            Have another question?{' '}
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-1 font-bold text-[#6D28F5] hover:text-[#5B21E6]"
                            >
                                Talk to our team.
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </p>
                    </div>

                    <FAQAccordion items={faqs} />
                </div>
            </div>
        </section>
    );
}

export default ApxFAQSection;