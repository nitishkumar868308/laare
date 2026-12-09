
"use client";

export type ContentStatus = "active" | "inactive";

export interface WebsiteContentItem {
    id: string;
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    icon: string;
    question: string;
    answer: string;
    category: string;
    status: ContentStatus;
    createdAt: string;
}

export interface WebsiteContactSettings {
    pharmacyName: string;
    phone: string;
    email: string;
    address: string;
    openingHours: string;
    facebook: string;
    instagram: string;
    whatsapp: string;
}

export type ContentSection = "banners" | "services" | "faqs";

const STORAGE_KEYS: Record<ContentSection, string> = {
    banners: "laare_website_banners_v1",
    services: "laare_website_services_v1",
    faqs: "laare_website_faqs_v1",
};

const CONTACT_KEY = "laare_website_contact_v1";

function isBrowser() {
    return typeof window !== "undefined";
}

function createId() {
    return typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const defaultBanners: WebsiteContentItem[] = [
    {
        id: "banner-default-1",
        title: "Your Health, Our Priority",
        description: "Discover trusted healthcare essentials and pharmacy support.",
        buttonText: "Explore Products",
        buttonLink: "/products",
        icon: "HeartPulse",
        question: "",
        answer: "",
        category: "Homepage",
        status: "active",
        createdAt: new Date().toISOString(),
    },
];

const defaultServices: WebsiteContentItem[] = [
    {
        id: "service-default-1",
        title: "Prescription Medicines",
        description: "Access pharmacy support for your prescribed medicines.",
        buttonText: "Learn More",
        buttonLink: "/services",
        icon: "Pill",
        question: "",
        answer: "",
        category: "Pharmacy",
        status: "active",
        createdAt: new Date().toISOString(),
    },
    {
        id: "service-default-2",
        title: "Healthcare Essentials",
        description: "Explore everyday healthcare and wellness essentials.",
        buttonText: "Explore",
        buttonLink: "/products",
        icon: "HeartPulse",
        question: "",
        answer: "",
        category: "Wellness",
        status: "active",
        createdAt: new Date().toISOString(),
    },
];

const defaultFAQs: WebsiteContentItem[] = [
    {
        id: "faq-default-1",
        title: "",
        description: "",
        buttonText: "",
        buttonLink: "",
        icon: "",
        question: "How can I contact LAARE Pharmacy?",
        answer: "You can contact the pharmacy using the contact information displayed on our website.",
        category: "General",
        status: "active",
        createdAt: new Date().toISOString(),
    },
];

export function getWebsiteContent(
    section: ContentSection
): WebsiteContentItem[] {
    if (!isBrowser()) return [];

    try {
        const raw = localStorage.getItem(STORAGE_KEYS[section]);

        if (!raw) {
            const defaults =
                section === "banners"
                    ? defaultBanners
                    : section === "services"
                        ? defaultServices
                        : defaultFAQs;

            localStorage.setItem(STORAGE_KEYS[section], JSON.stringify(defaults));
            return defaults;
        }

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as WebsiteContentItem[]) : [];
    } catch {
        return [];
    }
}

export function saveWebsiteContent(
    section: ContentSection,
    items: WebsiteContentItem[]
): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.setItem(STORAGE_KEYS[section], JSON.stringify(items));
        window.dispatchEvent(new Event("laare:website-content-updated"));
        return true;
    } catch {
        return false;
    }
}

export function createWebsiteContentItem(
    values: Omit<WebsiteContentItem, "id" | "createdAt">
): WebsiteContentItem {
    return {
        ...values,
        id: createId(),
        createdAt: new Date().toISOString(),
    };
}

export function getWebsiteContact(): WebsiteContactSettings {
    const defaults: WebsiteContactSettings = {
        pharmacyName: "LAARE Pharmacy",
        phone: "",
        email: "",
        address: "",
        openingHours: "",
        facebook: "",
        instagram: "",
        whatsapp: "",
    };

    if (!isBrowser()) return defaults;

    try {
        const raw = localStorage.getItem(CONTACT_KEY);
        return raw
            ? { ...defaults, ...JSON.parse(raw) }
            : defaults;
    } catch {
        return defaults;
    }
}

export function saveWebsiteContact(
    settings: WebsiteContactSettings
): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.setItem(CONTACT_KEY, JSON.stringify(settings));
        window.dispatchEvent(new Event("laare:website-content-updated"));
        return true;
    } catch {
        return false;
    }
}
