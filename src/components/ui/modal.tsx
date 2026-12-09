
"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: ModalSize;
    closeOnOverlay?: boolean;
}

const sizes: Record<ModalSize, string> = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    "2xl": "max-w-5xl",
};

export default function Modal({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    size = "md",
    closeOnOverlay = true,
}: ModalProps) {
    useEffect(() => {
        if (!open) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-[3px] sm:p-6"
            onMouseDown={(event) => {
                if (closeOnOverlay && event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className={[
                    "flex max-h-[90vh] w-full flex-col overflow-hidden",
                    "rounded-2xl border border-border bg-surface shadow-2xl",
                    "animate-in fade-in zoom-in-95 duration-200",
                    sizes[size],
                ].join(" ")}
            >
                <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                        <h2
                            id="modal-title"
                            className="text-lg font-bold text-foreground"
                        >
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-1 text-sm text-muted">{description}</p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-surface-secondary hover:text-foreground"
                    >
                        <X size={19} />
                    </button>
                </header>

                <div className="overflow-y-auto px-5 py-5 sm:px-6">
                    {children}
                </div>

                {footer && (
                    <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-border bg-surface-secondary/50 px-5 py-4 sm:px-6">
                        {footer}
                    </footer>
                )}
            </section>
        </div>
    );
}
