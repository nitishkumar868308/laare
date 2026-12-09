
"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import Modal from "./modal";
import Button from "./button";

interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    loading?: boolean;
    variant?: "danger" | "warning";
}

export default function ConfirmModal({
    open,
    onClose,
    onConfirm,
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    loading = false,
    variant = "danger",
}: ConfirmModalProps) {
    const isDanger = variant === "danger";

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            size="sm"
            closeOnOverlay={!loading}
            footer={
                <>
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant={isDanger ? "danger" : "primary"}
                        onClick={onConfirm}
                        loading={loading}
                        leftIcon={
                            !loading && isDanger ? <Trash2 size={16} /> : undefined
                        }
                    >
                        {confirmText}
                    </Button>
                </>
            }
        >
            <div className="flex items-start gap-4">
                <div
                    className={[
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                        isDanger
                            ? "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
                    ].join(" ")}
                >
                    <AlertTriangle size={22} />
                </div>

                <div>
                    <p className="text-sm font-semibold text-foreground">
                        {description}
                    </p>
                    <p className="mt-2 text-xs text-muted">
                        Please review this action before continuing.
                    </p>
                </div>
            </div>
        </Modal>
    );
}
