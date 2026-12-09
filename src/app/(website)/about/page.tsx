
import Link from "next/link";
import {
    ArrowRight,
    HeartHandshake,
    ShieldCheck,
    Users,
    HeartPulse,
    CheckCircle2,
    Target,
    Eye,
    Award,
} from "lucide-react";

const values = [
    {
        icon: HeartHandshake,
        title: "Patient First",
        description:
            "We put the health and well-being of every customer at the centre of everything we do.",
    },
    {
        icon: ShieldCheck,
        title: "Trust & Quality",
        description:
            "We believe in responsible pharmacy practices and helping customers make informed healthcare choices.",
    },
    {
        icon: Users,
        title: "Personal Care",
        description:
            "Every customer deserves respectful attention, helpful guidance and a welcoming experience.",
    },
    {
        icon: HeartPulse,
        title: "Community Health",
        description:
            "We aim to make everyday healthcare more accessible and convenient for our community.",
    },
];

const commitments = [
    "A customer-friendly pharmacy experience",
    "Healthcare products and everyday essentials",
    "Helpful information and responsible guidance",
    "A convenient way to explore pharmacy services",
];

export default function AboutPage() {
    return (
        <main className="overflow-hidden">
            {/* Hero */}
            <section className="relative bg-[#104C3A] px-5 py-20 text-white sm:py-24 lg:py-28">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#176B50] opacity-50 blur-3xl" />
                <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#E5F3EC]">
                            <HeartPulse size={16} />
                            About LAARE Pharmacy
                        </span>

                        <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                            Your Health Is Our
                            <span className="block text-[#D9A441]">Priority.</span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                            At LAARE Pharmacy, we believe healthcare should feel personal,
                            accessible and dependable. Our goal is to make your everyday
                            healthcare experience simpler and more convenient.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/services"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-6 py-3.5 font-semibold text-[#202C28] transition hover:bg-[#edbd5e]"
                            >
                                Explore Our Services
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="bg-[#FAFAF5] px-5 py-20 dark:bg-[#111C18] sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            Who We Are
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight text-[#202C28] dark:text-white sm:text-4xl">
                            Healthcare That
                            <span className="text-[#176B50] dark:text-[#80C9A7]">
                                {" "}Cares About You
                            </span>
                        </h2>

                        <p className="mt-6 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                            LAARE Pharmacy is built around a simple idea: customers deserve
                            a pharmacy experience where they feel welcomed, respected and
                            supported.
                        </p>

                        <p className="mt-4 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                            Whether you are looking for everyday healthcare essentials,
                            medicines or information about pharmacy services, we want to
                            make your experience straightforward and convenient.
                        </p>

                        <div className="mt-8 space-y-4">
                            {commitments.map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={21}
                                        className="mt-0.5 shrink-0 text-[#176B50] dark:text-[#80C9A7]"
                                    />
                                    <span className="text-sm font-medium text-[#202C28] dark:text-[#E5F3EC]">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-[#D9A441]/20" />
                        <div className="relative rounded-[2rem] border border-[#176B50]/10 bg-white p-8 shadow-xl dark:border-white/10 dark:bg-[#1A2B24] sm:p-12">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                <HeartPulse size={34} />
                            </div>

                            <h3 className="mt-8 text-2xl font-bold text-[#202C28] dark:text-white">
                                Your Health, Our Priority
                            </h3>

                            <p className="mt-4 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                                We want every interaction with LAARE Pharmacy to reflect care,
                                professionalism and a genuine commitment to better everyday
                                healthcare experiences.
                            </p>

                            <div className="mt-8 h-1.5 w-24 rounded-full bg-[#D9A441]" />
                        </div>
                        <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-3xl bg-[#176B50]/10" />
                    </div>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="bg-white px-5 py-20 dark:bg-[#17231D] sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            Our Direction
                        </span>
                        <h2 className="mt-4 text-3xl font-bold text-[#202C28] dark:text-white sm:text-4xl">
                            What Drives Us Forward
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        <div className="rounded-3xl border border-[#176B50]/10 bg-[#FAFAF5] p-8 dark:border-white/10 dark:bg-[#1D3027] sm:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                <Target size={28} />
                            </div>
                            <h3 className="mt-6 text-2xl font-bold text-[#202C28] dark:text-white">
                                Our Mission
                            </h3>
                            <p className="mt-4 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                                To provide a welcoming and dependable pharmacy experience
                                focused on customer care, healthcare accessibility and
                                responsible service.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-[#176B50]/10 bg-[#FAFAF5] p-8 dark:border-white/10 dark:bg-[#1D3027] sm:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                <Eye size={28} />
                            </div>
                            <h3 className="mt-6 text-2xl font-bold text-[#202C28] dark:text-white">
                                Our Vision
                            </h3>
                            <p className="mt-4 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                                To become a trusted pharmacy destination known for a
                                customer-first approach and a convenient, thoughtful
                                healthcare experience.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="bg-[#FAFAF5] px-5 py-20 dark:bg-[#111C18] sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            Our Values
                        </span>
                        <h2 className="mt-4 text-3xl font-bold text-[#202C28] dark:text-white sm:text-4xl">
                            The Values Behind Our Care
                        </h2>
                        <p className="mt-4 leading-7 text-[#78857F] dark:text-[#A7B5AE]">
                            The principles that shape the way we serve our customers.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-3xl border border-[#176B50]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#1A2B24]"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                    <item.icon size={27} />
                                </div>
                                <h3 className="mt-6 text-lg font-bold text-[#202C28] dark:text-white">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#78857F] dark:text-[#A7B5AE]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#104C3A] px-5 py-16 text-center text-white sm:py-20">
                <div className="mx-auto max-w-3xl">
                    <Award className="mx-auto text-[#D9A441]" size={38} />
                    <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                        Let Us Be Part of Your Healthcare Journey
                    </h2>
                    <p className="mt-5 leading-7 text-white/70">
                        Explore our pharmacy services or get in touch with our team.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-7 py-3.5 font-semibold text-[#202C28] transition hover:bg-[#edbd5e]"
                    >
                        Get in Touch
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
