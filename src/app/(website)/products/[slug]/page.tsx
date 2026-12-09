
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Package,
    Pill,
    HeartPulse,
    Thermometer,
    ShoppingBag,
    Info,
} from "lucide-react";
import {
    products,
    getProductBySlug,
    formatKES,
} from "@/data/products";

const iconMap: Record<string, React.ElementType> = {
    pill: Pill,
    vitamin: HeartPulse,
    thermometer: Thermometer,
    hygiene: ShieldCheck,
    firstaid: Package,
    mask: ShieldCheck,
    skincare: HeartPulse,
};

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const ProductIcon = iconMap[product.icon] || Pill;

    const relatedProducts = products
        .filter(
            (item) =>
                item.category === product.category && item.id !== product.id
        )
        .slice(0, 3);

    return (
        <main className="min-h-screen bg-[#FAFAF5] dark:bg-[#111C18]">
            {/* Breadcrumb */}
            <section className="mx-auto max-w-7xl px-5 pt-8">
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#78857F] dark:text-[#A7B5AE]">
                    <Link href="/" className="hover:text-[#176B50]">Home</Link>
                    <span>/</span>
                    <Link href="/products" className="hover:text-[#176B50]">Products</Link>
                    <span>/</span>
                    <span className="font-semibold text-[#202C28] dark:text-white">
                        {product.name}
                    </span>
                </div>
            </section>

            {/* Product */}
            <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
                <Link
                    href="/products"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#176B50] hover:gap-3 dark:text-[#80C9A7]"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Product Visual */}
                    <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[2rem] border border-[#176B50]/10 bg-[#E5F3EC] dark:border-white/10 dark:bg-[#254B3A] sm:min-h-[480px]">
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/40" />
                        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D9A441]/15" />

                        <div className="relative flex h-40 w-40 items-center justify-center rounded-[2.5rem] border border-white/70 bg-white/80 text-[#176B50] shadow-2xl dark:border-white/10 dark:bg-[#1A2B24] dark:text-[#A8E1C2] sm:h-52 sm:w-52">
                            <ProductIcon size={90} strokeWidth={1.25} />
                        </div>

                        {product.featured && (
                            <span className="absolute left-6 top-6 rounded-full bg-[#D9A441] px-4 py-2 text-xs font-bold text-[#202C28]">
                                Featured Product
                            </span>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center">
                        <span className="text-sm font-bold uppercase tracking-widest text-[#176B50] dark:text-[#80C9A7]">
                            {product.category}
                        </span>

                        <h1 className="mt-4 text-3xl font-bold leading-tight text-[#202C28] dark:text-white sm:text-4xl lg:text-5xl">
                            {product.name}
                        </h1>

                        <p className="mt-5 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                            {product.longDescription}
                        </p>

                        <div className="mt-8 rounded-2xl border border-[#176B50]/10 bg-white p-6 dark:border-white/10 dark:bg-[#1A2B24]">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <span className="text-sm text-[#78857F] dark:text-[#A7B5AE]">
                                        Indicative Price
                                    </span>
                                    <p className="mt-1 text-3xl font-bold text-[#176B50] dark:text-[#80C9A7]">
                                        {formatKES(product.price)}
                                    </p>
                                </div>

                                <span
                                    className={`rounded-full px-4 py-2 text-xs font-bold ${product.inStock
                                            ? "bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]"
                                            : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {product.inStock ? "Available in Catalogue" : "Currently Unavailable"}
                                </span>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#176B50]/10 pt-5 dark:border-white/10">
                                <div>
                                    <span className="text-xs text-[#78857F] dark:text-[#A7B5AE]">
                                        Pack Size
                                    </span>
                                    <p className="mt-1 font-semibold text-[#202C28] dark:text-white">
                                        {product.packSize}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-xs text-[#78857F] dark:text-[#A7B5AE]">
                                        Prescription
                                    </span>
                                    <p className="mt-1 font-semibold text-[#202C28] dark:text-white">
                                        {product.prescriptionRequired ? "Required" : "Not indicated"}
                                    </p>
                                </div>
                            </div>

                            <Link
                                href="/contact"
                                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#176B50] px-6 py-4 font-semibold text-white transition hover:bg-[#104C3A]"
                            >
                                Enquire About This Product
                                <ArrowRight size={18} />
                            </Link>

                            <p className="mt-3 text-center text-xs leading-5 text-[#78857F] dark:text-[#A7B5AE]">
                                Contact the pharmacy to confirm current stock and price.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Information */}
            <section className="bg-white px-5 py-16 dark:bg-[#17231D]">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
                    <div>
                        <h2 className="text-2xl font-bold text-[#202C28] dark:text-white">
                            Product Information
                        </h2>
                        <p className="mt-3 leading-8 text-[#78857F] dark:text-[#A7B5AE]">
                            {product.description}
                        </p>

                        <div className="mt-7 space-y-4">
                            {product.benefits.map((benefit) => (
                                <div key={benefit} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-[#176B50] dark:text-[#80C9A7]"
                                    />
                                    <span className="text-sm text-[#52635B] dark:text-[#C0CEC6]">
                                        {benefit}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-[#D9A441]/30 bg-[#D9A441]/10 p-7 sm:p-9">
                        <Info size={30} className="text-[#A77B22]" />
                        <h3 className="mt-5 text-xl font-bold text-[#202C28] dark:text-white">
                            Important Information
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#52635B] dark:text-[#C0CEC6]">
                            Always read the product label and follow the manufacturer's
                            instructions. For medicines, consult a qualified healthcare
                            professional regarding suitability, dosage and possible
                            interactions. Prescription-only products require a valid
                            prescription.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-6 inline-flex items-center gap-2 font-bold text-[#176B50] dark:text-[#80C9A7]"
                        >
                            Contact LAARE Pharmacy
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <span className="text-sm font-bold uppercase tracking-widest text-[#176B50] dark:text-[#80C9A7]">
                                You May Also Explore
                            </span>
                            <h2 className="mt-3 text-2xl font-bold text-[#202C28] dark:text-white sm:text-3xl">
                                Related Products
                            </h2>
                        </div>

                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#176B50] dark:text-[#80C9A7]"
                        >
                            View All <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {relatedProducts.map((item) => {
                            const RelatedIcon = iconMap[item.icon] || ShoppingBag;

                            return (
                                <Link
                                    key={item.id}
                                    href={`/products/${item.slug}`}
                                    className="group flex items-center gap-5 rounded-2xl border border-[#176B50]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#1A2B24]"
                                >
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#E5F3EC] text-[#176B50] dark:bg-[#254B3A] dark:text-[#A8E1C2]">
                                        <RelatedIcon size={34} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-[#202C28] group-hover:text-[#176B50] dark:text-white dark:group-hover:text-[#80C9A7]">
                                            {item.name}
                                        </h3>
                                        <p className="mt-2 font-bold text-[#176B50] dark:text-[#80C9A7]">
                                            {formatKES(item.price)}
                                        </p>
                                    </div>
                                    <ArrowRight
                                        size={19}
                                        className="shrink-0 text-[#78857F] transition group-hover:translate-x-1"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}
        </main>
    );
}
