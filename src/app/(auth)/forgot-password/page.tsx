
"use client";

import Link from "next/link";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { ArrowLeft, Mail } from "lucide-react";
import toast from "react-hot-toast";

const forgotPasswordSchema = Yup.object({
    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email address is required."),
});

export default function ForgotPasswordPage() {
    return (
        <div>
            <Link
                href="/login"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
            >
                <ArrowLeft size={17} /> Back to sign in
            </Link>

            <div className="mb-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F3EC] dark:bg-[#1C3D30] text-primary">
                    <Mail size={27} />
                </div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    Account recovery
                </p>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Forgot password?
                </h1>
                <p className="mt-3 text-sm leading-6 text-muted">
                    Enter the email address associated with your account.
                </p>
            </div>

            <Formik
                initialValues={{ email: "" }}
                validationSchema={forgotPasswordSchema}
                onSubmit={(values, { setSubmitting }) => {
                    toast(
                        "Password recovery is not connected in this demo yet. Please contact the pharmacy administrator.",
                        { duration: 5000 }
                    );
                    setSubmitting(false);
                }}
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

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#104C3A] disabled:opacity-60"
                        >
                            Continue
                        </button>
                    </Form>
                )}
            </Formik>

            <div className="mt-6 rounded-xl border border-border bg-surface p-4">
                <p className="text-xs leading-6 text-muted">
                    Password recovery requires a secure backend and email verification.
                    It is intentionally disabled while this project is running in
                    frontend-only demo mode.
                </p>
            </div>
        </div>
    );
}
