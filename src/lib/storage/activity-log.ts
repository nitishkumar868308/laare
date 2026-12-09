
"use client";

export type ActivityAction =
    | "created"
    | "updated"
    | "deleted"
    | "login"
    | "logout"
    | "status_changed"
    | "exported"
    | "other";

export interface ActivityLog {
    id: string;
    action: ActivityAction;
    module: string;
    description: string;
    performedBy: string;
    createdAt: string;
}

const STORAGE_KEY = "laare_crm_activity_logs_v1";

function isBrowser() {
    return typeof window !== "undefined";
}

export function getActivityLogs(): ActivityLog[] {
    if (!isBrowser()) return [];

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as ActivityLog[]) : [];
    } catch {
        return [];
    }
}

export function addActivityLog(
    input: Omit<ActivityLog, "id" | "createdAt">
): boolean {
    if (!isBrowser()) return false;

    try {
        const logs = getActivityLogs();

        const newLog: ActivityLog = {
            ...input,
            id:
                typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            createdAt: new Date().toISOString(),
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([newLog, ...logs].slice(0, 2000))
        );

        window.dispatchEvent(new Event("laare:activity-updated"));
        return true;
    } catch {
        return false;
    }
}

export function clearActivityLogs(): boolean {
    if (!isBrowser()) return false;

    try {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event("laare:activity-updated"));
        return true;
    } catch {
        return false;
    }
}
