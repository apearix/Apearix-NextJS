"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { TEAM_DATA } from "@/lib/team";
import { SectionHeader } from "../layout/SectionHeader";
import { ArrowRight, Blocks, } from "lucide-react";
import Link from "next/link";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 60,
            damping: 15
        }
    }
};

export default function OurTeam() {
    return (
        <>
            <section id="team" className="scroll-mt-15 bg-surface-alt py-12 sm:py-16 lg:py-24">
                <div  className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 2xl:px-0">
                    <div className="md:flex md:justify-between md:items-end">

                        <SectionHeader
                            badge="Apearix Team"
                            badgeIcon={Blocks}
                            title="Good People. Great Ideas."
                            titleHighlight="Better Technology."
                            subtitle="Our multidisciplinary engineering and design team is dedicated to building software that drives measurable business impact."

                        />
                        <Link
                            href="/careers"
                            className="group mb-10 md:mb-12 inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-white px-7 text-sm font-semibold text-heading transition-all duration-300 hover:border-border-accent hover:text-primary active:scale-[0.98]"
                        >
                            <span>Join Our Team</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {TEAM_DATA.map((member) => (
                            <motion.div
                                key={member.id}
                                variants={itemVariants}
                                className="group relative h-105 w-full rounded-2xl overflow-hidden border border-border bg-surface transition-all duration-500 hover:border-border-accent hover:shadow-[0_16px_36px_var(--color-glow)]"
                            >
                                {/* 1. Full Height Image */}
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover grayscale-[100%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />

                                {/* 2. Dark Bottom Gradient Overlay (for crisp white text readability) */}
                                <div className="absolute inset-0 bg-linear-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />



                                {/* 4. Bottom Content */}
                                <div className="absolute bottom-0 left-0 w-full p-6 z-20 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500">

                                    {/* Name */}
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {member.name}
                                    </h3>

                                    {/* Role */}
                                    {/* <p className="text-primary-light font-semibold text-xs uppercase tracking-wider mb-4">
                                        {member.role}
                                    </p> */}

                                    {/* Separator Line */}
                                    <div className="w-full h-px bg-white/15 mb-3 group-hover:bg-primary transition-colors duration-500" />

                                    {/* Specialty Badge */}
                                    <div className="flex items-center">
                                        <span className="text-[11px] font-medium border border-white/15 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-white/90 tracking-wide group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                                            {member.role}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </>
    );
}