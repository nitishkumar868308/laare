
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
    ArrowRight,
    ShieldCheck,
    Heart,
    Sparkles,
    Stethoscope,
} from "lucide-react";

const phrases = [
    "thoughtful care.",
    "everyday wellness.",
    "better health.",
    "trusted support.",
];

export default function HeroContent() {
    const reduceMotion = useReducedMotion();

    const [phraseIndex, setPhraseIndex] = useState(0);
    const [characterIndex, setCharacterIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const currentPhrase = phrases[phraseIndex];

    // Continuous typing and deleting animation
    useEffect(() => {
        if (reduceMotion) return;

        let timeout: ReturnType<typeof setTimeout>;

        if (!isDeleting && characterIndex < currentPhrase.length) {
            timeout = setTimeout(() => {
                setCharacterIndex((previous) => previous + 1);
            }, 95);
        } else if (!isDeleting && characterIndex === currentPhrase.length) {
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, 1700);
        } else if (isDeleting && characterIndex > 0) {
            timeout = setTimeout(() => {
                setCharacterIndex((previous) => previous - 1);
            }, 45);
        } else {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setPhraseIndex((previous) => (previous + 1) % phrases.length);
            }, 350);
        }

        return () => clearTimeout(timeout);
    }, [characterIndex, currentPhrase, isDeleting, reduceMotion]);

    const displayedText = reduceMotion
        ? phrases[0]
        : currentPhrase.slice(0, characterIndex);

    const entrance = {
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <div className="relative">

            {/* Decorative glow */}
            <motion.div
                className="pointer-events-none absolute -left-12 top-16 h-48 w-48 rounded-full bg-[#176B50]/10 blur-[80px]"
                animate={reduceMotion ? undefined : {
                    scale: [0.8, 1.3, 0.8],
                    opacity: [0.2, 0.55, 0.2],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Top badge */}
            <motion.div
                className="relative mb-7 inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#176B50]/15 bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-[#176B50] shadow-sm dark:border-[#72C5A2]/20 dark:bg-white/5 dark:text-[#A5E0C5]"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduceMotion ? undefined : { scale: 1.05 }}
            >
                <motion.span
                    className="relative flex h-2 w-2"
                    animate={reduceMotion ? undefined : { scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <motion.span
                        className="absolute inline-flex h-full w-full rounded-full bg-[#D9A441]"
                        animate={reduceMotion ? undefined : {
                            scale: [1, 2.5, 1],
                            opacity: [0.7, 0, 0.7],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9A441]" />
                </motion.span>

                YOUR HEALTH, OUR PRIORITY

                <Sparkles size={13} className="ml-1 text-[#D9A441]" />
            </motion.div>

            {/* Main heading */}
            <motion.h1
                className="relative max-w-2xl text-4xl font-bold leading-[1.13] tracking-tight text-[#202C28] dark:text-white sm:text-5xl lg:text-6xl"
                variants={entrance}
                initial="hidden"
                animate="visible"
                transition={{
                    duration: 1,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                Your health deserves

                {/* Typing text */}
                <span className="mt-2 block min-h-[1.25em] text-[#176B50] dark:text-[#72C5A2]">
                    <span>{displayedText}</span>

                    {!reduceMotion && (
                        <motion.span
                            className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[2px] rounded-full bg-[#D9A441]"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                        />
                    )}
                </span>
            </motion.h1>

            {/* Description */}
            <motion.p
                className="mt-6 max-w-xl text-base leading-8 text-[#78857F] dark:text-[#A7B8AF] sm:text-lg"
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45 }}
            >
                Discover medicines, healthcare essentials and wellness support
                with LAARE Pharmacy. A convenient place to explore your everyday
                health needs.
            </motion.p>

            {/* Action buttons */}
            <motion.div
                className="mt-9 flex flex-col gap-3 sm:flex-row"
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
            >

                {/* Primary button */}
                <motion.div
                    whileHover={reduceMotion ? undefined : {
                        y: -5,
                        scale: 1.035,
                    }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                >
                    <Link
                        href="/products"
                        className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#176B50] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#176B50]/20 transition-colors duration-300 hover:bg-[#104C3A] sm:w-auto"
                    >
                        {/* Moving shine */}
                        <motion.span
                            className="absolute -left-1/2 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                            animate={reduceMotion ? undefined : {
                                x: ["0%", "500%"],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                repeatDelay: 2,
                                ease: "easeInOut",
                            }}
                        />

                        <span className="relative z-10">
                            Explore Products
                        </span>

                        <motion.span
                            className="relative z-10"
                            animate={reduceMotion ? undefined : {
                                x: [0, 5, 0],
                            }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <ArrowRight size={18} />
                        </motion.span>
                    </Link>
                </motion.div>

                {/* Secondary button */}
                <motion.div
                    whileHover={reduceMotion ? undefined : {
                        y: -5,
                        scale: 1.035,
                    }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                >
                    <Link
                        href="/contact"
                        className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#176B50]/20 bg-white/70 px-7 py-4 text-sm font-semibold text-[#176B50] transition-all duration-300 hover:border-[#176B50]/40 hover:bg-white hover:shadow-lg dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 sm:w-auto"
                    >
                        <Stethoscope
                            size={17}
                            className="transition-transform duration-300 group-hover:rotate-12"
                        />

                        Talk to Our Team
                    </Link>
                </motion.div>

            </motion.div>

            {/* Trust indicators */}
            <motion.div
                className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#176B50]/10 pt-7 dark:border-white/10"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
            >

                <motion.div
                    className="flex items-center gap-2 text-sm text-[#78857F] dark:text-[#A7B8AF]"
                    animate={reduceMotion ? undefined : {
                        y: [0, -4, 0],
                    }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <motion.span
                        animate={reduceMotion ? undefined : {
                            scale: [1, 1.15, 1],
                        }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                    >
                        <ShieldCheck size={19} className="text-[#176B50] dark:text-[#72C5A2]" />
                    </motion.span>
                    Customer-focused care
                </motion.div>

                <motion.div
                    className="flex items-center gap-2 text-sm text-[#78857F] dark:text-[#A7B8AF]"
                    animate={reduceMotion ? undefined : {
                        y: [0, -4, 0],
                    }}
                    transition={{ duration: 3.5, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
                >
                    <motion.span
                        animate={reduceMotion ? undefined : {
                            scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Heart size={19} className="text-[#176B50] dark:text-[#72C5A2]" />
                    </motion.span>
                    Everyday wellness
                </motion.div>

            </motion.div>

        </div>
    );
}
