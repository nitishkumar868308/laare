
import {
    forwardRef,
    type TextareaHTMLAttributes,
} from "react";

interface TextareaProps
    extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    hint?: string;
    wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            label,
            error,
            hint,
            wrapperClassName = "",
            className = "",
            id,
            ...props
        },
        ref
    ) => {
        const textareaId = id || props.name;

        return (
            <div className={`w-full ${wrapperClassName}`}>
                {label && (
                    <label
                        htmlFor={textareaId}
                        className="mb-2 block text-sm font-semibold text-foreground"
                    >
                        {label}
                        {props.required && <span className="ml-1 text-danger">*</span>}
                    </label>
                )}

                <textarea
                    ref={ref}
                    id={textareaId}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error
                            ? `${textareaId}-error`
                            : hint
                                ? `${textareaId}-hint`
                                : undefined
                    }
                    className={[
                        "min-h-28 w-full resize-y rounded-xl border bg-surface px-3.5 py-3",
                        "text-sm text-foreground outline-none transition-all duration-200",
                        "placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                        error ? "border-danger" : "border-border",
                        className,
                    ].join(" ")}
                    {...props}
                />

                {error && (
                    <p id={`${textareaId}-error`} className="mt-1.5 text-xs text-danger">
                        {error}
                    </p>
                )}

                {!error && hint && (
                    <p id={`${textareaId}-hint`} className="mt-1.5 text-xs text-muted">
                        {hint}
                    </p>
                )}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";

export default Textarea;
