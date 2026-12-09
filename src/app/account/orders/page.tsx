
"use client";

import Link from "next/link";
import {
    Package,
    ShoppingBag,
    Truck,
    CheckCircle2,
    ArrowRight,
    Clock3,
    ClipboardList,
    ShieldCheck,
    Headphones,
    Info,
    Search,
} from "lucide-react";

const orderStats = [
    {
        title: "Total Orders",
        value: "0",
        description: "All your purchases",
        icon: Package,
        iconStyle:
            "bg-[#E5F3EC] text-[#176B50] dark:bg-[#1C3D30] dark:text-[#B9DDC9]",
    },
    {
        title: "In Progress",
        value: "0",
        description: "Orders being processed",
        icon: Truck,
        iconStyle:
            "bg-[#FFF2D9] text-[#A87518] dark:bg-[#46391F] dark:text-[#F4C66D]",
    },
    {
        title: "Completed",
        value: "0",
        description: "Successfully completed",
        icon: CheckCircle2,
        iconStyle:
            "bg-[#E8E9FA] text-[#5D60A8] dark:bg-[#292A4A] dark:text-[#B9BAF5]",
    },
];

export default function CustomerOrdersPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-8">
            {/* Page heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Your purchases
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight">
                        My Orders
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                        View your purchases and keep track of your order activity from
                        your LAARE customer account.
                    </p>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-muted">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    Online ordering not connected
                </div>
            </section>

            {/* Order statistics */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {orderStats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-border bg-surface p-5 transition hover:shadow-md"
                        >
                            <div className="flex items-start justify-between">
                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.iconStyle}`}
                                >
                                    <Icon size={23} />
                                </div>
                                <span className="rounded-full bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                                    Orders
                                </span>
                            </div>

                            <div className="mt-5">
                                <p className="text-3xl font-bold tabular-nums">
                                    {stat.value}
                                </p>
                                <h2 className="mt-1 text-sm font-semibold">
                                    {stat.title}
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    {stat.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* Order history panel */}
            <section className="overflow-hidden rounded-3xl border border-border bg-surface">
                <div className="flex flex-col justify-between gap-4 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:px-7">
                    <div>
                        <h2 className="text-lg font-bold">Order history</h2>
                        <p className="mt-1 text-xs text-muted">
                            Your purchases will appear here.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs text-muted">
                        <Search size={15} />
                        No orders to search
                    </div>
                </div>

                {/* Empty state */}
                <div className="px-5 py-14 text-center sm:px-8 sm:py-20">
                    <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#E5F3EC] dark:bg-[#1C3D30]">
                        <Package
                            size={43}
                            strokeWidth={1.5}
                            className="text-primary dark:text-[#B9DDC9]"
                        />
                        <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-surface bg-[#D9A441] text-white">
                            <ShoppingBag size={15} />
                        </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold">
                        No orders yet
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
                        You haven't placed any orders through this account yet. Once
                        LAARE Pharmacy's online ordering service is available, your
                        purchases and order updates will appear here.
                    </p>

                    <Link
                        href="/products"
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#104C3A]"
                    >
                        Explore products
                        <ArrowRight size={17} />
                    </Link>

                    <p className="mt-4 text-xs text-muted">
                        Browsing the catalogue does not place an order.
                    </p>
                </div>
            </section>

            {/* Order information */}
            <section className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F3EC] text-primary dark:bg-[#1C3D30] dark:text-[#B9DDC9]">
                        <ClipboardList size={21} />
                    </div>

                    <h3 className="mt-5 font-bold">Order details</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                        In the future, each order will have its own order number,
                        purchased items, order total and payment information.
                    </p>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF2D9] text-[#A87518] dark:bg-[#46391F] dark:text-[#F4C66D]">
                        <Truck size={21} />
                    </div>

                    <h3 className="mt-5 font-bold">Order tracking</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                        Delivery and order progress updates will be available once
                        the ordering and fulfilment system is connected.
                    </p>
                </div>
            </section>

            {/* Demo notice */}
            <section className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-5">
                <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />

                <div>
                    <h3 className="text-sm font-bold">
                        Online ordering is not live yet
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-muted">
                        This page is currently a frontend demonstration. No purchases,
                        payments, invoices or delivery updates are being recorded.
                    </p>
                </div>
            </section>

            {/* Help section */}
            <section className="flex flex-col gap-4 rounded-2xl bg-[#104C3A] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                        <Headphones size={22} />
                    </div>

                    <div>
                        <h3 className="font-bold">Need assistance?</h3>
                        <p className="mt-1 text-xs leading-6 text-white/70">
                            Visit our contact page for pharmacy enquiries.
                        </p>
                    </div>
                </div>

                <Link
                    href="/contact"
                    className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#104C3A] transition hover:bg-[#E5F3EC]"
                >
                    Contact us
                    <ArrowRight size={16} />
                </Link>
            </section>
        </div>
    );
}
