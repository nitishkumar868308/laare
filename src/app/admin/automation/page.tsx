
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    Activity,
    AlertTriangle,
    Bell,
    BellRing,
    CalendarClock,
    CheckCircle2,
    Clock,
    Package,
    Play,
    RefreshCw,
    ShieldAlert,
    TrendingDown,
} from "lucide-react";
import toast from "react-hot-toast";

import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";

import {
    runAutomationScan,
    AutomationScanResult,
} from "@/lib/storage/automation";

import {
    AppNotification,
    getNotifications,
} from "@/lib/storage/notifications";

import { getCRMSettings } from "@/lib/storage/crm-settings";

export default function AutomationPage() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AutomationScanResult | null>(null);
    const [notifications, setNotifications] = useState<AppNotification[]>([]);
    const [settings, setSettings] = useState(getCRMSettings());

    const loadData = useCallback(() => {
        setNotifications(getNotifications());
        setSettings(getCRMSettings());
    }, []);

    useEffect(() => {
        loadData();

        window.addEventListener("laare:notifications-updated", loadData);
        window.addEventListener("laare:crm-settings-updated", loadData);
        window.addEventListener("laare:automation-scan-completed", loadData);

        return () => {
            window.removeEventListener("laare:notifications-updated", loadData);
            window.removeEventListener("laare:crm-settings-updated", loadData);
            window.removeEventListener("laare:automation-scan-completed", loadData);
        };
    }, [loadData]);

    function handleScan() {
        setLoading(true);

        try {
            const scanResult = runAutomationScan();

            setResult(scanResult);
            loadData();

            if (scanResult.errors.length) {
                toast.error("Scan completed with some errors.");
            } else {
                toast.success(
                    `Scan completed. ${scanResult.notificationsCreated} new alert(s) created.`
                );
            }
        } catch {
            toast.error("Unable to complete automation scan.");
        } finally {
            setLoading(false);
        }
    }

    const unread = notifications.filter((item) => !item.isRead).length;

    const inventoryAlerts = notifications.filter(
        (item) => item.category === "Inventory"
    ).length;

    const expiryAlerts = notifications.filter(
        (item) => item.category === "Expiry"
    ).length;

    const cards = [
        {
            label: "Unread Notifications",
            value: unread,
            icon: BellRing,
            description: "Require attention",
            color: "text-amber-600",
            bg: "bg-amber-500/10",
        },
        {
            label: "Inventory Alerts",
            value: inventoryAlerts,
            icon: Package,
            description: "Stock-related alerts",
            color: "text-primary",
            bg: "bg-primary/10",
        },
        {
            label: "Expiry Alerts",
            value: expiryAlerts,
            icon: CalendarClock,
            description: "Batch expiry alerts",
            color: "text-red-600",
            bg: "bg-red-500/10",
        },
        {
            label: "Total Notifications",
            value: notifications.length,
            icon: Bell,
            description: "Stored notifications",
            color: "text-blue-600",
            bg: "bg-blue-500/10",
        },
    ];

    const recentNotifications = notifications
        .filter((item) => ["Inventory", "Expiry"].includes(item.category))
        .slice(0, 8);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <Activity size={16} />
                        System Management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                        Automation Centre
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Monitor stock levels, medicine expiry and system alerts.
                    </p>
                </div>

                <Button
                    onClick={handleScan}
                    loading={loading}
                    leftIcon={<Play size={16} />}
                >
                    Run Automation Scan
                </Button>
            </div>

            {/* Intro */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-start gap-3">
                    <ShieldAlert size={23} className="mt-0.5 shrink-0 text-primary" />

                    <div>
                        <h2 className="font-semibold text-foreground">
                            Inventory Monitoring
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-muted">
                            Run a scan to check medicine stock and batch expiry dates.
                            New notifications are created only when an alert condition
                            becomes active. Repeated scans do not create duplicate alerts
                            for the same active condition.
                        </p>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.label}
                            className="rounded-2xl border border-border bg-surface p-5"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="text-sm text-muted">{card.label}</p>
                                    <p className="mt-2 text-2xl font-bold text-foreground">
                                        {card.value}
                                    </p>
                                    <p className="mt-1 text-xs text-muted">
                                        {card.description}
                                    </p>
                                </div>

                                <div className={`rounded-xl p-3 ${card.bg} ${card.color}`}>
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Configured Rules */}
            <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold text-foreground">
                            Active Automation Rules
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            These preferences are taken from CRM Settings.
                        </p>
                    </div>

                    <Badge variant="success">Configuration</Badge>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                    <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                Low Stock Monitoring
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Threshold: {settings.lowStockThreshold} units
                            </p>
                        </div>
                        <Badge variant={settings.lowStockAlerts ? "success" : "neutral"}>
                            {settings.lowStockAlerts ? "Enabled" : "Disabled"}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                Out of Stock Monitoring
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Detect zero or negative stock
                            </p>
                        </div>
                        <Badge variant={settings.outOfStockAlerts ? "success" : "neutral"}>
                            {settings.outOfStockAlerts ? "Enabled" : "Disabled"}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                Medicine Expiry Monitoring
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Warning window: {settings.expiryWarningDays} days
                            </p>
                        </div>
                        <Badge variant={settings.expiryAlerts ? "success" : "neutral"}>
                            {settings.expiryAlerts ? "Enabled" : "Disabled"}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div>
                            <p className="text-sm font-medium text-foreground">
                                Email Notifications
                            </p>
                            <p className="mt-1 text-xs text-muted">
                                Email delivery is not connected yet
                            </p>
                        </div>
                        <Badge variant="neutral">
                            {settings.emailNotifications ? "Preferred" : "Off"}
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Last Scan Result */}
            {result && (
                <div className="rounded-2xl border border-border bg-surface p-5">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={20} className="text-primary" />
                        <h2 className="font-semibold text-foreground">
                            Latest Scan Result
                        </h2>
                    </div>

                    <p className="mt-2 text-xs text-muted">
                        Completed: {new Date(result.scannedAt).toLocaleString()}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                        {[
                            ["Inventory Scanned", result.inventoryScanned],
                            ["Batches Scanned", result.batchesScanned],
                            ["Low Stock", result.lowStock],
                            ["Out of Stock", result.outOfStock],
                            ["Expiring Soon", result.expiringSoon],
                            ["Expired Batches", result.expired],
                            ["New Notifications", result.notificationsCreated],
                        ].map(([label, value]) => (
                            <div
                                key={String(label)}
                                className="rounded-xl bg-background p-4"
                            >
                                <p className="text-xs text-muted">{label}</p>
                                <p className="mt-2 text-xl font-bold text-foreground">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {result.errors.length > 0 && (
                        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                            <p className="font-medium text-red-600">
                                Some operations could not be completed
                            </p>

                            {result.errors.map((error, index) => (
                                <p key={index} className="mt-2 text-sm text-muted">
                                    {error}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Recent Alerts */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="flex items-center justify-between border-b border-border p-5">
                    <div>
                        <h2 className="font-semibold text-foreground">
                            Recent Inventory & Expiry Alerts
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                            Latest notifications created by automation.
                        </p>
                    </div>

                    <RefreshCw size={18} className="text-muted" />
                </div>

                {recentNotifications.length ? (
                    <div className="divide-y divide-border">
                        {recentNotifications.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                        {item.category === "Expiry" ? (
                                            <CalendarClock size={19} />
                                        ) : (
                                            <TrendingDown size={19} />
                                        )}
                                    </div>

                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-medium text-foreground">
                                                {item.title}
                                            </p>

                                            <Badge variant="neutral">{item.category}</Badge>

                                            {!item.isRead && (
                                                <Badge variant="warning">Unread</Badge>
                                            )}
                                        </div>

                                        <p className="mt-1 text-sm text-muted">
                                            {item.message}
                                        </p>

                                        <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                                            <Clock size={12} />
                                            {new Date(item.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                {item.type === "danger" ? (
                                    <Badge variant="danger">Important</Badge>
                                ) : (
                                    <Badge variant="warning">Warning</Badge>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="px-6 py-14 text-center">
                        <Bell size={34} className="mx-auto text-muted" />

                        <h3 className="mt-4 font-semibold text-foreground">
                            No automation alerts yet
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            Run your first automation scan to check current inventory and
                            batch expiry records.
                        </p>

                        <Button
                            className="mt-5"
                            onClick={handleScan}
                            loading={loading}
                            leftIcon={<Play size={15} />}
                        >
                            Run First Scan
                        </Button>
                    </div>
                )}
            </div>

            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-start gap-3">
                    <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-600" />

                    <div>
                        <p className="text-sm font-semibold text-foreground">
                            Important operational notice
                        </p>

                        <p className="mt-1 text-xs leading-5 text-muted">
                            This is a browser-based demo scanner. It runs only when someone
                            opens this page and clicks Run Automation Scan. It does not
                            continuously monitor inventory, send messages, or replace
                            pharmacy stock-control and medicine-expiry procedures. Verify
                            expiry information and follow applicable pharmacy regulations
                            before taking operational action.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
