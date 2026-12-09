
"use client";

import { useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    User,
    Mail,
    Phone,
    ShieldCheck,
    CalendarDays,
    LockKeyhole,
    Eye,
    EyeOff,
    Save,
    Pencil,
    KeyRound,
    Clock,
    CheckCircle2,
} from "lucide-react";

import { useAuth } from "@/contexts/auth-context";
import Button from "@/components/ui/button";
import ConfirmModal from "@/components/ui/confirm-modal";

import { STORAGE_KEYS } from "@/lib/storage/keys";
import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/storage";

import type { StoredUser } from "@/types/auth";

interface ProfileFormValues {
    fullName: string;
    phone: string;
}

interface PasswordFormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

const profileSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(3, "Name must contain at least 3 characters.")
        .max(80, "Name cannot exceed 80 characters.")
        .required("Full name is required."),

    phone: Yup.string()
        .trim()
        .matches(
            /^(?:\+254|254|0)[17]\d{8}$/,
            "Enter a valid Kenyan phone number."
        )
        .required("Phone number is required."),
});

const passwordSchema = Yup.object({
    currentPassword: Yup.string()
        .required("Current password is required."),

    newPassword: Yup.string()
        .min(8, "Password must contain at least 8 characters.")
        .matches(/[A-Z]/, "Include at least one uppercase letter.")
        .matches(/[a-z]/, "Include at least one lowercase letter.")
        .matches(/[0-9]/, "Include at least one number.")
        .required("New password is required."),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords do not match.")
        .required("Please confirm your new password."),
});

function getInitials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");
}

