
export const STORAGE_VERSION = 1;

export const STORAGE_KEYS = {
    VERSION: "laare_storage_version",

    THEME: "laare_theme",

    AUTH: "laare_auth",
    USERS: "laare_users",

    MEDICINES: "laare_medicines",
    BATCHES: "laare_batches",

    SALES: "laare_sales",
    PURCHASES: "laare_purchases",

    SUPPLIERS: "laare_suppliers",
    CUSTOMERS: "laare_customers",

    EXPENSES: "laare_expenses",
    PRESCRIPTIONS: "laare_prescriptions",

    NOTIFICATIONS: "laare_notifications",
    SETTINGS: "laare_settings",
    ACTIVITY_LOGS: "laare_activity_logs",

    WEBSITE_CONTENT: "laare_website_content",
} as const;

export type StorageKey =
    (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
