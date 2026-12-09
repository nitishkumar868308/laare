
import type { ReactNode } from "react";

type BadgeVariant =
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "neutral"
    | "primary";

interface BadgeProps {
    children: ReactNode;
    variant?: BadgeVariant;
    dot?: boolean;
    className?: string;
}

const variants: Record<BadgeVariant, string> = {
    success: "bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300",
    warning: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
    danger: "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300",
    info: "bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300",
    neutral: "bg-surface-secondary text-muted",
    primary: "bg-primary-soft text-primary",
};

const dots: Record<BadgeVariant, string> = {
    success: "bg-green-600",
    warning: "bg-amber-500",
    danger: "bg-red-500",
    info: "bg-blue-500",
    neutral: "bg-muted",
    primary: "bg-primary",
};

export default function Badge({
    children,
    variant = "neutral",
    dot = false,
    className = "",
}: BadgeProps) {
    return (
        <span
            className={[
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
                "text-xs font-semibold whitespace-nowrap",
                variants[variant],
                className,
            ].join(" ")}
        >
            {dot && (
                <span className={`h-1.5 w-1.5 rounded-full ${dots[variant]}`} />
            )}
            {children}
        </span>
    );
}
