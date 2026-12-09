
import {
    STORAGE_KEYS,
    STORAGE_VERSION,
    type StorageKey,
} from "./keys";

function isBrowser(): boolean {
    return typeof window !== "undefined";
}

export function getStorageItem<T>(
    key: StorageKey,
    fallback: T
): T {
    if (!isBrowser()) return fallback;

    try {
        const value = window.localStorage.getItem(key);

        if (value === null) return fallback;

        return JSON.parse(value) as T;
    } catch (error) {
        console.error(`Failed to read localStorage key: ${key}`, error);
        return fallback;
    }
}

export function setStorageItem<T>(
    key: StorageKey,
    value: T
): boolean {
    if (!isBrowser()) return false;

    try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Failed to save localStorage key: ${key}`, error);
        return false;
    }
}

export function removeStorageItem(key: StorageKey): boolean {
    if (!isBrowser()) return false;

    try {
        window.localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Failed to remove localStorage key: ${key}`, error);
        return false;
    }
}

export function clearAppStorage(): boolean {
    if (!isBrowser()) return false;

    try {
        Object.values(STORAGE_KEYS).forEach((key) => {
            window.localStorage.removeItem(key);
        });

        return true;
    } catch (error) {
        console.error("Failed to clear LAARE storage", error);
        return false;
    }
}

export function initializeStorageVersion(): number {
    if (!isBrowser()) return STORAGE_VERSION;

    try {
        const savedVersion = Number(
            window.localStorage.getItem(STORAGE_KEYS.VERSION)
        );

        if (!savedVersion || savedVersion < STORAGE_VERSION) {
            // Future schema migrations can be handled here.
            window.localStorage.setItem(
                STORAGE_KEYS.VERSION,
                String(STORAGE_VERSION)
            );
        }

        return STORAGE_VERSION;
    } catch (error) {
        console.error("Failed to initialize storage version", error);
        return STORAGE_VERSION;
    }
}
