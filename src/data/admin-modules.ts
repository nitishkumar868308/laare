
import {
    Pill,
    CalendarClock,
    Truck,
    Users,
    Package,
    Wallet,
    UserRound,
} from "lucide-react";
import type { ModuleConfig } from "@/components/admin/data-module";

export const inventoryConfig: ModuleConfig = {
    title: "Medicine Inventory",
    subtitle: "Manage medicine details, pricing and available stock.",
    singular: "Medicine",
    storageKey: "laare_crm_inventory_v1",
    icon: Pill,
    searchKeys: ["name", "sku", "category", "manufacturer"],
    columns: [
        { key: "name", label: "Medicine" },
        { key: "sku", label: "SKU / Code" },
        { key: "category", label: "Category" },
        { key: "manufacturer", label: "Manufacturer" },
        { key: "sellingPrice", label: "Selling Price (KES)" },
        { key: "stock", label: "Stock" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "name", label: "Medicine Name", required: true },
        { name: "sku", label: "SKU / Medicine Code", required: true },
        {
            name: "category", label: "Category", type: "select", required: true, options: [
                { label: "Prescription", value: "Prescription" },
                { label: "Over the Counter", value: "OTC" },
                { label: "Vitamins & Supplements", value: "Wellness" },
                { label: "Medical Equipment", value: "Equipment" },
                { label: "Personal Care", value: "Personal Care" },
            ]
        },
        { name: "manufacturer", label: "Manufacturer", required: true },
        { name: "costPrice", label: "Cost Price (KES)", type: "number", required: true },
        { name: "sellingPrice", label: "Selling Price (KES)", type: "number", required: true },
        { name: "stock", label: "Current Stock", type: "number", required: true },
        { name: "reorderLevel", label: "Reorder Level", type: "number", required: true },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ]
        },
    ],
};

export const batchesConfig: ModuleConfig = {
    title: "Batch & Expiry",
    subtitle: "Track batch numbers, quantities and medicine expiry dates.",
    singular: "Batch",
    storageKey: "laare_crm_batches_v1",
    icon: CalendarClock,
    searchKeys: ["batchNumber", "medicineName", "supplier", "expiryDate"],
    columns: [
        { key: "batchNumber", label: "Batch Number" },
        { key: "medicineName", label: "Medicine" },
        { key: "supplier", label: "Supplier" },
        { key: "manufacturingDate", label: "Manufactured" },
        { key: "expiryDate", label: "Expiry Date" },
        { key: "quantity", label: "Quantity" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "batchNumber", label: "Batch Number", required: true },
        { name: "medicineName", label: "Medicine Name", required: true },
        { name: "supplier", label: "Supplier Name", required: true },
        { name: "manufacturingDate", label: "Manufacturing Date", type: "date", required: true },
        { name: "expiryDate", label: "Expiry Date", type: "date", required: true },
        { name: "quantity", label: "Quantity", type: "number", required: true },
        { name: "purchasePrice", label: "Purchase Price (KES)", type: "number", required: true },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Available", value: "Available" },
                { label: "Near Expiry", value: "Near Expiry" },
                { label: "Expired", value: "Expired" },
                { label: "Quarantined", value: "Quarantined" },
            ]
        },
    ],
};

export const suppliersConfig: ModuleConfig = {
    title: "Suppliers",
    subtitle: "Manage pharmacy vendors and supplier contacts.",
    singular: "Supplier",
    storageKey: "laare_crm_suppliers_v1",
    icon: Truck,
    searchKeys: ["name", "contactPerson", "phone", "email"],
    columns: [
        { key: "name", label: "Supplier" },
        { key: "contactPerson", label: "Contact Person" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "location", label: "Location" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "name", label: "Supplier / Company Name", required: true },
        { name: "contactPerson", label: "Contact Person", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "email", label: "Email Address", type: "email" },
        { name: "location", label: "Location", required: true },
        { name: "kraPin", label: "KRA PIN" },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ]
        },
    ],
};

export const customersConfig: ModuleConfig = {
    title: "Customers",
    subtitle: "Manage customer contact records and account status.",
    singular: "Customer",
    storageKey: "laare_crm_customers_v1",
    icon: Users,
    searchKeys: ["name", "phone", "email"],
    columns: [
        { key: "name", label: "Customer" },
        { key: "phone", label: "Phone" },
        { key: "email", label: "Email" },
        { key: "customerType", label: "Customer Type" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "name", label: "Customer Name", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "email", label: "Email Address", type: "email" },
        {
            name: "customerType", label: "Customer Type", type: "select", required: true, options: [
                { label: "Walk-in", value: "Walk-in" },
                { label: "Regular", value: "Regular" },
                { label: "Corporate", value: "Corporate" },
            ]
        },
        { name: "location", label: "Location" },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ]
        },
    ],
};

