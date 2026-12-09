
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getWishlist } from "@/lib/storage/wishlist";
import {
    LayoutDashboard,
    ShoppingBag,
    Heart,
    Sun,
    Moon,
    Monitor,
    LogOut,
    Menu,
    X,
    ArrowUpRight,
    Pill,
    ChevronDown,
    UserRound,
} from "lucide-react";
import toast from "react-hot-toast";

import RouteGuard from "@/components/auth/route-guard";
import { useAuth } from "@/contexts/auth-context";
import { useTheme } from "@/contexts/theme-context";

const navigation = [
    {
        label: "Overview",
        href: "/account",
        icon: LayoutDashboard,
    },
    {
        label: "Shop Products",
        href: "/products",
        icon: ShoppingBag,
    },
    {
        label: "Saved Items",
        href: "/account/saved-items",
        icon: Heart,
    },
    {
        label: "Pharmacy Services",
        href: "/services",
        icon: Heart,
    },
];

function CustomerPortal({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();
    const { theme, setTheme, mounted } = useTheme();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);

    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        const updateWishlistCount = () => {
            setWishlistCount(getWishlist().length);
        };

        updateWishlistCount();

        window.addEventListener(
            "laare:wishlist-updated",
            updateWishlistCount
        );

        return () => {
            window.removeEventListener(
                "laare:wishlist-updated",
                updateWishlistCount
            );
        };
    }, []);

    const firstName = user?.fullName?.trim().split(" ")[0] || "Customer";
    const initials =
        user?.fullName
            ?.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase())
            .join("") || "C";

    const handleLogout = () => {
        logout();
        toast.success("You have been signed out.");
        router.replace("/login");
    };

    const isActive = (href: string) =>
        href === "/account"
            ? pathname === "/account"
            : pathname === href || pathname.startsWith(`${href}/`);

    const ThemeOptions = () => (
        <div className="flex items-center gap-1 rounded-xl border border-border bg-background p-1">
            {[
                { value: "light" as const, icon: Sun, label: "Light" },
                { value: "dark" as const, icon: Moon, label: "Dark" },
                { value: "system" as const, icon: Monitor, label: "System" },
            ].map((option) => {
                const Icon = option.icon;
                const active = mounted && theme === option.value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => setTheme(option.value)}
                        title={`${option.label} theme`}
                        aria-label={`Use ${option.label.toLowerCase()} theme`}
                        aria-pressed={active}
                        className={`rounded-lg p-2 transition ${active
                            ? "bg-primary text-white shadow-sm"
                            : "text-muted hover:bg-surface hover:text-foreground"
                            }`}
                    >
                        <Icon size={16} />
                    </button>
                );
            })}
        </div>
    );

    const NavigationLinks = () => (
        <nav className="space-y-1.5">
            {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${active
                            ? "bg-primary text-white shadow-md shadow-primary/15"
                            : "text-muted hover:bg-background hover:text-foreground"
                            }`}
                    >
                        <Icon size={19} />
                        <span className="flex-1">{item.label}</span>

                        {item.href === "/account/saved-items" && wishlistCount > 0 && (
                            <span
                                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${active
                                        ? "bg-white/20 text-white"
                                        : "bg-primary/10 text-primary dark:bg-primary/20 dark:text-[#A8E1C2]"
                                    }`}
                            >
                                {wishlistCount > 99 ? "99+" : wishlistCount}
                            </span>
                        )}

                        {active && <ArrowUpRight size={16} />}
                    </Link>
                );
            })}
        </nav>
    );

    return (
        <RouteGuard allowedRoles={["customer"]}>
            <div className="min-h-screen bg-background text-foreground">
                {/* Desktop Sidebar */}
                <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r border-border bg-surface lg:flex">
                    <div className="flex h-20 items-center border-b border-border px-7">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/15">
                                <Pill size={23} />
                            </div>
                            <div>
                                <p className="text-lg font-extrabold tracking-tight">
                                    LAARE<span className="text-primary">.</span>
                                </p>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                                    Customer Portal
                                </p>
                            </div>
                        </Link>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-8">
                        <p className="mb-4 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                            Workspace
                        </p>

                        <NavigationLinks />

                        <div className="mt-9 rounded-2xl bg-[#E5F3EC] p-5 dark:bg-[#1C3D30]">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary dark:bg-[#244A3A]">
                                <Heart size={20} />
                            </div>
                            <h3 className="mt-4 text-sm font-bold text-[#104C3A] dark:text-[#E5F3EC]">
                                Your health matters
                            </h3>
                            <p className="mt-2 text-xs leading-5 text-[#42695A] dark:text-[#B5D6C5]">
                                Explore healthcare essentials and discover products for your
                                everyday wellness.
                            </p>
                            <Link
                                href="/products"
                                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                            >
                                Explore products <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </div>

                    <div className="border-t border-border p-5">
                        <div className="flex items-center gap-3 rounded-xl bg-background p-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                                {initials}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold">
                                    {user?.fullName || "Customer"}
                                </p>
                                <p className="truncate text-xs text-muted">Customer account</p>
                            </div>
                            <button
                                type="button"
                                onClick={handleLogout}
                                title="Sign out"
                                aria-label="Sign out"
                                className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
                            >
                                <LogOut size={17} />
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main area */}
                <div className="min-h-screen lg:pl-[270px]">
                    {/* Top Header */}
                    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-xl">
                        <div className="flex h-[76px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(true)}
                                    className="rounded-xl border border-border p-2.5 text-foreground lg:hidden"
                                    aria-label="Open navigation"
                                >
                                    <Menu size={20} />
                                </button>

                                <div>
                                    <p className="text-xs text-muted">LAARE Pharmacy</p>
                                    <p className="text-sm font-bold sm:text-base">
                                        Customer Portal
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="hidden sm:block">
                                    <ThemeOptions />
                                </div>

                                <div className="hidden h-9 w-px bg-border sm:block" />

                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                                        {initials}
                                    </div>
                                    <div className="hidden min-w-0 sm:block">
                                        <p className="max-w-[140px] truncate text-xs font-semibold">
                                            {firstName}
                                        </p>
                                        <p className="text-[10px] text-muted">Customer</p>
                                    </div>
                                </div>

                                <div className="relative sm:hidden">
                                    <button
                                        type="button"
                                        onClick={() => setThemeMenuOpen((value) => !value)}
                                        className="rounded-xl border border-border p-2.5 text-muted"
                                        aria-label="Theme settings"
                                    >
                                        {theme === "dark" ? (
                                            <Moon size={18} />
                                        ) : theme === "system" ? (
                                            <Monitor size={18} />
                                        ) : (
                                            <Sun size={18} />
                                        )}
                                    </button>

                                    {themeMenuOpen && (
                                        <div className="absolute right-0 top-12 z-50 w-40 rounded-xl border border-border bg-surface p-2 shadow-xl">
                                            {[
                                                { value: "light" as const, label: "Light", icon: Sun },
                                                { value: "dark" as const, label: "Dark", icon: Moon },
                                                { value: "system" as const, label: "System", icon: Monitor },
                                            ].map((option) => {
                                                const Icon = option.icon;
                                                return (
                                                    <button
                                                        key={option.value}
                                                        type="button"
                                                        onClick={() => {
                                                            setTheme(option.value);
                                                            setThemeMenuOpen(false);
                                                        }}
                                                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${theme === option.value
                                                            ? "bg-primary text-white"
                                                            : "text-foreground hover:bg-background"
                                                            }`}
                                                    >
                                                        <Icon size={16} />
                                                        {option.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="hidden items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-xs font-semibold text-muted transition hover:border-red-200 hover:text-red-600 sm:flex"
                                >
                                    <LogOut size={15} />
                                    Sign out
                                </button>
                            </div>
                        </div>
                    </header>

                    {/* Mobile Navigation */}
                    <div className="border-b border-border bg-surface px-4 py-3 lg:hidden">
                        <NavigationLinks />
                    </div>

                    {/* Page Content */}
                    <main className="mx-auto w-full max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
                        {children}
                    </main>

                    <footer className="border-t border-border px-4 py-5 text-center text-xs text-muted sm:px-7 lg:px-9">
                        © 2026 LAARE Pharmacy. Your health, our priority.
                    </footer>
                </div>

                {/* Mobile Sidebar Drawer */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-[60] lg:hidden">
                        <button
                            type="button"
                            aria-label="Close navigation overlay"
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        />

                        <aside className="absolute inset-y-0 left-0 flex w-[290px] max-w-[85vw] flex-col border-r border-border bg-surface shadow-2xl">
                            <div className="flex h-20 items-center justify-between border-b border-border px-5">
                                <Link
                                    href="/"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                                        <Pill size={21} />
                                    </div>
                                    <div>
                                        <p className="font-extrabold">LAARE.</p>
                                        <p className="text-[10px] uppercase tracking-widest text-muted">
                                            Customer Portal
                                        </p>
                                    </div>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    aria-label="Close navigation"
                                    className="rounded-lg p-2 text-muted hover:bg-background"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 px-5 py-7">
                                <p className="mb-4 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                                    Workspace
                                </p>
                                <NavigationLinks />
                            </div>

                            <div className="border-t border-border p-5">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-red-600"
                                >
                                    <LogOut size={17} />
                                    Sign out
                                </button>
                            </div>
                        </aside>
                    </div>
                )}
            </div>
        </RouteGuard>
    );
}

export default function AccountLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <CustomerPortal>{children}</CustomerPortal>;
}
