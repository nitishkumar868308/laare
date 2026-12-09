
"use client";

import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

import {
    Settings,
    Store,
    Globe,
    Receipt,
    Package,
    Bell,
    CreditCard,
    Save,
    RotateCcw,
    ShieldCheck,
    Info,
    CheckCircle2,
} from "lucide-react";

import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import ConfirmModal from "@/components/ui/confirm-modal";

import {
    CRMSettings,
    DEFAULT_CRM_SETTINGS,
    getCRMSettings,
    saveCRMSettings,
    resetCRMSettings,
} from "@/lib/storage/crm-settings";

const settingsSchema = Yup.object({
    pharmacyName: Yup.string()
        .trim()
        .required("Pharmacy name is required"),

    legalName: Yup.string().trim(),

    phone: Yup.string()
        .trim()
        .matches(
            /^(?:\+254|254|0)[17]\d{8}$/,
            "Enter a valid Kenyan phone number"
        )
        .nullable()
        .defined(),

    email: Yup.string()
        .trim()
        .email("Enter a valid email address")
        .nullable()
        .defined(),

    address: Yup.string().trim(),
    kraPin: Yup.string().trim(),

    currency: Yup.string().required("Select currency"),
    timezone: Yup.string().required("Select timezone"),
    dateFormat: Yup.string().required("Select date format"),
    language: Yup.string().required("Select language"),

    invoicePrefix: Yup.string()
        .trim()
        .max(10, "Maximum 10 characters")
        .required("Invoice prefix is required"),

    receiptFooter: Yup.string()
        .max(250, "Maximum 250 characters"),

    taxRate: Yup.number()
        .min(0, "Tax rate cannot be negative")
        .max(100, "Tax rate cannot exceed 100")
        .required("Tax rate is required"),

    lowStockThreshold: Yup.number()
        .integer("Enter a whole number")
        .min(1, "Minimum threshold is 1")
        .required("Low stock threshold is required"),

    expiryWarningDays: Yup.number()
        .integer("Enter a whole number")
        .min(1, "Minimum is 1 day")
        .max(365, "Maximum is 365 days")
        .required("Expiry warning period is required"),
});

type SectionProps = {
    title: string;
    description: string;
    icon: React.ElementType;
    children: React.ReactNode;
};

function SettingsSection({
    title,
    description,
    icon: Icon,
    children,
}: SectionProps) {
    return (
        <section className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-start gap-3 border-b border-border p-5 sm:p-6">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <Icon size={21} />
                </div>

                <div>
                    <h2 className="font-semibold text-foreground">{title}</h2>
                    <p className="mt-1 text-sm text-muted">{description}</p>
                </div>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                {children}
            </div>
        </section>
    );
}

type FieldProps = {
    label: string;
    name: keyof CRMSettings;
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (event: React.FocusEvent<HTMLInputElement>) => void;
    error?: string;
    touched?: boolean;
    placeholder?: string;
    type?: string;
};

function SettingsField({
    label,
    name,
    value,
    onChange,
    onBlur,
    error,
    touched,
    placeholder,
    type = "text",
}: FieldProps) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={placeholder}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary"
            />

            {touched && error && (
                <p className="mt-1 text-xs text-red-500">{error}</p>
            )}
        </div>
    );
}

type SelectProps = {
    label: string;
    name: keyof CRMSettings;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { label: string; value: string }[];
};

