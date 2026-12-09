
import { LoaderCircle } from "lucide-react";

interface LoaderProps {
    size?: "sm" | "md" | "lg";
    text?: string;
    fullScreen?: boolean;
}

const sizes = {
    sm: "h-4 w-4",
    md: "h-7 w-7",
    lg: "h-10 w-10",
};

export default function Loader({
    size = "md",
    text = "Loading...",
    fullScreen = false,
}: LoaderProps) {
    return (
        <div
            className={[
                "flex flex-col items-center justify-center gap-3",
                fullScreen ? "min-h-[70vh] w-full" : "py-6",
            ].join(" ")}
            role="status"
            aria-live="polite"
        >
            <LoaderCircle className={`${sizes[size]} animate-spin text-primary`} />
            {text && <p className="text-sm font-medium text-muted">{text}</p>}
        </div>
    );
}
