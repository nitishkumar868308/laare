
"use client";

export interface CRMSettings {
    // Pharmacy profile
    pharmacyName: string;
    legalName: string;
    phone: string;
    email: string;
    address: string;
    kraPin: string;

    // Regional settings
    currency: string;
    timezone: string;
    dateFormat: string;
    language: string;

    // Invoice and tax
    invoicePrefix: string;
    receiptFooter: string;
    taxEnabled: boolean;
    taxRate: number;
    showTaxOnInvoice: boolean;

    // Inventory alerts
    lowStockThreshold: number;
    expiryWarningDays: number;
    outOfStockAlerts: boolean;
    lowStockAlerts: boolean;
    expiryAlerts: boolean;

    // Notifications
    emailNotifications: boolean;
    browserNotifications: boolean;
    salesNotifications: boolean;
    purchaseNotifications: boolean;
    staffNotifications: boolean;

    // Payment methods
    cashEnabled: boolean;
    mpesaEnabled: boolean;
    cardEnabled: boolean;
    bankTransferEnabled: boolean;
}

export const DEFAULT_CRM_SETTINGS: CRMSettings = {
    pharmacyName: "LAARE Pharmacy",
    legalName: "",
    phone: "",
    email: "",
    address: "",
    kraPin: "",

    currency: "KES",
    timezone: "Africa/Nairobi",
    dateFormat: "DD/MM/YYYY",
    language: "English",

    invoicePrefix: "LAA",
    receiptFooter: "Thank you for choosing LAARE Pharmacy.",
    taxEnabled: false,
    taxRate: 0,
    showTaxOnInvoice: true,

    lowStockThreshold: 10,
    expiryWarningDays: 90,
    outOfStockAlerts: true,
    lowStockAlerts: true,
    expiryAlerts: true,

    emailNotifications: false,
    browserNotifications: true,
    salesNotifications: true,
    purchaseNotifications: true,
    staffNotifications: true,

    cashEnabled: true,
    mpesaEnabled: true,
    cardEnabled: true,
    bankTransferEnabled: false,
};

const STORAGE_KEY = "laare_crm_settings_v1";

function isBrowser() {
    return typeof window !== "undefined";
}

export function getCRMSettings(): CRMSettings {
    if (!isBrowser()) return DEFAULT_CRM_SETTINGS;

    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) return DEFAULT_CRM_SETTINGS;

        const parsed = JSON.parse(raw);

        return {
            ...DEFAULT_CRM_SETTINGS,
            ...parsed,
        };
    } catch {
        return DEFAULT_CRM_SETTINGS;
    }
}

export function saveCRMSettings(settings: CRMSettings): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

        window.dispatchEvent(new Event("laare:crm-settings-updated"));

        return true;
    } catch {
        return false;
    }
}

export function resetCRMSettings(): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(DEFAULT_CRM_SETTINGS)
        );

        window.dispatchEvent(new Event("laare:crm-settings-updated"));

        return true;
    } catch {
        return false;
    }
}