function SettingsSelect({
    label,
    name,
    value,
    onChange,
    options,
}: SelectProps) {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
                {label}
            </label>

            <select
                name={name}
                value={value}
                onChange={onChange}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

type ToggleProps = {
    title: string;
    description: string;
    name: keyof CRMSettings;
    checked: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

function SettingsToggle({
    title,
    description,
    name,
    checked,
    onChange,
}: ToggleProps) {
    return (
        <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-border bg-background p-4 transition hover:border-primary/50">
            <div>
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
            </div>

            <input
                type="checkbox"
                name={name}
                checked={checked}
                onChange={onChange}
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#176B50]"
            />
        </label>
    );
}

export default function CRMSettingsPage() {
    const [initialSettings, setInitialSettings] =
        useState<CRMSettings>(DEFAULT_CRM_SETTINGS);

    const [confirmReset, setConfirmReset] = useState(false);

    useEffect(() => {
        setInitialSettings(getCRMSettings());
    }, []);

    function handleSave(values: CRMSettings) {
        const success = saveCRMSettings(values);

        if (!success) {
            toast.error("Unable to save CRM settings.");
            return;
        }

        setInitialSettings(values);
        toast.success("CRM settings saved successfully.");
    }

    function handleReset() {
        const success = resetCRMSettings();

        if (!success) {
            toast.error("Unable to reset settings.");
            return;
        }

        setInitialSettings(getCRMSettings());
        setConfirmReset(false);

        toast.success("Settings restored to default values.");
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <Settings size={16} />
                        Administration
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                        CRM Settings
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Configure your pharmacy, invoices, inventory and system preferences.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        leftIcon={<RotateCcw size={16} />}
                        onClick={() => setConfirmReset(true)}
                    >
                        Reset Defaults
                    </Button>
                </div>
            </div>

            {/* Demo Information */}
            <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <Info size={19} className="mt-0.5 shrink-0 text-primary" />

                <div>
                    <p className="text-sm font-semibold text-foreground">
                        Configuration Mode
                    </p>

                    <p className="mt-1 text-sm leading-6 text-muted">
                        These settings are currently stored in this browser using localStorage.
                        They do not yet change actual invoices, tax calculations, payment
                        processing or external integrations.
                    </p>
                </div>
            </div>

            <Formik
                enableReinitialize
                initialValues={initialSettings}
                validationSchema={settingsSchema}
                onSubmit={handleSave}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    isSubmitting,
                }) => (
                    <Form className="space-y-6">
                        {/* Pharmacy Profile */}
                        <SettingsSection
                            title="Pharmacy Profile"
                            description="Basic business information and contact details."
                            icon={Store}
                        >
                            <SettingsField
                                label="Pharmacy Name *"
                                name="pharmacyName"
                                value={values.pharmacyName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.pharmacyName}
                                touched={touched.pharmacyName}
                                placeholder="LAARE Pharmacy"
                            />

                            <SettingsField
                                label="Legal Business Name"
                                name="legalName"
                                value={values.legalName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Registered business name"
                            />

                            <SettingsField
                                label="Phone Number"
                                name="phone"
                                value={values.phone}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.phone}
                                touched={touched.phone}
                                placeholder="+2547XXXXXXXX"
                            />

                            <SettingsField
                                label="Business Email"
                                name="email"
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.email}
                                touched={touched.email}
                                placeholder="info@example.com"
                                type="email"
                            />

                            <SettingsField
                                label="Business Address"
                                name="address"
                                value={values.address}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter pharmacy address"
                            />

                            <SettingsField
                                label="KRA PIN"
                                name="kraPin"
                                value={values.kraPin}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter registered KRA PIN"
                            />
                        </SettingsSection>

                        {/* Regional Settings */}
                        <SettingsSection
                            title="Regional Settings"
                            description="Currency, timezone, date and language preferences."
                            icon={Globe}
                        >
                            <SettingsSelect
                                label="Currency"
                                name="currency"
                                value={values.currency}
                                onChange={handleChange}
                                options={[
                                    { label: "KES - Kenyan Shilling", value: "KES" },
                                    { label: "USD - US Dollar", value: "USD" },
                                    { label: "INR - Indian Rupee", value: "INR" },
                                    { label: "EUR - Euro", value: "EUR" },
                                    { label: "GBP - British Pound", value: "GBP" },
                                ]}
                            />

                            <SettingsSelect
                                label="Timezone"
                                name="timezone"
                                value={values.timezone}
                                onChange={handleChange}
                                options={[
                                    { label: "Africa/Nairobi", value: "Africa/Nairobi" },
                                    { label: "Africa/Kampala", value: "Africa/Kampala" },
                                    { label: "Africa/Dar_es_Salaam", value: "Africa/Dar_es_Salaam" },
                                    { label: "Asia/Kolkata", value: "Asia/Kolkata" },
                                    { label: "UTC", value: "UTC" },
                                ]}
                            />

                            <SettingsSelect
                                label="Date Format"
                                name="dateFormat"
                                value={values.dateFormat}
                                onChange={handleChange}
                                options={[
                                    { label: "DD/MM/YYYY", value: "DD/MM/YYYY" },
                                    { label: "MM/DD/YYYY", value: "MM/DD/YYYY" },
                                    { label: "YYYY-MM-DD", value: "YYYY-MM-DD" },
                                ]}
                            />

                            <SettingsSelect
                                label="Language"
                                name="language"
                                value={values.language}
                                onChange={handleChange}
                                options={[
                                    { label: "English", value: "English" },
                                    { label: "Swahili", value: "Swahili" },
                                ]}
                            />
                        </SettingsSection>

                        {/* Invoice and Tax */}
                        <SettingsSection
                            title="Invoice & Tax Settings"
                            description="Configure invoice numbering, receipts and tax preferences."
                            icon={Receipt}
                        >
                            <SettingsField
                                label="Invoice Prefix"
                                name="invoicePrefix"
                                value={values.invoicePrefix}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.invoicePrefix}
                                touched={touched.invoicePrefix}
                                placeholder="LAA"
                            />

                            <SettingsField
                                label="Tax Rate (%)"
                                name="taxRate"
                                value={values.taxRate}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.taxRate}
                                touched={touched.taxRate}
                                type="number"
                            />

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Receipt Footer Message
                                </label>

                                <textarea
                                    name="receiptFooter"
                                    value={values.receiptFooter}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    rows={3}
                                    maxLength={250}
                                    placeholder="Thank you for choosing LAARE Pharmacy."
                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                />

                                {touched.receiptFooter && errors.receiptFooter && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.receiptFooter}
                                    </p>
                                )}
                            </div>

                            <div className="sm:col-span-2 grid gap-3 md:grid-cols-2">
                                <SettingsToggle
                                    title="Enable Tax"
                                    description="Enable tax configuration for future invoice calculations."
                                    name="taxEnabled"
                                    checked={values.taxEnabled}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Show Tax on Invoice"
                                    description="Display the tax line on future invoice layouts."
                                    name="showTaxOnInvoice"
                                    checked={values.showTaxOnInvoice}
                                    onChange={handleChange}
                                />
                            </div>

                            {values.taxEnabled && (
                                <div className="sm:col-span-2 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                                    <p className="text-sm font-medium text-foreground">
                                        Tax configuration notice
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-muted">
                                        The tax rate is only a saved configuration at this stage.
                                        Verify applicable Kenyan tax rules with your accountant
                                        before using it for actual transactions.
                                    </p>
                                </div>
                            )}
                        </SettingsSection>

                        {/* Inventory Alerts */}
                        <SettingsSection
                            title="Inventory & Expiry Alerts"
                            description="Configure stock thresholds and medicine expiry warning preferences."
                            icon={Package}
                        >
                            <SettingsField
                                label="Low Stock Threshold"
                                name="lowStockThreshold"
                                value={values.lowStockThreshold}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.lowStockThreshold}
                                touched={touched.lowStockThreshold}
                                type="number"
                                placeholder="10"
                            />

                            <SettingsField
                                label="Expiry Warning Days"
                                name="expiryWarningDays"
                                value={values.expiryWarningDays}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.expiryWarningDays}
                                touched={touched.expiryWarningDays}
                                type="number"
                                placeholder="90"
                            />

                            <div className="sm:col-span-2 grid gap-3 md:grid-cols-2">
                                <SettingsToggle
                                    title="Out of Stock Alerts"
                                    description="Alert when a medicine has no remaining stock."
                                    name="outOfStockAlerts"
                                    checked={values.outOfStockAlerts}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Low Stock Alerts"
                                    description="Alert when stock reaches the configured threshold."
                                    name="lowStockAlerts"
                                    checked={values.lowStockAlerts}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Expiry Alerts"
                                    description="Warn about batches approaching their expiry date."
                                    name="expiryAlerts"
                                    checked={values.expiryAlerts}
                                    onChange={handleChange}
                                />
                            </div>
                        </SettingsSection>

                        {/* Notification Preferences */}
                        <SettingsSection
                            title="Notification Preferences"
                            description="Choose which categories of system notifications should be enabled."
                            icon={Bell}
                        >
                            <div className="sm:col-span-2 grid gap-3 md:grid-cols-2">
                                <SettingsToggle
                                    title="Email Notifications"
                                    description="Preference for future email notifications. Email delivery is not connected yet."
                                    name="emailNotifications"
                                    checked={values.emailNotifications}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Browser Notifications"
                                    description="Preference for future browser notifications. Browser permission and delivery are not connected yet."
                                    name="browserNotifications"
                                    checked={values.browserNotifications}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Sales Notifications"
                                    description="Receive alerts for sales-related events."
                                    name="salesNotifications"
                                    checked={values.salesNotifications}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Purchase Notifications"
                                    description="Receive alerts for purchase-related events."
                                    name="purchaseNotifications"
                                    checked={values.purchaseNotifications}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Staff Notifications"
                                    description="Receive alerts for staff-related events."
                                    name="staffNotifications"
                                    checked={values.staffNotifications}
                                    onChange={handleChange}
                                />
                            </div>
                        </SettingsSection>

                        {/* Payment Methods */}
                        <SettingsSection
                            title="Payment Methods"
                            description="Select the payment methods that your pharmacy plans to accept."
                            icon={CreditCard}
                        >
                            <div className="sm:col-span-2 grid gap-3 md:grid-cols-2">
                                <SettingsToggle
                                    title="Cash"
                                    description="Cash payments at the pharmacy counter."
                                    name="cashEnabled"
                                    checked={values.cashEnabled}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="M-Pesa"
                                    description="Mobile money payment preference. No live M-Pesa integration yet."
                                    name="mpesaEnabled"
                                    checked={values.mpesaEnabled}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Card Payments"
                                    description="Debit and credit card payment preference."
                                    name="cardEnabled"
                                    checked={values.cardEnabled}
                                    onChange={handleChange}
                                />

                                <SettingsToggle
                                    title="Bank Transfer"
                                    description="Bank transfer payment preference."
                                    name="bankTransferEnabled"
                                    checked={values.bankTransferEnabled}
                                    onChange={handleChange}
                                />
                            </div>
                        </SettingsSection>

                        {/* Save Footer */}
                        <div className="sticky bottom-4 z-10 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center">
                            <div className="flex items-center gap-2 text-sm text-muted">
                                <ShieldCheck size={18} className="text-primary" />
                                Settings are saved locally in this browser.
                            </div>

                            <div className="flex flex-wrap justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.location.reload()}
                                >
                                    Discard Changes
                                </Button>

                                <Button
                                    type="submit"
                                    loading={isSubmitting}
                                    leftIcon={<Save size={16} />}
                                >
                                    Save All Settings
                                </Button>
                            </div>
                        </div>
                    </Form>
                )}
            </Formik>

            {/* Current Configuration Preview */}
            <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-2">
                    <CheckCircle2 size={19} className="text-primary" />
                    <h2 className="font-semibold text-foreground">
                        Current Configuration
                    </h2>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        ["Currency", initialSettings.currency],
                        ["Timezone", initialSettings.timezone],
                        ["Invoice Prefix", initialSettings.invoicePrefix],
                        ["Low Stock", `${initialSettings.lowStockThreshold} units`],
                    ].map(([label, value]) => (
                        <div key={label} className="rounded-xl bg-background p-4">
                            <p className="text-xs text-muted">{label}</p>
                            <p className="mt-1 break-words text-sm font-semibold text-foreground">
                                {value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reset Confirmation */}
            <ConfirmModal
                open={confirmReset}
                onClose={() => setConfirmReset(false)}
                onConfirm={handleReset}
                title="Restore default settings?"
                description="All current CRM settings will be replaced with the default LAARE Pharmacy configuration."
                confirmText="Restore Defaults"
                variant="danger"
            />
        </div>
    );
}
