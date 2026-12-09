
import Link from "next/link";
import {
    HeartPulse,
    ShieldCheck,
    Leaf,
    Activity,
    Apple,
    Droplets,
    Brain,
    Sun,
    Stethoscope,
    ArrowRight,
    CheckCircle2,
    Sparkles,
    Heart,
    Pill,
} from "lucide-react";

const categories = [
    {
        title: "Vitamins & Supplements",
        description: "Explore everyday nutritional supplements and wellness essentials.",
        icon: Pill,
        color: "bg-amber-500/10 text-amber-600",
    },
    {
        title: "Personal Care",
        description: "Discover personal hygiene and daily self-care essentials.",
        icon: Heart,
        color: "bg-pink-500/10 text-pink-600",
    },
    {
        title: "First Aid",
        description: "Explore basic first-aid supplies for everyday preparedness.",
        icon: ShieldCheck,
        color: "bg-red-500/10 text-red-500",
    },
    {
        title: "Health Monitoring",
        description: "Browse devices that can help monitor everyday health measurements.",
        icon: Activity,
        color: "bg-blue-500/10 text-blue-600",
    },
    {
        title: "Nutrition & Hydration",
        description: "Learn about balanced nutrition and maintaining hydration.",
        icon: Droplets,
        color: "bg-cyan-500/10 text-cyan-600",
    },
    {
        title: "Healthy Lifestyle",
        description: "Explore general wellness habits and everyday self-care.",
        icon: Leaf,
        color: "bg-emerald-500/10 text-emerald-600",
    },
];

const wellnessTips = [
    {
        icon: Droplets,
        title: "Stay Hydrated",
        description: "Drink water regularly throughout the day and pay attention to your body's hydration needs.",
    },
    {
        icon: Apple,
        title: "Balanced Nutrition",
        description: "Aim for a varied diet that includes fruits, vegetables and other nutritious foods.",
    },
    {
        icon: Activity,
        title: "Keep Moving",
        description: "Include regular physical activity that suits your ability and personal circumstances.",
    },
    {
        icon: Sun,
        title: "Prioritise Rest",
        description: "Maintain a consistent sleep routine and give yourself time to recover.",
    },
    {
        icon: Brain,
        title: "Care for Your Mind",
        description: "Make time for relaxation, meaningful connections and activities you enjoy.",
    },
    {
        icon: HeartPulse,
        title: "Regular Health Checks",
        description: "Follow appropriate health screening and check-up advice from qualified professionals.",
    },
];

const services = [
    "General pharmacy and wellness essentials",
    "Prescription medicine support",
    "Everyday personal care products",
    "Basic first-aid supplies",
    "Health and wellness product guidance",
    "General healthcare information",
];

