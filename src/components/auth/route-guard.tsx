
"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import type { UserRole } from "@/types/auth";
import Loader from "@/components/ui/loader";

interface RouteGuardProps {
    children: ReactNode;
    allowedRoles: UserRole[];
    requiredPermission?: string;
}

export default function RouteGuard({
    children,
    allowedRoles,
    requiredPermission,
}: RouteGuardProps) {
    const { user, mounted, isAuthenticated } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const hasRoleAccess = Boolean(
        user && allowedRoles.includes(user.role)
    );

    const hasPermission = Boolean(
        user &&
        (user.role === "admin" ||
            user.permissions.includes("*") ||
            (requiredPermission &&
                user.permissions.includes(requiredPermission)))
    );

    const isAuthorized =
        isAuthenticated &&
        hasRoleAccess &&
        (!requiredPermission || hasPermission);

    useEffect(() => {
        if (!mounted) return;

        if (!isAuthenticated) {
            const redirect = encodeURIComponent(pathname || "/admin");
            router.replace(`/login?redirect=${redirect}`);
            return;
        }

        if (!hasRoleAccess) {
            if (user?.role === "customer") {
                router.replace("/account");
            } else {
                router.replace("/unauthorized");
            }
        }
    }, [
        mounted,
        isAuthenticated,
        hasRoleAccess,
        user,
        pathname,
        router,
    ]);

    if (!mounted) {
        return <Loader fullScreen text="Checking your access..." />;
    }

    if (!isAuthenticated || !hasRoleAccess) {
        return <Loader fullScreen text="Redirecting..." />;
    }

    if (requiredPermission && !hasPermission) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-300">
                    <ShieldAlert size={28} />
                </div>

                <h2 className="text-xl font-bold text-foreground">
                    Access Restricted
                </h2>

                <p className="mt-2 max-w-md text-sm text-muted">
                    You do not have permission to access this section.
                    Please contact your administrator.
                </p>
            </div>
        );
    }

    return <>{children}</>;
}
