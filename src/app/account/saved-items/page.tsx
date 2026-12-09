
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    Heart,
    ShoppingBag,
    Trash2,
    ArrowRight,
    Package,
    Info,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    getWishlist,
    removeFromWishlist,
} from "@/lib/storage/wishlist";
import ConfirmModal from "@/components/ui/confirm-modal";

export default function SavedItemsPage() {
    const [items, setItems] = useState<string[]>([]);
    const [mounted, setMounted] = useState(false);
    const [removeModalOpen, setRemoveModalOpen] = useState(false);
    const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

    const loadWishlist = useCallback(() => {
        setItems(getWishlist());
    }, []);

    useEffect(() => {
        loadWishlist();
        setMounted(true);
    }, [loadWishlist]);

    const handleRemove = (slug: string) => {
        setSelectedSlug(slug);
        setRemoveModalOpen(true);
    };

    const confirmRemove = () => {
        if (!selectedSlug) return;

        const success = removeFromWishlist(selectedSlug);

        if (success) {
            loadWishlist();
            toast.success("Product removed from Saved Items.");
        } else {
            toast.error("Unable to remove product. Please try again.");
        }

        setRemoveModalOpen(false);
        setSelectedSlug(null);
    };

    const formatName = (slug: string) =>
        slug
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

    if (!mounted) {
        return (
            <div className="flex min-h-[350px] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-8">
            {/* Heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Your favourites
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight">
                        Saved Items
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                        Keep your favourite healthcare products together and easily
                        revisit them whenever you need.
                    </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-muted">
                    <Heart size={15} className="text-primary" />
                    {items.length} {items.length === 1 ? "item" : "items"} saved
                </div>
            </section>

            {/* Saved items */}
            <section className="overflow-hidden rounded-3xl border border-border bg-surface">
                <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-5 sm:px-7">
                    <div>
                        <h2 className="text-lg font-bold">Your wishlist</h2>
                        <p className="mt-1 text-xs text-muted">
                            Products you have saved for later.
                        </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F3EC] text-primary dark:bg-[#1C3D30] dark:text-[#B9DDC9]">
                        <Heart size={21} />
                    </div>
                </div>

                {items.length === 0 ? (
                    <div className="px-5 py-16 text-center sm:px-8 sm:py-20">
                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#E5F3EC] dark:bg-[#1C3D30]">
                            <Heart
                                size={42}
                                strokeWidth={1.5}
                                className="text-primary dark:text-[#B9DDC9]"
                            />
                        </div>

                        <h3 className="mt-7 text-xl font-bold">
                            Your wishlist is empty
                        </h3>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
                            You haven't saved any products yet. Explore our catalogue
                            and save products you may need later.
                        </p>

                        <Link
                            href="/products"
                            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#104C3A]"
                        >
                            Explore products
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {items.map((slug) => (
                            <div
                                key={slug}
                                className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
                            >
                                <div className="flex min-w-0 items-center gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E5F3EC] text-primary dark:bg-[#1C3D30] dark:text-[#B9DDC9]">
                                        <Package size={25} />
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="truncate font-semibold">
                                            {formatName(slug)}
                                        </h3>
                                        <p className="mt-1 text-xs text-muted">
                                            Saved product
                                        </p>
                                        <p className="mt-1 text-[11px] text-muted">
                                            Product reference: {slug}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 sm:shrink-0">
                                    <Link
                                        href={`/products/${slug}`}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-bold transition hover:bg-background sm:flex-none"
                                    >
                                        View product
                                        <ArrowRight size={14} />
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => handleRemove(slug)}
                                        aria-label={`Remove ${formatName(slug)} from saved items`}
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/20 text-red-500 transition hover:bg-red-500/10"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Information */}
            <section className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-5">
                <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />
                <div>
                    <h3 className="text-sm font-bold">About saved items</h3>
                    <p className="mt-1 text-xs leading-6 text-muted">
                        Wishlist data is currently stored in this browser for
                        demonstration purposes. It is not synced across devices or
                        accounts.
                    </p>
                </div>
            </section>

            {/* Continue shopping */}
            <section className="flex flex-col gap-4 rounded-2xl bg-[#104C3A] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                        <ShoppingBag size={22} />
                    </div>
                    <div>
                        <h3 className="font-bold">Discover more products</h3>
                        <p className="mt-1 text-xs text-white/70">
                            Explore the LAARE Pharmacy catalogue.
                        </p>
                    </div>
                </div>

                <Link
                    href="/products"
                    className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#104C3A] transition hover:bg-[#E5F3EC]"
                >
                    Browse products
                    <ArrowRight size={16} />
                </Link>
            </section>

            <ConfirmModal
                open={removeModalOpen}
                title="Remove Saved Item?"
                description="Are you sure you want to remove this product from your Saved Items? This action cannot be undone."
                confirmText="Yes, Remove"
                cancelText="Keep Item"
                variant="danger"
                onConfirm={confirmRemove}
                onClose={() => {
                    setRemoveModalOpen(false);
                    setSelectedSlug(null);
                }}
            />
        </div>


    );
}