export default function HealthWellnessPage() {
    return (
        <main className="overflow-hidden bg-background">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#104C3A] text-white">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#176B50] opacity-60 blur-3xl" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#E5F3EC]">
                            <Sparkles size={14} /> YOUR WELLNESS MATTERS
                        </span>

                        <h1 className="mt-7 max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                            Small Steps.
                            <span className="block text-[#D9A441]">Healthier Living.</span>
                        </h1>

                        <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                            Discover everyday wellness essentials, personal care products
                            and helpful information to support your health journey.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#202C28] transition hover:bg-[#e8b95b]"
                            >
                                Explore Products <ArrowRight size={17} />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Contact Us
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-6 text-xs text-white/75">
                            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#D9A441]" /> Health-conscious choices</span>
                            <span className="flex items-center gap-2"><HeartPulse size={16} className="text-[#D9A441]" /> Everyday wellness</span>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-md">
                        <div className="absolute inset-5 rounded-[3rem] bg-[#D9A441]/20 blur-2xl" />
                        <div className="relative rounded-[2.5rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-8">
                            <div className="rounded-[2rem] bg-[#FAFAF5] p-6 text-[#202C28] sm:p-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50]">
                                        <HeartPulse size={27} />
                                    </div>
                                    <span className="rounded-full bg-[#E5F3EC] px-3 py-1.5 text-[10px] font-bold text-[#176B50]">
                                        WELLNESS FIRST
                                    </span>
                                </div>
                                <h2 className="mt-7 text-2xl font-extrabold leading-tight">
                                    Make your health a daily priority.
                                </h2>
                                <p className="mt-3 text-xs leading-6 text-[#78857F]">
                                    Build healthy habits with practical everyday choices and
                                    appropriate professional guidance.
                                </p>

                                <div className="mt-7 space-y-3">
                                    {[
                                        "Choose balanced nutrition",
                                        "Stay active every day",
                                        "Make time for good rest",
                                        "Seek professional advice when needed",
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                                            <CheckCircle2 size={17} className="shrink-0 text-[#176B50]" />
                                            <span className="text-xs font-semibold">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#176B50] p-4 text-white">
                                    <Heart size={20} className="text-[#D9A441]" />
                                    <div>
                                        <p className="text-xs font-bold">Your Health, Our Priority</p>
                                        <p className="mt-1 text-[10px] text-white/70">LAARE Pharmacy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-primary">A healthier everyday</span>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                        Wellness begins with informed choices
                    </h2>
                    <p className="mt-5 text-sm leading-7 text-muted">
                        Looking after your health involves more than choosing products.
                        It also means understanding your everyday needs, making informed
                        decisions and seeking qualified healthcare advice when necessary.
                        LAARE Pharmacy aims to make exploring everyday healthcare and
                        wellness essentials easier.
                    </p>
                </div>
            </section>

            {/* Categories */}
            <section className="bg-soft py-16 dark:bg-[#142B23] lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[2px] text-primary">Explore wellness</span>
                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-heading">Wellness Categories</h2>
                            <p className="mt-2 text-sm text-muted">Explore different areas of everyday health and personal care.</p>
                        </div>
                        <Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                            Browse all products <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((category) => {
                            const Icon = category.icon;
                            return (
                                <Link
                                    href="/products"
                                    key={category.title}
                                    className="group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
                                >
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.color}`}>
                                        <Icon size={23} />
                                    </div>
                                    <h3 className="mt-5 text-base font-bold text-heading">{category.title}</h3>
                                    <p className="mt-2 min-h-12 text-xs leading-6 text-muted">{category.description}</p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary">
                                        Explore category <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Wellness tips */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto mb-10 max-w-2xl text-center">
                    <span className="text-xs font-bold uppercase tracking-[2px] text-primary">Everyday inspiration</span>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-heading">Simple Wellness Habits</h2>
                    <p className="mt-3 text-sm leading-7 text-muted">
                        Small, consistent habits can support general wellbeing.
                        Choose what works for your circumstances.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {wellnessTips.map((tip, index) => {
                        const Icon = tip.icon;
                        return (
                            <div key={tip.title} className="rounded-2xl border border-border bg-card p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-primary dark:bg-[#1C3D30]">
                                        <Icon size={23} />
                                    </div>
                                    <span className="text-3xl font-black text-primary/10">0{index + 1}</span>
                                </div>
                                <h3 className="mt-5 text-base font-bold text-heading">{tip.title}</h3>
                                <p className="mt-2 text-xs leading-6 text-muted">{tip.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Pharmacy support */}
            <section className="bg-soft py-16 dark:bg-[#142B23] lg:py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[2px] text-primary">How we can help</span>
                        <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
                            Everyday pharmacy and wellness essentials
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-muted">
                            Explore pharmacy products and learn more about everyday
                            healthcare essentials. For personal medical advice, diagnosis
                            or treatment decisions, always consult a qualified healthcare
                            professional.
                        </p>
                        <Link href="/services" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover">
                            Explore Our Services <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                        <div className="flex items-center gap-3 border-b border-border pb-5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-primary dark:bg-[#1C3D30]">
                                <Stethoscope size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-heading">Pharmacy Support</h3>
                                <p className="mt-1 text-xs text-muted">Explore our pharmacy services</p>
                            </div>
                        </div>
                        <div className="space-y-4 pt-6">
                            {services.map((service) => (
                                <div key={service} className="flex items-start gap-3">
                                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
                                    <p className="text-xs leading-5 text-muted">{service}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#104C3A] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
                    <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/5" />
                    <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#D9A441]/10" />
                    <div className="relative mx-auto max-w-2xl">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#D9A441]">
                            <HeartPulse size={28} />
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Make wellness part of your everyday.
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-white/70">
                            Explore LAARE Pharmacy products and services for your everyday
                            healthcare and personal care needs.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link href="/products" className="rounded-xl bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#202C28] hover:bg-[#e8b95b]">
                                Explore Products
                            </Link>
                            <Link href="/contact" className="rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Medical disclaimer */}
            <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
                    <p className="text-xs font-bold text-heading">Health Information Disclaimer</p>
                    <p className="mt-2 text-xs leading-6 text-muted">
                        The information on this page is for general educational purposes
                        only. It is not medical advice and should not replace consultation,
                        diagnosis or treatment from a qualified healthcare professional.
                        Product availability and suitability should be confirmed with the
                        pharmacy. Always follow professional advice and product instructions.
                    </p>
                </div>
            </section>
        </main>
    );
}
