
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field } from "formik";
import {
    Eye,
    EyeOff,
    UserRound,
    Mail,
    Phone,
    LockKeyhole,
    ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "@/contexts/auth-context";
import { registerSchema } from "@/lib/validation/schemas";

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const initialValues = {
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    };

    const handleSubmit = async (
        values: typeof initialValues,
        { setSubmitting }: { setSubmitting: (value: boolean) => void }
    ) => {
        try {
            const result = register({
                fullName: values.fullName,
                email: values.email,
                phone: values.phone,
                password: values.password,
            });

            if (!result.success) {
                toast.error(result.message || "Unable to create your account.");
                return;
            }

            toast.success("Account created successfully. Please sign in.");
            router.replace("/login");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const fields = [
        {
            name: "fullName",
            label: "Full name",
            type: "text",
            placeholder: "Your full name",
            icon: UserRound,
            auto: "name",
        },
        {
            name: "email",
            label: "Email address",
            type: "email",
            placeholder: "you@example.com",
            icon: Mail,
            auto: "email",
        },
        {
            name: "phone",
            label: "Phone number",
            type: "tel",
            placeholder: "+254712345678",
            icon: Phone,
            auto: "tel",
        },
    ] as const;

    return (
        <div>
            <div className="mb-7">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Join LAARE
                </p>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Create your account
                </h1>

                <p className="mt-3 text-sm leading-6 text-muted">
                    Register to manage your pharmacy account and stay connected with us.
                </p>
            </div>

            <Formik
                initialValues={initialValues}
                validationSchema={registerSchema}
                onSubmit={handleSubmit}
            >
                {({ errors, touched, isSubmitting }) => (
                    <Form className="space-y-4">
                        {fields.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.name}>
                                    <label
                                        htmlFor={item.name}
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        {item.label}
                                    </label>

                                    <div className="relative">
                                        <Icon
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                            size={18}
                                        />

                                        <Field
                                            id={item.name}
                                            name={item.name}
                                            type={item.type}
                                            autoComplete={item.auto}
                                            placeholder={item.placeholder}
                                            className="w-full rounded-xl border border-border bg-surface py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                        />
                                    </div>

                                    {touched[item.name] && errors[item.name] && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors[item.name]}
                                        </p>
                                    )}
                                </div>
                            );
                        })}

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                    size={18}
                                />

                                <Field
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Create a strong password"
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
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.password}
                                </p>
                            )}

                            <p className="mt-2 text-xs text-muted">
                                Use at least 8 characters with uppercase, lowercase and a number.
                            </p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-sm font-medium"
                            >
                                Confirm password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                    size={18}
                                />

                                <Field
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Re-enter your password"
                                    className="w-full rounded-xl border border-border bg-surface py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((value) => !value)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                                    aria-label={
                                        showConfirmPassword ? "Hide password" : "Show password"
                                    }
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>

                            {touched.confirmPassword && errors.confirmPassword && (
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#104C3A] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Creating account..." : "Create account"}

                            {!isSubmitting && <ArrowRight size={18} />}
                        </button>
                    </Form>
                )}
            </Formik>

            <p className="mt-6 text-center text-xs leading-5 text-muted">
                By creating an account, you agree to use this demo service responsibly.
            </p>

            <p className="mt-5 text-center text-sm text-muted">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-primary hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
}
