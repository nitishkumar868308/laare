
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Search,
    Plus,
    Minus,
    Trash2,
    ShoppingCart,
    Receipt,
    CreditCard,
    Banknote,
    Smartphone,
    Wallet,
    Printer,
    X,
    CheckCircle2,
    Clock3,
    Package,
    RefreshCw,
    Eye,
    CalendarDays,
    UserRound,
    Filter,
    ChevronLeft,
    ChevronRight,
    AlertTriangle,
    Pill,
    ShoppingBag,
} from "lucide-react";

import type {
    POSProduct,
    SaleItem,
    SaleRecord,
    PaymentMethod,
} from "@/types/sales";

const SALES_KEY = "laare_crm_sales_v1";
const INVENTORY_KEY = "laare_crm_inventory_v1";

const demoProducts: POSProduct[] = [
    {
        id: "demo-001",
        name: "Paracetamol Tablets",
        sku: "MED-001",
        category: "Pain Relief",
        sellingPrice: 150,
        costPrice: 90,
        stock: 120,
        status: "active",
    },
    {
        id: "demo-002",
        name: "Vitamin C Tablets",
        sku: "MED-002",
        category: "Vitamins",
        sellingPrice: 450,
        costPrice: 280,
        stock: 65,
        status: "active",
    },
    {
        id: "demo-003",
        name: "Digital Thermometer",
        sku: "EQP-001",
        category: "Healthcare Devices",
        sellingPrice: 850,
        costPrice: 550,
        stock: 25,
        status: "active",
    },
    {
        id: "demo-004",
        name: "Hand Sanitizer",
        sku: "HYG-001",
        category: "Personal Care",
        sellingPrice: 250,
        costPrice: 140,
        stock: 80,
        status: "active",
    },
    {
        id: "demo-005",
        name: "First Aid Kit",
        sku: "EQP-002",
        category: "Healthcare Devices",
        sellingPrice: 1200,
        costPrice: 780,
        stock: 18,
        status: "active",
    },
    {
        id: "demo-006",
        name: "Multivitamin Tablets",
        sku: "MED-003",
        category: "Vitamins",
        sellingPrice: 650,
        costPrice: 400,
        stock: 42,
        status: "active",
    },
    {
        id: "demo-007",
        name: "Medical Face Masks",
        sku: "HYG-002",
        category: "Personal Care",
        sellingPrice: 100,
        costPrice: 55,
        stock: 200,
        status: "active",
    },
    {
        id: "demo-008",
        name: "Moisturising Skin Cream",
        sku: "PER-001",
        category: "Personal Care",
        sellingPrice: 520,
        costPrice: 330,
        stock: 30,
        status: "active",
    },
];

const formatKES = (amount: number) =>
    new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 2,
    }).format(amount);

const readJSON = <T,>(key: string, fallback: T): T => {
    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
};

