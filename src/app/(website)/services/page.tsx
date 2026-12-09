
import Link from "next/link";
import {
    ArrowRight,
    Pill,
    HeartPulse,
    ClipboardList,
    Stethoscope,
    Activity,
    ShieldCheck,
    ShoppingBag,
    Truck,
    PhoneCall,
    CheckCircle2,
    Clock,
} from "lucide-react";

const services = [
    {
        icon: Pill,
        number: "01",
        title: "Prescription Medicines",
        description:
            "Explore prescription medicine services and get assistance with your medicine-related needs.",
        features: [
            "Prescription-related assistance",
            "Medicine availability enquiries",
            "Responsible medicine guidance",
        ],
    },
    {
        icon: HeartPulse,
        number: "02",
        title: "Over-the-Counter Medicines",
        description:
            "Find everyday healthcare essentials and non-prescription products for common health needs.",
        features: [
            "Everyday healthcare essentials",
            "OTC product enquiries",
            "General product information",
        ],
    },
    {
        icon: Activity,
        number: "03",
        title: "Health & Wellness",
        description:
            "Explore wellness products and healthcare essentials that support your everyday well-being.",
        features: [
            "Personal care essentials",
            "Health and wellness products",
            "Everyday healthcare support",
        ],
    },
    {
        icon: ClipboardList,
        number: "04",
        title: "Prescription Support",
        description:
            "Get information about prescription requirements and assistance with your pharmacy enquiries.",
        features: [
            "Prescription enquiries",
            "Medicine usage information",
            "Pharmacy assistance",
        ],
    },
    {
        icon: ShieldCheck,
        number: "05",
        title: "Healthcare Guidance",
        description:
            "Our pharmacy team aims to provide helpful information and direct customers towards appropriate care.",
        features: [
            "General healthcare information",
            "Product-related guidance",
            "Responsible service",
        ],
    },
    {
        icon: ShoppingBag,
        number: "06",
        title: "Healthcare Essentials",
        description:
            "Explore a range of everyday products and essentials for your personal and family healthcare needs.",
        features: [
            "Personal care products",
            "Family healthcare essentials",
            "Convenient product enquiries",
        ],
    },
];

const highlights = [
    {
        icon: ShieldCheck,
        title: "Customer-Focused Care",
        description: "A welcoming and helpful pharmacy experience.",
    },
    {
        icon: Clock,
        title: "Convenient Enquiries",
        description: "Reach out to us about products and services.",
    },
    {
        icon: PhoneCall,
        title: "Personal Assistance",
        description: "Get in touch with our team for support.",
    },
];

export default function ServicesPage() {
    return (
        <main className="overflow-hidden">
            {/* Hero */}
            <section className="relative bg-[#104C3A] px-5 py-20 text-white sm:py-24 lg:py-28">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#176B50] opacity-50 blur-3xl" />
                <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-[#E5F3EC]">
                            <HeartPulse size={16} />
                            Pharmacy Services
                        </span>

                        <h1 className="mt-7 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                            Healthcare Services
                            <span className="block text-[#D9A441]">With Care.</span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                            Discover pharmacy services and healthcare essentials designed
                            around your everyday needs. At LAARE Pharmacy, your health
                            always matters.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-6 py-3.5 font-semibold text-[#202C28] transition hover:bg-[#edbd5e]"
                            >
                                Enquire About Services
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                            >
                                Explore Products
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="bg-white px-5 py-16 dark:bg-[#17231D] sm:py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            What We Offer
                        </span>
                        <h2 className="mt-4 text-3xl font-bold leading-tight text-[#202C28] dark:text-white sm:text-4xl">
                            Everyday Pharmacy Support, All in One Place
                        </h2>
                    </div>

                    <p className="leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                        From prescription-related enquiries to everyday healthcare
                        essentials, our services are designed to make your pharmacy
                        experience easier. Contact our team to learn more about
                        availability and service details.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="bg-[#FAFAF5] px-5 py-20 dark:bg-[#111C18] sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            Our Services
                        </span>
                        <h2 className="mt-4 text-3xl font-bold text-[#202C28] dark:text-white sm:text-4xl">
                            How We Can Help You
                        </h2>
                        <p className="mt-4 leading-7 text-[#78857F] dark:text-[#A7B5AE]">
                            Explore the different ways LAARE Pharmacy can support your
                            healthcare needs.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => (
                            <article
                                key={service.number}
                                className="group rounded-3xl border border-[#176B50]/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#176B50]/30 hover:shadow-xl dark:border-white/10 dark:bg-[#1A2B24] sm:p-8"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] transition group-hover:bg-[#176B50] group-hover:text-white dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                        <service.icon size={27} />
                                    </div>
                                    <span className="text-sm font-bold tracking-widest text-[#D9A441]">
                                        {service.number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-[#202C28] dark:text-white">
                                    {service.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#78857F] dark:text-[#A7B5AE]">
                                    {service.description}
                                </p>

                                <div className="mt-6 space-y-3">
                                    {service.features.map((feature) => (
                                        <div key={feature} className="flex items-start gap-2.5">
                                            <CheckCircle2
                                                size={17}
                                                className="mt-0.5 shrink-0 text-[#176B50] dark:text-[#80C9A7]"
                                            />
                                            <span className="text-sm text-[#52635B] dark:text-[#C0CEC6]">
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/contact"
                                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#176B50] transition group-hover:gap-3 dark:text-[#80C9A7]"
                                >
                                    Make an Enquiry
                                    <ArrowRight size={17} />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-white px-5 py-20 dark:bg-[#17231D] sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                            The LAARE Experience
                        </span>
                        <h2 className="mt-4 text-3xl font-bold text-[#202C28] dark:text-white sm:text-4xl">
                            Why Choose LAARE Pharmacy?
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {highlights.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-3xl border border-[#176B50]/10 bg-[#FAFAF5] p-8 text-center dark:border-white/10 dark:bg-[#1D3027]"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                    <item.icon size={28} />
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
                    <Stethoscope className="mx-auto text-[#D9A441]" size={38} />
                    <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                        Need Help With a Healthcare Enquiry?
                    </h2>
                    <p className="mt-5 leading-7 text-white/70">
                        Contact LAARE Pharmacy and let our team help you with your
                        questions.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-7 py-3.5 font-semibold text-[#202C28] transition hover:bg-[#edbd5e]"
                    >
                        Contact Our Team
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
