
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    HeartPulse,
    ShieldCheck,
    Stethoscope,
    Pill,
    Activity,
    Baby,
    Sparkles,
    Headphones,
    CheckCircle2,
    Leaf,
    Heart,
    Cross,
    ShoppingBag,
} from "lucide-react";

import ScrollReveal from "@/components/website/scroll-reveal";
import AnimatedSection from "@/components/website/animated-section";
import HeroVisual from "@/components/website/hero-visual";
import HeroContent from "@/components/website/hero-content";

const services = [
    {
        icon: Pill,
        title: "Medicine Support",
        description:
            "Explore medicines and healthcare essentials for your everyday needs.",
    },
    {
        icon: Stethoscope,
        title: "Pharmacy Services",
        description:
            "Get support and guidance for your pharmacy-related requirements.",
    },
    {
        icon: Activity,
        title: "Health & Wellness",
        description:
            "Discover wellness essentials to support a healthier lifestyle.",
    },
];

const categories = [
    {
        icon: Pill,
        title: "Medicines",
        description: "Everyday healthcare essentials",
        tone: "bg-[#E5F3EC] text-[#176B50]",
    },
    {
        icon: HeartPulse,
        title: "Wellness",
        description: "Support your daily wellbeing",
        tone: "bg-[#FFF3DE] text-[#A56B13]",
    },
    {
        icon: Baby,
        title: "Baby Care",
        description: "Essentials for little ones",
        tone: "bg-[#EAF0FF] text-[#526EB4]",
    },
    {
        icon: Sparkles,
        title: "Personal Care",
        description: "Care for yourself every day",
        tone: "bg-[#F9EAF0] text-[#B65D7C]",
    },
];

const benefits = [
    "A convenient pharmacy experience",
    "Healthcare and wellness essentials",
    "Customer-focused service",
    "A simple way to explore our offerings",
];

const introItems = [
    {
        icon: ShieldCheck,
        title: "Thoughtful Service",
        description: "Customer-first approach",
        tone: "bg-[#E5F3EC] text-[#176B50] dark:bg-[#176B50]/20 dark:text-[#72C5A2]",
    },
    {
        icon: ShoppingBag,
        title: "Healthcare Essentials",
        description: "Explore our offerings",
        tone: "bg-[#FFF3DE] text-[#A56B13]",
    },
    {
        icon: Headphones,
        title: "Customer Support",
        description: "We're here to help",
        tone: "bg-[#EAF0FF] text-[#526EB4]",
    },
];

