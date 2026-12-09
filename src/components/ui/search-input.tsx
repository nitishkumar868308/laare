
"use client";

import { Search, X } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface SearchInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
    onClear?: () => void;
    wrapperClassName?: string;
}

export default function SearchInput({
    value,
    onChange,
    onClear,
    placeholder = "Search...",
    wrapperClassName = "",
    className = "",
    ...props
}: SearchInputProps) {
    const hasValue = String(value ?? "").length > 0;

    return (
        <div
            className={[
                "flex h-11 w-full items-center gap-2.5 rounded-xl border border-border",
                "bg-surface px-3.5 transition-all duration-200",
                "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10",
                wrapperClassName,
            ].join(" ")}
        >
            <Search size={18} className="shrink-0 text-muted" />

            <input
                type="search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={[
                    "h-full min-w-0 flex-1 bg-transparent text-sm text-foreground",
                    "outline-none placeholder:text-muted",
                    className,
                ].join(" ")}
                {...props}
            />

            {hasValue && onClear && (
                <button
                    type="button"
                    onClick={onClear}
                    aria-label="Clear search"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-surface-secondary hover:text-foreground"
                >
                    <X size={15} />
                </button>
            )}
        </div>
    );
}
