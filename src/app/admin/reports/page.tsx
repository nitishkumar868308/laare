
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Area, AreaChart, Bar, BarChart, CartesianGrid, Cell,
    Legend, Pie, PieChart, ResponsiveContainer, Tooltip,
    XAxis, YAxis,
} from "recharts";
import {
    TrendingUp, TrendingDown, Wallet, Receipt, ShoppingBag,
    Package, RefreshCw, CalendarDays, Download, BarChart3,
    CreditCard, Banknote, Smartphone, AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

const KEYS = {
    sales: "laare_crm_sales_v1",
    inventory: "laare_crm_inventory_v1",
    purchases: "laare_crm_purchases_v1",
    expenses: "laare_crm_expenses_v1",
};

type DateRange = "7" | "30" | "90" | "365" | "all";

interface SaleItem {
    productId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    costPrice?: number;
    total: number;
}

interface Sale {
    id: string;
    invoiceNumber: string;
    customerName: string;
    items: SaleItem[];
    subtotal: number;
    discount: number;
    total: number;
    paymentMethod: string;
    status: string;
    createdAt: string;
}

interface GenericRecord {
    id?: string;
    [key: string]: unknown;
}

const formatKES = (amount: number) =>
    new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(Number.isFinite(amount) ? amount : 0);

function readArray<T,>(key: string): T[] {
    try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function toNumber(value: unknown): number {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
}

function dateLabel(date: Date, format: "day" | "month" = "day") {
    return date.toLocaleDateString("en-KE", format === "month"
        ? { month: "short", year: "2-digit" }
        : { day: "numeric", month: "short" });
}

function startOfDay(date: Date) {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    return result;
}

function MetricCard({
    title, value, caption, icon: Icon, trend, tone,
}: {
    title: string;
    value: string;
    caption: string;
    icon: React.ElementType;
    trend?: string;
    tone: string;
}) {
    return (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm text-muted">{title}</p>
                    <p className="mt-2 break-words text-2xl font-bold tracking-tight text-foreground">{value}</p>
                    <p className="mt-1 text-xs text-muted">{caption}</p>
                </div>
                <span className={`shrink-0 rounded-xl p-3 ${tone}`}><Icon size={21} /></span>
            </div>
            {trend && <p className="mt-3 text-xs font-semibold text-muted">{trend}</p>}
        </div>
    );
}

export default function ReportsPage() {
    const [sales, setSales] = useState<Sale[]>([]);
    const [inventory, setInventory] = useState<GenericRecord[]>([]);
    const [purchases, setPurchases] = useState<GenericRecord[]>([]);
    const [expenses, setExpenses] = useState<GenericRecord[]>([]);
    const [range, setRange] = useState<DateRange>("30");
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState("");

    const loadData = useCallback(() => {
        setLoading(true);
        try {
            setSales(readArray<Sale>(KEYS.sales));
            setInventory(readArray<GenericRecord>(KEYS.inventory));
            setPurchases(readArray<GenericRecord>(KEYS.purchases));
            setExpenses(readArray<GenericRecord>(KEYS.expenses));
            setLastUpdated(new Date().toLocaleTimeString("en-KE"));
        } catch {
            toast.error("Unable to load report data.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const filteredSales = useMemo(() => {
        const completed = sales.filter((sale) => sale.status === "completed");
        if (range === "all") return completed;

        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - Number(range) + 1);
        const start = startOfDay(cutoff);

        return completed.filter((sale) => {
            const date = new Date(sale.createdAt);
            return !Number.isNaN(date.getTime()) && date >= start;
        });
    }, [sales, range]);

    const filteredPurchases = useMemo(() => {
        if (range === "all") return purchases;
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - Number(range) + 1);
        const start = startOfDay(cutoff);

        return purchases.filter((item) => {
            const dateValue = String(item.purchaseDate ?? item.createdAt ?? "");
            const date = new Date(dateValue);
            return !Number.isNaN(date.getTime()) && date >= start;
        });
    }, [purchases, range]);

    const filteredExpenses = useMemo(() => {
        if (range === "all") return expenses;
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - Number(range) + 1);
        const start = startOfDay(cutoff);

        return expenses.filter((item) => {
            const dateValue = String(item.expenseDate ?? item.createdAt ?? "");
            const date = new Date(dateValue);
            return !Number.isNaN(date.getTime()) && date >= start;
        });
    }, [expenses, range]);

    const metrics = useMemo(() => {
        const revenue = filteredSales.reduce((sum, sale) => sum + toNumber(sale.total), 0);

        const costOfGoods = filteredSales.reduce((sum, sale) => {
            return sum + (sale.items ?? []).reduce((itemSum, item) => {
                return itemSum + toNumber(item.costPrice) * toNumber(item.quantity);
            }, 0);
        }, 0);

        const discounts = filteredSales.reduce((sum, sale) => sum + toNumber(sale.discount), 0);
        const expenseTotal = filteredExpenses.reduce((sum, item) => sum + toNumber(item.amount), 0);
        const purchaseTotal = filteredPurchases.reduce((sum, item) => sum + toNumber(item.totalAmount), 0);
        const grossProfit = revenue - costOfGoods;
        const estimatedNet = grossProfit - expenseTotal;

        return {
            revenue,
            costOfGoods,
            discounts,
            expenseTotal,
            purchaseTotal,
            grossProfit,
            estimatedNet,
            transactions: filteredSales.length,
            averageSale: filteredSales.length ? revenue / filteredSales.length : 0,
        };
    }, [filteredSales, filteredExpenses, filteredPurchases]);

    const chartData = useMemo(() => {
        const now = new Date();
        const buckets: { key: string; label: string; revenue: number; transactions: number }[] = [];

        if (range === "7") {
            for (let i = 6; i >= 0; i--) {
                const date = new Date(now);
                date.setDate(date.getDate() - i);
                const key = startOfDay(date).toISOString().slice(0, 10);
                buckets.push({ key, label: dateLabel(date), revenue: 0, transactions: 0 });
            }
            filteredSales.forEach((sale) => {
                const key = new Date(sale.createdAt).toISOString().slice(0, 10);
                const bucket = buckets.find((item) => item.key === key);
                if (bucket) {
                    bucket.revenue += toNumber(sale.total);
                    bucket.transactions += 1;
                }
            });
        } else {
            const months = range === "all" ? 12 : Math.min(12, Math.ceil(Number(range) / 30));
            for (let i = months - 1; i >= 0; i--) {
                const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
                buckets.push({ key, label: dateLabel(date, "month"), revenue: 0, transactions: 0 });
            }
            filteredSales.forEach((sale) => {
                const date = new Date(sale.createdAt);
                if (Number.isNaN(date.getTime())) return;
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
                const bucket = buckets.find((item) => item.key === key);
                if (bucket) {
                    bucket.revenue += toNumber(sale.total);
                    bucket.transactions += 1;
                }
            });
        }
        return buckets;
    }, [filteredSales, range]);

    const paymentData = useMemo(() => {
        const totals = new Map<string, number>();
        filteredSales.forEach((sale) => {
            const method = String(sale.paymentMethod || "other").toLowerCase();
            totals.set(method, (totals.get(method) ?? 0) + toNumber(sale.total));
        });
        return Array.from(totals.entries()).map(([method, value]) => ({
            name: method === "mpesa" ? "M-Pesa" : method.charAt(0).toUpperCase() + method.slice(1),
            value,
        }));
    }, [filteredSales]);

    const topProducts = useMemo(() => {
        const totals = new Map<string, { name: string; quantity: number; revenue: number }>();
        filteredSales.forEach((sale) => {
            (sale.items ?? []).forEach((item) => {
                const current = totals.get(item.productId) ?? {
                    name: item.name,
                    quantity: 0,
                    revenue: 0,
                };
                current.quantity += toNumber(item.quantity);
                current.revenue += toNumber(item.total);
                totals.set(item.productId, current);
            });
        });
        return Array.from(totals.values())
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, 5);
    }, [filteredSales]);

    const inventorySummary = useMemo(() => {
        const totalUnits = inventory.reduce((sum, item) => sum + toNumber(item.stock), 0);
        const lowStock = inventory.filter((item) => {
            const stock = toNumber(item.stock);
            const reorder = toNumber(item.reorderLevel);
            return stock > 0 && stock <= reorder;
        }).length;
        const outOfStock = inventory.filter((item) => toNumber(item.stock) <= 0).length;
        return { totalProducts: inventory.length, totalUnits, lowStock, outOfStock };
    }, [inventory]);

    const exportCSV = () => {
        if (filteredSales.length === 0) {
            toast.error("No sales data available to export.");
            return;
        }

        const rows = [
            ["Invoice", "Date", "Customer", "Payment Method", "Subtotal", "Discount", "Total", "Status"],
            ...filteredSales.map((sale) => [
                sale.invoiceNumber,
                sale.createdAt,
                sale.customerName,
                sale.paymentMethod,
                sale.subtotal,
                sale.discount,
                sale.total,
                sale.status,
            ]),
        ];

        const csv = rows
            .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
            .join("\r\n");

        const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `laare-sales-report-${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("Sales report exported.");
    };

    const periodLabel = range === "all" ? "All available records" : `Last ${range} days`;

    if (loading) {
        return (
            <div className="flex min-h-[55vh] items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-muted">
                    <RefreshCw size={30} className="animate-spin text-primary" />
                    <p className="text-sm">Preparing pharmacy analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                    <p className="text-sm text-muted">CRM / Reports & Analytics</p>
                    <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">Reports & Analytics</h1>
                    <p className="mt-1 text-sm text-muted">Understand sales, profitability and inventory performance.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button onClick={loadData} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-background">
                        <RefreshCw size={16} /> Refresh
                    </button>
                    <button onClick={exportCSV} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover">
                        <Download size={16} /> Export Sales CSV
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <CalendarDays size={18} className="text-primary" />
                    Report Period
                </div>
                <div className="flex flex-wrap gap-2">
                    {([
                        ["7", "7 Days"],
                        ["30", "30 Days"],
                        ["90", "90 Days"],
                        ["365", "12 Months"],
                        ["all", "All Time"],
                    ] as const).map(([value, label]) => (
                        <button
                            key={value}
                            onClick={() => setRange(value)}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${range === value
                                    ? "bg-primary text-white"
                                    : "border border-border bg-background text-muted hover:text-foreground"
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Total Revenue" value={formatKES(metrics.revenue)} caption={periodLabel} icon={Wallet} tone="bg-primary/10 text-primary" />
                <MetricCard title="Gross Profit (Estimated)" value={formatKES(metrics.grossProfit)} caption="Revenue minus recorded item cost" icon={TrendingUp} tone="bg-emerald-500/10 text-emerald-600" />
                <MetricCard title="Operating Expenses" value={formatKES(metrics.expenseTotal)} caption="Recorded expenses in this period" icon={TrendingDown} tone="bg-red-500/10 text-red-600" />
                <MetricCard title="Estimated Net" value={formatKES(metrics.estimatedNet)} caption="Gross profit minus recorded expenses" icon={BarChart3} tone="bg-blue-500/10 text-blue-600" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Transactions" value={String(metrics.transactions)} caption="Completed sales" icon={Receipt} tone="bg-primary/10 text-primary" />
                <MetricCard title="Average Sale" value={formatKES(metrics.averageSale)} caption="Revenue per completed sale" icon={ShoppingBag} tone="bg-amber-500/10 text-amber-600" />
                <MetricCard title="Purchases Recorded" value={formatKES(metrics.purchaseTotal)} caption="Supplier purchases in selected period" icon={Package} tone="bg-blue-500/10 text-blue-600" />
                <MetricCard title="Discounts Given" value={formatKES(metrics.discounts)} caption="Discount value recorded on sales" icon={CreditCard} tone="bg-purple-500/10 text-purple-600" />
            </div>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">
                <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <h2 className="font-bold text-foreground">Sales Performance</h2>
                            <p className="mt-1 text-xs text-muted">Revenue trend for {periodLabel.toLowerCase()}</p>
                        </div>
                        <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">KES</span>
                    </div>
                    {filteredSales.length === 0 ? (
                        <div className="flex h-[280px] flex-col items-center justify-center text-center">
                            <BarChart3 size={35} className="text-muted" />
                            <p className="mt-3 font-semibold text-foreground">No sales data yet</p>
                            <p className="mt-1 text-xs text-muted">Complete a sale in POS to populate this chart.</p>
                        </div>
                    ) : (
                        <div className="h-[280px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#176B50" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#176B50" stopOpacity={0.02} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="label" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${Math.round(value / 1000)}k`} width={42} />
                                    <Tooltip formatter={(value) => formatKES(Number(value ?? 0))} contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--foreground)" }} />
                                    <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#176B50" strokeWidth={2.5} fill="url(#revenueGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </section>

                <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                    <h2 className="font-bold text-foreground">Payment Breakdown</h2>
                    <p className="mt-1 text-xs text-muted">Revenue grouped by payment method</p>
                    {paymentData.length === 0 ? (
                        <div className="flex h-[280px] flex-col items-center justify-center text-center">
                            <CreditCard size={34} className="text-muted" />
                            <p className="mt-3 text-sm font-semibold text-foreground">No payment records</p>
                        </div>
                    ) : (
                        <>
                            <div className="h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={paymentData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                                            {paymentData.map((entry, index) => (
                                                <Cell key={entry.name} fill={["#176B50", "#D9A441", "#3B82F6", "#8B5CF6", "#94A3B8"][index % 5]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => formatKES(Number(value ?? 0))} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-2">
                                {paymentData.map((item, index) => (
                                    <div key={item.name} className="flex items-center justify-between text-sm">
                                        <span className="flex items-center gap-2 text-muted">
                                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ["#176B50", "#D9A441", "#3B82F6", "#8B5CF6", "#94A3B8"][index % 5] }} />
                                            {item.name}
                                        </span>
                                        <strong className="text-foreground">{formatKES(item.value)}</strong>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </section>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
                <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                    <h2 className="font-bold text-foreground">Top Selling Products</h2>
                    <p className="mt-1 text-xs text-muted">Ranked by quantity sold in the selected period</p>
                    {topProducts.length === 0 ? (
                        <div className="py-12 text-center text-sm text-muted">No product sales recorded yet.</div>
                    ) : (
                        <div className="mt-4 space-y-4">
                            {topProducts.map((product, index) => {
                                const maxQuantity = Math.max(...topProducts.map((item) => item.quantity), 1);
                                return (
                                    <div key={`${product.name}-${index}`}>
                                        <div className="mb-2 flex items-center justify-between gap-3">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{index + 1}</span>
                                                <span className="truncate text-sm font-semibold text-foreground">{product.name}</span>
                                            </div>
                                            <span className="shrink-0 text-xs text-muted">{product.quantity} sold</span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-background">
                                            <div className="h-full rounded-full bg-primary" style={{ width: `${(product.quantity / maxQuantity) * 100}%` }} />
                                        </div>
                                        <p className="mt-1 text-right text-xs text-muted">{formatKES(product.revenue)}</p>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                    <h2 className="font-bold text-foreground">Inventory Overview</h2>
                    <p className="mt-1 text-xs text-muted">Current stock snapshot from Inventory</p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-muted">Products</p>
                            <p className="mt-2 text-2xl font-bold text-foreground">{inventorySummary.totalProducts}</p>
                        </div>
                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-muted">Total Units</p>
                            <p className="mt-2 text-2xl font-bold text-foreground">{inventorySummary.totalUnits.toLocaleString("en-KE")}</p>
                        </div>
                        <div className="rounded-xl bg-amber-500/10 p-4">
                            <p className="text-xs text-amber-700 dark:text-amber-300">Low Stock</p>
                            <p className="mt-2 text-2xl font-bold text-amber-700 dark:text-amber-300">{inventorySummary.lowStock}</p>
                        </div>
                        <div className="rounded-xl bg-red-500/10 p-4">
                            <p className="text-xs text-red-600">Out of Stock</p>
                            <p className="mt-2 text-2xl font-bold text-red-600">{inventorySummary.outOfStock}</p>
                        </div>
                    </div>
                    <a href="/admin/inventory" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                        Open Inventory <span aria-hidden="true">→</span>
                    </a>
                </section>
            </div>

            <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                <h2 className="font-bold text-foreground">Financial Summary</h2>
                <p className="mt-1 text-xs text-muted">Selected period: {periodLabel}</p>
                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm">
                        <tbody className="divide-y divide-border">
                            {[
                                ["Sales Revenue", metrics.revenue],
                                ["Estimated Cost of Goods Sold", -metrics.costOfGoods],
                                ["Gross Profit (Estimated)", metrics.grossProfit],
                                ["Recorded Operating Expenses", -metrics.expenseTotal],
                                ["Estimated Net Operating Result", metrics.estimatedNet],
                                ["Supplier Purchases (Cash Outflow Reference)", metrics.purchaseTotal],
                            ].map(([label, amount], index) => (
                                <tr key={String(label)}>
                                    <td className={`py-3 ${index === 2 || index === 4 ? "font-bold text-foreground" : "text-muted"}`}>{label}</td>
                                    <td className={`py-3 text-right tabular-nums ${index === 2 || index === 4 ? "font-bold text-primary" : "font-semibold text-foreground"}`}>
                                        {formatKES(Number(amount))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-4 text-xs leading-5 text-amber-700 dark:text-amber-300">
                <AlertTriangle size={17} className="mt-0.5 shrink-0" />
                <p>
                    These are prototype management reports based on locally stored demo records. Gross profit is estimated using the costPrice saved on each POS sale item. If older sales do not contain cost prices, the estimate may be incomplete. Supplier purchases are shown separately and are not subtracted again from estimated profit. This is not a statutory accounting, tax or KRA report.
                </p>
            </div>

            <p className="text-right text-xs text-muted">Last refreshed: {lastUpdated}</p>
        </div>
    );
}