const createId = () =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `sale-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createInvoiceNumber = () => {
    const date = new Date();
    const stamp = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("");
    return `LAR-${stamp}-${String(Date.now()).slice(-6)}`;
};

const paymentLabels: Record<PaymentMethod, string> = {
    cash: "Cash",
    mpesa: "M-Pesa",
    card: "Card",
    bank: "Bank Transfer",
};

const checkoutSchema = Yup.object({
    customerName: Yup.string().trim().max(80, "Name is too long"),
    customerPhone: Yup.string()
        .trim()
        .matches(
            /^(?:\+254|254|0)?[17]\d{8}$/,
            "Enter a valid Kenyan phone number",
        )
        .when("customerName", {
            is: (value: string) => Boolean(value?.trim()),
            then: (schema) => schema.required("Phone number is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
    discount: Yup.number()
        .min(0, "Discount cannot be negative")
        .max(1000000, "Discount is too high")
        .required("Enter discount"),
    paymentMethod: Yup.string()
        .oneOf(["cash", "mpesa", "card", "bank"])
        .required("Select a payment method"),
    amountPaid: Yup.number()
        .min(0, "Amount cannot be negative")
        .required("Enter amount received"),
});

type CheckoutValues = {
    customerName: string;
    customerPhone: string;
    discount: number;
    paymentMethod: PaymentMethod;
    amountPaid: number;
};

type InventoryRecord = Record<string, unknown> & {
    id: string;
    [key: string]: unknown;
};

function readInventoryProducts(): POSProduct[] {
    const records = readJSON<InventoryRecord[]>(INVENTORY_KEY, []);

    if (!Array.isArray(records) || records.length === 0) {
        return demoProducts;
    }

    return records.map((record) => ({
        id: String(record.id),
        name: String(record.name ?? record.medicineName ?? "Unnamed medicine"),
        sku: String(record.sku ?? "N/A"),
        category: String(record.category ?? "General"),
        sellingPrice: Number(record.sellingPrice ?? 0),
        costPrice: Number(record.costPrice ?? 0),
        stock: Number(record.stock ?? 0),
        status: String(record.status ?? "active").toLowerCase(),
    }));
}

function Modal({
    title,
    children,
    onClose,
    size = "max-w-xl",
}: {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
    size?: string;
}) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className={`max-h-[92vh] w-full ${size} overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl`}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-4">
                    <h2 className="text-lg font-bold text-foreground">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-foreground"
                    >
                        <X size={19} />
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

function StatCard({
    label,
    value,
    caption,
    icon: Icon,
}: {
    label: string;
    value: string;
    caption: string;
    icon: React.ElementType;
}) {
    return (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-muted">{label}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                        {value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{caption}</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon size={21} />
                </div>
            </div>
        </div>
    );
}

export default function SalesPage() {
    const [products, setProducts] = useState<POSProduct[]>([]);
    const [sales, setSales] = useState<SaleRecord[]>([]);
    const [cart, setCart] = useState<SaleItem[]>([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [activeTab, setActiveTab] = useState<"pos" | "history">("pos");
    const [loading, setLoading] = useState(true);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [invoice, setInvoice] = useState<SaleRecord | null>(null);
    const [viewSale, setViewSale] = useState<SaleRecord | null>(null);
    const [historySearch, setHistorySearch] = useState("");
    const [historyFilter, setHistoryFilter] = useState("all");
    const [historyPage, setHistoryPage] = useState(1);
    const [processing, setProcessing] = useState(false);

    const loadData = useCallback(() => {
        try {
            setProducts(readInventoryProducts());
            setSales(readJSON<SaleRecord[]>(SALES_KEY, []));
        } catch {
            toast.error("Unable to load sales data.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const categories = useMemo(
        () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
        [products],
    );

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch =
                product.name.toLowerCase().includes(search.toLowerCase()) ||
                product.sku.toLowerCase().includes(search.toLowerCase());
            const matchesCategory =
                category === "All" || product.category === category;
            return (
                matchesSearch &&
                matchesCategory &&
                product.status !== "inactive" &&
                product.status !== "deleted"
            );
        });
    }, [products, search, category]);

    const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
    const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const addToCart = (product: POSProduct) => {
        if (product.stock <= 0) {
            toast.error("This product is out of stock.");
            return;
        }

        setCart((current) => {
            const existing = current.find((item) => item.productId === product.id);

            if (existing) {
                if (existing.quantity >= product.stock) {
                    toast.error("Available stock limit reached.");
                    return current;
                }
                return current.map((item) =>
                    item.productId === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                            total: (item.quantity + 1) * item.unitPrice,
                        }
                        : item,
                );
            }

            return [
                ...current,
                {
                    productId: product.id,
                    name: product.name,
                    sku: product.sku,
                    quantity: 1,
                    unitPrice: product.sellingPrice,
                    costPrice: product.costPrice,
                    total: product.sellingPrice,
                },
            ];
        });
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) {
            setCart((current) =>
                current.filter((item) => item.productId !== productId),
            );
            return;
        }

        const product = products.find((item) => item.id === productId);
        if (product && quantity > product.stock) {
            toast.error(`Only ${product.stock} units are available.`);
            return;
        }

        setCart((current) =>
            current.map((item) =>
                item.productId === productId
                    ? { ...item, quantity, total: quantity * item.unitPrice }
                    : item,
            ),
        );
    };

    const saveSale = (values: CheckoutValues) => {
        if (processing) return;

        if (cart.length === 0) {
            toast.error("Your cart is empty.");
            return;
        }

        const discount = Number(values.discount || 0);
        const total = Math.max(0, subtotal - discount);
        const amountPaid = Number(values.amountPaid || 0);

        if (discount > subtotal) {
            toast.error("Discount cannot exceed the subtotal.");
            return;
        }

        if (amountPaid < total) {
            toast.error("Amount received is less than the total payable.");
            return;
        }

        for (const item of cart) {
            const currentProduct = products.find(
                (product) => product.id === item.productId,
            );
            if (!currentProduct || currentProduct.stock < item.quantity) {
                toast.error(`Insufficient stock for ${item.name}. Refresh inventory.`);
                return;
            }
        }

        setProcessing(true);

        try {
            const sale: SaleRecord = {
                id: createId(),
                invoiceNumber: createInvoiceNumber(),
                customerName: values.customerName.trim() || "Walk-in Customer",
                customerPhone: values.customerPhone.trim(),
                items: cart,
                subtotal,
                discount,
                tax: 0,
                total,
                amountPaid,
                change: amountPaid - total,
                paymentMethod: values.paymentMethod,
                status: "completed",
                createdAt: new Date().toISOString(),
            };

            const currentSales = readJSON<SaleRecord[]>(SALES_KEY, []);
            const updatedSales = [sale, ...currentSales];

            localStorage.setItem(SALES_KEY, JSON.stringify(updatedSales));

            const currentInventory = readJSON<InventoryRecord[]>(
                INVENTORY_KEY,
                [],
            );

            if (currentInventory.length > 0) {
                const updatedInventory = currentInventory.map((record) => {
                    const soldItem = cart.find(
                        (item) => item.productId === String(record.id),
                    );
                    if (!soldItem) return record;

                    const currentStock = Number(record.stock ?? 0);
                    return {
                        ...record,
                        stock: String(Math.max(0, currentStock - soldItem.quantity)),
                        updatedAt: new Date().toISOString(),
                    };
                });

                localStorage.setItem(
                    INVENTORY_KEY,
                    JSON.stringify(updatedInventory),
                );
            }

            setSales(updatedSales);
            setProducts(readInventoryProducts());
            setCart([]);
            setCheckoutOpen(false);
            setInvoice(sale);
            toast.success("Sale completed successfully.");
        } catch {
            toast.error("Could not save sale. Please try again.");
        } finally {
            setProcessing(false);
        }
    };

    const todaySales = sales.filter(
        (sale) =>
            new Date(sale.createdAt).toDateString() === new Date().toDateString() &&
            sale.status === "completed",
    );

    const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);

    const history = useMemo(() => {
        return sales.filter((sale) => {
            const matchesSearch =
                sale.invoiceNumber.toLowerCase().includes(historySearch.toLowerCase()) ||
                sale.customerName.toLowerCase().includes(historySearch.toLowerCase()) ||
                sale.customerPhone.includes(historySearch);

            const matchesStatus =
                historyFilter === "all" || sale.status === historyFilter;

            return matchesSearch && matchesStatus;
        });
    }, [sales, historySearch, historyFilter]);

    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(history.length / pageSize));
    const currentHistory = history.slice(
        (historyPage - 1) * pageSize,
        historyPage * pageSize,
    );

    const printInvoice = (sale: SaleRecord) => {
        const rows = sale.items
            .map(
                (item) => `
          <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${formatKES(item.unitPrice)}</td>
            <td>${formatKES(item.total)}</td>
          </tr>`,
            )
            .join("");

        const safe = (value: string) =>
            value.replace(/[&<>"']/g, (char) => {
                const map: Record<string, string> = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;",
                };
                return map[char];
            });

        const printWindow = window.open("", "_blank", "width=800,height=700");

        if (!printWindow) {
            toast.error("Please allow pop-ups to print the invoice.");
            return;
        }

        printWindow.document.write(`
      <!doctype html>
      <html>
      <head>
        <title>${safe(sale.invoiceNumber)}</title>
        <style>
          body{font-family:Arial,sans-serif;color:#202c28;padding:32px;max-width:760px;margin:auto}
          .top{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #176b50;padding-bottom:18px}
          h1{color:#176b50;margin:0 0 6px}p{margin:5px 0;color:#59665f}
          table{width:100%;border-collapse:collapse;margin-top:28px}
          th,td{text-align:left;padding:12px 8px;border-bottom:1px solid #ddd;font-size:13px}
          th{background:#e5f3ec;color:#104c3a}
          .totals{width:280px;margin:24px 0 0 auto}
          .line{display:flex;justify-content:space-between;padding:7px 0}
          .grand{font-size:19px;font-weight:bold;color:#176b50;border-top:2px solid #176b50;margin-top:8px;padding-top:12px}
          .footer{text-align:center;margin-top:48px;border-top:1px solid #ddd;padding-top:16px;font-size:12px;color:#78857f}
          @media print{button{display:none}}
        </style>
      </head>
      <body>
        <div class="top">
          <div><h1>LAARE Pharmacy</h1><p>Your Health, Our Priority</p><p>Sales Invoice</p></div>
          <div><strong>${safe(sale.invoiceNumber)}</strong><p>${new Date(sale.createdAt).toLocaleString("en-KE")}</p></div>
        </div>
        <p style="margin-top:22px"><strong>Customer:</strong> ${safe(sale.customerName)}</p>
        <p><strong>Phone:</strong> ${safe(sale.customerPhone || "Not provided")}</p>
        <table><thead><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
        <div class="totals">
          <div class="line"><span>Subtotal</span><strong>${formatKES(sale.subtotal)}</strong></div>
          <div class="line"><span>Discount</span><strong>${formatKES(sale.discount)}</strong></div>
          <div class="line grand"><span>Total</span><strong>${formatKES(sale.total)}</strong></div>
          <div class="line"><span>Paid (${paymentLabels[sale.paymentMethod]})</span><strong>${formatKES(sale.amountPaid)}</strong></div>
          <div class="line"><span>Change</span><strong>${formatKES(sale.change)}</strong></div>
        </div>
        <div class="footer">Thank you for choosing LAARE Pharmacy.<br/>Demo invoice – verify business and tax details before production use.</div>
        <script>window.onload=()=>window.print();</script>
      </body></html>
    `);
        printWindow.document.close();
    };

    if (loading) {
        return (
            <div className="flex min-h-[55vh] items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-muted">
                    <RefreshCw className="animate-spin text-primary" size={30} />
                    <p className="text-sm">Loading sales workspace...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <span>CRM</span>
                        <span>/</span>
                        <span className="text-primary">Sales & POS</span>
                    </div>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Sales & Point of Sale
                    </h1>
                    <p className="mt-1 text-sm text-muted">
                        Create invoices, manage sales and track payments.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={loadData}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-background"
                    >
                        <RefreshCw size={16} /> Refresh
                    </button>
                    <button
                        onClick={() => {
                            setActiveTab("pos");
                            setCart([]);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover"
                    >
                        <Plus size={17} /> New Sale
                    </button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Today's Revenue"
                    value={formatKES(todayRevenue)}
                    caption={`${todaySales.length} completed sales today`}
                    icon={Wallet}
                />
                <StatCard
                    label="Today's Transactions"
                    value={String(todaySales.length)}
                    caption="Successfully completed"
                    icon={Receipt}
                />
                <StatCard
                    label="Products Available"
                    value={String(products.filter((p) => p.stock > 0).length)}
                    caption="Products with available stock"
                    icon={Package}
                />
                <StatCard
                    label="Items in Current Cart"
                    value={String(cartQuantity)}
                    caption={`${cart.length} different products`}
                    icon={ShoppingCart}
                />
            </div>

            <div className="flex gap-2 border-b border-border">
                <button
                    onClick={() => setActiveTab("pos")}
                    className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${activeTab === "pos"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted hover:text-foreground"
                        }`}
                >
                    <span className="inline-flex items-center gap-2">
                        <ShoppingBag size={16} /> New Sale
                    </span>
                </button>
                <button
                    onClick={() => setActiveTab("history")}
                    className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${activeTab === "history"
                            ? "border-primary text-primary"
                            : "border-transparent text-muted hover:text-foreground"
                        }`}
                >
                    <span className="inline-flex items-center gap-2">
                        <Clock3 size={16} /> Sales History
                    </span>
                </button>
            </div>

            {activeTab === "pos" ? (
                <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
                    <section className="min-w-0 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-lg font-bold text-foreground">
                                    Select Products
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    Choose medicines and healthcare products to add to the cart.
                                </p>
                            </div>
                            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                                {filteredProducts.length} products
                            </span>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                />
                                <input
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search medicine or SKU..."
                                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                                />
                            </div>
                            <div className="relative sm:w-52">
                                <Filter
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                />
                                <select
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                    className="w-full appearance-none rounded-xl border border-border bg-background py-3 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary"
                                >
                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {products.length === 0 ? (
                            <div className="mt-6 rounded-xl border border-dashed border-border p-10 text-center">
                                <Package className="mx-auto text-muted" size={34} />
                                <h3 className="mt-3 font-semibold text-foreground">
                                    No inventory products found
                                </h3>
                                <p className="mt-1 text-sm text-muted">
                                    Add products in Inventory to start creating sales.
                                </p>
                                <a
                                    href="/admin/inventory"
                                    className="mt-4 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
                                >
                                    Open Inventory
                                </a>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="py-16 text-center">
                                <Search className="mx-auto text-muted" size={32} />
                                <p className="mt-3 font-semibold text-foreground">
                                    No matching products
                                </p>
                                <p className="mt-1 text-sm text-muted">
                                    Try another search or category.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-5 grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                                {filteredProducts.map((product) => {
                                    const inCart =
                                        cart.find((item) => item.productId === product.id)
                                            ?.quantity ?? 0;
                                    const outOfStock = product.stock <= 0;

                                    return (
                                        <div
                                            key={product.id}
                                            className="group flex flex-col rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:shadow-md"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                    <Pill size={21} />
                                                </div>
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${outOfStock
                                                            ? "bg-red-500/10 text-red-600"
                                                            : product.stock <= 10
                                                                ? "bg-amber-500/10 text-amber-600"
                                                                : "bg-emerald-500/10 text-emerald-600"
                                                        }`}
                                                >
                                                    {outOfStock
                                                        ? "Out of stock"
                                                        : `${product.stock} in stock`}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex-1">
                                                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                                                    {product.category}
                                                </p>
                                                <h3 className="mt-1 font-semibold text-foreground">
                                                    {product.name}
                                                </h3>
                                                <p className="mt-1 text-xs text-muted">
                                                    SKU: {product.sku}
                                                </p>
                                            </div>

                                            <div className="mt-4 flex items-center justify-between gap-2">
                                                <div>
                                                    <p className="text-lg font-bold text-primary">
                                                        {formatKES(product.sellingPrice)}
                                                    </p>
                                                    {inCart > 0 && (
                                                        <p className="text-[11px] text-muted">
                                                            {inCart} in cart
                                                        </p>
                                                    )}
                                                </div>
                                                <button
                                                    disabled={outOfStock || inCart >= product.stock}
                                                    onClick={() => addToCart(product)}
                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    <Plus size={15} /> Add
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-700 dark:text-amber-300">
                            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                            <p>
                                Demo mode: prices and inventory depend on your local CRM
                                records. Verify product details and stock before real-world
                                dispensing or billing.
                            </p>
                        </div>
                    </section>

                    <aside className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5 xl:sticky xl:top-5">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-bold text-foreground">
                                    Current Cart
                                </h2>
                                <p className="mt-1 text-xs text-muted">
                                    {cartQuantity} item(s) selected
                                </p>
                            </div>
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <ShoppingCart size={21} />
                            </div>
                        </div>

                        {cart.length === 0 ? (
                            <div className="my-8 rounded-xl border border-dashed border-border px-4 py-10 text-center">
                                <ShoppingCart className="mx-auto text-muted" size={34} />
                                <p className="mt-3 font-semibold text-foreground">
                                    Your cart is empty
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                    Add products to begin a sale.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                                {cart.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="rounded-xl border border-border bg-background p-3"
                                    >
                                        <div className="flex justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-foreground">
                                                    {item.name}
                                                </p>
                                                <p className="mt-1 text-xs text-muted">
                                                    {formatKES(item.unitPrice)} each
                                                </p>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.productId, 0)
                                                }
                                                aria-label={`Remove ${item.name}`}
                                                className="h-fit rounded-lg p-1.5 text-red-500 transition hover:bg-red-500/10"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.productId,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    className="rounded-lg border border-border p-1.5 text-foreground hover:bg-surface"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="w-7 text-center text-sm font-bold text-foreground">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.productId,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                    className="rounded-lg border border-border p-1.5 text-foreground hover:bg-surface"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                            <p className="text-sm font-bold text-foreground">
                                                {formatKES(item.total)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-5 space-y-3 border-t border-border pt-4">
                            <div className="flex justify-between text-sm text-muted">
                                <span>Subtotal</span>
                                <span className="font-semibold text-foreground">
                                    {formatKES(subtotal)}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm text-muted">
                                <span>Discount</span>
                                <span>{formatKES(0)}</span>
                            </div>
                            <div className="flex justify-between border-t border-border pt-3">
                                <span className="font-bold text-foreground">Total</span>
                                <span className="text-xl font-bold text-primary">
                                    {formatKES(subtotal)}
                                </span>
                            </div>
                            <button
                                disabled={cart.length === 0}
                                onClick={() => setCheckoutOpen(true)}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <CreditCard size={18} /> Proceed to Checkout
                            </button>
                            <button
                                disabled={cart.length === 0}
                                onClick={() => setCart([])}
                                className="w-full rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-background hover:text-foreground disabled:opacity-40"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </aside>
                </div>
            ) : (
                <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                    <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                        <div>
                            <h2 className="text-lg font-bold text-foreground">
                                Sales Transactions
                            </h2>
                            <p className="mt-1 text-xs text-muted">
                                Browse and review locally saved sales.
                            </p>
                        </div>
                        <div className="flex flex-col gap-2 sm:flex-row">
                            <div className="relative">
                                <Search
                                    size={16}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                                />
                                <input
                                    value={historySearch}
                                    onChange={(event) => {
                                        setHistorySearch(event.target.value);
                                        setHistoryPage(1);
                                    }}
                                    placeholder="Search invoice or customer"
                                    className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary sm:w-64"
                                />
                            </div>
                            <select
                                value={historyFilter}
                                onChange={(event) => {
                                    setHistoryFilter(event.target.value);
                                    setHistoryPage(1);
                                }}
                                className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                            >
                                <option value="all">All statuses</option>
                                <option value="completed">Completed</option>
                                <option value="pending">Pending</option>
                                <option value="refunded">Refunded</option>
                            </select>
                        </div>
                    </div>

                    {currentHistory.length === 0 ? (
                        <div className="px-4 py-16 text-center">
                            <Receipt className="mx-auto text-muted" size={38} />
                            <h3 className="mt-3 font-semibold text-foreground">
                                No sales found
                            </h3>
                            <p className="mt-1 text-sm text-muted">
                                Completed sales will appear here.
                            </p>
                            <button
                                onClick={() => setActiveTab("pos")}
                                className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
                            >
                                Create New Sale
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[850px] text-left text-sm">
                                    <thead className="bg-background text-xs uppercase tracking-wide text-muted">
                                        <tr>
                                            <th className="px-5 py-4 font-semibold">Invoice</th>
                                            <th className="px-5 py-4 font-semibold">Customer</th>
                                            <th className="px-5 py-4 font-semibold">Date</th>
                                            <th className="px-5 py-4 font-semibold">Payment</th>
                                            <th className="px-5 py-4 font-semibold">Total</th>
                                            <th className="px-5 py-4 font-semibold">Status</th>
                                            <th className="px-5 py-4 text-right font-semibold">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {currentHistory.map((sale) => (
                                            <tr
                                                key={sale.id}
                                                className="transition hover:bg-background/70"
                                            >
                                                <td className="px-5 py-4 font-semibold text-primary">
                                                    {sale.invoiceNumber}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-foreground">
                                                        {sale.customerName}
                                                    </p>
                                                    <p className="mt-1 text-xs text-muted">
                                                        {sale.customerPhone || "No phone"}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-4 text-muted">
                                                    {new Date(sale.createdAt).toLocaleDateString(
                                                        "en-KE",
                                                    )}
                                                </td>
                                                <td className="px-5 py-4 text-muted">
                                                    {paymentLabels[sale.paymentMethod]}
                                                </td>
                                                <td className="px-5 py-4 font-bold text-foreground">
                                                    {formatKES(sale.total)}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${sale.status === "completed"
                                                                ? "bg-emerald-500/10 text-emerald-600"
                                                                : sale.status === "pending"
                                                                    ? "bg-amber-500/10 text-amber-600"
                                                                    : "bg-red-500/10 text-red-600"
                                                            }`}
                                                    >
                                                        {sale.status}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => setViewSale(sale)}
                                                            aria-label="View sale"
                                                            className="rounded-lg border border-border p-2 text-muted hover:bg-background hover:text-primary"
                                                        >
                                                            <Eye size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => printInvoice(sale)}
                                                            aria-label="Print invoice"
                                                            className="rounded-lg border border-border p-2 text-muted hover:bg-background hover:text-primary"
                                                        >
                                                            <Printer size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-muted">
                                    Showing {Math.min((historyPage - 1) * pageSize + 1, history.length)}–
                                    {Math.min(historyPage * pageSize, history.length)} of{" "}
                                    {history.length} transactions
                                </p>
                                <div className="flex items-center gap-2">
                                    <button
                                        disabled={historyPage <= 1}
                                        onClick={() =>
                                            setHistoryPage((page) => Math.max(1, page - 1))
                                        }
                                        className="rounded-lg border border-border p-2 text-foreground disabled:opacity-40"
                                        aria-label="Previous page"
                                    >
                                        <ChevronLeft size={17} />
                                    </button>
                                    <span className="px-2 text-sm text-muted">
                                        {historyPage} / {totalPages}
                                    </span>
                                    <button
                                        disabled={historyPage >= totalPages}
                                        onClick={() =>
                                            setHistoryPage((page) =>
                                                Math.min(totalPages, page + 1),
                                            )
                                        }
                                        className="rounded-lg border border-border p-2 text-foreground disabled:opacity-40"
                                        aria-label="Next page"
                                    >
                                        <ChevronRight size={17} />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </section>
            )}

            {checkoutOpen && (
                <Modal
                    title="Complete Sale"
                    onClose={() => !processing && setCheckoutOpen(false)}
                    size="max-w-2xl"
                >
                    <Formik<CheckoutValues>
                        initialValues={{
                            customerName: "",
                            customerPhone: "",
                            discount: 0,
                            paymentMethod: "cash",
                            amountPaid: subtotal,
                        }}
                        validationSchema={checkoutSchema}
                        onSubmit={saveSale}
                    >
                        {({ values, setFieldValue, isSubmitting }) => {
                            const finalTotal = Math.max(
                                0,
                                subtotal - Number(values.discount || 0),
                            );
                            const change = Number(values.amountPaid || 0) - finalTotal;

                            return (
                                <Form className="space-y-5">
                                    <div className="rounded-xl bg-background p-4">
                                        <div className="flex justify-between text-sm text-muted">
                                            <span>Items ({cartQuantity})</span>
                                            <span>{formatKES(subtotal)}</span>
                                        </div>
                                        <div className="mt-2 flex justify-between text-lg font-bold text-foreground">
                                            <span>Amount Payable</span>
                                            <span className="text-primary">
                                                {formatKES(finalTotal)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <label className="block">
                                            <span className="mb-1.5 block text-sm font-semibold text-foreground">
                                                Customer Name
                                            </span>
                                            <Field
                                                name="customerName"
                                                placeholder="Walk-in Customer"
                                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                            <ErrorMessage
                                                name="customerName"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </label>

                                        <label className="block">
                                            <span className="mb-1.5 block text-sm font-semibold text-foreground">
                                                Phone Number
                                            </span>
                                            <Field
                                                name="customerPhone"
                                                placeholder="+254 7XX XXX XXX"
                                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                            <ErrorMessage
                                                name="customerPhone"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </label>

                                        <label className="block">
                                            <span className="mb-1.5 block text-sm font-semibold text-foreground">
                                                Discount (KES)
                                            </span>
                                            <Field
                                                name="discount"
                                                type="number"
                                                min="0"
                                                max={subtotal}
                                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                            <ErrorMessage
                                                name="discount"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </label>

                                        <label className="block">
                                            <span className="mb-1.5 block text-sm font-semibold text-foreground">
                                                Amount Received (KES)
                                            </span>
                                            <Field
                                                name="amountPaid"
                                                type="number"
                                                min="0"
                                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                            <ErrorMessage
                                                name="amountPaid"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </label>
                                    </div>

                                    <div>
                                        <p className="mb-2 text-sm font-semibold text-foreground">
                                            Payment Method
                                        </p>
                                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                            {(
                                                [
                                                    ["cash", "Cash", Banknote],
                                                    ["mpesa", "M-Pesa", Smartphone],
                                                    ["card", "Card", CreditCard],
                                                    ["bank", "Bank", Wallet],
                                                ] as const
                                            ).map(([method, label, Icon]) => (
                                                <button
                                                    type="button"
                                                    key={method}
                                                    onClick={() =>
                                                        setFieldValue("paymentMethod", method)
                                                    }
                                                    className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition ${values.paymentMethod === method
                                                            ? "border-primary bg-primary/10 text-primary"
                                                            : "border-border bg-background text-muted hover:border-primary/40"
                                                        }`}
                                                >
                                                    <Icon size={20} />
                                                    {label}
                                                </button>
                                            ))}
                                        </div>
                                        <ErrorMessage
                                            name="paymentMethod"
                                            component="p"
                                            className="mt-1 text-xs text-red-500"
                                        />
                                    </div>

                                    <div
                                        className={`rounded-xl p-4 ${change < 0
                                                ? "bg-red-500/10 text-red-600"
                                                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                            }`}
                                    >
                                        <div className="flex justify-between text-sm">
                                            <span>
                                                {change < 0 ? "Amount remaining" : "Change to return"}
                                            </span>
                                            <strong>{formatKES(Math.abs(change))}</strong>
                                        </div>
                                    </div>

                                    <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                                        <button
                                            type="button"
                                            disabled={processing}
                                            onClick={() => setCheckoutOpen(false)}
                                            className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted hover:bg-background"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing || isSubmitting || change < 0}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {processing ? (
                                                <RefreshCw size={17} className="animate-spin" />
                                            ) : (
                                                <CheckCircle2 size={17} />
                                            )}
                                            {processing ? "Processing..." : "Complete Sale"}
                                        </button>
                                    </div>
                                </Form>
                            );
                        }}
                    </Formik>
                </Modal>
            )}

            {invoice && (
                <Modal
                    title="Sale Completed"
                    onClose={() => setInvoice(null)}
                    size="max-w-lg"
                >
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                            <CheckCircle2 size={34} />
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-foreground">
                            Payment recorded!
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                            The demo sale has been saved successfully.
                        </p>
                    </div>

                    <div className="mt-5 rounded-xl border border-border bg-background p-4">
                        <div className="flex justify-between gap-3">
                            <span className="text-sm text-muted">Invoice Number</span>
                            <strong className="text-sm text-foreground">
                                {invoice.invoiceNumber}
                            </strong>
                        </div>
                        <div className="mt-3 flex justify-between gap-3">
                            <span className="text-sm text-muted">Customer</span>
                            <strong className="text-sm text-foreground">
                                {invoice.customerName}
                            </strong>
                        </div>
                        <div className="mt-3 flex justify-between gap-3">
                            <span className="text-sm text-muted">Payment</span>
                            <strong className="text-sm text-foreground">
                                {paymentLabels[invoice.paymentMethod]}
                            </strong>
                        </div>
                        <div className="mt-3 flex justify-between gap-3 border-t border-border pt-3">
                            <span className="font-semibold text-foreground">Total Paid</span>
                            <strong className="text-lg text-primary">
                                {formatKES(invoice.total)}
                            </strong>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                        <button
                            onClick={() => printInvoice(invoice)}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:bg-primary-hover"
                        >
                            <Printer size={17} /> Print Invoice
                        </button>
                        <button
                            onClick={() => {
                                setInvoice(null);
                                setActiveTab("history");
                            }}
                            className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground hover:bg-background"
                        >
                            View Sales History
                        </button>
                    </div>
                </Modal>
            )}

            {viewSale && (
                <Modal
                    title="Sale Details"
                    onClose={() => setViewSale(null)}
                    size="max-w-xl"
                >
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-background p-3">
                                <p className="text-xs text-muted">Invoice</p>
                                <p className="mt-1 break-all text-sm font-bold text-primary">
                                    {viewSale.invoiceNumber}
                                </p>
                            </div>
                            <div className="rounded-xl bg-background p-3">
                                <p className="text-xs text-muted">Date</p>
                                <p className="mt-1 text-sm font-semibold text-foreground">
                                    {new Date(viewSale.createdAt).toLocaleString("en-KE")}
                                </p>
                            </div>
                            <div className="rounded-xl bg-background p-3">
                                <p className="text-xs text-muted">Customer</p>
                                <p className="mt-1 text-sm font-semibold text-foreground">
                                    {viewSale.customerName}
                                </p>
                            </div>
                            <div className="rounded-xl bg-background p-3">
                                <p className="text-xs text-muted">Payment Method</p>
                                <p className="mt-1 text-sm font-semibold text-foreground">
                                    {paymentLabels[viewSale.paymentMethod]}
                                </p>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-2 font-bold text-foreground">Items</h3>
                            <div className="divide-y divide-border rounded-xl border border-border">
                                {viewSale.items.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="flex items-center justify-between gap-3 p-3"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-muted">
                                                {item.quantity} × {formatKES(item.unitPrice)}
                                            </p>
                                        </div>
                                        <p className="text-sm font-bold text-foreground">
                                            {formatKES(item.total)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2 rounded-xl bg-background p-4">
                            <div className="flex justify-between text-sm text-muted">
                                <span>Subtotal</span>
                                <span>{formatKES(viewSale.subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-muted">
                                <span>Discount</span>
                                <span>{formatKES(viewSale.discount)}</span>
                            </div>
                            <div className="flex justify-between border-t border-border pt-3 font-bold text-foreground">
                                <span>Total</span>
                                <span className="text-primary">
                                    {formatKES(viewSale.total)}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => printInvoice(viewSale)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:bg-primary-hover"
                        >
                            <Printer size={17} /> Print Invoice
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}
