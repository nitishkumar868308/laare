export type PaymentMethod =
    | "cash"
    | "mpesa"
    | "card"
    | "bank";

export type SaleStatus = "completed" | "pending" | "refunded";

export interface SaleItem {
    productId: string;
    name: string;
    sku: string;
    quantity: number;
    unitPrice: number;
    costPrice: number;
    total: number;
}

export interface SaleRecord {
    id: string;
    invoiceNumber: string;
    customerName: string;
    customerPhone: string;
    items: SaleItem[];
    subtotal: number;
    discount: number;
    tax: number;
    total: number;
    amountPaid: number;
    change: number;
    paymentMethod: PaymentMethod;
    status: SaleStatus;
    createdAt: string;
}

export interface POSProduct {
    id: string;
    name: string;
    sku: string;
    category: string;
    sellingPrice: number;
    costPrice: number;
    stock: number;
    status: string;
}