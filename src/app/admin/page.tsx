
"use client";

import Link from "next/link";
import {
    ArrowDownRight,
    ArrowUpRight,
    CalendarDays,
    ChevronRight,
    CircleAlert,
    Clock3,
    Download,
    Package,
    Pill,
    ShoppingBag,
    ShoppingCart,
    TrendingUp,
    Truck,
    Users,
    Wallet,
} from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    BarChart,
    Bar,
} from "recharts";
import Badge from "@/components/ui/badge";

const salesData = [
    { day: "Mon", sales: 12500, purchases: 7200 },
    { day: "Tue", sales: 15800, purchases: 9400 },
    { day: "Wed", sales: 11200, purchases: 6800 },
    { day: "Thu", sales: 18600, purchases: 10200 },
    { day: "Fri", sales: 22400, purchases: 11500 },
    { day: "Sat", sales: 19800, purchases: 8900 },
    { day: "Sun", sales: 25600, purchases: 13000 },
];

const categoryData = [
    { name: "Prescription", value: 42 },
    { name: "OTC", value: 28 },
    { name: "Wellness", value: 18 },
    { name: "Equipment", value: 12 },
];

const stats = [
    {
        label: "Total Sales",
        value: "KES 156,850",
        change: "+12.8%",
        positive: true,
        icon: ShoppingCart,
        color: "bg-emerald-500/10 text-emerald-600",
    },
    {
        label: "Purchases",
        value: "KES 78,420",
        change: "+8.2%",
        positive: true,
        icon: Package,
        color: "bg-blue-500/10 text-blue-600",
    },
    {
        label: "Total Medicines",
        value: "248",
        change: "+14 items",
        positive: true,
        icon: Pill,
        color: "bg-amber-500/10 text-amber-600",
    },
    {
        label: "Customers",
        value: "1,284",
        change: "+6.4%",
        positive: true,
        icon: Users,
        color: "bg-violet-500/10 text-violet-600",
    },
];

const alerts = [
    { name: "Paracetamol 500mg", detail: "Only 8 units remaining", type: "Low Stock" },
    { name: "Vitamin C 1000mg", detail: "Expires in 12 days", type: "Near Expiry" },
    { name: "Amoxicillin 250mg", detail: "Expired batch detected", type: "Expired" },
    { name: "Digital Thermometer", detail: "Only 4 units remaining", type: "Low Stock" },
];

const recentSales = [
    { id: "SAL-0012", customer: "Walk-in Customer", amount: 2450, payment: "M-Pesa", status: "Completed" },
    { id: "SAL-0011", customer: "John Kamau", amount: 1850, payment: "Cash", status: "Completed" },
    { id: "SAL-0010", customer: "Mary Wanjiku", amount: 4200, payment: "Card", status: "Completed" },
    { id: "SAL-0009", customer: "Walk-in Customer", amount: 950, payment: "M-Pesa", status: "Completed" },
];

const activities = [
    { title: "New medicine added", detail: "Vitamin D3 1000IU added to inventory", time: "10 minutes ago" },
    { title: "Purchase recorded", detail: "Purchase order PUR-0024 recorded", time: "35 minutes ago" },
    { title: "Stock adjusted", detail: "Paracetamol stock updated", time: "1 hour ago" },
    { title: "New customer registered", detail: "Customer profile created", time: "2 hours ago" },
];

function formatKES(value: number) {
    return `KES ${value.toLocaleString("en-KE")}`;
}

