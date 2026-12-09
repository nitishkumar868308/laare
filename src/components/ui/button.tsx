
import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-primary text-white shadow-sm hover:bg-primary-dark focus-visible:ring-primary",
    secondary:
        "bg-primary-soft text-primary hover:bg-primary-soft/70 focus-visible:ring-primary",
    outline:
        "border border-border bg-surface text-foreground hover:bg-surface-secondary focus-visible:ring-primary",
    ghost:
        "bg-transparent text-foreground hover:bg-surface-secondary focus-visible:ring-primary",
    danger:
        "bg-danger text-white hover:brightness-95 focus-visible:ring-danger",
};

const sizes: Record<ButtonSize, string> = {
    sm: "min-h-9 px-3 text-xs rounded-lg",
    md: "min-h-11 px-4 text-sm rounded-xl",
    lg: "min-h-12 px-6 text-base rounded-xl",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    disabled,
    className = "",
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            className={[
                "inline-flex items-center justify-center gap-2 font-semibold",
                "transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                "disabled:pointer-events-none disabled:opacity-50",
                variants[variant],
                sizes[size],
                fullWidth ? "w-full" : "",
                className,
            ].join(" ")}
            {...props}
        >
            {loading ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
                leftIcon
            )}

            {children}

            {!loading && rightIcon}
        </button>
    );
}
