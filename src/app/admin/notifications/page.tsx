
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
    Bell,
    BellRing,
    Check,
    CheckCheck,
    Plus,
    Search,
    Trash2,
    RefreshCw,
    AlertTriangle,
    Info,
    CircleCheck,
    XCircle,
    Mail,
    MailOpen,
} from "lucide-react";
import toast from "react-hot-toast";

import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import Modal from "@/components/ui/modal";
import ConfirmModal from "@/components/ui/confirm-modal";

import {
    AppNotification,
    NotificationType,
    getNotifications,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearNotifications,
} from "@/lib/storage/notifications";

const notificationSchema = Yup.object({
    title: Yup.string()
        .trim()
        .min(3, "Title must contain at least 3 characters")
        .max(80, "Title cannot exceed 80 characters")
        .required("Notification title is required"),

    message: Yup.string()
        .trim()
        .min(5, "Message must contain at least 5 characters")
        .max(500, "Message cannot exceed 500 characters")
        .required("Message is required"),

    type: Yup.string()
        .oneOf(["info", "success", "warning", "danger"])
        .required("Select notification type"),

    category: Yup.string()
        .trim()
        .required("Category is required"),
});

const typeStyles: Record<
    NotificationType,
    { label: string; color: string; icon: typeof Info }
> = {
    info: {
        label: "Information",
        color: "info",
        icon: Info,
    },
    success: {
        label: "Success",
        color: "success",
        icon: CircleCheck,
    },
    warning: {
        label: "Warning",
        color: "warning",
        icon: AlertTriangle,
    },
    danger: {
        label: "Important",
        color: "danger",
        icon: XCircle,
    },
};

