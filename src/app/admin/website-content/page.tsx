
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
    Image,
    BriefcaseBusiness,
    MessageSquareText,
    Contact,
    Plus,
    Pencil,
    Trash2,
    Search,
    Eye,
    EyeOff,
    ExternalLink,
    Save,
    LayoutDashboard,
} from "lucide-react";
import toast from "react-hot-toast";

import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import Modal from "@/components/ui/modal";
import ConfirmModal from "@/components/ui/confirm-modal";

import {
    ContentSection,
    WebsiteContentItem,
    WebsiteContactSettings,
    getWebsiteContent,
    saveWebsiteContent,
    createWebsiteContentItem,
    getWebsiteContact,
    saveWebsiteContact,
} from "@/lib/storage/website-content";

type Tab = ContentSection | "contact";

type FormValues = {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    icon: string;
    question: string;
    answer: string;
    category: string;
    status: "active" | "inactive";
};

const emptyValues: FormValues = {
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    icon: "",
    question: "",
    answer: "",
    category: "General",
    status: "active",
};

const contentSchema = Yup.object({
    title: Yup.string().when("$section", {
        is: (section: string) => section !== "faqs",
        then: (schema) =>
            schema.trim().min(3, "Enter at least 3 characters").required("Title is required"),
        otherwise: (schema) => schema,
    }),
    description: Yup.string().when("$section", {
        is: "banners",
        then: (schema) => schema.trim().required("Description is required"),
        otherwise: (schema) => schema,
    }),
    question: Yup.string().when("$section", {
        is: "faqs",
        then: (schema) => schema.trim().min(5).required("Question is required"),
        otherwise: (schema) => schema,
    }),
    answer: Yup.string().when("$section", {
        is: "faqs",
        then: (schema) => schema.trim().min(5).required("Answer is required"),
        otherwise: (schema) => schema,
    }),
    category: Yup.string().required("Category is required"),
});

const contactSchema = Yup.object({
    pharmacyName: Yup.string().trim().required("Pharmacy name is required"),
    phone: Yup.string().trim(),
    email: Yup.string().trim().email("Enter a valid email address").nullable(),
    address: Yup.string().trim(),
    openingHours: Yup.string().trim(),
    facebook: Yup.string().trim(),
    instagram: Yup.string().trim(),
    whatsapp: Yup.string().trim(),
});

const tabs: { id: Tab; label: string; icon: typeof Image }[] = [
    { id: "banners", label: "Homepage Banners", icon: Image },
    { id: "services", label: "Services", icon: BriefcaseBusiness },
    { id: "faqs", label: "FAQs", icon: MessageSquareText },
    { id: "contact", label: "Contact Details", icon: Contact },
];

