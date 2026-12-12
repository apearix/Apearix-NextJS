'use client';

import { useEffect, useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    Bot,
    BrainCircuit,
    CheckCircle2,
    Cpu,
    Database,
    FileSearch,
    Globe,
    LayoutDashboard,
    LayoutTemplate,
    MessageSquare,
    PlayCircle,
    Search,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Webhook,
    Zap,
    type LucideIcon,
} from 'lucide-react';

type PhaseKey = 'websites' | 'apps' | 'ai' | 'automation';
interface NodeItem {
    id: string;
    label: string;
    x: number;
    y: number;
    icon: LucideIcon;
}

interface PhaseConfig {
    key: PhaseKey;
    label: string;
    stack: string;
    summary: string;
    icon: LucideIcon;
    nodes: NodeItem[];
}


const PHASES: PhaseConfig[] = [
    {
        key: 'websites',
        label: 'Websites',
        stack: 'Next.js · React · Tailwind · SEO',
        summary: 'Fast, responsive business websites and web platforms built for clarity, trust, and conversions.',
        icon: Globe,
        nodes: [
            { id: 'n1', label: 'CLEAN UI / UX', x: -86, y: -48, icon: LayoutTemplate },
            { id: 'n2', label: 'FAST SPEED', x: -86, y: 52, icon: Zap },
            { id: 'n3', label: 'SEO & CONTENT', x: 86, y: 52, icon: Search },
            { id: 'n4', label: 'SECURITY', x: 86, y: -48, icon: ShieldCheck },
        ],
    },
    {
        key: 'apps',
        label: 'Web & Apps',
        stack: 'Flutter · Kotlin · NestJS · PostgreSQL',
        summary: 'Custom web applications and Android/iOS mobile apps engineered to run your daily operations smoothly.',
        icon: Smartphone,
        nodes: [
            { id: 'n1', label: 'MOBILE & WEB', x: 0, y: -74, icon: Smartphone },
            { id: 'n2', label: 'API & LOGIC', x: -90, y: 34, icon: Webhook },
            { id: 'n3', label: 'DATABASE', x: 90, y: 34, icon: Database },
            { id: 'n4', label: 'ADMIN PANEL', x: 0, y: 74, icon: LayoutDashboard },
        ],
    },
    {
        key: 'ai',
        label: 'AI Integration',
        stack: 'Smart Chat · Search · AI Features',
        summary: 'Practical AI features added directly into your websites and apps to assist users and save team hours.',
        icon: Cpu,
        nodes: [
            { id: 'n1', label: 'YOUR DATA', x: 0, y: -74, icon: FileSearch },
            { id: 'n2', label: 'SMART LOGIC', x: -88, y: 36, icon: BrainCircuit },
            { id: 'n3', label: 'APP CONNECT', x: 88, y: 36, icon: Webhook },
            { id: 'n4', label: 'INSTANT HELP', x: 0, y: 74, icon: Sparkles },
        ],
    },
    {
        key: 'automation',
        label: 'Automation',
        stack: 'WhatsApp · Lead Routing · Workflows',
        summary: 'Automated workflows that handle follow-ups, form leads, notifications, and daily repetitive tasks.',
        icon: Bot,
        nodes: [
            { id: 'n1', label: 'NEW LEAD', x: -76, y: -54, icon: Zap },
            { id: 'n2', label: 'AUTO CHECK', x: -76, y: 54, icon: CheckCircle2 },
            { id: 'n3', label: 'WHATSAPP & CRM', x: 76, y: 54, icon: MessageSquare },
            { id: 'n4', label: 'INSTANT ACTION', x: 76, y: -54, icon: PlayCircle },
        ],
    },
];

