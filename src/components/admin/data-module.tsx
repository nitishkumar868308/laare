
"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import {
    Plus, Search, Pencil, Trash2, X, ChevronLeft, ChevronRight,
    Download, RefreshCw, Database, Filter, Save,
} from "lucide-react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

export type ModuleField = {
    name: string;
    label: string;
    type?: "text" | "email" | "tel" | "number" | "date" | "select";
    placeholder?: string;
    required?: boolean;
    options?: { label: string; value: string }[];
};

export type ModuleConfig = {
    title: string;
    subtitle: string;
    storageKey: string;
    singular: string;
    icon: ComponentType<LucideProps>;
    fields: ModuleField[];
    columns: { key: string; label: string }[];
    searchKeys: string[];
};

type RecordItem = {
    id: string;
    createdAt: string;
    updatedAt: string;
    [key: string]: string;
};

function readRecords(key: string): RecordItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeRecords(key: string, records: RecordItem[]): boolean {
    try {
        localStorage.setItem(key, JSON.stringify(records));
        return true;
    } catch {
        return false;
    }
}

function makeId() {
    return typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function DataModule({ config }: { config: ModuleConfig }) {
    const [records, setRecords] = useState<RecordItem[]>([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<RecordItem | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<RecordItem | null>(null);
    const [statusFilter, setStatusFilter] = useState("all");

    const pageSize = 8;
    const Icon = config.icon;

    useEffect(() => {
        setRecords(readRecords(config.storageKey));
    }, [config.storageKey]);

    const filtered = useMemo(() => {
        return records.filter((record) => {
            const matchesSearch = config.searchKeys.some((key) =>
                String(record[key] ?? "").toLowerCase().includes(search.toLowerCase())
            );
            const status = String(record.status ?? "").toLowerCase();
            const matchesStatus =
                statusFilter === "all" ||
                status === statusFilter.toLowerCase();
            return matchesSearch && matchesStatus;
        });
    }, [records, search, statusFilter, config.searchKeys]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const visibleRecords = filtered.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const initialValues = useMemo(() => {
        const values: Record<string, string> = {};
        config.fields.forEach((field) => {
            values[field.name] = editing?.[field.name] ?? "";
        });
        return values;
    }, [config.fields, editing]);

    const validationSchema = useMemo(() => {
        const shape: Record<string, Yup.StringSchema> = {};
        config.fields.forEach((field) => {
            let validator = Yup.string();
            if (field.required) {
                validator = validator.required(`${field.label} is required`);
            }
            if (field.type === "email") {
                validator = validator.email("Enter a valid email address");
            }
            if (field.type === "number") {
                validator = validator.test(
                    "valid-number",
                    "Enter a valid number",
                    (value) => !value || (Number.isFinite(Number(value)) && Number(value) >= 0)
                );
            }
            shape[field.name] = validator;
        });
        return Yup.object().shape(shape);
    }, [config.fields]);

    const openAdd = () => {
        setEditing(null);
        setModalOpen(true);
    };

    const openEdit = (record: RecordItem) => {
        setEditing(record);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);
    };

    const saveRecord = (values: Record<string, string>) => {
        const now = new Date().toISOString();
        let updated: RecordItem[];

        if (editing) {
            updated = records.map((record) =>
                record.id === editing.id
                    ? { ...record, ...values, updatedAt: now }
                    : record
            );
        } else {
            updated = [
                {
                    ...values,
                    id: makeId(),
                    createdAt: now,
                    updatedAt: now,
                },
                ...records,
            ];
        }

        if (!writeRecords(config.storageKey, updated)) {
            toast.error("Unable to save. Browser storage may be full.");
            return;
        }

        setRecords(updated);
        closeModal();
        toast.success(editing ? `${config.singular} updated successfully.` : `${config.singular} added successfully.`);
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const updated = records.filter((record) => record.id !== deleteTarget.id);

        if (!writeRecords(config.storageKey, updated)) {
            toast.error("Unable to delete this record.");
            return;
        }

        setRecords(updated);
        setDeleteTarget(null);
        toast.success(`${config.singular} deleted successfully.`);
    };

    const exportCSV = () => {
        if (!filtered.length) {
            toast.error("There are no records to export.");
            return;
        }

        const headers = config.columns.map((column) => column.label);
        const rows = filtered.map((record) =>
            config.columns.map((column) => {
                const value = String(record[column.key] ?? "");
                return `"${value.replace(/"/g, '""')}"`;
            })
        );

        const csv = [headers.map((value) => `"${value}"`).join(","), ...rows.map((row) => row.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `${config.storageKey}.csv`;
        anchor.click();
        URL.revokeObjectURL(url);
        toast.success("CSV export prepared.");
    };

    const statusOptions = Array.from(
        new Set(records.map((record) => String(record.status ?? "").toLowerCase()).filter(Boolean))
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs text-muted">
                        <span>Workspace</span><ChevronRight size={13} />
                        <span className="text-primary">{config.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-primary dark:bg-[#1C3D30]">
                            <Icon size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-heading">{config.title}</h1>
                            <p className="mt-1 text-xs text-muted">{config.subtitle}</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-heading hover:bg-surface">
                        <Download size={15} /> Export CSV
                    </button>
                    <button onClick={() => setRecords(readRecords(config.storageKey))} className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-semibold text-muted hover:bg-surface" title="Refresh records">
                        <RefreshCw size={15} />
                    </button>
                    <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-primary/15 hover:bg-primary-hover">
                        <Plus size={16} /> Add {config.singular}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="text-xs text-muted">Total records</p>
                    <p className="mt-2 text-2xl font-extrabold text-heading">{records.length}</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="text-xs text-muted">Matching records</p>
                    <p className="mt-2 text-2xl font-extrabold text-heading">{filtered.length}</p>
                </div>
                <div className="col-span-2 rounded-2xl border border-border bg-card p-4 lg:col-span-1">
                    <p className="text-xs text-muted">Storage mode</p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-bold text-primary"><Database size={16} /> Local demo storage</p>
                </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="flex flex-col gap-3 md:flex-row">
                    <div className="relative flex-1">
                        <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                            value={search}
                            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                            placeholder={`Search ${config.title.toLowerCase()}...`}
                            className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary"
                        />
                    </div>
                    <div className="relative md:w-52">
                        <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                        <select
                            value={statusFilter}
                            onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}
                            className="h-11 w-full appearance-none rounded-xl border border-border bg-background pl-9 pr-3 text-xs text-foreground outline-none focus:border-primary"
                        >
                            <option value="all">All statuses</option>
                            {statusOptions.map((status) => <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>)}
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left">
                        <thead>
                            <tr className="border-b border-border text-[10px] uppercase tracking-wider text-muted">
                                {config.columns.map((column) => <th key={column.key} className="px-3 py-3 font-bold">{column.label}</th>)}
                                <th className="px-3 py-3 text-right font-bold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visibleRecords.map((record) => (
                                <tr key={record.id} className="border-b border-border/70 transition hover:bg-surface/60 last:border-0">
                                    {config.columns.map((column) => (
                                        <td key={column.key} className="px-3 py-4 text-xs text-foreground">
                                            {column.key === "status" ? (
                                                <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${String(record.status).toLowerCase() === "active" || String(record.status).toLowerCase() === "paid" || String(record.status).toLowerCase() === "completed"
                                                        ? "bg-emerald-500/10 text-emerald-600"
                                                        : String(record.status).toLowerCase() === "inactive" || String(record.status).toLowerCase() === "overdue"
                                                            ? "bg-red-500/10 text-red-500"
                                                            : "bg-amber-500/10 text-amber-600"
                                                    }`}>{record[column.key] || "—"}</span>
                                            ) : (
                                                <span className={column.key === config.columns[0]?.key ? "font-semibold text-heading" : ""}>{record[column.key] || "—"}</span>
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-3 py-3">
                                        <div className="flex justify-end gap-1">
                                            <button onClick={() => openEdit(record)} title="Edit record" className="rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary"><Pencil size={15} /></button>
                                            <button onClick={() => setDeleteTarget(record)} title="Delete record" className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500"><Trash2 size={15} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {visibleRecords.length === 0 && (
                        <div className="flex flex-col items-center py-14 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-soft text-primary dark:bg-[#1C3D30]"><Database size={25} /></div>
                            <h3 className="mt-4 text-sm font-bold text-heading">{search || statusFilter !== "all" ? "No matching records" : `No ${config.title.toLowerCase()} yet`}</h3>
                            <p className="mt-1 max-w-sm text-xs text-muted">{search || statusFilter !== "all" ? "Try changing your search or filter." : `Start by adding your first ${config.singular.toLowerCase()}.`}</p>
                            {!search && statusFilter === "all" && <button onClick={openAdd} className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white"><Plus size={14} className="mr-1 inline" /> Add {config.singular}</button>}
                        </div>
                    )}
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-muted">
                        Showing {filtered.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} records
                    </p>
                    <div className="flex items-center gap-2">
                        <button disabled={currentPage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="rounded-lg border border-border p-2 text-muted disabled:opacity-30"><ChevronLeft size={16} /></button>
                        <span className="px-2 text-xs font-semibold text-heading">Page {currentPage} of {totalPages}</span>
                        <button disabled={currentPage >= totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="rounded-lg border border-border p-2 text-muted disabled:opacity-30"><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>

            <p className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-[11px] leading-5 text-muted">
                Demo mode: records are stored only in this browser. Do not enter real patient information, prescription details, confidential supplier credentials or other sensitive business data. This is not a secure multi-user database.
            </p>

            {modalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-sm">
                    <div className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
                        <div className="flex items-center justify-between border-b border-border px-6 py-5">
                            <div>
                                <h2 className="text-lg font-extrabold text-heading">{editing ? `Edit ${config.singular}` : `Add ${config.singular}`}</h2>
                                <p className="mt-1 text-xs text-muted">Enter the information below.</p>
                            </div>
                            <button onClick={closeModal} className="rounded-xl p-2 text-muted hover:bg-surface" aria-label="Close modal"><X size={19} /></button>
                        </div>
                        <Formik
                            key={editing?.id ?? "new"}
                            initialValues={initialValues}
                            validationSchema={validationSchema}
                            onSubmit={saveRecord}
                            enableReinitialize
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="space-y-5 p-6">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        {config.fields.map((field) => (
                                            <div key={field.name} className="space-y-1.5">
                                                <label className="text-xs font-semibold text-heading">
                                                    {field.label}{field.required && <span className="ml-1 text-red-500">*</span>}
                                                </label>
                                                {field.type === "select" ? (
                                                    <Field as="select" name={field.name} className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary">
                                                        <option value="">Select {field.label}</option>
                                                        {(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                                                    </Field>
                                                ) : (
                                                    <Field
                                                        name={field.name}
                                                        type={field.type ?? "text"}
                                                        min={field.type === "number" ? "0" : undefined}
                                                        placeholder={field.placeholder ?? `Enter ${field.label.toLowerCase()}`}
                                                        className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted/70 focus:border-primary"
                                                    />
                                                )}
                                                {touched[field.name] && errors[field.name] && (
                                                    <p className="text-[11px] text-red-500">{String(errors[field.name])}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                                        <button type="button" onClick={closeModal} className="rounded-xl border border-border px-5 py-3 text-xs font-semibold text-muted hover:bg-surface">Cancel</button>
                                        <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs font-bold text-white hover:bg-primary-hover disabled:opacity-60">
                                            <Save size={15} /> {editing ? "Save Changes" : `Add ${config.singular}`}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500"><Trash2 size={22} /></div>
                        <h2 className="mt-4 text-lg font-extrabold text-heading">Delete {config.singular}?</h2>
                        <p className="mt-2 text-sm leading-6 text-muted">Are you sure you want to delete this record? This action cannot be undone.</p>
                        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button onClick={() => setDeleteTarget(null)} className="rounded-xl border border-border px-5 py-3 text-xs font-semibold text-muted hover:bg-surface">Cancel</button>
                            <button onClick={confirmDelete} className="rounded-xl bg-red-600 px-5 py-3 text-xs font-bold text-white hover:bg-red-700">Yes, Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
