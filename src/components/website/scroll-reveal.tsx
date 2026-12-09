
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
}

export default function ScrollReveal({
    children,
    className = "",
    delay = 0,
    duration = 0.7,
    direction = "up",
}: ScrollRevealProps) {
    const shouldReduceMotion = useReducedMotion();

    const directions = {
        up: { y: 45, x: 0 },
        down: { y: -45, x: 0 },
        left: { x: 45, y: 0 },
        right: { x: -45, y: 0 },
        none: { x: 0, y: 0 },
    };

    return (
        <motion.div
            className={className}
            initial={
                shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        ...directions[direction],
                    }
            }
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: shouldReduceMotion ? 0 : duration,
                delay: shouldReduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