export const purchasesConfig: ModuleConfig = {
    title: "Purchases",
    subtitle: "Record medicine purchases and supplier invoices.",
    singular: "Purchase",
    storageKey: "laare_crm_purchases_v1",
    icon: Package,
    searchKeys: ["invoiceNumber", "supplier", "purchaseDate", "paymentMethod"],
    columns: [
        { key: "invoiceNumber", label: "Invoice Number" },
        { key: "supplier", label: "Supplier" },
        { key: "purchaseDate", label: "Purchase Date" },
        { key: "paymentMethod", label: "Payment Method" },
        { key: "totalAmount", label: "Total (KES)" },
        { key: "status", label: "Payment Status" },
    ],
    fields: [
        { name: "invoiceNumber", label: "Invoice Number", required: true },
        { name: "supplier", label: "Supplier Name", required: true },
        { name: "purchaseDate", label: "Purchase Date", type: "date", required: true },
        {
            name: "paymentMethod", label: "Payment Method", type: "select", required: true, options: [
                { label: "M-Pesa", value: "M-Pesa" },
                { label: "Bank Transfer", value: "Bank Transfer" },
                { label: "Cash", value: "Cash" },
                { label: "Credit", value: "Credit" },
            ]
        },
        { name: "totalAmount", label: "Total Amount (KES)", type: "number", required: true },
        { name: "notes", label: "Notes" },
        {
            name: "status", label: "Payment Status", type: "select", required: true, options: [
                { label: "Paid", value: "Paid" },
                { label: "Pending", value: "Pending" },
                { label: "Partially Paid", value: "Partially Paid" },
                { label: "Overdue", value: "Overdue" },
            ]
        },
    ],
};

export const expensesConfig: ModuleConfig = {
    title: "Expenses",
    subtitle: "Track pharmacy operating costs and expense records.",
    singular: "Expense",
    storageKey: "laare_crm_expenses_v1",
    icon: Wallet,
    searchKeys: ["description", "category", "reference", "paymentMethod"],
    columns: [
        { key: "description", label: "Expense" },
        { key: "category", label: "Category" },
        { key: "expenseDate", label: "Date" },
        { key: "paymentMethod", label: "Payment Method" },
        { key: "amount", label: "Amount (KES)" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "description", label: "Expense Description", required: true },
        {
            name: "category", label: "Category", type: "select", required: true, options: [
                { label: "Rent", value: "Rent" },
                { label: "Utilities", value: "Utilities" },
                { label: "Salaries", value: "Salaries" },
                { label: "Transport", value: "Transport" },
                { label: "Supplies", value: "Supplies" },
                { label: "Other", value: "Other" },
            ]
        },
        { name: "expenseDate", label: "Expense Date", type: "date", required: true },
        {
            name: "paymentMethod", label: "Payment Method", type: "select", required: true, options: [
                { label: "M-Pesa", value: "M-Pesa" },
                { label: "Cash", value: "Cash" },
                { label: "Bank Transfer", value: "Bank Transfer" },
            ]
        },
        { name: "amount", label: "Amount (KES)", type: "number", required: true },
        { name: "reference", label: "Reference / Receipt Number" },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Paid", value: "Paid" },
                { label: "Pending", value: "Pending" },
            ]
        },
    ],
};

export const staffConfig: ModuleConfig = {
    title: "Staff Management",
    subtitle: "Manage staff profiles, roles and account status.",
    singular: "Staff Member",
    storageKey: "laare_crm_staff_v1",
    icon: UserRound,
    searchKeys: ["name", "email", "phone", "role"],
    columns: [
        { key: "name", label: "Staff Member" },
        { key: "email", label: "Email" },
        { key: "phone", label: "Phone" },
        { key: "role", label: "Role" },
        { key: "joinedDate", label: "Joined Date" },
        { key: "status", label: "Status" },
    ],
    fields: [
        { name: "name", label: "Full Name", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        {
            name: "role", label: "Role", type: "select", required: true, options: [
                { label: "Pharmacist", value: "Pharmacist" },
                { label: "Pharmacy Assistant", value: "Pharmacy Assistant" },
                { label: "Cashier", value: "Cashier" },
                { label: "Inventory Manager", value: "Inventory Manager" },
                { label: "Administrator", value: "Administrator" },
            ]
        },
        { name: "joinedDate", label: "Joined Date", type: "date" },
        {
            name: "status", label: "Status", type: "select", required: true, options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ]
        },
    ],
};
