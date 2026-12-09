
const WISHLIST_KEY = "laare_wishlist";

export function getWishlist(): string[] {
    if (typeof window === "undefined") return [];

    try {
        const stored = localStorage.getItem(WISHLIST_KEY);
        if (!stored) return [];

        const parsed: unknown = JSON.parse(stored);

        if (!Array.isArray(parsed)) return [];

        return parsed.filter(
            (item): item is string => typeof item === "string"
        );
    } catch {
        return [];
    }
}

export function saveWishlist(items: string[]): boolean {
    if (typeof window === "undefined") return false;

    try {
        localStorage.setItem(
            WISHLIST_KEY,
            JSON.stringify([...new Set(items)])
        );

        window.dispatchEvent(new Event("laare:wishlist-updated"));

        return true;
    } catch {
        return false;
    }
}

export function addToWishlist(slug: string): boolean {
    if (!slug.trim()) return false;

    const current = getWishlist();

    if (current.includes(slug)) return true;

    return saveWishlist([...current, slug]);
}

export function removeFromWishlist(slug: string): boolean {
    return saveWishlist(
        getWishlist().filter((item) => item !== slug)
    );
}

export function isInWishlist(slug: string): boolean {
    return getWishlist().includes(slug);
}

export function toggleWishlist(slug: string): boolean {
    if (isInWishlist(slug)) {
        return removeFromWishlist(slug);
    }

    return addToWishlist(slug);
}
