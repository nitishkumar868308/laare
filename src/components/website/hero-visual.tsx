
"use client";

import {
    motion,
    useReducedMotion,
    useMotionValue,
    useSpring,
    useTransform,
} from "motion/react";

import {
    Cross,
    Heart,
    HeartPulse,
    Leaf,
    Pill,
    Plus,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export default function HeroVisual() {
    const reduceMotion = useReducedMotion();

    // Interactive 3D card movement
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(
        useTransform(mouseY, [-0.5, 0.5], [5, -5]),
        { stiffness: 120, damping: 20 }
    );

    const rotateY = useSpring(
        useTransform(mouseX, [-0.5, 0.5], [-6, 6]),
        { stiffness: 120, damping: 20 }
    );

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();

        mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const floating = (duration: number, distance: number, delay = 0) => ({
        y: [0, -distance, 0, distance / 2, 0],
        transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
        },
    });

    return (
        <div className="relative mx-auto w-full max-w-[540px] [perspective:1200px]">

            {/* Ambient background glow */}
            <motion.div
                className="absolute -right-10 top-0 h-48 w-48 rounded-full bg-[#F4B860]/30 blur-[75px]"
                animate={reduceMotion ? undefined : {
                    scale: [0.8, 1.5, 0.8],
                    opacity: [0.3, 0.8, 0.3],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
                className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-[#176B50]/25 blur-[85px]"
                animate={reduceMotion ? undefined : {
                    scale: [1.2, 0.8, 1.2],
                    opacity: [0.25, 0.65, 0.25],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Rotating orbit rings */}
            <motion.div
                className="absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#176B50]/15"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
                className="absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9A441]/15"
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
            />

            {/* Orbiting medical symbols */}
            <motion.div
                className="absolute -right-2 top-[15%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-white text-[#176B50] shadow-lg dark:border-white/10 dark:bg-[#203E30] dark:text-[#A5E0C5]"
                animate={reduceMotion ? undefined : {
                    y: [0, -15, 0],
                    rotate: [0, 12, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
                <Plus size={25} strokeWidth={2.5} />
            </motion.div>

            <motion.div
                className="absolute -left-5 top-[55%] z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF3DE] text-[#A56B13] shadow-lg"
                animate={reduceMotion ? undefined : {
                    y: [0, 14, 0],
                    rotate: [0, -25, 0],
                    scale: [1, 1.12, 1],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
                <HeartPulse size={22} />
            </motion.div>

            {/* Floating capsule */}
            <motion.div
                className="absolute -right-3 bottom-[18%] z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] shadow-lg dark:bg-[#294D3B] dark:text-[#A5E0C5]"
                animate={reduceMotion ? undefined : {
                    y: [0, -18, 0],
                    rotate: [0, 18, -10, 0],
                }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <Pill size={22} />
            </motion.div>

            {/* Main interactive card */}
            <motion.div
                onMouseMove={reduceMotion ? undefined : handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative z-10 rounded-[2rem] border border-white/80 bg-white p-4 shadow-[0_30px_90px_-25px_rgba(16,76,58,0.25)] dark:border-white/10 dark:bg-[#1A3026] sm:p-6"
                style={reduceMotion ? undefined : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                animate={reduceMotion ? undefined : {
                    y: [0, -9, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                whileHover={reduceMotion ? undefined : {
                    scale: 1.025,
                    transition: { duration: 0.3 },
                }}
            >

                {/* Animated light sweep */}
                <motion.div
                    className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[2rem]"
                >
                    <motion.div
                        className="absolute -left-1/2 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                        animate={reduceMotion ? undefined : {
                            x: ["0%", "500%"],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            repeatDelay: 3,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>

                {/* Card header */}
                <div className="relative flex items-center justify-between border-b border-[#E8EEE9] pb-5 dark:border-white/10">

                    <div>
                        <motion.p
                            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#78857F] dark:text-[#A7B8AF]"
                            animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Welcome to
                        </motion.p>

                        <h2 className="mt-1 text-xl font-bold text-[#202C28] dark:text-white">
                            LAARE Pharmacy
                        </h2>
                    </div>

                    <motion.span
                        className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] shadow-sm dark:bg-[#176B50]/25 dark:text-[#72C5A2]"
                        animate={reduceMotion ? undefined : {
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <HeartPulse size={27} />

                        <motion.span
                            className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#D9A441]"
                            animate={reduceMotion ? undefined : {
                                scale: [1, 1.5, 1],
                                opacity: [1, 0.5, 1],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.span>
                </div>

                {/* Main visual panel */}
                <div className="relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#E5F3EC] via-[#EDF7F0] to-[#D9EDE2] p-6 dark:from-[#203E30] dark:via-[#254735] dark:to-[#183729] sm:p-8">

                    {/* Rotating rings */}
                    <motion.div
                        className="absolute -right-12 -top-16 h-56 w-56 rounded-full border-[28px] border-white/30"
                        animate={reduceMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.div
                        className="absolute -right-2 top-0 h-40 w-40 rounded-full border border-[#176B50]/15"
                        animate={reduceMotion ? undefined : { rotate: -360 }}
                        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.div
                        className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-[#176B50]/15"
                        animate={reduceMotion ? undefined : {
                            scale: [1, 1.25, 1],
                            rotate: [0, 25, 0],
                        }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Floating decorative dots */}
                    {[0, 1, 2].map((item) => (
                        <motion.span
                            key={item}
                            className="absolute rounded-full bg-[#176B50]/25"
                            style={{
                                width: 7 + item * 3,
                                height: 7 + item * 3,
                                left: `${22 + item * 25}%`,
                                top: `${20 + item * 20}%`,
                            }}
                            animate={reduceMotion ? undefined : {
                                y: [0, -20, 0],
                                opacity: [0.3, 1, 0.3],
                                scale: [0.8, 1.3, 0.8],
                            }}
                            transition={{
                                duration: 3 + item,
                                delay: item * 0.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                    ))}

                    <div className="relative flex min-h-[230px] flex-col justify-between sm:min-h-[260px]">

                        <motion.div
                            className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#176B50] shadow-lg dark:bg-[#294D3B] dark:text-[#A5E0C5]"
                            animate={reduceMotion ? undefined : {
                                y: [0, -10, 0],
                                rotate: [0, 8, -8, 0],
                                boxShadow: [
                                    "0px 8px 15px rgba(23,107,80,0.08)",
                                    "0px 15px 30px rgba(23,107,80,0.22)",
                                    "0px 8px 15px rgba(23,107,80,0.08)",
                                ],
                            }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Cross size={36} strokeWidth={1.8} />

                            <motion.span
                                className="absolute inset-0 rounded-2xl border-2 border-[#176B50]/30"
                                animate={reduceMotion ? undefined : {
                                    scale: [1, 1.5],
                                    opacity: [0.6, 0],
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                            />
                        </motion.div>

                        <div>
                            <motion.p
                                className="text-xs font-bold uppercase tracking-[0.2em] text-[#176B50]/70 dark:text-[#A5E0C5]/70"
                                animate={reduceMotion ? undefined : {
                                    letterSpacing: ["0.15em", "0.22em", "0.15em"],
                                }}
                                transition={{ duration: 5, repeat: Infinity }}
                            >
                                Care for every day
                            </motion.p>

                            <h3 className="mt-2 max-w-xs text-3xl font-bold leading-tight text-[#104C3A] dark:text-white sm:text-4xl">
                                Small steps.
                                <br />
                                Healthier days.
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Bottom cards */}
                <div className="mt-5 grid grid-cols-2 gap-3">

                    <motion.div
                        className="group rounded-xl border border-[#E8EEE9] p-4 dark:border-white/10"
                        whileHover={reduceMotion ? undefined : {
                            y: -9,
                            scale: 1.045,
                            borderColor: "#176B50",
                            boxShadow: "0px 12px 25px rgba(23,107,80,0.12)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            animate={reduceMotion ? undefined : floating(4, 5)}
                        >
                            <Pill className="text-[#176B50] dark:text-[#72C5A2]" size={23} />
                        </motion.div>

                        <p className="mt-3 text-sm font-semibold text-[#202C28] dark:text-white">
                            Medicines
                        </p>

                        <p className="mt-1 text-xs text-[#78857F] dark:text-[#A7B8AF]">
                            Healthcare essentials
                        </p>
                    </motion.div>

                    <motion.div
                        className="group rounded-xl border border-[#E8EEE9] p-4 dark:border-white/10"
                        whileHover={reduceMotion ? undefined : {
                            y: -9,
                            scale: 1.045,
                            borderColor: "#176B50",
                            boxShadow: "0px 12px 25px rgba(23,107,80,0.12)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            animate={reduceMotion ? undefined : {
                                rotate: [0, 12, -12, 0],
                                y: [0, -4, 0],
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                        >
                            <Leaf className="text-[#176B50] dark:text-[#72C5A2]" size={23} />
                        </motion.div>

                        <p className="mt-3 text-sm font-semibold text-[#202C28] dark:text-white">
                            Wellness
                        </p>

                        <p className="mt-1 text-xs text-[#78857F] dark:text-[#A7B8AF]">
                            Everyday wellbeing
                        </p>
                    </motion.div>

                </div>
            </motion.div>

            {/* Floating care information card */}
            <motion.div
                className="absolute -left-5 top-[32%] z-30 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#203E30]/95 sm:flex"
                animate={reduceMotion ? undefined : {
                    y: [0, -16, 0],
                    x: [0, 5, 0],
                    rotate: [0, 2, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: -2 }}
            >
                <motion.span
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3DE] text-[#A56B13]"
                    animate={reduceMotion ? undefined : {
                        scale: [1, 1.15, 1],
                        rotate: [0, -10, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    <Heart size={21} />
                </motion.span>

                <span>
                    <span className="block text-xs font-bold text-[#202C28] dark:text-white">
                        Care comes first
                    </span>

                    <span className="text-[11px] text-[#78857F] dark:text-[#A7B8AF]">
                        Everyday health support
                    </span>
                </span>
            </motion.div>

            {/* Floating quality badge */}
            <motion.div
                className="absolute -bottom-5 right-5 z-30 flex items-center gap-2 rounded-xl border border-white/80 bg-white px-3 py-2.5 shadow-lg dark:border-white/10 dark:bg-[#203E30]"
                animate={reduceMotion ? undefined : {
                    y: [0, 9, 0],
                    rotate: [0, -2, 0],
                }}
                transition={{ duration: 4.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E5F3EC] text-[#176B50] dark:bg-[#176B50]/30 dark:text-[#A5E0C5]">
                    <ShieldCheck size={19} />
                </span>

                <span>
                    <span className="block text-xs font-bold text-[#202C28] dark:text-white">
                        Your wellbeing
                    </span>
                    <span className="text-[10px] text-[#78857F] dark:text-[#A7B8AF]">
                        Matters every day
                    </span>
                </span>

                <Sparkles size={14} className="text-[#D9A441]" />
            </motion.div>

        </div>
    );
}
