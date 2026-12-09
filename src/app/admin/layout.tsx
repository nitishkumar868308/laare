
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    ShoppingCart,
    Pill,
    Package,
    CalendarClock,
    Truck,
    Users,
    UserRound,
    Receipt,
    FileText,
    Wallet,
    ChartNoAxesCombined,
    Activity,
    Bell,
    Globe,
    Settings,
    Menu,
    X,
    Search,
    Sun,
    Moon,
    Monitor,
    ChevronDown,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
    HeartPulse,
} from "lucide-react";
import RouteGuard from "@/components/auth/route-guard";
import { useAuth } from "@/contexts/auth-context";
import { useTheme } from "@/contexts/theme-context";

const navigation = [
    {
        heading: "MAIN MENU",
        items: [
            { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { label: "Sales & POS", href: "/admin/sales", icon: ShoppingCart },
            { label: "Medicine Inventory", href: "/admin/inventory", icon: Pill },
            { label: "Purchases", href: "/admin/purchases", icon: Package },
            { label: "Batch & Expiry", href: "/admin/batches", icon: CalendarClock },
            {
                label: "Automation Centre",
                href: "/admin/automation",
                icon: Activity,
            },
        ],
    },
    {
        heading: "MANAGEMENT",
        items: [
            { label: "Suppliers", href: "/admin/suppliers", icon: Truck },
            { label: "Customers", href: "/admin/customers", icon: Users },
            { label: "Prescriptions", href: "/admin/prescriptions", icon: FileText },
            { label: "Expenses", href: "/admin/expenses", icon: Wallet },
            { label: "Staff Management", href: "/admin/staff", icon: UserRound },
        ],
    },
    {
        heading: "ANALYTICS",
        items: [
            { label: "Reports & Analytics", href: "/admin/reports", icon: ChartNoAxesCombined },
            { label: "Activity Logs", href: "/admin/activity-logs", icon: Activity },
        ],
    },
    {
        heading: "COMMUNICATION",
        items: [
            { label: "Notifications & Alerts", href: "/admin/notifications", icon: Bell },
            { label: "Website Content", href: "/admin/website-content", icon: Globe },
        ],
    },
    {
        heading: "SYSTEM",
        items: [
            { label: "Settings", href: "/admin/settings", icon: Settings },
            { label: "My Profile", href: "/admin/profile", icon: UserRound },
        ],
    },
];

function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();
    const { theme, setAdminTheme } = useTheme();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const isActive = (href: string) =>
        href === "/admin"
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    const SidebarContent = () => (
        <>
            <div className="flex h-[76px] items-center gap-3 border-b border-border px-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                    <HeartPulse size={23} />
                </div>
                {!collapsed && (
                    <div className="min-w-0">
                        <p className="text-lg font-extrabold tracking-tight text-heading">LAARE</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-muted">
                            Pharmacy CRM
                        </p>
                    </div>
                )}
                <button
                    onClick={() => setMobileOpen(false)}
                    className="ml-auto rounded-lg p-2 text-muted hover:bg-surface lg:hidden"
                    aria-label="Close menu"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="custom-scrollbar flex-1 overflow-y-auto px-3 py-5">
                {navigation.map((group) => (
                    <div key={group.heading} className="mb-6">
                        {!collapsed && (
                            <p className="mb-2 px-3 text-[10px] font-bold tracking-[1.5px] text-muted">
                                {group.heading}
                            </p>
                        )}
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        title={collapsed ? item.label : undefined}
                                        className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all ${active
                                            ? "bg-primary text-white shadow-md shadow-primary/15"
                                            : "text-muted hover:bg-surface hover:text-heading"
                                            }`}
                                    >
                                        <Icon size={18} className="shrink-0" />
                                        {!collapsed && <span>{item.label}</span>}
                                        {active && !collapsed && (
                                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {!collapsed && (
                <div className="border-t border-border p-4">
                    <div className="rounded-2xl bg-soft p-4 dark:bg-[#1C3D30]">
                        <div className="mb-2 flex items-center gap-2">
                            <HeartPulse size={17} className="text-primary" />
                            <span className="text-xs font-bold text-heading">LAARE Pharmacy</span>
                        </div>
                        <p className="text-[11px] leading-5 text-muted">
                            Pharmacy management made simple.
                        </p>
                        <p className="mt-2 text-[10px] font-semibold text-primary">
                            Demo Environment
                        </p>
                    </div>
                </div>
            )}

            <div className="border-t border-border p-3">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden w-full items-center justify-center gap-2 rounded-xl p-2 text-xs text-muted hover:bg-surface lg:flex"
                >
                    {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
                    {!collapsed && "Collapse sidebar"}
                </button>
            </div>
        </>
    );

    return (
        <RouteGuard allowedRoles={["admin", "staff"]}>
            <div className="min-h-screen bg-background text-foreground">
                {mobileOpen && (
                    <button
                        aria-label="Close navigation"
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-card transition-all duration-300 ${collapsed ? "w-[76px]" : "w-[265px]"
                        } ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                        } lg:translate-x-0`}
                >
                    <SidebarContent />
                </aside>

                <div className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:pl-[76px]" : "lg:pl-[265px]"
                    }`}>
                    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-card/95 px-4 backdrop-blur-xl sm:px-6">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="rounded-xl border border-border p-2 text-muted lg:hidden"
                                aria-label="Open navigation"
                            >
                                <Menu size={20} />
                            </button>
                            <div className="hidden items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 sm:flex">
                                <Search size={16} className="text-muted" />
                                <input
                                    placeholder="Search modules..."
                                    className="w-36 bg-transparent text-xs outline-none placeholder:text-muted"
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") {
                                            const query = event.currentTarget.value.toLowerCase();
                                            const match = navigation.flatMap((g) => g.items).find(
                                                (item) => item.label.toLowerCase().includes(query)
                                            );
                                            if (match) router.push(match.href);
                                        }
                                    }}
                                />
                                <span className="rounded border border-border px-1.5 py-0.5 text-[9px] text-muted">
                                    Enter
                                </span>
                            </div>
                            <div className="sm:hidden">
                                <p className="text-sm font-bold text-heading">LAARE Pharmacy</p>
                                <p className="text-[10px] text-muted">Management Portal</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="hidden items-center gap-1 rounded-xl border border-border p-1 sm:flex">
                                {(["light", "dark", "system"] as const).map((value) => {
                                    const Icon = value === "light" ? Sun : value === "dark" ? Moon : Monitor;
                                    return (
                                        <button
                                            key={value}
                                            onClick={() => setAdminTheme(value)}
                                            title={`${value} theme`}
                                            className={`rounded-lg p-2 transition ${theme === value
                                                ? "bg-primary text-white"
                                                : "text-muted hover:bg-surface"
                                                }`}
                                        >
                                            <Icon size={15} />
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                className="relative rounded-xl border border-border p-2 text-muted hover:bg-surface"
                                onClick={() => router.push("/admin/notifications")}
                                aria-label="Notifications"
                            >
                                <Bell size={19} />
                                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-500" />
                            </button>

                            <div className="relative">
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-surface"
                                >
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                                        {user?.fullName?.charAt(0)?.toUpperCase() || "A"}
                                    </div>
                                    <div className="hidden text-left md:block">
                                        <p className="max-w-32 truncate text-xs font-bold text-heading">
                                            {user?.fullName || "Administrator"}
                                        </p>
                                        <p className="text-[10px] capitalize text-muted">
                                            {user?.role || "Admin"}
                                        </p>
                                    </div>
                                    <ChevronDown size={15} className="hidden text-muted md:block" />
                                </button>

                                {profileOpen && (
                                    <div className="absolute right-0 top-12 z-50 w-52 rounded-2xl border border-border bg-card p-2 shadow-xl">
                                        <Link
                                            href="/admin/profile"
                                            onClick={() => setProfileOpen(false)}
                                            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-foreground hover:bg-surface"
                                        >
                                            <UserRound size={16} /> My Profile
                                        </Link>
                                        <Link
                                            href="/admin/settings"
                                            onClick={() => setProfileOpen(false)}
                                            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-foreground hover:bg-surface"
                                        >
                                            <Settings size={16} /> Settings
                                        </Link>
                                        <div className="my-1 border-t border-border" />
                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-red-500 hover:bg-red-500/10"
                                        >
                                            <LogOut size={16} /> Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    <main className="mx-auto w-full max-w-[1700px] p-4 sm:p-6 lg:p-8">
                        {children}
                    </main>
                    <footer className="border-t border-border px-6 py-4 text-center text-[11px] text-muted">
                        © 2026 LAARE Pharmacy. All rights reserved. · Demo CRM
                    </footer>
                </div>
            </div>
        </RouteGuard>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return <AdminShell>{children}</AdminShell>;
}