export default function WebsiteContentPage() {
    const [activeTab, setActiveTab] = useState<Tab>("banners");

    const [banners, setBanners] = useState<WebsiteContentItem[]>([]);
    const [services, setServices] = useState<WebsiteContentItem[]>([]);
    const [faqs, setFaqs] = useState<WebsiteContentItem[]>([]);
    const [contact, setContact] = useState<WebsiteContactSettings>(
        getWebsiteContact()
    );

    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<WebsiteContentItem | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

    const loadAll = useCallback(() => {
        setBanners(getWebsiteContent("banners"));
        setServices(getWebsiteContent("services"));
        setFaqs(getWebsiteContent("faqs"));
        setContact(getWebsiteContact());
    }, []);

    useEffect(() => {
        loadAll();

        window.addEventListener("laare:website-content-updated", loadAll);

        return () => {
            window.removeEventListener("laare:website-content-updated", loadAll);
        };
    }, [loadAll]);

    const currentItems =
        activeTab === "banners"
            ? banners
            : activeTab === "services"
                ? services
                : activeTab === "faqs"
                    ? faqs
                    : [];

    const currentSection: ContentSection | null =
        activeTab === "contact" ? null : activeTab;

    const filteredItems = useMemo(() => {
        const term = search.toLowerCase().trim();

        if (!term) return currentItems;

        return currentItems.filter((item) =>
            [
                item.title,
                item.description,
                item.question,
                item.answer,
                item.category,
            ]
                .join(" ")
                .toLowerCase()
                .includes(term)
        );
    }, [currentItems, search]);

    function updateSection(
        section: ContentSection,
        items: WebsiteContentItem[]
    ) {
        const success = saveWebsiteContent(section, items);

        if (!success) {
            toast.error("Unable to save website content.");
            return false;
        }

        if (section === "banners") setBanners(items);
        if (section === "services") setServices(items);
        if (section === "faqs") setFaqs(items);

        return true;
    }

    function openCreateModal() {
        setEditing(null);
        setModalOpen(true);
    }

    function openEditModal(item: WebsiteContentItem) {
        setEditing(item);
        setModalOpen(true);
    }

    function handleContentSubmit(values: FormValues) {
        if (!currentSection) return;

        const normalizedValues = {
            ...values,
            title: values.title.trim(),
            description: values.description.trim(),
            buttonText: values.buttonText.trim(),
            buttonLink: values.buttonLink.trim(),
            icon: values.icon.trim(),
            question: values.question.trim(),
            answer: values.answer.trim(),
            category: values.category.trim(),
        };

        let updatedItems: WebsiteContentItem[];

        if (editing) {
            updatedItems = currentItems.map((item) =>
                item.id === editing.id
                    ? { ...item, ...normalizedValues }
                    : item
            );
        } else {
            const newItem = createWebsiteContentItem(normalizedValues);
            updatedItems = [newItem, ...currentItems];
        }

        if (!updateSection(currentSection, updatedItems)) return;

        setModalOpen(false);
        setEditing(null);
        toast.success(editing ? "Content updated successfully." : "Content created successfully.");
    }

    function handleDelete() {
        if (!deleteTarget || !currentSection) return;

        const updatedItems = currentItems.filter(
            (item) => item.id !== deleteTarget
        );

        if (!updateSection(currentSection, updatedItems)) return;

        setDeleteTarget(null);
        toast.success("Content deleted successfully.");
    }

    function toggleStatus(item: WebsiteContentItem) {
        if (!currentSection) return;

        const updatedItems = currentItems.map((record) =>
            record.id === item.id
                ? {
                    ...record,
                    status: record.status === "active" ? "inactive" as const : "active" as const,
                }
                : record
        );

        if (!updateSection(currentSection, updatedItems)) return;

        toast.success(
            item.status === "active" ? "Content hidden from website." : "Content published."
        );
    }

    function handleContactSave(values: WebsiteContactSettings) {
        if (!saveWebsiteContact(values)) {
            toast.error("Unable to save contact details.");
            return;
        }

        setContact(values);
        toast.success("Contact details saved successfully.");
    }

    const activeCount = currentItems.filter(
        (item) => item.status === "active"
    ).length;

    const tabStats = [
        { label: "Total Banners", value: banners.length },
        { label: "Total Services", value: services.length },
        { label: "Total FAQs", value: faqs.length },
        {
            label: "Published Content",
            value: [...banners, ...services, ...faqs].filter(
                (item) => item.status === "active"
            ).length,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2 text-sm text-muted">
                        <LayoutDashboard size={16} />
                        Website Management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                        Website Content
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage the content displayed on your pharmacy website.
                    </p>
                </div>

                {activeTab !== "contact" && (
                    <Button leftIcon={<Plus size={16} />} onClick={openCreateModal}>
                        Add {activeTab === "banners" ? "Banner" : activeTab === "services" ? "Service" : "FAQ"}
                    </Button>
                )}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {tabStats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-border bg-surface p-5"
                    >
                        <p className="text-sm text-muted">{stat.label}</p>
                        <p className="mt-2 text-2xl font-bold text-foreground">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto rounded-2xl border border-border bg-surface p-2">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const selected = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setSearch("");
                            }}
                            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${selected
                                    ? "bg-primary text-white"
                                    : "text-muted hover:bg-background hover:text-foreground"
                                }`}
                        >
                            <Icon size={17} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content List */}
            {activeTab !== "contact" ? (
                <>
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-semibold text-foreground">
                                {tabs.find((tab) => tab.id === activeTab)?.label}
                            </h2>
                            <p className="mt-1 text-sm text-muted">
                                {currentItems.length} total records · {activeCount} published
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search content..."
                                className="w-full rounded-xl border border-border bg-surface py-3 pl-10 pr-3 text-sm text-foreground outline-none focus:border-primary"
                            />
                        </div>
                    </div>

                    {filteredItems.length ? (
                        <div className="grid gap-4 xl:grid-cols-2">
                            {filteredItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-2xl border border-border bg-surface p-5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge
                                                    variant={
                                                        item.status === "active" ? "success" : "neutral"
                                                    }
                                                >
                                                    {item.status === "active" ? "Published" : "Hidden"}
                                                </Badge>

                                                <Badge variant="info">{item.category}</Badge>
                                            </div>

                                            <h3 className="mt-3 font-semibold text-foreground">
                                                {activeTab === "faqs" ? item.question : item.title}
                                            </h3>
                                        </div>

                                        {activeTab === "services" && item.icon && (
                                            <div className="rounded-xl bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
                                                {item.icon}
                                            </div>
                                        )}
                                    </div>

                                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                                        {activeTab === "faqs" ? item.answer : item.description}
                                    </p>

                                    {activeTab === "banners" && (
                                        <div className="mt-4 rounded-xl bg-background p-3">
                                            <p className="text-xs text-muted">Call to action</p>
                                            <p className="mt-1 text-sm font-medium text-foreground">
                                                {item.buttonText || "No button text"}
                                            </p>
                                            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                                                <ExternalLink size={12} />
                                                {item.buttonLink || "No destination"}
                                            </p>
                                        </div>
                                    )}

                                    <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-border pt-4">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            leftIcon={
                                                item.status === "active" ? (
                                                    <EyeOff size={14} />
                                                ) : (
                                                    <Eye size={14} />
                                                )
                                            }
                                            onClick={() => toggleStatus(item)}
                                        >
                                            {item.status === "active" ? "Hide" : "Publish"}
                                        </Button>

                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                leftIcon={<Pencil size={14} />}
                                                onClick={() => openEditModal(item)}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="danger"
                                                leftIcon={<Trash2 size={14} />}
                                                onClick={() => setDeleteTarget(item.id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
                            <MessageSquareText
                                size={36}
                                className="mx-auto text-muted"
                            />
                            <h3 className="mt-4 font-semibold text-foreground">
                                No content found
                            </h3>
                            <p className="mt-2 text-sm text-muted">
                                Add new content or change your search.
                            </p>
                        </div>
                    )}
                </>
            ) : (
                /* Contact Details */
                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-foreground">
                            Pharmacy Contact Information
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            Update the contact information shown on the public website.
                        </p>
                    </div>

                    <Formik
                        enableReinitialize
                        initialValues={contact}
                        validationSchema={contactSchema}
                        onSubmit={handleContactSave}
                    >
                        {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            isSubmitting,
                        }) => (
                            <Form className="space-y-5">
                                <div className="grid gap-5 md:grid-cols-2">
                                    {(
                                        [
                                            ["pharmacyName", "Pharmacy Name"],
                                            ["phone", "Phone Number"],
                                            ["email", "Email Address"],
                                            ["address", "Physical Address"],
                                            ["openingHours", "Opening Hours"],
                                            ["whatsapp", "WhatsApp Number"],
                                            ["facebook", "Facebook URL"],
                                            ["instagram", "Instagram URL"],
                                        ] as const
                                    ).map(([name, label]) => (
                                        <div key={name}>
                                            <label className="mb-2 block text-sm font-medium text-foreground">
                                                {label}
                                            </label>

                                            <input
                                                name={name}
                                                value={values[name]}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                placeholder={`Enter ${label.toLowerCase()}`}
                                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />

                                            {touched[name] && errors[name] && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors[name]}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-end border-t border-border pt-5">
                                    <Button
                                        type="submit"
                                        loading={isSubmitting}
                                        leftIcon={<Save size={16} />}
                                    >
                                        Save Contact Details
                                    </Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            )}

            {/* Create / Edit Content Modal */}
            {currentSection && (
                <Modal
                    open={modalOpen}
                    onClose={() => {
                        setModalOpen(false);
                        setEditing(null);
                    }}
                    title={
                        editing
                            ? `Edit ${activeTab === "banners" ? "Banner" : activeTab === "services" ? "Service" : "FAQ"}`
                            : `Add ${activeTab === "banners" ? "Banner" : activeTab === "services" ? "Service" : "FAQ"}`
                    }
                    size="lg"
                >
                    <Formik
                        enableReinitialize
                        initialValues={
                            editing
                                ? {
                                    title: editing.title,
                                    description: editing.description,
                                    buttonText: editing.buttonText,
                                    buttonLink: editing.buttonLink,
                                    icon: editing.icon,
                                    question: editing.question,
                                    answer: editing.answer,
                                    category: editing.category,
                                    status: editing.status,
                                }
                                : emptyValues
                        }
                        validationSchema={contentSchema}
                        validationContext={{ section: currentSection }}
                        onSubmit={handleContentSubmit}
                    >
                        {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            isSubmitting,
                        }) => {
                            const field = (
                                name: keyof FormValues,
                                label: string,
                                placeholder: string,
                                multiline = false
                            ) => (
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        {label}
                                    </label>

                                    {multiline ? (
                                        <textarea
                                            name={name}
                                            value={values[name]}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            rows={3}
                                            placeholder={placeholder}
                                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                        />
                                    ) : (
                                        <input
                                            name={name}
                                            value={values[name]}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder={placeholder}
                                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                        />
                                    )}

                                    {touched[name] && errors[name] && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors[name]}
                                        </p>
                                    )}
                                </div>
                            );

                            return (
                                <Form className="space-y-4">
                                    {currentSection === "faqs" ? (
                                        <>
                                            {field("question", "Question *", "Enter FAQ question")}
                                            {field("answer", "Answer *", "Enter FAQ answer", true)}
                                            {field("category", "Category *", "e.g. Orders, Payments, General")}
                                        </>
                                    ) : (
                                        <>
                                            {field("title", "Title *", "Enter content title")}
                                            {field(
                                                "description",
                                                "Description",
                                                "Enter content description",
                                                true
                                            )}

                                            {currentSection === "banners" && (
                                                <div className="grid gap-4 sm:grid-cols-2">
                                                    {field("buttonText", "Button Text", "Explore Products")}
                                                    {field("buttonLink", "Button Link", "/products")}
                                                </div>
                                            )}

                                            {currentSection === "services" && (
                                                field("icon", "Lucide Icon Name", "e.g. Pill, HeartPulse")
                                            )}

                                            {field("category", "Category *", "Enter category")}
                                        </>
                                    )}

                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-foreground">
                                            Publishing Status
                                        </label>

                                        <select
                                            name="status"
                                            value={values.status}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                                        >
                                            <option value="active">Published</option>
                                            <option value="inactive">Hidden</option>
                                        </select>
                                    </div>

                                    <div className="flex justify-end gap-3 border-t border-border pt-4">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setModalOpen(false);
                                                setEditing(null);
                                            }}
                                        >
                                            Cancel
                                        </Button>

                                        <Button type="submit" loading={isSubmitting}>
                                            {editing ? "Save Changes" : "Create Content"}
                                        </Button>
                                    </div>
                                </Form>
                            );
                        }}
                    </Formik>
                </Modal>
            )}

            <ConfirmModal
                open={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleDelete}
                title="Delete this content?"
                description="This content will be permanently removed from local storage."
                confirmText="Delete Content"
                variant="danger"
            />
        </div>
    );
}
