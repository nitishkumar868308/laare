
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

export type Theme = "light" | "dark" | "system";

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    setAdminTheme: (theme: Theme) => void;
    mounted: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "laare_theme";
const ADMIN_THEME_STORAGE_KEY = "laare_admin_theme";

function isValidTheme(value: string | null): value is Theme {
    return value === "light" || value === "dark" || value === "system";
}

function getSavedTheme(isAdmin: boolean): Theme {
    const key = isAdmin ? ADMIN_THEME_STORAGE_KEY : THEME_STORAGE_KEY;
    const saved = window.localStorage.getItem(key);

    if (isValidTheme(saved)) return saved;

    const defaultTheme: Theme = isAdmin ? "dark" : "system";
    window.localStorage.setItem(key, defaultTheme);

    return defaultTheme;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute =
        pathname === "/admin" || pathname.startsWith("/admin/");

    const [theme, setThemeState] = useState<Theme>("system");
    const [mounted, setMounted] = useState(false);

    // Load the relevant theme when switching between Website and Admin.
    useEffect(() => {
        const savedTheme = getSavedTheme(isAdminRoute);
        setThemeState(savedTheme);
        setMounted(true);
    }, [isAdminRoute]);

    // Apply theme to the document.
    useEffect(() => {
        if (!mounted) return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const applyTheme = () => {
            const dark =
                theme === "dark" ||
                (theme === "system" && mediaQuery.matches);

            document.documentElement.classList.toggle("dark", dark);
            document.documentElement.style.colorScheme = dark ? "dark" : "light";
        };

        applyTheme();

        if (theme === "system") {
            mediaQuery.addEventListener("change", applyTheme);

            return () => {
                mediaQuery.removeEventListener("change", applyTheme);
            };
        }
    }, [theme, mounted]);

    // Website theme: only save to website preference.
    const setTheme = useCallback((nextTheme: Theme) => {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        setThemeState(nextTheme);
    }, []);

    // Admin theme: only save to admin preference.
    const setAdminTheme = useCallback((nextTheme: Theme) => {
        window.localStorage.setItem(ADMIN_THEME_STORAGE_KEY, nextTheme);
        setThemeState(nextTheme);
    }, []);

    return (
        <ThemeContext.Provider
            value={{ theme, setTheme, setAdminTheme, mounted }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
