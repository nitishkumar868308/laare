
export type UserRole = "admin" | "staff" | "customer";

export interface AuthUser {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    role: UserRole;
    status: "active" | "inactive";
    permissions: string[];
    createdAt: string;
}

export interface StoredUser extends AuthUser {
    // Demo-only credential. Replace with server-side authentication.
    demoPassword: string;
}

export interface AuthSession {
    user: AuthUser;
    loggedInAt: string;
}

export interface RegisterInput {
    fullName: string;
    email: string;
    phone: string;
    password: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface AuthResult {
    success: boolean;
    message: string;
    user?: AuthUser;
}