export default function ApearixFlow() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [userSelected, setUserSelected] = useState(false);
    const prefersReducedMotion = useReducedMotion();
    const uid = useId();
    const lineGradId = `apearix-line-${uid}`;
    const logoGradId = `apearix-logo-${uid}`;

    // Gentle 6.5s auto-play that pauses on hover or manual tab click
    useEffect(() => {
        if (prefersReducedMotion || isHovered || userSelected) return;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % PHASES.length);
        }, 4000);

        return () => clearInterval(timer);
    }, [prefersReducedMotion, isHovered, userSelected]);

    const handleTabClick = (idx: number) => {
        setActiveIndex(idx);
        setUserSelected(true);
    };

    const activePhase = PHASES[activeIndex];
    const [n1, n2, n3, n4] = activePhase.nodes;
    const springTransition = prefersReducedMotion
        ? { duration: 0 }
        : { type: 'spring' as const, stiffness: 150, damping: 22 };

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full rounded-3xl border border-border bg-white p-4 sm:p-6 shadow-[0_12px_40px_-15px_rgba(17,24,39,0.08)]"
        >
            {/* Accessible Capability Tabs */}
            <div
                role="tablist"
                aria-label="Apearix engineering capabilities"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-surface-alt border border-border-subtle"
            >
                {PHASES.map((phase, idx) => {
                    const Icon = phase.icon;
                    const isActive = idx === activeIndex;
                    return (
                        <button
                            key={phase.key}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`${uid}-panel-${phase.key}`}
                            id={`${uid}-tab-${phase.key}`}
                            onClick={() => handleTabClick(idx)}
                            className={`relative flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${isActive ? 'text-white' : 'text-muted hover:text-heading'
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId={`activeFlowTab-${uid}`}
                                    transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                                    className="absolute inset-0 rounded-xl bg-primary"
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-1.5">
                                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{phase.label}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Compact SVG Architecture Diagram with Real Node Icons */}
            <div className="relative h-[230px] sm:h-[255px] w-full flex items-center justify-center my-3">
                <svg
                    viewBox="-160 -108 320 216"
                    role="img"
                    aria-label={`${activePhase.label} architecture diagram showing ${activePhase.nodes.map((n) => n.label).join(', ')} connected to Apearix core`}
                    className="w-full h-full overflow-visible"
                >
                    <defs>
                        <linearGradient id={lineGradId} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="rgba(109,40,245,0.12)" />
                            <stop offset="50%" stopColor="rgba(109,40,245,0.38)" />
                            <stop offset="100%" stopColor="rgba(109,40,245,0.12)" />
                        </linearGradient>
                        <linearGradient id={logoGradId} x1="518" y1="128" x2="518" y2="827" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#D34CFF" />
                            <stop offset="45%" stopColor="#8228E8" />
                            <stop offset="100%" stopColor="#4D20D8" />
                        </linearGradient>
                    </defs>

                    {/* Subtle Perimeter Connections */}
                    <motion.line stroke={`url(#${lineGradId})`} strokeWidth="1" animate={{ x1: n1.x, y1: n1.y, x2: n2.x, y2: n2.y }} transition={springTransition} />
                    <motion.line stroke={`url(#${lineGradId})`} strokeWidth="1" animate={{ x1: n2.x, y1: n2.y, x2: n3.x, y2: n3.y }} transition={springTransition} />
                    <motion.line stroke={`url(#${lineGradId})`} strokeWidth="1" animate={{ x1: n3.x, y1: n3.y, x2: n4.x, y2: n4.y }} transition={springTransition} />
                    <motion.line stroke={`url(#${lineGradId})`} strokeWidth="1" animate={{ x1: n4.x, y1: n4.y, x2: n1.x, y2: n1.y }} transition={springTransition} />

                    {/* Center Spokes + Subtle Data Signal */}
                    {activePhase.nodes.map((node, i) => (
                        <g key={`spoke-${node.id}`}>
                            <motion.line
                                x1="0"
                                y1="0"
                                stroke={`url(#${lineGradId})`}
                                strokeWidth="1.25"
                                animate={{ x2: node.x, y2: node.y }}
                                transition={springTransition}
                            />
                            {!prefersReducedMotion && (
                                <motion.line
                                    x1="0"
                                    y1="0"
                                    stroke="#6D28F5"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeDasharray="3 20"
                                    animate={{
                                        x2: node.x,
                                        y2: node.y,
                                        strokeDashoffset: [0, -92],
                                    }}
                                    transition={{
                                        x2: springTransition,
                                        y2: springTransition,
                                        strokeDashoffset: { duration: 2.2 + i * 0.25, repeat: Infinity, ease: 'linear' },
                                    }}
                                />
                            )}
                        </g>
                    ))}

                    {/* Satellite Nodes with Contextual Lucide Icons */}
                    {activePhase.nodes.map((node) => {
                        const NodeIcon = node.icon;
                        return (
                            <motion.g
                                key={node.id}
                                animate={{ x: node.x, y: node.y }}
                                transition={springTransition}
                            >
                                <circle r="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.3" />
                                <circle r="11.5" fill="#F4F0FF" />
                                {/* Centered Lucide Icon inside SVG node */}
                                <g transform="translate(-6.5, -6.5)">
                                    <NodeIcon size={13} strokeWidth={2.2} color="#6D28F5" />
                                </g>

                                {/* Node Pill Label */}
                                <g transform="translate(0, 23)">
                                    <text
                                        y="2.8"
                                        textAnchor="middle"
                                        fill="#111827"
                                        fontSize="8.5"
                                        fontWeight="700"
                                        letterSpacing="0.06em"
                                        stroke="#FFFFFF"
                                        strokeWidth={3}
                                        paintOrder="stroke"
                                    >
                                        {node.label}
                                    </text>
                                </g>
                            </motion.g>
                        );
                    })}

                    {/* Primary Center Core Hub with Apearix Logo */}
                    <g>
                        <circle cx="0" cy="0" r="27" fill="#F4F0FF" opacity="0.7" />
                        <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#6D28F5" strokeWidth="1.75" />
                        <g transform="translate(-12.5, -11.5) scale(0.024)">
                            <path
                                d="M 518 128 L 699 446 L 568 598 L 738 827 L 622 827 L 518 670 L 413 827 L 297 827 L 468 598 L 336 446 Z M 518 317 L 587 438 L 518 527 L 449 438 Z"
                                fill={`url(#${logoGradId})`}
                                fillRule="evenodd"
                                clipRule="evenodd"
                            />
                            <path d="M 310 492 L 383 572 L 231 827 L 117 827 Z" fill={`url(#${logoGradId})`} />
                            <path d="M 725 492 L 918 827 L 803 827 L 652 572 Z" fill={`url(#${logoGradId})`} />
                        </g>
                    </g>
                </svg>
            </div>

            {/* Compact Bottom Capability Readout */}
            <div
                role="tabpanel"
                id={`${uid}-panel-${activePhase.key}`}
                aria-labelledby={`${uid}-tab-${activePhase.key}`}
                className="rounded-2xl border border-border-subtle bg-surface px-4 py-3.5"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activePhase.key}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-1"
                    >
                        <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                            {activePhase.stack}
                        </p>
                        <p className="text-xs sm:text-[13px] text-body leading-relaxed">
                            {activePhase.summary}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}