export default function HomePage() {
    return (
        <main className="overflow-hidden">

            {/* ================= HERO SECTION ================= */}

            <section className="relative isolate overflow-hidden bg-[#FAFAF5] dark:bg-[#101F19]">

                {/* Animated background elements */}

                <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] animate-pulse rounded-full bg-[#E5F3EC] opacity-80 blur-3xl dark:bg-[#176B50]/15" />

                <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-[400px] w-[400px] animate-pulse rounded-full bg-[#F4B860]/10 blur-3xl" />

                <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#176B50]/5 dark:border-white/5" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

                    {/* Hero content */}

                    <ScrollReveal direction="right" duration={0.9}>
                        <HeroContent />
                    </ScrollReveal>

                    {/* Hero visual */}

                    <ScrollReveal direction="left" delay={0.2} duration={1}>
                        <HeroVisual />
                    </ScrollReveal>

                </div>
            </section>

            {/* ================= INTRO STRIP ================= */}

            <section className="border-y border-border bg-background">

                <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">

                    {introItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <ScrollReveal
                                key={item.title}
                                delay={index * 0.12}
                                duration={0.7}
                            >
                                <div className="group flex items-center gap-4 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-surface">

                                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${item.tone}`}>
                                        <Icon size={23} />
                                    </span>

                                    <div>
                                        <p className="font-semibold">
                                            {item.title}
                                        </p>

                                        <p className="mt-1 text-xs text-muted">
                                            {item.description}
                                        </p>
                                    </div>

                                </div>
                            </ScrollReveal>
                        );
                    })}

                </div>

            </section>

            {/* ================= SERVICES ================= */}

            <section className="bg-background py-20 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <ScrollReveal direction="up">

                        <div className="mx-auto max-w-2xl text-center">

                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                                What We Offer
                            </p>

                            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                                Healthcare support for everyday life
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                                Explore our pharmacy services and discover convenient ways to
                                take care of your everyday health needs.
                            </p>

                        </div>

                    </ScrollReveal>

                    <div className="mt-12 grid gap-5 md:grid-cols-3">

                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <ScrollReveal
                                    key={service.title}
                                    delay={index * 0.15}
                                    duration={0.75}
                                >

                                    <div className="group h-full rounded-2xl border border-border bg-surface p-7 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">

                                        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${index === 1
                                            ? "bg-[#FFF3DE] text-[#A56B13]"
                                            : "bg-[#E5F3EC] text-[#176B50] dark:bg-[#176B50]/20 dark:text-[#72C5A2]"
                                            }`}>
                                            <Icon size={27} />
                                        </span>

                                        <h3 className="mt-6 text-lg font-bold">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted">
                                            {service.description}
                                        </p>

                                        <Link
                                            href="/services"
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                                        >
                                            Learn more

                                            <ArrowUpRight
                                                size={17}
                                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </Link>

                                    </div>

                                </ScrollReveal>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* ================= CATEGORIES ================= */}

            <section className="bg-surface py-20 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <ScrollReveal direction="right">

                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                                    Explore Categories
                                </p>

                                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                    Find what you need
                                </h2>

                                <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                                    Browse healthcare and wellness categories from one convenient place.
                                </p>
                            </div>

                        </ScrollReveal>

                        <ScrollReveal direction="left" delay={0.15}>

                            <Link
                                href="/products"
                                className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary"
                            >
                                View all products

                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>

                        </ScrollReveal>

                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

                        {categories.map((category, index) => {
                            const Icon = category.icon;

                            return (
                                <ScrollReveal
                                    key={category.title}
                                    delay={index * 0.12}
                                    duration={0.7}
                                >

                                    <Link
                                        href="/products"
                                        className="group block h-full rounded-2xl border border-border bg-background p-5 transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 sm:p-7"
                                    >

                                        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${category.tone}`}>
                                            <Icon size={27} />
                                        </span>

                                        <h3 className="mt-5 text-base font-bold sm:text-lg">
                                            {category.title}
                                        </h3>

                                        <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
                                            {category.description}
                                        </p>

                                        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary">
                                            Explore

                                            <ArrowRight
                                                size={15}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </span>

                                    </Link>

                                </ScrollReveal>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* ================= WHY CHOOSE US ================= */}

            <section className="bg-background py-20 sm:py-24">

                <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">

                    {/* Left content */}

                    <ScrollReveal direction="right" duration={0.85}>

                        <div className="relative">

                            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F4B860]/15 blur-3xl" />

                            <div className="relative rounded-[2rem] bg-[#104C3A] p-8 text-white shadow-2xl shadow-[#104C3A]/15 transition-transform duration-500 hover:-translate-y-1 sm:p-12">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F4B860] transition-transform duration-500 hover:rotate-6 hover:scale-110">
                                    <HeartPulse size={34} />
                                </div>

                                <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-[#A5E0C5]">
                                    LAARE Pharmacy
                                </p>

                                <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                                    Making your everyday health journey simpler.
                                </h2>

                                <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                                    We believe that finding healthcare essentials and getting
                                    pharmacy support should feel simple and convenient.
                                </p>

                                <Link
                                    href="/about"
                                    className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#104C3A] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F4B860]"
                                >
                                    Discover LAARE

                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>

                            </div>

                        </div>

                    </ScrollReveal>

                    {/* Right content */}

                    <ScrollReveal direction="left" delay={0.15} duration={0.85}>

                        <div>

                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                                Why LAARE Pharmacy
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                                A pharmacy experience built around your needs.
                            </h2>

                            <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                                Your health matters. Our aim is to make exploring pharmacy
                                services and healthcare essentials easier for you.
                            </p>

                            <div className="mt-8 space-y-5">

                                {benefits.map((benefit, index) => (
                                    <ScrollReveal
                                        key={benefit}
                                        delay={index * 0.1}
                                        duration={0.55}
                                    >

                                        <div className="group flex items-center gap-3 rounded-xl p-2 transition-all duration-300 hover:translate-x-2 hover:bg-surface">

                                            <CheckCircle2
                                                className="shrink-0 text-primary transition-transform duration-300 group-hover:scale-110"
                                                size={21}
                                            />

                                            <span className="text-sm font-medium">
                                                {benefit}
                                            </span>

                                        </div>

                                    </ScrollReveal>
                                ))}

                            </div>

                        </div>

                    </ScrollReveal>

                </div>

            </section>

            {/* ================= CTA ================= */}

            <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">

                <div className="mx-auto max-w-7xl">

                    <AnimatedSection>

                        <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#E5F3EC] px-6 py-14 dark:bg-[#203E30] sm:px-12 lg:px-16">

                            {/* Decorative backgrounds */}

                            <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border-[35px] border-white/20" />

                            <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#176B50]/10 blur-3xl" />

                            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

                                <div className="max-w-2xl">

                                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#176B50] dark:text-[#A5E0C5]">
                                        We're Here for You
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold leading-tight text-[#104C3A] dark:text-white sm:text-4xl">
                                        Have a question? Let's talk about your health needs.
                                    </h2>

                                    <p className="mt-4 text-sm leading-7 text-[#526B60] dark:text-[#B5C9BE]">
                                        Reach out to the LAARE Pharmacy team for assistance and information.
                                    </p>

                                </div>

                                <Link
                                    href="/contact"
                                    className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#176B50] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#176B50]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#104C3A] hover:shadow-xl"
                                >
                                    Contact Us

                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>

                            </div>

                        </div>

                    </AnimatedSection>

                </div>

            </section>

        </main>
    );
}
