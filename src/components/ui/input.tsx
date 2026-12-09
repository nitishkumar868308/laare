
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: ReactNode;
    rightElement?: ReactNode;
    wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            hint,
            leftIcon,
            rightElement,
            wrapperClassName = "",
            className = "",
            id,
            ...props
        },
        ref
    ) => {
        const inputId = id || props.name;

        return (
            <div className={`w-full ${wrapperClassName}`}>
                {label && (
                    <label
                        htmlFor={inputId}
                        className="mb-2 block text-sm font-semibold text-foreground"
                    >
                        {label}
                        {props.required && <span className="ml-1 text-danger">*</span>}
                    </label>
                )}

                <div
                    className={[
                        "flex min-h-11 w-full items-center gap-2 rounded-xl border bg-surface px-3.5",
                        "transition-all duration-200",
                        "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10",
                        error ? "border-danger" : "border-border",
                        props.disabled ? "cursor-not-allowed opacity-60" : "",
                    ].join(" ")}
                >
                    {leftIcon && (
                        <span className="shrink-0 text-muted">{leftIcon}</span>
                    )}

                    <input
                        ref={ref}
                        id={inputId}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error
                                ? `${inputId}-error`
                                : hint
                                    ? `${inputId}-hint`
                                    : undefined
                        }
                        className={[
                            "h-10 min-w-0 flex-1 bg-transparent text-sm text-foreground",
                            "outline-none placeholder:text-muted",
                            "disabled:cursor-not-allowed",
                            className,
                        ].join(" ")}
                        {...props}
                    />

                    {rightElement && (
                        <span className="shrink-0">{rightElement}</span>
                    )}
                </div>

                {error && (
                    <p id={`${inputId}-error`} className="mt-1.5 text-xs text-danger">
                        {error}
                    </p>
                )}

                {!error && hint && (
                    <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-muted">
                        {hint}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";

export default Input;
