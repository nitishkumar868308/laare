
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Menu, X, HeartPulse, Sun, Moon, ChevronDown,
    UserRound, LogOut, LayoutDashboard, ShoppingBag
} from "lucide-react";
import { useTheme } from "@/contexts/theme-context";
import { useAuth } from "@/contexts/auth-context";
import toast from "react-hot-toast";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Health & Wellness", href: "/health-wellness" },
    { label: "Contact", href: "/contact" },
];

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const { user, isAuthenticated, logout } = useAuth();

    const isDark = theme === "dark";

    const handleLogout = () => {
        logout();
        setAccountOpen(false);
        setMobileOpen(false);
        toast.success("You have been signed out.");
        router.push("/");
    };

    const accountHref =
        user?.role === "customer" ? "/account" : "/admin";

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
            <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex shrink-0 items-center gap-2.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
                        <HeartPulse size={25} />
                    </span>
                    <span>
                        <span className="block text-xl font-extrabold tracking-[0.15em] text-foreground">
                            LAARE
                        </span>
                        <span className="block text-[9px] font-semibold tracking-[0.3em] text-muted">
                            PHARMACY
                        </span>
                    </span>
                </Link>


                <nav className="hidden items-center gap-2 xl:flex">
                    {navLinks.map((link) => {
                        const active =
                            link.href === "/"
                                ? pathname === "/"
                                : pathname === link.href ||
                                pathname.startsWith(`${link.href}/`);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={`relative whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-300 ${active
                                    ? "bg-soft-mint text-primary shadow-sm"
                                    : "text-muted hover:bg-surface hover:text-primary"
                                    }`}
                            >
                                {link.label}

                                {active && (
                                    <span className="absolute bottom-0 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-primary" />
                                )}
                            </Link>
                        );
                    })}
                </nav>


                <div className="hidden items-center gap-3 xl:flex">
                    <button
                        type="button"
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:bg-surface hover:text-primary"
                        aria-label="Toggle theme"
                        title="Toggle theme"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    {isAuthenticated ? (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setAccountOpen((value) => !value)}
                                className="flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-semibold transition hover:bg-surface"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-soft-mint text-primary">
                                    <UserRound size={16} />
                                </span>
                                <span className="max-w-28 truncate">{user?.fullName}</span>
                                <ChevronDown size={15} />
                            </button>

                            {accountOpen && (
                                <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-border bg-background p-2 shadow-xl">
                                    <Link
                                        href={accountHref}
                                        onClick={() => setAccountOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-surface"
                                    >
                                        {user?.role === "customer" ? (
                                            <ShoppingBag size={17} />
                                        ) : (
                                            <LayoutDashboard size={17} />
                                        )}
                                        {user?.role === "customer" ? "My Account" : "CRM Dashboard"}
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-500 hover:bg-red-500/10"
                                    >
                                        <LogOut size={17} /> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface"
                            >
                                Sign in
                            </Link>
                            <Link
                                href="/register"
                                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#104C3A]"
                            >
                                Create Account
                            </Link>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-2 xl:hidden">
                    <button
                        type="button"
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted"
                        aria-label="Toggle theme"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        type="button"
                        onClick={() => setMobileOpen((value) => !value)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="border-t border-border bg-background px-4 pb-5 pt-3 xl:hidden">

                    <nav className="flex flex-col gap-1">
                        {navLinks.map((link) => {
                            const active =
                                link.href === "/"
                                    ? pathname === "/"
                                    : pathname === link.href ||
                                    pathname.startsWith(`${link.href}/`);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${active
                                            ? "bg-soft-mint text-primary shadow-sm"
                                            : "text-foreground hover:bg-surface hover:text-primary"
                                        }`}
                                >
                                    {link.label}

                                    {active && (
                                        <span className="h-2 w-2 rounded-full bg-primary" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>


                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    href={accountHref}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-xl border border-border px-3 py-3 text-center text-sm font-semibold"
                                >
                                    {user?.role === "customer" ? "My Account" : "CRM Dashboard"}
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="rounded-xl bg-red-500/10 px-3 py-3 text-sm font-semibold text-red-500"
                                >
                                    Sign out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-xl border border-border px-3 py-3 text-center text-sm font-semibold"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-xl bg-primary px-3 py-3 text-center text-sm font-semibold text-white"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
