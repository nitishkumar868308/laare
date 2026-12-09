
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Formik, Form, Field } from "formik";
import { Eye, EyeOff, Mail, LockKeyhole, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/auth-context";
import { loginSchema } from "@/lib/validation/schemas";
import Loader from "@/components/ui/loader";

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const initialValues = { email: "", password: "" };

    const handleSubmit = async (
        values: typeof initialValues,
        { setSubmitting }: { setSubmitting: (value: boolean) => void }
    ) => {
        try {
            const result = await login(values);

            if (!result.success || !result.user) {
                toast.error(result.message || "Unable to sign in.");
                return;
            }

            toast.success("Welcome back!");

            const requestedRedirect = searchParams.get("redirect");
            const safeRedirect =
                requestedRedirect?.startsWith("/") &&
                    !requestedRedirect.startsWith("//")
                    ? requestedRedirect
                    : null;

            const defaultRedirect =
                result.user.role === "customer" ? "/account" : "/admin";

            router.replace(safeRedirect || defaultRedirect);
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <div className="mb-8">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Welcome back
                </p>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Sign in to your account
                </h1>
                <p className="mt-3 text-sm leading-6 text-muted">
                    Enter your details to access your LAARE Pharmacy account.
                </p>
            </div>

            <Formik
                initialValues={initialValues}
                validationSchema={loginSchema}
                onSubmit={handleSubmit}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="space-y-5">
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                                <Field
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-border bg-surface py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />
                            </div>
                            {touched.email && errors.email && (
                                <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label htmlFor="password" className="text-sm font-medium">Password</label>
                                <Link href="/forgot-password" className="text-xs font-semibold text-primary hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                                <Field
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-border bg-surface py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((value) => !value)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {touched.password && errors.password && (
                                <p className="mt-1.5 text-xs text-red-500">{errors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#104C3A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </Form>
                )}
            </Formik>

            <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted">DEMO ACCESS</span>
                <div className="h-px flex-1 bg-border" />
            </div>

            <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-sm font-semibold">Admin demo account</p>
                <p className="mt-2 text-xs text-muted">Email: admin@laarepharmacy.com</p>
                <p className="mt-1 text-xs text-muted">Password: Laare@123</p>
                <p className="mt-3 text-[11px] leading-5 text-muted">
                    Demo credentials are for local testing only. This authentication
                    currently uses browser storage and is not production-secure.
                </p>
            </div>

            <p className="mt-7 text-center text-sm text-muted">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="font-semibold text-primary hover:underline">
                    Create account
                </Link>
            </p>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<Loader fullScreen text="Loading sign in..." />}>
            <LoginForm />
        </Suspense>
    );
}
