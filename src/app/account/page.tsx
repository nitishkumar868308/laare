
"use client";

import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Heart,
    ShieldCheck,
    ShoppingBag,
    Package,
    UserRound,
    Clock3,
    Sparkles,
    Stethoscope,
    Pill,
    ChevronRight,
    CircleCheck,
} from "lucide-react";

import { useAuth } from "@/contexts/auth-context";

const benefits = [
    {
        icon: ShieldCheck,
        title: "Trusted Pharmacy",
        description: "A convenient place to explore healthcare essentials.",
    },
    {
        icon: Heart,
        title: "Your Wellness",
        description: "Discover products for your everyday healthcare needs.",
    },
    {
        icon: Clock3,
        title: "Easy Access",
        description: "Explore the LAARE Pharmacy catalogue whenever you need.",
    },
];

export default function AccountDashboard() {
    const { user } = useAuth();

    const firstName = user?.fullName?.trim().split(/\s+/)[0] || "Customer";

    const initials =
        user?.fullName
            ?.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase())
            .join("") || "C";

    return (
        <div className="space-y-8">
            {/* Welcome section */}
            <section className="relative isolate overflow-hidden rounded-[28px] bg-[#104C3A] px-6 py-8 text-white sm:px-9 sm:py-10 lg:px-11 lg:py-12">
                <div className="pointer-events-none absolute -right-16 -top-28 -z-10 h-80 w-80 rounded-full border-[50px] border-white/[0.06]" />
                <div className="pointer-events-none absolute -bottom-40 right-[25%] -z-10 h-80 w-80 rounded-full border-[45px] border-white/[0.05]" />

                <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-[#D9F0E3]">
                            <Sparkles size={14} />
                            YOUR PERSONAL PHARMACY SPACE
                        </div>

                        <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                            Hello, {firstName}.
                            <br />
                            <span className="text-[#B9DDC9]">Good to see you!</span>
                        </h1>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                            Welcome to your LAARE customer space. Explore healthcare
                            essentials and manage your account in one convenient place.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#104C3A] transition hover:bg-[#E5F3EC]"
                            >
                                Explore products
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Our services
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div className="hidden lg:flex lg:justify-center">
                        <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/15 bg-white/[0.07]">
                            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white text-[#176B50] shadow-2xl">
                                <Heart size={62} strokeWidth={1.5} />
                            </div>
                            <div className="absolute -right-2 top-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9A441] text-[#202C28] shadow-xl">
                                <PlusIcon />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs text-white/65">
                    <span className="flex items-center gap-2">
                        <CircleCheck size={15} className="text-[#B9DDC9]" />
                        Customer portal
                    </span>
                    <span className="flex items-center gap-2">
                        <ShieldCheck size={15} className="text-[#B9DDC9]" />
                        Account access
                    </span>
                    <span className="flex items-center gap-2">
                        <Heart size={15} className="text-[#B9DDC9]" />
                        Health comes first
                    </span>
                </div>
            </section>

            {/* Page heading */}
            <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Your space
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                        Account overview
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                        A quick look at your LAARE Pharmacy account.
                    </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Account active
                </div>
            </section>

            {/* Overview cards */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <div className="group rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.03]">
                    <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#1C3D30] dark:text-[#B9DDC9]">
                            <Package size={23} />
                        </div>
                        <span className="rounded-full bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                            Orders
                        </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold">Order history</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                        Your order history will be available when online ordering is
                        connected.
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted">
                        <Clock3 size={14} />
                        Not available yet
                    </div>
                </div>

                <div className="group rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.03]">
                    <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2D9] text-[#A87518] dark:bg-[#46391F] dark:text-[#F4C66D]">
                            <UserRound size={23} />
                        </div>
                        <span className="rounded-full bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                            Profile
                        </span>
                    </div>
                    <h3 className="mt-6 truncate text-lg font-bold">
                        {user?.fullName || "Customer"}
                    </h3>
                    <p className="mt-2 truncate text-sm leading-6 text-muted">
                        {user?.email || "Your account email"}
                    </p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-primary">
                        <ShieldCheck size={14} />
                        Registered customer
                    </div>
                </div>

                <div className="group rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.03] sm:col-span-2 xl:col-span-1">
                    <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8E9FA] text-[#5D60A8] dark:bg-[#292A4A] dark:text-[#B9BAF5]">
                            <ShoppingBag size={23} />
                        </div>
                        <span className="rounded-full bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                            Catalogue
                        </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold">Explore products</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                        Browse the healthcare and wellness product catalogue.
                    </p>
                    <Link
                        href="/products"
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                    >
                        Browse catalogue <ArrowRight size={15} />
                    </Link>
                </div>
            </section>

            {/* Account identity and shopping banner */}
            <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                                Account information
                            </p>
                            <h2 className="mt-2 text-xl font-bold">Your profile</h2>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-muted">
                            <UserRound size={23} />
                        </div>
                    </div>

                    <div className="mt-7 flex items-center gap-4 rounded-2xl bg-background p-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                            {initials}
                        </div>
                        <div className="min-w-0">
                            <p className="truncate font-bold">
                                {user?.fullName || "Customer"}
                            </p>
                            <p className="mt-1 truncate text-sm text-muted">
                                {user?.email || "No email available"}
                            </p>
                            <span className="mt-2 inline-flex rounded-full bg-[#E5F3EC] px-2.5 py-1 text-[10px] font-bold text-[#176B50] dark:bg-[#1C3D30] dark:text-[#B9DDC9]">
                                CUSTOMER ACCOUNT
                            </span>
                        </div>
                    </div>

                    <div className="mt-5 space-y-3">
                        <div className="flex items-center justify-between gap-3 border-b border-border pb-3 text-sm">
                            <span className="text-muted">Account type</span>
                            <span className="font-semibold">Customer</span>
                        </div>
                        <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-muted">Account status</span>
                            <span className="inline-flex items-center gap-2 font-semibold text-emerald-600">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                Active
                            </span>
                        </div>
                    </div>
                </div>

                <div className="relative isolate flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#E5F3EC] p-7 dark:bg-[#1C3D30] sm:p-8">
                    <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full border-[30px] border-[#176B50]/10 dark:border-white/5" />

                    <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm dark:bg-[#244A3A] dark:text-[#B9DDC9]">
                            <Stethoscope size={23} />
                        </div>

                        <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#176B50] dark:text-[#B9DDC9]">
                            Discover LAARE
                        </p>

                        <h2 className="mt-2 max-w-sm text-2xl font-bold leading-tight text-[#104C3A] dark:text-white">
                            Take a step towards everyday wellness.
                        </h2>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-[#42695A] dark:text-[#B5D6C5]">
                            Explore our range of healthcare essentials and pharmacy services.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-[#176B50] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#104C3A]"
                    >
                        Explore now <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            {/* Why LAARE */}
            <section>
                <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                        The LAARE experience
                    </p>
                    <h2 className="mt-2 text-xl font-bold">
                        Here for your everyday health needs
                    </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;

                        return (
                            <div
                                key={benefit.title}
                                className="rounded-2xl border border-border bg-surface p-5"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-primary">
                                    <Icon size={21} />
                                </div>
                                <h3 className="mt-4 font-bold">{benefit.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-muted">
                                    {benefit.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Demo notice */}
            <section className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-5">
                <div className="mt-0.5 text-amber-600">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <h3 className="text-sm font-bold">Demo portal information</h3>
                    <p className="mt-1 text-xs leading-6 text-muted">
                        This customer portal currently uses demo authentication and
                        frontend-only data. Online ordering, payments, saved items and
                        order tracking are not connected yet. Please do not enter real
                        medical or sensitive personal information.
                    </p>
                </div>
            </section>
        </div>
    );
}

function PlusIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
        >
            <path d="M12 5v14M5 12h14" />
        </svg>
    );
}
