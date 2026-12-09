
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ElementType } from "react";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ArrowUpDown,
    ArrowRight,
    Pill,
    HeartPulse,
    Thermometer,
    ShieldCheck,
    Package,
    Heart,
    X,
    ShoppingBag,
} from "lucide-react";
import toast from "react-hot-toast";

import {
    products,
    productCategories,
    formatKES,
} from "@/data/products";

import {
    getWishlist,
    toggleWishlist,
} from "@/lib/storage/wishlist";
import { useAuth } from "@/contexts/auth-context";

const iconMap: Record<string, ElementType> = {
    pill: Pill,
    vitamin: HeartPulse,
    thermometer: Thermometer,
    hygiene: ShieldCheck,
    firstaid: Package,
    mask: ShieldCheck,
    skincare: HeartPulse,
};

export default function ProductsPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Products");
    const [sort, setSort] = useState("featured");
    const [availability, setAvailability] = useState("all");
    const [showFilters, setShowFilters] = useState(false);
    const [wishlist, setWishlist] = useState<string[]>([]);
    const { isAuthenticated } = useAuth();

    // Load wishlist on initial render
    useEffect(() => {
        setWishlist(getWishlist());
    }, []);

    // Add or remove product from wishlist
    const handleWishlistToggle = (slug: string) => {
        if (!isAuthenticated) {
            toast.error("Please login first to add products to your Saved Items.");
            return;
        }

        const wasSaved = wishlist.includes(slug);
        const success = toggleWishlist(slug);

        if (!success) {
            toast.error("Unable to update Saved Items. Please try again.");
            return;
        }

        setWishlist(getWishlist());

        toast.success(
            wasSaved ? "Product removed from Saved Items." : "Product added to Saved Items."
        );
    };

    // Product filtering and sorting
    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (search.trim()) {
            const query = search.toLowerCase();

            result = result.filter(
                (product) =>
                    product.name.toLowerCase().includes(query) ||
                    product.category.toLowerCase().includes(query)
            );
        }

        if (category !== "All Products") {
            result = result.filter(
                (product) => product.category === category
            );
        }

        if (availability === "available") {
            result = result.filter((product) => product.inStock);
        }

        if (availability === "unavailable") {
            result = result.filter((product) => !product.inStock);
        }

        if (sort === "price-low") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === "price-high") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === "name") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else {
            result.sort(
                (a, b) => Number(b.featured) - Number(a.featured)
            );
        }

        return result;
    }, [search, category, sort, availability]);

    // Reset all filters
    const resetFilters = () => {
        setSearch("");
        setCategory("All Products");
        setAvailability("all");
        setSort("featured");
    };

    return (
        <main className="min-h-screen bg-[#FAFAF5] dark:bg-[#111C18]">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#104C3A] px-5 py-16 text-white sm:py-20">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#176B50] opacity-50 blur-3xl" />

                <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#D9A441] opacity-10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#E5F3EC]">
                        <ShoppingBag size={16} />
                        LAARE Pharmacy Catalogue
                    </span>

                    <h1 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
                        Explore Our
                        <span className="block text-[#D9A441]">
                            Healthcare Products
                        </span>
                    </h1>

                    <p className="mt-5 max-w-2xl leading-8 text-white/75">
                        Browse medicines, personal care products and everyday
                        healthcare essentials. Find products that meet your needs.
                    </p>
                </div>
            </section>

            {/* Catalogue Section */}
            <section className="mx-auto max-w-7xl px-5 py-12 sm:py-16">

                {/* Search and Sort */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="text-sm font-semibold text-[#176B50] dark:text-[#80C9A7]">
                            OUR CATALOGUE
                        </span>

                        <h2 className="mt-2 text-2xl font-bold text-[#202C28] dark:text-white sm:text-3xl">
                            Find Your Products
                        </h2>

                        <p className="mt-2 text-sm text-[#78857F] dark:text-[#A7B5AE]">
                            {filteredProducts.length} products found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        {/* Search */}
                        <div className="relative min-w-0 sm:w-72">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78857F]"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="h-12 w-full rounded-xl border border-[#176B50]/15 bg-white pl-11 pr-4 text-sm text-[#202C28] outline-none transition placeholder:text-[#9BA69F] focus:border-[#176B50] dark:border-white/10 dark:bg-[#1A2B24] dark:text-white"
                            />
                        </div>

                        {/* Filter Button */}
                        <button
                            type="button"
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#176B50]/15 bg-white px-5 text-sm font-semibold text-[#202C28] transition hover:bg-[#E5F3EC] dark:border-white/10 dark:bg-[#1A2B24] dark:text-white dark:hover:bg-[#254B3A]"
                        >
                            <SlidersHorizontal size={17} />
                            Filters
                        </button>

                        {/* Sorting */}
                        <div className="relative">
                            <ArrowUpDown
                                size={16}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#78857F]"
                            />

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="h-12 w-full appearance-none rounded-xl border border-[#176B50]/15 bg-white pl-9 pr-9 text-sm font-medium text-[#202C28] outline-none focus:border-[#176B50] dark:border-white/10 dark:bg-[#1A2B24] dark:text-white sm:w-48"
                            >
                                <option value="featured">Featured First</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name">Name: A to Z</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Filter Panel */}
                {showFilters && (
                    <div className="mt-6 rounded-2xl border border-[#176B50]/10 bg-white p-5 dark:border-white/10 dark:bg-[#1A2B24]">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-[#202C28] dark:text-white">
                                Product Availability
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShowFilters(false)}
                                className="rounded-lg p-2 text-[#78857F] hover:bg-[#E5F3EC] dark:hover:bg-[#254B3A]"
                                aria-label="Close filters"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {[
                                { label: "All Products", value: "all" },
                                { label: "In Stock", value: "available" },
                                { label: "Out of Stock", value: "unavailable" },
                            ].map((item) => (
                                <button
                                    type="button"
                                    key={item.value}
                                    onClick={() => setAvailability(item.value)}
                                    className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${availability === item.value
                                        ? "border-[#176B50] bg-[#176B50] text-white"
                                        : "border-[#176B50]/15 text-[#52635B] hover:bg-[#E5F3EC] dark:border-white/10 dark:text-[#C0CEC6] dark:hover:bg-[#254B3A]"
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-5 text-sm font-semibold text-[#176B50] hover:underline dark:text-[#80C9A7]"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}

                {/* Category Filters */}
                <div className="mt-8 flex gap-2 overflow-x-auto pb-3">
                    {productCategories.map((item) => (
                        <button
                            type="button"
                            key={item}
                            onClick={() => setCategory(item)}
                            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${category === item
                                ? "border-[#176B50] bg-[#176B50] text-white"
                                : "border-[#176B50]/15 bg-white text-[#52635B] hover:border-[#176B50] dark:border-white/10 dark:bg-[#1A2B24] dark:text-[#C0CEC6]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((product) => {
                            const ProductIcon =
                                iconMap[product.icon] || Pill;

                            const isSaved = wishlist.includes(product.slug);

                            return (
                                <article
                                    key={product.id}
                                    className="group overflow-hidden rounded-3xl border border-[#176B50]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#1A2B24]"
                                >
                                    {/* Product Image Area */}
                                    <div className="relative">

                                        <Link
                                            href={`/products/${product.slug}`}
                                            className="block"
                                            aria-label={`View ${product.name}`}
                                        >
                                            <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#E5F3EC] dark:bg-[#254B3A]">
                                                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/40" />

                                                <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-[#D9A441]/15" />

                                                <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/70 bg-white/80 text-[#176B50] shadow-lg transition duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-[#1A2B24] dark:text-[#A8E1C2]">
                                                    <ProductIcon
                                                        size={42}
                                                        strokeWidth={1.5}
                                                    />
                                                </div>

                                                {product.featured && (
                                                    <span className="absolute left-4 top-4 rounded-full bg-[#D9A441] px-3 py-1.5 text-xs font-bold text-[#202C28]">
                                                        Featured
                                                    </span>
                                                )}

                                                <span
                                                    className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold ${product.inStock
                                                        ? "bg-white text-[#176B50]"
                                                        : "bg-red-100 text-red-700"
                                                        }`}
                                                >
                                                    {product.inStock
                                                        ? "In Stock"
                                                        : "Out of Stock"}
                                                </span>
                                            </div>
                                        </Link>

                                        {/* Wishlist Button - Outside Link */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleWishlistToggle(product.slug)
                                            }
                                            aria-label={
                                                isSaved
                                                    ? `Remove ${product.name} from saved items`
                                                    : `Save ${product.name}`
                                            }
                                            aria-pressed={isSaved}
                                            className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white text-[#176B50] shadow-lg transition hover:scale-110 hover:bg-[#E5F3EC] dark:border-white/10 dark:bg-[#1A2B24] dark:text-[#A8E1C2]"
                                        >
                                            <Heart
                                                size={20}
                                                fill={isSaved ? "currentColor" : "none"}
                                            />
                                        </button>
                                    </div>

                                    {/* Product Details */}
                                    <div className="p-5">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#176B50] dark:text-[#80C9A7]">
                                            {product.category}
                                        </span>

                                        <Link href={`/products/${product.slug}`}>
                                            <h3 className="mt-2 min-h-12 text-lg font-bold text-[#202C28] transition hover:text-[#176B50] dark:text-white dark:hover:text-[#80C9A7]">
                                                {product.name}
                                            </h3>
                                        </Link>

                                        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-[#78857F] dark:text-[#A7B5AE]">
                                            {product.description}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between border-t border-[#176B50]/10 pt-4 dark:border-white/10">
                                            <div>
                                                <span className="text-xs text-[#78857F] dark:text-[#A7B5AE]">
                                                    Price
                                                </span>

                                                <p className="text-lg font-bold text-[#176B50] dark:text-[#80C9A7]">
                                                    {formatKES(product.price)}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#176B50] text-white transition hover:bg-[#104C3A]"
                                                aria-label={`View details for ${product.name}`}
                                            >
                                                <ArrowRight size={20} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    /* No Products Found */
                    <div className="mt-10 rounded-3xl border border-dashed border-[#176B50]/25 bg-white px-5 py-16 text-center dark:border-white/15 dark:bg-[#1A2B24]">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                            <Search size={28} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#202C28] dark:text-white">
                            No Products Found
                        </h3>

                        <p className="mt-2 text-sm text-[#78857F] dark:text-[#A7B5AE]">
                            Try another search term or change your selected filters.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-6 rounded-xl bg-[#176B50] px-5 py-3 text-sm font-semibold text-white hover:bg-[#104C3A]"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </section>

            {/* Prescription Notice */}
            <section className="mx-auto max-w-7xl px-5 pb-16">
                <div className="flex flex-col gap-4 rounded-3xl border border-[#D9A441]/30 bg-[#D9A441]/10 p-6 sm:flex-row sm:items-center sm:p-8">
                    <ShieldCheck
                        size={34}
                        className="shrink-0 text-[#A77B22]"
                    />

                    <div>
                        <h3 className="font-bold text-[#202C28] dark:text-white">
                            Important Medicine Information
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-[#52635B] dark:text-[#C0CEC6]">
                            Some medicines require a valid prescription. Product
                            information and displayed prices are illustrative until
                            confirmed by LAARE Pharmacy. Please contact the pharmacy
                            for availability and professional guidance.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#176B50] dark:text-[#80C9A7]"
                    >
                        Contact Us
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
