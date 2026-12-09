
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { STORAGE_KEYS } from "@/lib/storage/keys";
import {
    getStorageItem,
    initializeStorageVersion,
    removeStorageItem,
    setStorageItem,
} from "@/lib/storage/storage";

import type {
    AuthResult,
    AuthSession,
    AuthUser,
    LoginInput,
    RegisterInput,
    StoredUser,
} from "@/types/auth";

type ProfileUpdateInput = Pick<AuthUser, "fullName" | "phone">;

interface AuthContextType {
    user: AuthUser | null;
    mounted: boolean;
    isAuthenticated: boolean;
    login: (input: LoginInput) => AuthResult;
    register: (input: RegisterInput) => AuthResult;
    updateProfile: (input: ProfileUpdateInput) => AuthResult;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_ADMIN = {
    fullName: "LAARE Administrator",
    email: "admin@laarepharmacy.com",
    phone: "+254700000000",
    password: "Laare@123",
};

function createId(): string {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function toPublicUser(storedUser: StoredUser): AuthUser {
    const { demoPassword: _demoPassword, ...publicUser } = storedUser;
    return publicUser;
}

function createDemoAdmin(): StoredUser {
    return {
        id: createId(),
        fullName: DEMO_ADMIN.fullName,
        email: DEMO_ADMIN.email,
        phone: DEMO_ADMIN.phone,
        role: "admin",
        status: "active",
        permissions: ["*"],
        demoPassword: DEMO_ADMIN.password,
        createdAt: new Date().toISOString(),
    };
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        initializeStorageVersion();

        let users = getStorageItem<StoredUser[]>(STORAGE_KEYS.USERS, []);

        if (!Array.isArray(users)) {
            users = [];
        }

        const adminExists = users.some((item) => item.role === "admin");

        if (!adminExists) {
            const admin = createDemoAdmin();
            users = [...users, admin];
            setStorageItem(STORAGE_KEYS.USERS, users);
        }

        const session = getStorageItem<AuthSession | null>(
            STORAGE_KEYS.AUTH,
            null
        );

        if (session?.user?.id) {
            const activeUser = users.find(
                (item) =>
                    item.id === session.user.id && item.status === "active"
            );

            if (activeUser) {
                setUser(toPublicUser(activeUser));
            } else {
                removeStorageItem(STORAGE_KEYS.AUTH);
            }
        }

        setMounted(true);
    }, []);

    const login = useCallback((input: LoginInput): AuthResult => {
        const email = input.email.trim().toLowerCase();
        const users = getStorageItem<StoredUser[]>(STORAGE_KEYS.USERS, []);

        const matchedUser = users.find(
            (item) =>
                item.email.toLowerCase() === email &&
                item.demoPassword === input.password
        );

        if (!matchedUser) {
            return {
                success: false,
                message: "Invalid email or password.",
            };
        }

        if (matchedUser.status !== "active") {
            return {
                success: false,
                message: "Your account is currently inactive.",
            };
        }

        const publicUser = toPublicUser(matchedUser);

        const session: AuthSession = {
            user: publicUser,
            loggedInAt: new Date().toISOString(),
        };

        const saved = setStorageItem(STORAGE_KEYS.AUTH, session);

        if (!saved) {
            return {
                success: false,
                message: "Unable to save your demo session.",
            };
        }

        setUser(publicUser);

        return {
            success: true,
            message: "Login successful.",
            user: publicUser,
        };
    }, []);

    const register = useCallback((input: RegisterInput): AuthResult => {
        const users = getStorageItem<StoredUser[]>(STORAGE_KEYS.USERS, []);
        const email = input.email.trim().toLowerCase();

        const existingUser = users.some(
            (item) => item.email.toLowerCase() === email
        );

        if (existingUser) {
            return {
                success: false,
                message: "An account with this email already exists.",
            };
        }

        const newUser: StoredUser = {
            id: createId(),
            fullName: input.fullName.trim(),
            email,
            phone: input.phone.trim(),
            role: "customer",
            status: "active",
            permissions: [],
            demoPassword: input.password,
            createdAt: new Date().toISOString(),
        };

        const saved = setStorageItem(STORAGE_KEYS.USERS, [
            ...users,
            newUser,
        ]);

        if (!saved) {
            return {
                success: false,
                message: "Unable to create your demo account.",
            };
        }

        return {
            success: true,
            message: "Account created successfully. Please log in.",
            user: toPublicUser(newUser),
        };
    }, []);

    const updateProfile = useCallback(
        (input: ProfileUpdateInput): AuthResult => {
            if (!user) {
                return {
                    success: false,
                    message: "Please sign in to update your profile.",
                };
            }

            const users = getStorageItem<StoredUser[]>(STORAGE_KEYS.USERS, []);

            const updatedUsers = users.map((item) =>
                item.id === user.id
                    ? {
                        ...item,
                        fullName: input.fullName.trim(),
                        phone: input.phone.trim(),
                    }
                    : item
            );

            const updatedStoredUser = updatedUsers.find(
                (item) => item.id === user.id
            );

            if (!updatedStoredUser) {
                return {
                    success: false,
                    message: "Customer account could not be found.",
                };
            }

            const usersSaved = setStorageItem(
                STORAGE_KEYS.USERS,
                updatedUsers
            );

            if (!usersSaved) {
                return {
                    success: false,
                    message: "Unable to save your profile changes.",
                };
            }

            const publicUser = toPublicUser(updatedStoredUser);

            const session = getStorageItem<AuthSession | null>(
                STORAGE_KEYS.AUTH,
                null
            );

            if (session?.user?.id === user.id) {
                const updatedSession: AuthSession = {
                    ...session,
                    user: publicUser,
                };

                const sessionSaved = setStorageItem(
                    STORAGE_KEYS.AUTH,
                    updatedSession
                );

                if (!sessionSaved) {
                    return {
                        success: false,
                        message: "Profile saved, but session could not be updated. Please sign in again.",
                    };
                }
            }

            setUser(publicUser);

            return {
                success: true,
                message: "Profile updated successfully.",
                user: publicUser,
            };
        },
        [user]
    );

    const logout = useCallback(() => {
        removeStorageItem(STORAGE_KEYS.AUTH);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                mounted,
                isAuthenticated: Boolean(user),
                login,
                register,
                updateProfile,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
