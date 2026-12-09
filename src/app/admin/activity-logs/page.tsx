
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Activity,
    CalendarDays,
    Download,
    Filter,
    RefreshCw,
    Search,
    Trash2,
    User,
} from "lucide-react";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import Modal from "@/components/ui/modal";
import ConfirmModal from "@/components/ui/confirm-modal";
import {
    ActivityLog,
    getActivityLogs,
    clearActivityLogs,
} from "@/lib/storage/activity-log";

const actionColors: Record<string, string> = {
    created: "success",
    updated: "info",
    deleted: "danger",
    login: "success",
    logout: "neutral",
    status_changed: "warning",
    exported: "info",
    other: "neutral",
};

export default function ActivityLogsPage() {
    const [logs, setLogs] = useState<ActivityLog[]>([]);
    const [search, setSearch] = useState("");
    const [action, setAction] = useState("all");
    const [module, setModule] = useState("all");
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<ActivityLog | null>(null);
    const [confirmClear, setConfirmClear] = useState(false);
    const pageSize = 10;

    const loadLogs = useCallback(() => {
        setLogs(getActivityLogs());
    }, []);

    useEffect(() => {
        loadLogs();

        const handler = () => loadLogs();
        window.addEventListener("laare:activity-updated", handler);
        window.addEventListener("storage", handler);

        return () => {
            window.removeEventListener("laare:activity-updated", handler);
            window.removeEventListener("storage", handler);
        };
    }, [loadLogs]);

    const modules = useMemo(
        () => Array.from(new Set(logs.map((item) => item.module))),
        [logs]
    );

    const filtered = useMemo(() => {
        const term = search.toLowerCase().trim();

        return logs.filter((item) => {
            const matchesSearch =
                !term ||
                item.description.toLowerCase().includes(term) ||
                item.performedBy.toLowerCase().includes(term) ||
                item.module.toLowerCase().includes(term);

            return (
                matchesSearch &&
                (action === "all" || item.action === action) &&
                (module === "all" || item.module === module)
            );
        });
    }, [logs, search, action, module]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const visible = filtered.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    function exportCSV() {
        if (!filtered.length) {
            toast.error("There are no activity records to export.");
            return;
        }

        const headers = ["Date", "Action", "Module", "Description", "Performed By"];
        const rows = filtered.map((item) => [
            item.createdAt,
            item.action,
            item.module,
            item.description,
            item.performedBy,
        ]);

        const csv = [headers, ...rows]
            .map((row) =>
                row
                    .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const url = URL.createObjectURL(
            new Blob([csv], { type: "text/csv;charset=utf-8;" })
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "laare-activity-logs.csv";
        link.click();
        URL.revokeObjectURL(url);
        toast.success("Activity logs exported.");
    }

    function handleClear() {
        if (!clearActivityLogs()) {
            toast.error("Unable to clear activity logs.");
            return;
        }

        setLogs([]);
        setConfirmClear(false);
        toast.success("Activity logs cleared.");
    }

    const stats = [
        { label: "Total Activities", value: logs.length },
        { label: "Created", value: logs.filter((x) => x.action === "created").length },
        { label: "Updated", value: logs.filter((x) => x.action === "updated").length },
        { label: "Deleted", value: logs.filter((x) => x.action === "deleted").length },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <Activity size={16} /> Administration
                    </div>
                    <h1 className="mt-2 text-2xl font-bold text-foreground">Activity Logs</h1>
                    <p className="mt-1 text-sm text-muted">
                        Review recorded actions across your pharmacy CRM.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" leftIcon={<RefreshCw size={16} />} onClick={loadLogs}>
                        Refresh
                    </Button>
                    <Button variant="outline" leftIcon={<Download size={16} />} onClick={exportCSV}>
                        Export CSV
                    </Button>
                    <Button
                        variant="danger"
                        leftIcon={<Trash2 size={16} />}
                        onClick={() => setConfirmClear(true)}
                        disabled={!logs.length}
                    >
                        Clear Logs
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {stats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-border bg-surface p-5">
                        <p className="text-sm text-muted">{item.label}</p>
                        <p className="mt-2 text-2xl font-bold text-foreground">{item.value}</p>
                    </div>
                ))}
            </div>

            <div className="rounded-2xl border border-border bg-surface p-4">
                <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={17} />
                        <input
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search activities..."
                            className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-3 text-sm text-foreground outline-none focus:border-primary"
                        />
                    </div>

                    <select
                        value={action}
                        onChange={(e) => { setAction(e.target.value); setPage(1); }}
                        className="rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none"
                    >
                        <option value="all">All actions</option>
                        {["created", "updated", "deleted", "login", "logout", "status_changed", "exported", "other"].map((x) => (
                            <option key={x} value={x}>{x.replaceAll("_", " ")}</option>
                        ))}
                    </select>

                    <select
                        value={module}
                        onChange={(e) => { setModule(e.target.value); setPage(1); }}
                        className="rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none"
                    >
                        <option value="all">All modules</option>
                        {modules.map((x) => <option key={x} value={x}>{x}</option>)}
                    </select>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="flex items-center justify-between border-b border-border p-5">
                    <div>
                        <h2 className="font-semibold text-foreground">Recorded Activities</h2>
                        <p className="mt-1 text-xs text-muted">{filtered.length} matching records</p>
                    </div>
                    <Filter size={18} className="text-muted" />
                </div>

                {visible.length ? (
                    <div className="divide-y divide-border">
                        {visible.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSelected(item)}
                                className="flex w-full flex-col gap-3 p-5 text-left transition hover:bg-background sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                        <Activity size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-medium text-foreground">{item.description}</p>
                                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
                                            <span>{item.module}</span>
                                            <span className="flex items-center gap-1"><User size={13} />{item.performedBy}</span>
                                            <span className="flex items-center gap-1"><CalendarDays size={13} />{new Date(item.createdAt).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <Badge variant={(actionColors[item.action] || "neutral") as "success" | "info" | "danger" | "neutral" | "warning"}>
                                    {item.action.replaceAll("_", " ")}
                                </Badge>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="px-6 py-16 text-center">
                        <Activity className="mx-auto text-muted" size={36} />
                        <h3 className="mt-4 font-semibold text-foreground">No activity records found</h3>
                        <p className="mt-2 text-sm text-muted">
                            Recorded CRM actions will appear here.
                        </p>
                    </div>
                )}

                <div className="flex flex-col items-center justify-between gap-3 border-t border-border p-4 sm:flex-row">
                    <p className="text-sm text-muted">Page {currentPage} of {totalPages}</p>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" disabled={currentPage <= 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
                        <Button size="sm" variant="outline" disabled={currentPage >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
                    </div>
                </div>
            </div>

            <Modal
                open={!!selected}
                onClose={() => setSelected(null)}
                title="Activity Details"
                size="md"
            >
                {selected && (
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs text-muted">Description</p>
                            <p className="mt-1 font-medium text-foreground">
                                {selected.description}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-muted">Action</p>
                                <p className="mt-1 text-foreground">{selected.action}</p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">Module</p>
                                <p className="mt-1 text-foreground">{selected.module}</p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">Performed By</p>
                                <p className="mt-1 text-foreground">{selected.performedBy}</p>
                            </div>

                            <div>
                                <p className="text-xs text-muted">Date</p>
                                <p className="mt-1 text-foreground">
                                    {new Date(selected.createdAt).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            <ConfirmModal
                open={confirmClear}
                onClose={() => setConfirmClear(false)}
                onConfirm={handleClear}
                title="Clear all activity logs?"
                description="This will permanently remove all locally stored demo activity records."
                confirmText="Clear Logs"
                variant="danger"
            />
        </div>
    );
}