function SectionHeading({
    title,
    subtitle,
    href,
}: {
    title: string;
    subtitle?: string;
    href?: string;
}) {
    return (
        <div className="mb-5 flex items-center justify-between gap-3">
            <div>
                <h2 className="text-base font-bold text-heading">{title}</h2>
                {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
            </div>
            {href && (
                <Link href={href} className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
                    View all <ChevronRight size={15} />
                </Link>
            )}
        </div>
    );
}

export default function AdminDashboardPage() {
    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted">
                        <span>Workspace</span>
                        <ChevronRight size={13} />
                        <span className="text-primary">Dashboard</span>
                    </div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
                        Good morning, Admin!
                    </h1>
                    <p className="mt-1 text-sm text-muted">
                        Here&apos;s what&apos;s happening at your pharmacy today.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-muted">
                        <CalendarDays size={16} />
                        Demo weekly overview
                    </div>
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover"
                    >
                        <Download size={15} /> Export / Print
                    </button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                            <div className="flex items-start justify-between">
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                                    <Icon size={21} />
                                </div>
                                <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-600">
                                    <ArrowUpRight size={12} /> {stat.change}
                                </span>
                            </div>
                            <p className="mt-5 text-xs font-medium text-muted">{stat.label}</p>
                            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-heading">{stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="font-bold text-heading">Sales Overview</h2>
                            <p className="mt-1 text-xs text-muted">Illustrative weekly sales and purchases</p>
                        </div>
                        <Badge variant="success" dot>Demo data</Badge>
                    </div>
                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#176B50" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#176B50" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--color-muted)" }} />
                                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "var(--color-muted)" }} tickFormatter={(value) => `${value / 1000}k`} />
                                <Tooltip formatter={(value) => formatKES(Number(value))} contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", background: "var(--color-card)", color: "var(--color-foreground)" }} />
                                <Area type="monotone" dataKey="sales" stroke="#176B50" strokeWidth={3} fill="url(#salesGradient)" />
                                <Area type="monotone" dataKey="purchases" stroke="#D9A441" strokeWidth={2} fill="transparent" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-5 text-xs text-muted">
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Sales</span>
                        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#D9A441]" /> Purchases</span>
                    </div>
                </section>

                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <SectionHeading title="Sales by Category" subtitle="Illustrative sales distribution" />
                    <div className="h-[230px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={categoryData} layout="vertical" margin={{ left: 5, right: 15 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" />
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={90} tick={{ fontSize: 10, fill: "var(--color-muted)" }} />
                                <Tooltip formatter={(value) => `${value}%`} />
                                <Bar dataKey="value" fill="#176B50" radius={[0, 6, 6, 0]} barSize={18} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="mt-3 rounded-xl bg-soft p-3 text-xs leading-5 text-muted dark:bg-[#1C3D30]">
                        Category distribution is sample data. Actual analytics will be calculated from recorded sales.
                    </p>
                </section>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <SectionHeading title="Inventory Alerts" subtitle="Items that may need your attention" href="/admin/batches" />
                    <div className="space-y-3">
                        {alerts.map((alert) => (
                            <div key={alert.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${alert.type === "Expired" ? "bg-red-500/10 text-red-500" :
                                        alert.type === "Near Expiry" ? "bg-amber-500/10 text-amber-600" :
                                            "bg-orange-500/10 text-orange-600"
                                    }`}>
                                    <CircleAlert size={19} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-xs font-bold text-heading">{alert.name}</p>
                                    <p className="mt-1 text-[11px] text-muted">{alert.detail}</p>
                                </div>
                                <Badge variant={alert.type === "Expired" ? "danger" : alert.type === "Near Expiry" ? "warning" : "info"}>
                                    {alert.type}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <SectionHeading title="Recent Activity" subtitle="Latest demo workspace events" href="/admin/activity-logs" />
                    <div className="space-y-5">
                        {activities.map((activity, index) => (
                            <div key={activity.title} className="flex gap-3">
                                <div className="relative flex flex-col items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-soft text-primary dark:bg-[#1C3D30]">
                                        {index === 0 ? <Pill size={17} /> : index === 1 ? <Package size={17} /> : index === 2 ? <ShoppingBag size={17} /> : <Users size={17} />}
                                    </div>
                                    {index !== activities.length - 1 && <div className="mt-1 h-7 w-px bg-border" />}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-bold text-heading">{activity.title}</p>
                                    <p className="mt-1 text-[11px] text-muted">{activity.detail}</p>
                                    <p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><Clock3 size={11} /> {activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <SectionHeading title="Recent Sales" subtitle="Latest illustrative transactions" href="/admin/sales" />
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                        <thead>
                            <tr className="border-b border-border text-[10px] uppercase tracking-wider text-muted">
                                <th className="px-3 py-3 font-semibold">Invoice</th>
                                <th className="px-3 py-3 font-semibold">Customer</th>
                                <th className="px-3 py-3 font-semibold">Payment</th>
                                <th className="px-3 py-3 font-semibold">Amount</th>
                                <th className="px-3 py-3 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentSales.map((sale) => (
                                <tr key={sale.id} className="border-b border-border/70 last:border-0">
                                    <td className="px-3 py-4 text-xs font-bold text-primary">{sale.id}</td>
                                    <td className="px-3 py-4 text-xs text-heading">{sale.customer}</td>
                                    <td className="px-3 py-4 text-xs text-muted">{sale.payment}</td>
                                    <td className="px-3 py-4 text-xs font-bold text-heading">{formatKES(sale.amount)}</td>
                                    <td className="px-3 py-4"><Badge variant="success">{sale.status}</Badge></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="mt-3 text-[10px] text-muted">All dashboard figures and transactions are illustrative demo values, not actual pharmacy records.</p>
            </section>

            <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { label: "Add Medicine", href: "/admin/inventory", icon: Pill },
                    { label: "New Purchase", href: "/admin/purchases", icon: Package },
                    { label: "Manage Suppliers", href: "/admin/suppliers", icon: Truck },
                    { label: "View Reports", href: "/admin/reports", icon: TrendingUp },
                ].map((action) => {
                    const Icon = action.icon;
                    return (
                        <Link key={action.label} href={action.href} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition hover:border-primary/40 hover:shadow-md">
                            <span className="flex items-center gap-3 text-xs font-semibold text-heading">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-soft text-primary dark:bg-[#1C3D30]"><Icon size={18} /></span>
                                {action.label}
                            </span>
                            <ChevronRight size={16} className="text-muted" />
                        </Link>
                    );
                })}
            </section>
        </div>
    );
}
