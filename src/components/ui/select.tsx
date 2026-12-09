
import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    hint?: string;
    options: SelectOption[];
    placeholder?: string;
    wrapperClassName?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            label,
            error,
            hint,
            options,
            placeholder = "Select an option",
            wrapperClassName = "",
            className = "",
            id,
            ...props
        },
        ref
    ) => {
        const selectId = id || props.name;

        return (
            <div className={`w-full ${wrapperClassName}`}>
                {label && (
                    <label
                        htmlFor={selectId}
                        className="mb-2 block text-sm font-semibold text-foreground"
                    >
                        {label}
                        {props.required && <span className="ml-1 text-danger">*</span>}
                    </label>
                )}

                <div className="relative">
                    <select
                        ref={ref}
                        id={selectId}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error
                                ? `${selectId}-error`
                                : hint
                                    ? `${selectId}-hint`
                                    : undefined
                        }
                        className={[
                            "h-11 w-full appearance-none rounded-xl border bg-surface",
                            "px-3.5 pr-10 text-sm text-foreground outline-none",
                            "transition-all duration-200",
                            "focus:border-primary focus:ring-2 focus:ring-primary/10",
                            "disabled:cursor-not-allowed disabled:opacity-60",
                            error ? "border-danger" : "border-border",
                            className,
                        ].join(" ")}
                        {...props}
                    >
                        <option value="" disabled>
                            {placeholder}
                        </option>

                        {options.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                                disabled={option.disabled}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
                    />
                </div>

                {error && (
                    <p id={`${selectId}-error`} className="mt-1.5 text-xs text-danger">
                        {error}
                    </p>
                )}

                {!error && hint && (
                    <p id={`${selectId}-hint`} className="mt-1.5 text-xs text-muted">
                        {hint}
                    </p>
                )}
            </div>
        );
    }
);

Select.displayName = "Select";

export default Select;