const initialValues = {
    title: "",
    message: "",
    type: "info" as NotificationType,
    category: "General",
};

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<AppNotification[]>([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [page, setPage] = useState(1);

    const [createOpen, setCreateOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
    const [confirmClear, setConfirmClear] = useState(false);

    const pageSize = 10;

    const loadNotifications = useCallback(() => {
        setNotifications(getNotifications());
    }, []);

    useEffect(() => {
        loadNotifications();

        const handleUpdate = () => loadNotifications();

        window.addEventListener("laare:notifications-updated", handleUpdate);
        window.addEventListener("storage", handleUpdate);

        return () => {
            window.removeEventListener("laare:notifications-updated", handleUpdate);
            window.removeEventListener("storage", handleUpdate);
        };
    }, [loadNotifications]);

    const unreadCount = notifications.filter((item) => !item.isRead).length;
    const readCount = notifications.length - unreadCount;

    const filteredNotifications = useMemo(() => {
        const term = search.toLowerCase().trim();

        return notifications.filter((item) => {
            const matchesSearch =
                !term ||
                item.title.toLowerCase().includes(term) ||
                item.message.toLowerCase().includes(term) ||
                item.category.toLowerCase().includes(term);

            const matchesStatus =
                filter === "all" ||
                (filter === "read" && item.isRead) ||
                (filter === "unread" && !item.isRead);

            const matchesType =
                typeFilter === "all" || item.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [notifications, search, filter, typeFilter]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredNotifications.length / pageSize)
    );

    const currentPage = Math.min(page, totalPages);

    const visibleNotifications = filteredNotifications.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    function handleCreate(values: typeof initialValues, helpers: { resetForm: () => void }) {
        const success = addNotification({
            title: values.title.trim(),
            message: values.message.trim(),
            type: values.type,
            category: values.category.trim(),
        });

        if (!success) {
            toast.error("Unable to save notification.");
            return;
        }

        loadNotifications();
        helpers.resetForm();
        setCreateOpen(false);
        setPage(1);
        toast.success("Notification created successfully.");
    }

    function handleMarkRead(id: string) {
        if (!markNotificationRead(id)) {
            toast.error("Unable to update notification.");
            return;
        }

        loadNotifications();
        toast.success("Notification marked as read.");
    }

    function handleMarkAllRead() {
        if (!unreadCount) {
            toast("All notifications are already read.");
            return;
        }

        if (!markAllNotificationsRead()) {
            toast.error("Unable to update notifications.");
            return;
        }

        loadNotifications();
        toast.success("All notifications marked as read.");
    }

    function handleDelete() {
        if (!deleteTarget) return;

        if (!deleteNotification(deleteTarget)) {
            toast.error("Unable to delete notification.");
            return;
        }

        setDeleteTarget(null);
        loadNotifications();
        toast.success("Notification deleted.");
    }

    function handleClearAll() {
        if (!clearNotifications()) {
            toast.error("Unable to clear notifications.");
            return;
        }

        setConfirmClear(false);
        loadNotifications();
        setPage(1);
        toast.success("All notifications cleared.");
    }

    const stats = [
        {
            label: "Total Notifications",
            value: notifications.length,
            icon: Bell,
            color: "text-primary",
            bg: "bg-primary/10",
        },
        {
            label: "Unread",
            value: unreadCount,
            icon: BellRing,
            color: "text-amber-600",
            bg: "bg-amber-500/10",
        },
        {
            label: "Read",
            value: readCount,
            icon: MailOpen,
            color: "text-emerald-600",
            bg: "bg-emerald-500/10",
        },
        {
            label: "Important",
            value: notifications.filter((item) => item.type === "danger").length,
            icon: AlertTriangle,
            color: "text-red-600",
            bg: "bg-red-500/10",
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <Bell size={16} />
                        Communication
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                        Notifications
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage pharmacy alerts and system notifications.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        leftIcon={<RefreshCw size={16} />}
                        onClick={loadNotifications}
                    >
                        Refresh
                    </Button>

                    <Button
                        variant="outline"
                        leftIcon={<CheckCheck size={16} />}
                        onClick={handleMarkAllRead}
                        disabled={!unreadCount}
                    >
                        Mark All Read
                    </Button>

                    <Button
                        leftIcon={<Plus size={16} />}
                        onClick={() => setCreateOpen(true)}
                    >
                        Create Notification
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-border bg-surface p-5"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted">{item.label}</p>
                                    <p className="mt-2 text-2xl font-bold text-foreground">
                                        {item.value}
                                    </p>
                                </div>

                                <div className={`rounded-xl p-3 ${item.bg} ${item.color}`}>
                                    <Icon size={21} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Filters */}
            <div className="rounded-2xl border border-border bg-surface p-4">
                <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                        />

                        <input
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            placeholder="Search notifications..."
                            className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-3 text-sm text-foreground outline-none focus:border-primary"
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => {
                            setFilter(e.target.value);
                            setPage(1);
                        }}
                        className="rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                    >
                        <option value="all">All notifications</option>
                        <option value="unread">Unread only</option>
                        <option value="read">Read only</option>
                    </select>

                    <select
                        value={typeFilter}
                        onChange={(e) => {
                            setTypeFilter(e.target.value);
                            setPage(1);
                        }}
                        className="rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                    >
                        <option value="all">All types</option>
                        <option value="info">Information</option>
                        <option value="success">Success</option>
                        <option value="warning">Warning</option>
                        <option value="danger">Important</option>
                    </select>
                </div>
            </div>

            {/* Notification List */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="flex flex-col justify-between gap-3 border-b border-border p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-semibold text-foreground">
                            Notification Centre
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                            {filteredNotifications.length} notifications found
                        </p>
                    </div>

                    <Button
                        variant="danger"
                        size="sm"
                        leftIcon={<Trash2 size={15} />}
                        disabled={!notifications.length}
                        onClick={() => setConfirmClear(true)}
                    >
                        Clear All
                    </Button>
                </div>

                {visibleNotifications.length > 0 ? (
                    <div className="divide-y divide-border">
                        {visibleNotifications.map((item) => {
                            const style = typeStyles[item.type];
                            const Icon = style.icon;

                            return (
                                <div
                                    key={item.id}
                                    className={`flex flex-col gap-4 p-5 transition hover:bg-background sm:flex-row sm:items-start ${!item.isRead ? "bg-primary/[0.035]" : ""
                                        }`}
                                >
                                    <div
                                        className={`shrink-0 rounded-xl p-3 ${item.type === "danger"
                                                ? "bg-red-500/10 text-red-600"
                                                : item.type === "warning"
                                                    ? "bg-amber-500/10 text-amber-600"
                                                    : item.type === "success"
                                                        ? "bg-emerald-500/10 text-emerald-600"
                                                        : "bg-primary/10 text-primary"
                                            }`}
                                    >
                                        <Icon size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-semibold text-foreground">
                                                {item.title}
                                            </h3>

                                            {!item.isRead && (
                                                <span className="h-2 w-2 rounded-full bg-primary" />
                                            )}

                                            <Badge
                                                variant={
                                                    style.color as
                                                    | "success"
                                                    | "info"
                                                    | "warning"
                                                    | "danger"
                                                }
                                            >
                                                {style.label}
                                            </Badge>

                                            <Badge variant="neutral">
                                                {item.isRead ? "Read" : "Unread"}
                                            </Badge>
                                        </div>

                                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted">
                                            {item.message}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                                            <span>{item.category}</span>
                                            <span>•</span>
                                            <span>
                                                {new Date(item.createdAt).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                                        {!item.isRead && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                leftIcon={<Check size={14} />}
                                                onClick={() => handleMarkRead(item.id)}
                                            >
                                                Mark Read
                                            </Button>
                                        )}

                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            color="danger"
                                            leftIcon={<Trash2 size={15} />}
                                            onClick={() => setDeleteTarget(item.id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="px-6 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Bell size={30} />
                        </div>

                        <h3 className="mt-5 font-semibold text-foreground">
                            No notifications found
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                            Notifications will appear here when they are created. Try
                            changing your filters or create a new notification.
                        </p>

                        <Button
                            className="mt-5"
                            leftIcon={<Plus size={16} />}
                            onClick={() => setCreateOpen(true)}
                        >
                            Create Notification
                        </Button>
                    </div>
                )}

                {/* Pagination */}
                <div className="flex flex-col items-center justify-between gap-3 border-t border-border p-4 sm:flex-row">
                    <p className="text-sm text-muted">
                        Page {currentPage} of {totalPages}
                    </p>

                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            disabled={currentPage <= 1}
                            onClick={() => setPage((p) => p - 1)}
                        >
                            Previous
                        </Button>

                        <Button
                            size="sm"
                            variant="outline"
                            disabled={currentPage >= totalPages}
                            onClick={() => setPage((p) => p + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>

            {/* Create Notification Modal */}
            <Modal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                title="Create Notification"
                size="lg"
            >
                <Formik
                    initialValues={initialValues}
                    validationSchema={notificationSchema}
                    onSubmit={handleCreate}
                >
                    {({
                        values,
                        errors,
                        touched,
                        handleChange,
                        handleBlur,
                        isSubmitting,
                    }) => (
                        <Form className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Notification Title *
                                </label>

                                <input
                                    name="title"
                                    value={values.title}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Enter notification title"
                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                />

                                {touched.title && errors.title && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Message *
                                </label>

                                <textarea
                                    name="message"
                                    value={values.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    rows={4}
                                    placeholder="Write your notification message..."
                                    className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                />

                                {touched.message && errors.message && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Notification Type
                                    </label>

                                    <select
                                        name="type"
                                        value={values.type}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                    >
                                        <option value="info">Information</option>
                                        <option value="success">Success</option>
                                        <option value="warning">Warning</option>
                                        <option value="danger">Important</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Category
                                    </label>

                                    <select
                                        name="category"
                                        value={values.category}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                    >
                                        <option value="General">General</option>
                                        <option value="Inventory">Inventory</option>
                                        <option value="Sales">Sales</option>
                                        <option value="Purchases">Purchases</option>
                                        <option value="Expiry">Expiry</option>
                                        <option value="System">System</option>
                                        <option value="Staff">Staff</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-border pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setCreateOpen(false)}
                                >
                                    Cancel
                                </Button>

                                <Button type="submit" loading={isSubmitting}>
                                    Create Notification
                                </Button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmModal
                open={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleDelete}
                title="Delete notification?"
                description="This notification will be permanently deleted from local storage."
                confirmText="Delete Notification"
                variant="danger"
            />

            {/* Clear All Confirmation */}
            <ConfirmModal
                open={confirmClear}
                onClose={() => setConfirmClear(false)}
                onConfirm={handleClearAll}
                title="Clear all notifications?"
                description="This will permanently delete every locally stored notification."
                confirmText="Clear All"
                variant="danger"
            />
        </div>
    );
}
