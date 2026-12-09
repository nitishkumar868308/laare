
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    Search,
    ChevronDown,
    ArrowRight,
    HelpCircle,
    MessageCircle,
    ShieldCheck,
    Package,
    Pill,
    CreditCard,
    UserRound,
    X,
} from "lucide-react";

const faqGroups = [
    {
        category: "General",
        icon: HelpCircle,
        questions: [
            {
                question: "What is LAARE Pharmacy?",
                answer:
                    "LAARE Pharmacy is a pharmacy business focused on providing customers with access to medicines, healthcare essentials and pharmacy-related services. Contact the pharmacy for verified business and service information.",
            },
            {
                question: "How can I contact LAARE Pharmacy?",
                answer:
                    "You can use the Contact Us page to prepare an enquiry. The current website demo does not transmit messages, so live contact details and submission channels must be configured by the pharmacy.",
            },
            {
                question: "Where is LAARE Pharmacy located?",
                answer:
                    "The pharmacy's verified physical address has not yet been added to this website. Please check with the pharmacy directly for its current location.",
            },
        ],
    },
    {
        category: "Products & Medicines",
        icon: Pill,
        questions: [
            {
                question: "How can I find a product?",
                answer:
                    "Visit the Products page. You can browse categories, search by product name, filter by catalogue availability and sort the displayed products.",
            },
            {
                question: "Are all medicines available without a prescription?",
                answer:
                    "No. Some medicines are prescription-only and require a valid prescription. The legal classification and dispensing requirements must be checked by the pharmacy for each medicine.",
            },
            {
                question: "Are the displayed product prices final?",
                answer:
                    "No. The current catalogue contains illustrative sample products and prices for design demonstration. Contact LAARE Pharmacy to confirm actual products, prices and availability.",
            },
            {
                question: "Can I ask about a medicine before visiting?",
                answer:
                    "You can prepare a product enquiry through the Contact Us page. Live enquiry delivery is not connected in this demo version.",
            },
        ],
    },
    {
        category: "Orders & Payments",
        icon: CreditCard,
        questions: [
            {
                question: "Can I place an order through this website?",
                answer:
                    "Online ordering and checkout are not connected yet. The current website is a catalogue demonstration, not a live ordering system.",
            },
            {
                question: "Does the website accept M-Pesa payments?",
                answer:
                    "No live M-Pesa payment integration is connected at this stage. Do not make a payment based on any demonstration screen.",
            },
            {
                question: "Can I track my order online?",
                answer:
                    "Order tracking is not available in the current demo. This functionality can be introduced after the customer account and backend systems are implemented.",
            },
        ],
    },
    {
        category: "Account & Privacy",
        icon: UserRound,
        questions: [
            {
                question: "Can I create a customer account?",
                answer:
                    "The demo website includes a customer registration and login interface. It uses local browser storage and is not suitable for real customer accounts or production authentication.",
            },
            {
                question: "Is my personal information stored securely?",
                answer:
                    "This is a frontend demonstration and does not provide production-grade data security. Do not submit real medical information, prescriptions, payment details or sensitive personal information.",
            },
        ],
    },
];

