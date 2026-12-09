
"use client";

import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";
import Button from "@/components/ui/button";

export default function UnauthorizedPage() {
    return (
        <main className="flex min-h-[80vh] items-center justify-center px-5 py-12">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-300">
                    <ShieldAlert size={38} />
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                    Access Denied
                </p>

                <h1 className="mt-3 text-3xl font-bold text-foreground">
                    You can&apos;t access this page
                </h1>

                <p className="mt-3 text-sm leading-6 text-muted">
                    Your current account does not have permission to view this area.
                    Please contact the administrator if you believe this is a mistake.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button
                        variant="primary"
                        leftIcon={<Home size={17} />}
                        onClick={() => {
                            window.location.href = "/";
                        }}
                    >
                        Go to Homepage
                    </Button>

                    <Link href="/">
                        <Button
                            variant="outline"
                            fullWidth
                            leftIcon={<ArrowLeft size={17} />}
                        >
                            Back
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
