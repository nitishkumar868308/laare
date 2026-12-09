
"use client";

import { Formik, Form, Field } from "formik";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Pencil,
    Save,
    RotateCcw,
    CalendarDays,
    LockKeyhole,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "@/contexts/auth-context";
import { profileSchema } from "@/lib/validation/schemas";

export default function CustomerProfilePage() {
    const { user, updateProfile } = useAuth();

    const initials =
        user?.fullName
            ?.trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase())
            .join("") || "C";

    const createdDate = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-KE", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Not available";

    return (
        <div className="mx-auto max-w-5xl space-y-7">
            {/* Heading */}
            <section>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    Account settings
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight">
                    My Profile
                </h1>
                <p className="mt-2 text-sm text-muted">
                    Manage your personal information and account details.
                </p>
            </section>

            {/* Profile hero */}
            <section className="relative overflow-hidden rounded-3xl bg-[#104C3A] p-6 text-white sm:p-8">
                <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border-[40px] border-white/[0.06]" />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-2xl font-bold text-white shadow-lg">
                        {initials}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-2xl font-bold">
                                {user?.fullName || "Customer"}
                            </h2>
                            <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#D9F0E3]">
                                Customer
                            </span>
                        </div>

                        <p className="mt-2 truncate text-sm text-white/70">
                            {user?.email || "No email available"}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/70">
                            <span className="inline-flex items-center gap-2">
                                <ShieldCheck size={15} className="text-[#B9DDC9]" />
                                Active account
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <CalendarDays size={15} className="text-[#B9DDC9]" />
                                Joined {createdDate}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Profile form */}
            <section className="overflow-hidden rounded-3xl border border-border bg-surface">
                <div className="flex items-center gap-3 border-b border-border px-6 py-5 sm:px-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5F3EC] text-primary dark:bg-[#1C3D30]">
                        <Pencil size={20} />
                    </div>

                    <div>
                        <h2 className="font-bold">Personal information</h2>
                        <p className="mt-1 text-xs text-muted">
                            Update your name and contact number.
                        </p>
                    </div>
                </div>

                <div className="p-6 sm:p-8">
                    <Formik
                        enableReinitialize
                        initialValues={{
                            fullName: user?.fullName || "",
                            phone: user?.phone || "",
                        }}
                        validationSchema={profileSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            try {
                                const result = updateProfile({
                                    fullName: values.fullName,
                                    phone: values.phone,
                                });

                                if (!result.success) {
                                    toast.error(result.message);
                                    return;
                                }

                                toast.success("Your profile has been updated.");
                            } catch {
                                toast.error("Unable to update your profile.");
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ errors, touched, isSubmitting, resetForm, dirty }) => (
                            <Form className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Full name */}
                                    <div>
                                        <label
                                            htmlFor="fullName"
                                            className="mb-2 block text-sm font-semibold"
                                        >
                                            Full name
                                        </label>

                                        <div className="relative">
                                            <UserRound
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                            />
                                            <Field
                                                id="fullName"
                                                name="fullName"
                                                type="text"
                                                placeholder="Enter your full name"
                                                className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                            />
                                        </div>

                                        {touched.fullName && errors.fullName && (
                                            <p className="mt-2 text-xs text-red-500">
                                                {errors.fullName}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-sm font-semibold"
                                        >
                                            Phone number
                                        </label>

                                        <div className="relative">
                                            <Phone
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                            />
                                            <Field
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                placeholder="+254712345678"
                                                className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                            />
                                        </div>

                                        {touched.phone && errors.phone && (
                                            <p className="mt-2 text-xs text-red-500">
                                                {errors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email - readonly */}
                                    <div className="md:col-span-2">
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-semibold"
                                        >
                                            Email address
                                        </label>

                                        <div className="relative">
                                            <Mail
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                            />
                                            <input
                                                id="email"
                                                type="email"
                                                value={user?.email || ""}
                                                readOnly
                                                className="w-full cursor-not-allowed rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-muted outline-none"
                                            />
                                        </div>

                                        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                                            <LockKeyhole size={13} />
                                            Email cannot be changed from this demo profile.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => resetForm()}
                                        disabled={!dirty || isSubmitting}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <RotateCcw size={16} />
                                        Reset changes
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !dirty}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#104C3A] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <Save size={17} />
                                        {isSubmitting ? "Saving..." : "Save changes"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </section>

            {/* Account security information */}
            <section className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5F3EC] text-primary dark:bg-[#1C3D30]">
                    <ShieldCheck size={21} />
                </div>

                <div>
                    <h3 className="text-sm font-bold">Account security</h3>
                    <p className="mt-1 text-xs leading-6 text-muted">
                        This is a frontend demonstration. Profile information is saved
                        in browser storage on this device. Password management and
                        production-grade account security will require a secure backend.
                    </p>
                </div>
            </section>
        </div>
    );
}