export default function FAQsPage() {
    const [activeCategory, setActiveCategory] = useState("All Questions");
    const [search, setSearch] = useState("");
    const [openQuestion, setOpenQuestion] = useState<string | null>(null);

    const categories = [
        "All Questions",
        ...faqGroups.map((group) => group.category),
    ];

    const filteredGroups = useMemo(() => {
        const query = search.trim().toLowerCase();

        return faqGroups
            .filter(
                (group) =>
                    activeCategory === "All Questions" ||
                    group.category === activeCategory
            )
            .map((group) => ({
                ...group,
                questions: group.questions.filter(
                    (item) =>
                        !query ||
                        item.question.toLowerCase().includes(query) ||
                        item.answer.toLowerCase().includes(query)
                ),
            }))
            .filter((group) => group.questions.length > 0);
    }, [activeCategory, search]);

    const totalResults = filteredGroups.reduce(
        (total, group) => total + group.questions.length,
        0
    );

    return (
        <main className="min-h-screen bg-[#FAFAF5] dark:bg-[#111C18]">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#104C3A] px-5 py-20 text-white sm:py-24">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#176B50] opacity-50 blur-3xl" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#D9A441]">
                        <HelpCircle size={32} />
                    </div>

                    <span className="mt-6 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#E5F3EC]">
                        Help Centre
                    </span>

                    <h1 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
                        Frequently Asked
                        <span className="block text-[#D9A441]">Questions</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
                        Find answers to common questions about our product catalogue,
                        medicines, website features and pharmacy enquiries.
                    </p>

                    <div className="relative mx-auto mt-9 max-w-xl">
                        <Search
                            size={20}
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#78857F]"
                        />
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setOpenQuestion(null);
                            }}
                            placeholder="Search your question..."
                            className="h-14 w-full rounded-2xl border border-white/20 bg-white pl-14 pr-12 text-sm text-[#202C28] outline-none placeholder:text-[#9BA69F] focus:ring-4 focus:ring-[#D9A441]/20"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#78857F] hover:bg-[#E5F3EC]"
                            >
                                <X size={17} />
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
                {/* Category tabs */}
                <div className="flex flex-wrap justify-center gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => {
                                setActiveCategory(category);
                                setOpenQuestion(null);
                            }}
                            className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${activeCategory === category
                                    ? "border-[#176B50] bg-[#176B50] text-white"
                                    : "border-[#176B50]/15 bg-white text-[#52635B] hover:border-[#176B50] dark:border-white/10 dark:bg-[#1A2B24] dark:text-[#C0CEC6]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="mb-7 mt-10 flex items-center justify-between gap-4">
                    <h2 className="text-xl font-bold text-[#202C28] dark:text-white sm:text-2xl">
                        {activeCategory === "All Questions"
                            ? "All Questions"
                            : activeCategory}
                    </h2>
                    <span className="rounded-full bg-[#E5F3EC] px-3 py-1.5 text-xs font-bold text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                        {totalResults} Questions
                    </span>
                </div>

                {filteredGroups.length > 0 ? (
                    <div className="space-y-9">
                        {filteredGroups.map((group) => (
                            <div key={group.category}>
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                        <group.icon size={20} />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#202C28] dark:text-white">
                                        {group.category}
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {group.questions.map((item) => {
                                        const questionId = `${group.category}-${item.question}`;
                                        const isOpen = openQuestion === questionId;

                                        return (
                                            <div
                                                key={questionId}
                                                className={`overflow-hidden rounded-2xl border bg-white transition dark:bg-[#1A2B24] ${isOpen
                                                        ? "border-[#176B50]/40 shadow-md dark:border-[#80C9A7]/30"
                                                        : "border-[#176B50]/10 dark:border-white/10"
                                                    }`}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setOpenQuestion(isOpen ? null : questionId)
                                                    }
                                                    aria-expanded={isOpen}
                                                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                                                >
                                                    <span className="font-semibold leading-7 text-[#202C28] dark:text-white">
                                                        {item.question}
                                                    </span>
                                                    <span
                                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${isOpen
                                                                ? "rotate-180 bg-[#176B50] text-white"
                                                                : "bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]"
                                                            }`}
                                                    >
                                                        <ChevronDown size={19} />
                                                    </span>
                                                </button>

                                                {isOpen && (
                                                    <div className="border-t border-[#176B50]/10 px-5 pb-6 pt-4 dark:border-white/10 sm:px-6">
                                                        <p className="text-sm leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                                                            {item.answer}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-dashed border-[#176B50]/25 bg-white px-6 py-16 text-center dark:border-white/15 dark:bg-[#1A2B24]">
                        <Search
                            size={32}
                            className="mx-auto text-[#176B50] dark:text-[#80C9A7]"
                        />
                        <h3 className="mt-5 text-xl font-bold text-[#202C28] dark:text-white">
                            No Matching Questions
                        </h3>
                        <p className="mt-2 text-sm text-[#78857F] dark:text-[#A7B5AE]">
                            Try another keyword or select a different category.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("All Questions");
                            }}
                            className="mt-5 rounded-xl bg-[#176B50] px-5 py-3 text-sm font-semibold text-white hover:bg-[#104C3A]"
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </section>

            {/* Contact CTA */}
            <section className="bg-white px-5 py-16 dark:bg-[#17231D]">
                <div className="mx-auto max-w-5xl rounded-3xl bg-[#104C3A] px-6 py-12 text-center text-white sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#D9A441]">
                        <MessageCircle size={27} />
                    </div>

                    <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                        Still Have Questions?
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
                        Explore our contact page to prepare an enquiry for LAARE Pharmacy.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D9A441] px-7 py-3.5 font-semibold text-[#202C28] transition hover:bg-[#edbd5e]"
                    >
                        Contact Us
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
