
"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import Link from "next/link";
import {
    ArrowRight,
    Mail,
    Phone,
    MapPin,
    Clock,
    MessageCircle,
    ShieldCheck,
    Send,
    HeartPulse,
    Headphones,
    Pill,
} from "lucide-react";

const contactSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(2, "Please enter at least 2 characters.")
        .max(80, "Name is too long.")
        .required("Full name is required."),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email address is required."),
    phone: Yup.string()
        .matches(/^(?:\+254|254|0)[17]\d{8}$/, {
            message: "Enter a valid Kenyan phone number.",
            excludeEmptyString: true,
        }),
    subject: Yup.string().required("Please select an enquiry type."),
    message: Yup.string()
        .trim()
        .min(10, "Message must be at least 10 characters.")
        .max(1000, "Message cannot exceed 1000 characters.")
        .required("Please enter your message."),
});

const enquiryTypes = [
    "General Enquiry",
    "Product Availability",
    "Prescription Enquiry",
    "Pharmacy Services",
    "Order Enquiry",
    "Other",
];

const inputClass =
    "w-full rounded-xl border border-[#176B50]/15 bg-white px-4 py-3.5 text-sm text-[#202C28] outline-none transition placeholder:text-[#9BA69F] focus:border-[#176B50] focus:ring-2 focus:ring-[#176B50]/10 dark:border-white/10 dark:bg-[#1A2B24] dark:text-white dark:placeholder:text-[#84958B]";

const labelClass =
    "mb-2 block text-sm font-semibold text-[#202C28] dark:text-[#E5F3EC]";

export default function ContactPage() {
    const formik = useFormik({
        initialValues: {
            fullName: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
        validationSchema: contactSchema,
        onSubmit: async (values, { resetForm }) => {
            // Demo only: no email, API or pharmacy server is connected.
            // console.info("Validated demo enquiry:", {
            //     ...values,
            //     phone: values.phone || "Not provided",
            // });

            toast.success(
                "Form validated successfully. Live enquiry submission is not connected yet."
            );
            resetForm();
        },
    });

    return (
        <main className="overflow-hidden bg-[#FAFAF5] dark:bg-[#111C18]">
            {/* Hero */}
            <section className="relative bg-[#104C3A] px-5 py-20 text-white sm:py-24">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#176B50] opacity-50 blur-3xl" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#E5F3EC]">
                        <MessageCircle size={16} />
                        Contact LAARE Pharmacy
                    </span>

                    <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        We Would Love to
                        <span className="block text-[#D9A441]">Hear From You.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl leading-8 text-white/75 sm:text-lg">
                        Have a question about our products or pharmacy services?
                        Send us your enquiry and explore how LAARE Pharmacy can help.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
                {/* Left information */}
                <div>
                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#176B50] dark:text-[#80C9A7]">
                        Get in Touch
                    </span>

                    <h2 className="mt-4 text-3xl font-bold leading-tight text-[#202C28] dark:text-white sm:text-4xl">
                        How Can We Assist You?
                    </h2>

                    <p className="mt-5 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                        Whether you have a product enquiry, need information about
                        pharmacy services or have a general question, use the form
                        and tell us how we can assist.
                    </p>

                    <div className="mt-9 space-y-5">
                        {[
                            {
                                icon: Pill,
                                title: "Product Enquiries",
                                description:
                                    "Ask about product information and availability.",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Prescription Enquiries",
                                description:
                                    "Ask about prescription requirements and related assistance.",
                            },
                            {
                                icon: Headphones,
                                title: "General Support",
                                description:
                                    "Share your questions about pharmacy services.",
                            },
                        ].map((item) => (
                            <div key={item.title} className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                    <item.icon size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#202C28] dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-[#78857F] dark:text-[#A7B5AE]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-9 rounded-2xl border border-[#D9A441]/30 bg-[#D9A441]/10 p-5">
                        <div className="flex items-start gap-3">
                            <HeartPulse className="mt-0.5 shrink-0 text-[#A77B22]" size={22} />
                            <div>
                                <h3 className="font-bold text-[#202C28] dark:text-white">
                                    Need Medical Advice?
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[#52635B] dark:text-[#C0CEC6]">
                                    This contact form is not an emergency service. For urgent
                                    medical concerns, contact local emergency services or
                                    seek immediate medical attention.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="rounded-3xl border border-[#176B50]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#1A2B24] sm:p-9">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-[#202C28] dark:text-white">
                            Send Us a Message
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-[#78857F] dark:text-[#A7B5AE]">
                            Fill in the details below. Fields marked with * are required.
                        </p>
                    </div>

                    <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
                        <div>
                            <label htmlFor="fullName" className={labelClass}>
                                Full Name *
                            </label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                autoComplete="name"
                                placeholder="Enter your full name"
                                className={inputClass}
                                value={formik.values.fullName}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.fullName && formik.errors.fullName && (
                                <p className="mt-2 text-xs text-red-600">
                                    {formik.errors.fullName}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="email" className={labelClass}>
                                    Email Address *
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className={inputClass}
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <p className="mt-2 text-xs text-red-600">
                                        {formik.errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="phone" className={labelClass}>
                                    Phone Number
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="+254 7XX XXX XXX"
                                    className={inputClass}
                                    value={formik.values.phone}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.phone && formik.errors.phone && (
                                    <p className="mt-2 text-xs text-red-600">
                                        {formik.errors.phone}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="subject" className={labelClass}>
                                Enquiry Type *
                            </label>
                            <select
                                id="subject"
                                name="subject"
                                className={inputClass}
                                value={formik.values.subject}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            >
                                <option value="">Select enquiry type</option>
                                {enquiryTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                            {formik.touched.subject && formik.errors.subject && (
                                <p className="mt-2 text-xs text-red-600">
                                    {formik.errors.subject}
                                </p>
                            )}
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <label htmlFor="message" className="text-sm font-semibold text-[#202C28] dark:text-[#E5F3EC]">
                                    Your Message *
                                </label>
                                <span className="text-xs text-[#78857F] dark:text-[#A7B5AE]">
                                    {formik.values.message.length}/1000
                                </span>
                            </div>

                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                maxLength={1000}
                                placeholder="How can we help you?"
                                className={`${inputClass} resize-y`}
                                value={formik.values.message}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.message && formik.errors.message && (
                                <p className="mt-2 text-xs text-red-600">
                                    {formik.errors.message}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B50] px-6 py-4 font-semibold text-white transition hover:bg-[#104C3A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Send size={18} />
                            Validate Enquiry
                            <ArrowRight size={18} />
                        </button>

                        <p className="text-center text-xs leading-5 text-[#78857F] dark:text-[#A7B5AE]">
                            Demo form only. Your message is not transmitted or stored.
                        </p>
                    </form>
                </div>
            </section>

            {/* FAQ CTA */}
            <section className="bg-white px-5 py-14 dark:bg-[#17231D]">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#E5F3EC] p-7 dark:bg-[#1D3027] sm:flex-row sm:items-center sm:p-10">
                    <div>
                        <h2 className="text-2xl font-bold text-[#202C28] dark:text-white">
                            Have a Quick Question?
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-[#52635B] dark:text-[#C0CEC6]">
                            Visit our FAQs page to explore answers to common questions.
                        </p>
                    </div>
                    <Link
                        href="/faqs"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#176B50] px-6 py-3.5 font-semibold text-white transition hover:bg-[#104C3A]"
                    >
                        View FAQs <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
