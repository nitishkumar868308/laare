
"use client";

import { getNotifications, addNotification } from "@/lib/storage/notifications";
import { addActivityLog } from "@/lib/storage/activity-log";
import { getCRMSettings } from "@/lib/storage/crm-settings";

const INVENTORY_KEY = "laare_crm_inventory_v1";
const BATCHES_KEY = "laare_crm_batches_v1";
const ALERT_STATE_KEY = "laare_crm_automation_alerts_v1";

type CRMRecord = Record<string, unknown>;

export interface AutomationScanResult {
    scannedAt: string;
    inventoryScanned: number;
    batchesScanned: number;
    lowStock: number;
    outOfStock: number;
    expiringSoon: number;
    expired: number;
    notificationsCreated: number;
    errors: string[];
}

function readRecords(key: string): CRMRecord[] {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);

        return Array.isArray(parsed) ? parsed as CRMRecord[] : [];
    } catch {
        return [];
    }
}

function readActiveAlerts(): string[] {
    try {
        const raw = localStorage.getItem(ALERT_STATE_KEY);
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter(
            (item): item is string => typeof item === "string"
        ) : [];
    } catch {
        return [];
    }
}

function saveActiveAlerts(alerts: string[]) {
    localStorage.setItem(ALERT_STATE_KEY, JSON.stringify(alerts));
}

function getText(record: CRMRecord, ...keys: string[]): string {
    for (const key of keys) {
        const value = record[key];

        if (value !== undefined && value !== null && String(value).trim()) {
            return String(value).trim();
        }
    }

    return "";
}

function getNumber(record: CRMRecord, ...keys: string[]): number {
    for (const key of keys) {
        const value = record[key];

        if (value !== undefined && value !== null && String(value).trim() !== "") {
            const parsed = Number(value);

            if (Number.isFinite(parsed)) return parsed;
        }
    }

    return 0;
}

function getRecordId(record: CRMRecord, index: number): string {
    return getText(record, "id") || `record-${index}`;
}

function parseExpiryDate(value: string): Date | null {
    if (!value) return null;

    let date: Date;

    // Support DD/MM/YYYY.
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
        const [day, month, year] = value.split("/").map(Number);
        date = new Date(year, month - 1, day);
    } else {
        // Support ISO dates and other browser-recognized date strings.
        date = new Date(value);
    }

    if (Number.isNaN(date.getTime())) return null;

    date.setHours(0, 0, 0, 0);
    return date;
}

function getDaysUntilExpiry(value: string): number | null {
    const expiry = parseExpiryDate(value);
    if (!expiry) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Math.ceil(
        (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
}

export function runAutomationScan(): AutomationScanResult {
    const result: AutomationScanResult = {
        scannedAt: new Date().toISOString(),
        inventoryScanned: 0,
        batchesScanned: 0,
        lowStock: 0,
        outOfStock: 0,
        expiringSoon: 0,
        expired: 0,
        notificationsCreated: 0,
        errors: [],
    };

    try {
        const settings = getCRMSettings();

        const inventory = readRecords(INVENTORY_KEY);
        const batches = readRecords(BATCHES_KEY);

        result.inventoryScanned = inventory.length;
        result.batchesScanned = batches.length;

        const previousAlerts = new Set(readActiveAlerts());
        const currentAlerts = new Set<string>();

        function createAlert(
            fingerprint: string,
            title: string,
            message: string,
            type: "info" | "success" | "warning" | "danger",
            category: string
        ) {
            currentAlerts.add(fingerprint);

            if (previousAlerts.has(fingerprint)) return;

            const created = addNotification({
                title,
                message,
                type,
                category,
            });

            if (created) {
                result.notificationsCreated += 1;
            } else {
                result.errors.push(`Could not create notification: ${title}`);
            }
        }

        // Inventory checks.
        inventory.forEach((item, index) => {
            const id = getRecordId(item, index);
            const medicine = getText(
                item,
                "medicineName",
                "name",
                "title"
            ) || "Unnamed medicine";

            const stock = getNumber(
                item,
                "stock",
                "quantity",
                "currentStock"
            );

            const reorderLevel = getNumber(
                item,
                "reorderLevel",
                "minimumStock",
                "minStock"
            );

            const threshold = reorderLevel > 0
                ? reorderLevel
                : settings.lowStockThreshold;

            if (stock <= 0 && settings.outOfStockAlerts) {
                result.outOfStock += 1;

                createAlert(
                    `out-of-stock:${id}`,
                    "Medicine Out of Stock",
                    `${medicine} currently has no available stock. Please review inventory and arrange replenishment.`,
                    "danger",
                    "Inventory"
                );

                return;
            }

            if (
                stock > 0 &&
                stock <= threshold &&
                settings.lowStockAlerts
            ) {
                result.lowStock += 1;

                createAlert(
                    `low-stock:${id}`,
                    "Low Stock Alert",
                    `${medicine} has only ${stock} units remaining. Its configured reorder threshold is ${threshold} units.`,
                    "warning",
                    "Inventory"
                );
            }
        });

        // Batch expiry checks.
        batches.forEach((batch, index) => {
            const id = getRecordId(batch, index);
            const medicine = getText(
                batch,
                "medicineName",
                "name",
                "title"
            ) || "Unnamed medicine";

            const batchNumber = getText(
                batch,
                "batchNumber",
                "batchNo"
            );

            const expiryDate = getText(
                batch,
                "expiryDate",
                "expiry",
                "expirationDate"
            );

            const days = getDaysUntilExpiry(expiryDate);

            if (days === null) return;

            const reference = batchNumber
                ? `Batch ${batchNumber}`
                : `Batch ${id}`;

            if (days < 0) {
                result.expired += 1;

                if (settings.expiryAlerts) {
                    createAlert(
                        `expired:${id}`,
                        "Expired Medicine Batch",
                        `${medicine} (${reference}) expired on ${expiryDate}. Immediately review and isolate this batch according to applicable pharmacy procedures.`,
                        "danger",
                        "Expiry"
                    );
                }

                return;
            }

            if (
                days <= settings.expiryWarningDays &&
                settings.expiryAlerts
            ) {
                result.expiringSoon += 1;

                createAlert(
                    `expiring:${id}`,
                    "Medicine Expiry Warning",
                    `${medicine} (${reference}) is due to expire on ${expiryDate}, in ${days} day(s). Review this batch promptly.`,
                    "warning",
                    "Expiry"
                );
            }
        });

        // Remove fingerprints for conditions that are no longer active.
        saveActiveAlerts(Array.from(currentAlerts));

        addActivityLog({
            action: "other",
            module: "Automation",
            description:
                `Automation scan completed. ${result.notificationsCreated} new notification(s) generated.`,
            performedBy: "CRM Automation",
        });

        window.dispatchEvent(new Event("laare:automation-scan-completed"));
    } catch (error) {
        result.errors.push(
            error instanceof Error ? error.message : "Unexpected automation error."
        );
    }

    return result;
}
