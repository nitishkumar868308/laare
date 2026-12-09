
"use client";

export type NotificationType = "info" | "success" | "warning" | "danger";

export interface AppNotification {
    id: string;
    title: string;
    message: string;
    type: NotificationType;
    category: string;
    isRead: boolean;
    createdAt: string;
}

const STORAGE_KEY = "laare_crm_notifications_v1";

function isBrowser() {
    return typeof window !== "undefined";
}

export function getNotifications(): AppNotification[] {
    if (!isBrowser()) return [];

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as AppNotification[]) : [];
    } catch {
        return [];
    }
}

export function saveNotifications(items: AppNotification[]): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        window.dispatchEvent(new Event("laare:notifications-updated"));
        return true;
    } catch {
        return false;
    }
}

export function addNotification(
    input: Omit<AppNotification, "id" | "isRead" | "createdAt">
): boolean {
    const items = getNotifications();

    const notification: AppNotification = {
        ...input,
        id:
            typeof crypto !== "undefined" && "randomUUID" in crypto
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        isRead: false,
        createdAt: new Date().toISOString(),
    };

    return saveNotifications([notification, ...items].slice(0, 500));
}

export function markNotificationRead(id: string): boolean {
    return saveNotifications(
        getNotifications().map((item) =>
            item.id === id ? { ...item, isRead: true } : item
        )
    );
}

export function markAllNotificationsRead(): boolean {
    return saveNotifications(
        getNotifications().map((item) => ({ ...item, isRead: true }))
    );
}

export function deleteNotification(id: string): boolean {
    return saveNotifications(getNotifications().filter((item) => item.id !== id));
}

export function clearNotifications(): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event("laare:notifications-updated"));
        return true;
    } catch {
        return false;
    }
}
