'use client';

import React, { useState } from 'react';
import {
    Mail,
    Phone,
    ArrowUpRight,
    ChevronDown,
    CheckCircle2,
    Loader2,
} from 'lucide-react';

export function ContactSection() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
        website: '',
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = useState('');

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');
        setStatusMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    source_page:
                        typeof window !== 'undefined' ? window.location.pathname : '/contact',
                }),
            });

            if (!response.ok) throw new Error('Failed to send inquiry');

            setStatus('success');
            setStatusMessage('Your inquiry has been sent. We will respond within 24 hours.');
            setFormData({
                fullName: '',
                email: '',
                company: '',
                service: '',
                budget: '',
                message: '',
                website: '',
            });
        } catch {
            setStatus('error');
            setStatusMessage(
                'Could not send automatically right now. Please email contact@apearix.com directly.'
            );
        }
    };

    return (
        <section id="contact" className="scroll-mt-30 bg-surface-alt py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
                <div className="overflow-hidden rounded-4xl bg-[#17102B] border border-border shadow-2xl shadow-[#17102B]/15">
                    <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                        {/* Left Deep-Purple Brand Panel */}
                        <div className="relative overflow-hidden p-8 text-white sm:p-12 lg:p-14">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-45 border-violet-500/10"
                            />

                            <div className="relative flex h-full flex-col justify-between">
                                <div>
                                    <div className="mb-6 inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-violet-300 before:h-px before:w-5 before:bg-current">
                                        Let&apos;s Build Something
                                    </div>

                                    <h2 className="max-w-lg text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tighter text-white">
                                        Have an idea?
                                        <br />
                                        <span className="text-violet-300">Let&apos;s build it.</span>
                                    </h2>

                                    <p className="mt-6 max-w-md text-sm leading-7 text-violet-100/70 sm:text-base">
                                        Whether you&apos;re launching a new digital product, modernizing existing
                                        software or exploring AI-powered solutions, let&apos;s discuss what&apos;s
                                        possible.
                                    </p>
                                </div>

                                {/* Direct Contact Links */}
                                <div className="mt-10 space-y-4">
                                    <a
                                        href="mailto:contact@apearix.com"
                                        className="group flex items-center gap-3.5 text-sm font-medium text-white transition-colors hover:text-violet-200"
                                    >
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 transition-colors group-hover:bg-primary">
                                            <Mail className="h-4 w-4" />
                                        </span>
                                        <span>contact@apearix.com</span>
                                    </a>

                                    <a
                                        href="tel:+917241131839"
                                        className="group flex items-center gap-3.5 text-sm font-medium text-white transition-colors hover:text-violet-200"
                                    >
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 transition-colors group-hover:bg-primary">
                                            <Phone className="h-4 w-4" />
                                        </span>
                                        <span>+91 72411 31839</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Form Panel (Uses global @layer base label, input, select, textarea styles) */}
                        <div className="bg-[#FBFAFE] p-7 sm:p-10 lg:p-12">
                            <div className="mb-7">
                                <h3 className="text-2xl font-bold text-heading">
                                    Tell us about your project
                                </h3>
                                <p className="mt-2 text-sm text-muted">
                                    Share a few details and we&apos;ll know where to start.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                                {/* Invisible honeypot field for bot filtering */}
                                <input
                                    type="text"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="hidden"
                                />
                                <div>
                                    <label htmlFor="fullName" className="block text-heading">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Your name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-heading">
                                        Work Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="you@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="company" className="block text-heading">
                                        Company Name
                                    </label>
                                    <input
                                        id="company"
                                        name="company"
                                        type="text"
                                        autoComplete="organization"
                                        placeholder="Company (optional)"
                                        value={formData.company}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-heading">
                                        Service Required <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="service"
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className="appearance-none pr-10"
                                        >
                                            <option value="">Select a service</option>
                                            <option value="Website & SEO">Website &amp; SEO</option>
                                            <option value="Custom Software">Custom Software</option>
                                            <option value="Chrome Extensions">Chrome Extensions</option>
                                            <option value="AI & Automation">AI &amp; Automation</option>
                                            <option value="E-commerce">E-commerce</option>
                                            <option value="Cloud & Maintenance">Cloud &amp; Maintenance</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="budget" className="block text-heading">
                                        Project Budget
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="budget"
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            className="appearance-none pr-10"
                                        >
                                            <option value="">Prefer not to say</option>
                                            <option value="Under ₹50,000">Under ₹50,000</option>
                                            <option value="₹50,000 – ₹2,00,000">₹50,000 – ₹2,00,000</option>
                                            <option value="₹2,00,000 – ₹5,00,000">₹2,00,000 – ₹5,00,000</option>
                                            <option value="₹5,00,000+">₹5,00,000+</option>
                                            <option value="To be discussed">To be discussed</option>
                                        </select>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="message" className="block text-heading">
                                        Project Description <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        placeholder="Tell us what you want to build..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="min-h-[110px] resize-y"
                                    />
                                </div>

                                <div className="sm:col-span-2 pt-1">
                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(109,40,245,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_14px_30px_rgba(109,40,245,0.25)] disabled:pointer-events-none disabled:opacity-60"
                                    >
                                        {status === 'submitting' ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                <span>Sending Inquiry...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Project Inquiry</span>
                                                <ArrowUpRight className="h-4 w-4" />
                                            </>
                                        )}
                                    </button>

                                    {statusMessage && (
                                        <p
                                            role="status"
                                            aria-live="polite"
                                            className={`mt-3 flex items-center gap-1.5 text-xs leading-5 ${status === 'success' ? 'text-emerald-700' : 'text-rose-600'
                                                }`}
                                        >
                                            {status === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                                            <span>{statusMessage}</span>
                                        </p>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;