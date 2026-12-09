
import Link from "next/link";
import {
    HeartPulse, Share2, Camera, Mail,
    Phone, MapPin, ArrowUpRight
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Health & Wellness", href: "/health-wellness" },
    { label: "Contact Us", href: "/contact" },
];

const accountLinks = [
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/register" },
    { label: "FAQs", href: "/faqs" },
];

export default function Footer() {
    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                                <HeartPulse size={26} />
                            </span>
                            <span>
                                <span className="block text-xl font-extrabold tracking-[0.15em]">LAARE</span>
                                <span className="block text-[9px] font-semibold tracking-[0.3em] text-muted">
                                    PHARMACY
                                </span>
                            </span>
                        </Link>
                        <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
                            Your health, our priority. Explore healthcare essentials and
                            pharmacy services with LAARE Pharmacy.
                        </p>
                        <div className="mt-5 flex gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted">
                                <Share2 size={17} />
                            </span>
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted">
                                <Camera size={17} />
                            </span>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold">Quick Links</h3>
                        <ul className="mt-5 space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted transition hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold">Your Account</h3>
                        <ul className="mt-5 space-y-3">
                            {accountLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted transition hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-7">
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                            >
                                Explore products <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold">Get in Touch</h3>
                        <p className="mt-5 text-sm leading-6 text-muted">
                            Have a question about our pharmacy services? Get in touch with our team.
                        </p>
                        <div className="mt-5 space-y-4">
                            <Link href="/contact" className="flex items-center gap-3 text-sm text-muted hover:text-primary">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5F3EC] dark:bg-[#1C3D30] text-primary">
                                    <Mail size={17} />
                                </span>
                                Contact our team
                            </Link>
                            <Link href="/contact" className="flex items-center gap-3 text-sm text-muted hover:text-primary">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5F3EC] dark:bg-[#1C3D30] text-primary">
                                    <Phone size={17} />
                                </span>
                                Contact details
                            </Link>
                            <div className="flex items-center gap-3 text-sm text-muted">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5F3EC] dark:bg-[#1C3D30] text-primary">
                                    <MapPin size={17} />
                                </span>
                                Kenya
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 LAARE Pharmacy. All rights reserved.</p>
                    <p>Your health, our priority.</p>
                </div>
            </div>
        </footer>
    );
}