function formatDate(value: string) {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Not available";

    return date.toLocaleDateString("en-KE", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
}

function ProfileField({
    label,
    name,
    placeholder,
    type = "text",
    disabled = false,
}: {
    label: string;
    name: string;
    placeholder?: string;
    type?: string;
    disabled?: boolean;
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
                {label}
            </label>

            <Field
                name={name}
                type={type}
                disabled={disabled}
                placeholder={placeholder}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
            />

            <ErrorMessage
                name={name}
                component="p"
                className="mt-1.5 text-xs text-red-500"
            />
        </div>
    );
}

export default function AdminProfilePage() {
    const { user, updateProfile, mounted } = useAuth();

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [pendingProfile, setPendingProfile] =
        useState<ProfileFormValues | null>(null);

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const profileInitialValues = useMemo<ProfileFormValues>(
        () => ({
            fullName: user?.fullName ?? "",
            phone: user?.phone ?? "",
        }),
        [user?.fullName, user?.phone]
    );

    if (!mounted) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                <ShieldCheck className="mx-auto text-muted" size={38} />
                <h2 className="mt-4 text-lg font-semibold text-foreground">
                    Authentication required
                </h2>
                <p className="mt-2 text-sm text-muted">
                    Please sign in to view your profile.
                </p>
            </div>
        );
    }

    const initials = getInitials(user.fullName);

    function handleProfileSubmit(values: ProfileFormValues) {
        setPendingProfile(values);
        setConfirmOpen(true);
    }

    function confirmProfileUpdate() {
        if (!pendingProfile) return;

        const result = updateProfile(pendingProfile);

        if (result.success) {
            toast.success(result.message);
            setConfirmOpen(false);
            setPendingProfile(null);
        } else {
            toast.error(result.message);
        }
    }

    function handlePasswordChange(values: PasswordFormValues) {
        try {
            const users = getStorageItem<StoredUser[]>(
                STORAGE_KEYS.USERS,
                []
            );

            if (!user) {
                toast.error("Please sign in to continue.");
                return;
            }

            const currentUser = users.find(
                (item) => item.id === user.id
            );

            if (!currentUser) {
                toast.error("Account could not be found.");
                return;
            }

            if (currentUser.demoPassword !== values.currentPassword) {
                toast.error("Your current password is incorrect.");
                return;
            }

            if (values.currentPassword === values.newPassword) {
                toast.error("New password must be different.");
                return;
            }

            const updatedUsers = users.map((item) =>
                item.id === user.id
                    ? {
                        ...item,
                        demoPassword: values.newPassword,
                    }
                    : item
            );

            const saved = setStorageItem(
                STORAGE_KEYS.USERS,
                updatedUsers
            );

            if (!saved) {
                toast.error("Unable to save your new password.");
                return;
            }

            toast.success("Password changed successfully.");
        } catch {
            toast.error("Something went wrong while changing password.");
        }
    }

    return (
        <div className="space-y-6 pb-8">
            {/* Page Header */}
            <div>
                <div className="flex items-center gap-2 text-sm text-muted">
                    <User size={16} />
                    Account Management
                </div>

                <h1 className="mt-2 text-2xl font-bold text-foreground">
                    My Profile
                </h1>

                <p className="mt-1 text-sm text-muted">
                    Manage your personal information and account security.
                </p>
            </div>

            {/* Profile Banner */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="h-28 bg-gradient-to-r from-primary to-[#104C3A]" />

                <div className="flex flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-end sm:px-7">
                    <div className="-mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-surface bg-primary text-3xl font-bold text-white shadow-lg">
                        {initials || "LA"}
                    </div>

                    <div className="flex-1">
                        <h2 className="text-xl font-bold text-foreground">
                            {user.fullName}
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            {user.email}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
                                <ShieldCheck size={13} />
                                {user.role}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                                <CheckCircle2 size={13} />
                                {user.status}
                            </span>
                        </div>
                    </div>

                    <div className="text-sm text-muted sm:text-right">
                        <p className="flex items-center gap-2 sm:justify-end">
                            <CalendarDays size={15} />
                            Member since
                        </p>
                        <p className="mt-1 font-medium text-foreground">
                            {formatDate(user.createdAt)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile Information */}
            <div className="grid gap-6 xl:grid-cols-3">
                <div className="space-y-6 xl:col-span-2">
                    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-foreground">
                                    Personal Information
                                </h2>
                                <p className="mt-1 text-sm text-muted">
                                    Update your name and contact information.
                                </p>
                            </div>

                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <Pencil size={19} />
                            </div>
                        </div>

                        <Formik
                            initialValues={profileInitialValues}
                            enableReinitialize
                            validationSchema={profileSchema}
                            onSubmit={handleProfileSubmit}
                        >
                            {({ isSubmitting, dirty }) => (
                                <Form className="space-y-5">
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <ProfileField
                                            label="Full Name"
                                            name="fullName"
                                            placeholder="Enter your full name"
                                        />

                                        <ProfileField
                                            label="Phone Number"
                                            name="phone"
                                            placeholder="+254700000000"
                                        />

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                Email Address
                                            </label>

                                            <div className="relative">
                                                <Mail
                                                    size={17}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                                />

                                                <input
                                                    value={user.email}
                                                    disabled
                                                    className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-muted opacity-70"
                                                />
                                            </div>

                                            <p className="mt-1.5 text-xs text-muted">
                                                Email cannot be changed from this page.
                                            </p>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                Account Role
                                            </label>

                                            <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
                                                <ShieldCheck size={17} className="text-primary" />
                                                <span className="text-sm capitalize text-foreground">
                                                    {user.role}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end border-t border-border pt-5">
                                        <Button
                                            type="submit"
                                            disabled={!dirty || isSubmitting}
                                            leftIcon={<Save size={16} />}
                                        >
                                            Save Profile Changes
                                        </Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>

                    {/* Password Section */}
                    <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600">
                                <LockKeyhole size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-foreground">
                                    Change Password
                                </h2>
                                <p className="mt-1 text-sm text-muted">
                                    Update your demo account password.
                                </p>
                            </div>
                        </div>

                        <Formik<PasswordFormValues>
                            initialValues={{
                                currentPassword: "",
                                newPassword: "",
                                confirmPassword: "",
                            }}
                            validationSchema={passwordSchema}
                            onSubmit={(values, { resetForm }) => {
                                handlePasswordChange(values);
                                resetForm();
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="space-y-5">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            Current Password
                                        </label>

                                        <div className="relative">
                                            <Field
                                                name="currentPassword"
                                                type={showCurrent ? "text" : "password"}
                                                placeholder="Enter current password"
                                                className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowCurrent(!showCurrent)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                                                aria-label="Toggle current password visibility"
                                            >
                                                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>

                                        <ErrorMessage
                                            name="currentPassword"
                                            component="p"
                                            className="mt-1.5 text-xs text-red-500"
                                        />
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                New Password
                                            </label>

                                            <div className="relative">
                                                <Field
                                                    name="newPassword"
                                                    type={showNew ? "text" : "password"}
                                                    placeholder="Create new password"
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setShowNew(!showNew)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                                                    aria-label="Toggle new password visibility"
                                                >
                                                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>

                                            <ErrorMessage
                                                name="newPassword"
                                                component="p"
                                                className="mt-1.5 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                Confirm New Password
                                            </label>

                                            <div className="relative">
                                                <Field
                                                    name="confirmPassword"
                                                    type={showConfirm ? "text" : "password"}
                                                    placeholder="Confirm new password"
                                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirm(!showConfirm)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                                                    aria-label="Toggle confirm password visibility"
                                                >
                                                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>

                                            <ErrorMessage
                                                name="confirmPassword"
                                                component="p"
                                                className="mt-1.5 text-xs text-red-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-amber-500/5 p-4 text-xs leading-5 text-muted">
                                        Use at least 8 characters with uppercase, lowercase and
                                        numeric characters. This demo stores credentials in
                                        browser localStorage and is not suitable for production.
                                    </div>

                                    <div className="flex justify-end border-t border-border pt-5">
                                        <Button
                                            type="submit"
                                            loading={isSubmitting}
                                            leftIcon={<KeyRound size={16} />}
                                        >
                                            Update Password
                                        </Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>

                {/* Account Details */}
                <div className="space-y-6">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <h2 className="font-semibold text-foreground">
                            Account Details
                        </h2>

                        <div className="mt-5 space-y-5">
                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <User size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-muted">Account ID</p>
                                    <p className="mt-1 break-all text-sm font-medium text-foreground">
                                        {user.id}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <Mail size={17} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-muted">Registered Email</p>
                                    <p className="mt-1 break-all text-sm font-medium text-foreground">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <Phone size={17} />
                                </div>

                                <div>
                                    <p className="text-xs text-muted">Phone Number</p>
                                    <p className="mt-1 text-sm font-medium text-foreground">
                                        {user.phone || "Not provided"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <CalendarDays size={17} />
                                </div>

                                <div>
                                    <p className="text-xs text-muted">Created On</p>
                                    <p className="mt-1 text-sm font-medium text-foreground">
                                        {formatDate(user.createdAt)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={19} className="text-primary" />
                            <h2 className="font-semibold text-foreground">
                                Account Security
                            </h2>
                        </div>

                        <div className="mt-4 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted">Account Status</span>
                                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-600">
                                    {user.status}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted">Access Level</span>
                                <span className="text-sm font-medium capitalize text-foreground">
                                    {user.role}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm text-muted">Permissions</span>
                                <span className="text-sm font-medium text-foreground">
                                    {user.permissions.includes("*")
                                        ? "All permissions"
                                        : `${user.permissions.length} permissions`}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                        <div className="flex items-center gap-2 text-primary">
                            <Clock size={18} />
                            <h3 className="font-semibold">Profile Information</h3>
                        </div>

                        <p className="mt-2 text-xs leading-5 text-muted">
                            Your profile information is stored in this browser for demo
                            purposes. Changes will appear in the application after the
                            profile is successfully updated.
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile Update Confirmation */}
            <ConfirmModal
                open={confirmOpen}
                onClose={() => {
                    setConfirmOpen(false);
                    setPendingProfile(null);
                }}
                onConfirm={confirmProfileUpdate}
                title="Save profile changes?"
                description="Your name and phone number will be updated across this demo account."
                confirmText="Save Changes"
            />
        </div>
    );
}
