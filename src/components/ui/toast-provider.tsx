
"use client";

import { Toaster } from "react-hot-toast";
import { useTheme } from "@/contexts/theme-context";

export default function ToastProvider() {
    const { theme } = useTheme();

    return (
        <Toaster
            position="top-right"
            gutter={10}
            reverseOrder={false}
            toastOptions={{
                duration: 3500,
                style: {
                    background: "var(--surface)",
                    color: "var(--foreground)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "12px 16px",
                    fontSize: "13px",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                },
                success: {
                    iconTheme: {
                        primary: "#23865B",
                        secondary: "#FFFFFF",
                    },
                },
                error: {
                    iconTheme: {
                        primary: "#D94848",
                        secondary: "#FFFFFF",
                    },
                },
            }}
            containerStyle={{
                top: 20,
                right: 20,
            }}
            key={theme}
        />
    );
}
