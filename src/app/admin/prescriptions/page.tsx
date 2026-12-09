
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Search, Plus, Eye, Pencil, Trash2, X, FileText, Clock,
    CheckCircle2, AlertCircle, RefreshCw, Filter, CalendarDays,
    UserRound, Phone, Stethoscope, ClipboardList, ChevronLeft,
    ChevronRight, ShieldAlert,
} from "lucide-react";

const STORAGE_KEY = "laare_crm_prescriptions_v1";

type PrescriptionStatus =
    | "pending"
    | "under_review"
    | "approved"
    | "dispensed"
    | "rejected";

interface PrescriptionRecord {
    id: string;
    reference: string;
    patientName: string;
    patientPhone: string;
    doctorName: string;
    medicine: string;
    prescriptionDate: string;
    notes: string;
    status: PrescriptionStatus;
    createdAt: string;
    updatedAt: string;
}

const statusOptions: { value: PrescriptionStatus; label: string }[] = [
    { value: "pending", label: "Pending" },
    { value: "under_review", label: "Under Review" },
    { value: "approved", label: "Approved" },
    { value: "dispensed", label: "Dispensed" },
    { value: "rejected", label: "Rejected" },
];

const statusStyle: Record<PrescriptionStatus, string> = {
    pending: "bg-amber-500/10 text-amber-600",
    under_review: "bg-blue-500/10 text-blue-600",
    approved: "bg-emerald-500/10 text-emerald-600",
    dispensed: "bg-primary/10 text-primary",
    rejected: "bg-red-500/10 text-red-600",
};

const schema = Yup.object({
    patientName: Yup.string().trim().min(2).max(100).required("Patient name is required"),
    patientPhone: Yup.string()
        .trim()
        .matches(/^(?:\+254|254|0)?[17]\d{8}$/, "Enter a valid Kenyan phone number")
        .required("Phone number is required"),
    doctorName: Yup.string().trim().min(2).max(100).required("Doctor name is required"),
    medicine: Yup.string().trim().min(2).max(300).required("Medicine details are required"),
    prescriptionDate: Yup.string().required("Prescription date is required"),
    notes: Yup.string().max(1000, "Maximum 1000 characters"),
    status: Yup.string()
        .oneOf(["pending", "under_review", "approved", "dispensed", "rejected"])
        .required(),
});

type FormValues = Omit<PrescriptionRecord, "id" | "reference" | "createdAt" | "updatedAt">;

const emptyValues: FormValues = {
    patientName: "",
    patientPhone: "",
    doctorName: "",
    medicine: "",
    prescriptionDate: new Date().toISOString().slice(0, 10),
    notes: "",
    status: "pending",
};

const makeId = () =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `rx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function readRecords(): PrescriptionRecord[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function Modal({
    title,
    children,
    onClose,
    width = "max-w-2xl",
}: {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
    width?: string;
}) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className={`max-h-[92vh] w-full ${width} overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl`}>
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-4">
                    <h2 className="text-lg font-bold text-foreground">{title}</h2>
                    <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-muted hover:bg-background">
                        <X size={19} />
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

function StatusBadge({ status }: { status: PrescriptionStatus }) {
    const label = statusOptions.find((item) => item.value === status)?.label ?? status;
    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[status]}`}>
            {label}
        </span>
    );
}

export default function PrescriptionsPage() {
    const [records, setRecords] = useState<PrescriptionRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [page, setPage] = useState(1);
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<PrescriptionRecord | null>(null);
    const [viewing, setViewing] = useState<PrescriptionRecord | null>(null);
    const [deleting, setDeleting] = useState<PrescriptionRecord | null>(null);
    const [saving, setSaving] = useState(false);

    const loadRecords = useCallback(() => {
        setLoading(true);
        setRecords(readRecords());
        setLoading(false);
    }, []);

    useEffect(() => {
        loadRecords();
    }, [loadRecords]);

    const persist = (next: PrescriptionRecord[]) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            setRecords(next);
            return true;
        } catch {
            toast.error("Unable to save prescription record.");
            return false;
        }
    };

    const filtered = useMemo(() => {
        return records.filter((record) => {
            const term = search.toLowerCase();
            const matchesSearch =
                record.reference.toLowerCase().includes(term) ||
                record.patientName.toLowerCase().includes(term) ||
                record.patientPhone.toLowerCase().includes(term) ||
                record.doctorName.toLowerCase().includes(term) ||
                record.medicine.toLowerCase().includes(term);
            return matchesSearch && (filter === "all" || record.status === filter);
        });
    }, [records, search, filter]);

    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const visibleRecords = filtered.slice((page - 1) * pageSize, page * pageSize);

    const counts = useMemo(() => ({
        total: records.length,
        pending: records.filter((item) => item.status === "pending").length,
        review: records.filter((item) => item.status === "under_review").length,
        dispensed: records.filter((item) => item.status === "dispensed").length,
    }), [records]);

    const openCreate = () => {
        setEditing(null);
        setFormOpen(true);
    };

    const openEdit = (record: PrescriptionRecord) => {
        setEditing(record);
        setFormOpen(true);
    };

    const saveRecord = (values: FormValues) => {
        if (saving) return;
        setSaving(true);

        try {
            const now = new Date().toISOString();

            if (editing) {
                const updated = records.map((record) =>
                    record.id === editing.id
                        ? { ...record, ...values, updatedAt: now }
                        : record,
                );
                if (persist(updated)) {
                    toast.success("Prescription updated.");
                    setFormOpen(false);
                    setEditing(null);
                }
            } else {
                const record: PrescriptionRecord = {
                    id: makeId(),
                    reference: `RX-${Date.now().toString().slice(-8)}`,
                    ...values,
                    createdAt: now,
                    updatedAt: now,
                };
                if (persist([record, ...records])) {
                    toast.success("Prescription record created.");
                    setFormOpen(false);
                }
            }
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = () => {
        if (!deleting) return;
        const next = records.filter((record) => record.id !== deleting.id);
        if (persist(next)) {
            toast.success("Prescription record deleted.");
            setDeleting(null);
        }
    };

    const updateStatus = (record: PrescriptionRecord, status: PrescriptionStatus) => {
        const next = records.map((item) =>
            item.id === record.id
                ? { ...item, status, updatedAt: new Date().toISOString() }
                : item,
        );
        if (persist(next)) {
            toast.success("Prescription status updated.");
            if (viewing?.id === record.id) {
                setViewing({ ...record, status, updatedAt: new Date().toISOString() });
            }
        }
    };

    const Stat = ({
        label, value, icon: Icon, tone,
    }: {
        label: string;
        value: number;
        icon: React.ElementType;
        tone: string;
    }) => (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{label}</p>
                <span className={`rounded-xl p-3 ${tone}`}><Icon size={20} /></span>
            </div>
            <p className="mt-3 text-2xl font-bold text-foreground">{value}</p>
        </div>
    );

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm text-muted">CRM / Prescriptions</p>
                    <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">Prescription Management</h1>
                    <p className="mt-1 text-sm text-muted">Organise prescription workflow and review statuses.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button onClick={loadRecords} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-background">
                        <RefreshCw size={16} /> Refresh
                    </button>
                    <button onClick={openCreate} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover">
                        <Plus size={17} /> Add Prescription
                    </button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Total Records" value={counts.total} icon={FileText} tone="bg-primary/10 text-primary" />
                <Stat label="Pending" value={counts.pending} icon={Clock} tone="bg-amber-500/10 text-amber-600" />
                <Stat label="Under Review" value={counts.review} icon={AlertCircle} tone="bg-blue-500/10 text-blue-600" />
                <Stat label="Dispensed" value={counts.dispensed} icon={CheckCircle2} tone="bg-emerald-500/10 text-emerald-600" />
            </div>

            <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div>
                        <h2 className="font-bold text-foreground">Prescription Records</h2>
                        <p className="mt-1 text-xs text-muted">{filtered.length} matching records</p>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                            <input
                                value={search}
                                onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                                placeholder="Search patient, doctor, medicine..."
                                className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary sm:w-72"
                            />
                        </div>
                        <div className="relative">
                            <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                            <select
                                value={filter}
                                onChange={(event) => { setFilter(event.target.value); setPage(1); }}
                                className="w-full appearance-none rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary sm:w-44"
                            >
                                <option value="all">All statuses</option>
                                {statusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16"><RefreshCw className="animate-spin text-primary" size={28} /></div>
                ) : visibleRecords.length === 0 ? (
                    <div className="px-4 py-16 text-center">
                        <FileText className="mx-auto text-muted" size={38} />
                        <h3 className="mt-3 font-semibold text-foreground">No prescriptions found</h3>
                        <p className="mt-1 text-sm text-muted">Add a record or change your search filters.</p>
                        <button onClick={openCreate} className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">Add Prescription</button>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[950px] text-left text-sm">
                                <thead className="bg-background text-xs uppercase tracking-wide text-muted">
                                    <tr>
                                        <th className="px-5 py-4">Reference</th>
                                        <th className="px-5 py-4">Patient</th>
                                        <th className="px-5 py-4">Doctor</th>
                                        <th className="px-5 py-4">Medicine / Details</th>
                                        <th className="px-5 py-4">Date</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {visibleRecords.map((record) => (
                                        <tr key={record.id} className="hover:bg-background/70">
                                            <td className="px-5 py-4 font-semibold text-primary">{record.reference}</td>
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-foreground">{record.patientName}</p>
                                                <p className="mt-1 text-xs text-muted">{record.patientPhone}</p>
                                            </td>
                                            <td className="px-5 py-4 text-foreground">{record.doctorName}</td>
                                            <td className="max-w-[220px] truncate px-5 py-4 text-muted">{record.medicine}</td>
                                            <td className="px-5 py-4 text-muted">{new Date(record.prescriptionDate).toLocaleDateString("en-KE")}</td>
                                            <td className="px-5 py-4"><StatusBadge status={record.status} /></td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1">
                                                    <button onClick={() => setViewing(record)} aria-label="View prescription" className="rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary"><Eye size={16} /></button>
                                                    <button onClick={() => openEdit(record)} aria-label="Edit prescription" className="rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary"><Pencil size={16} /></button>
                                                    <button onClick={() => setDeleting(record)} aria-label="Delete prescription" className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-500"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-muted">
                                Showing {Math.min((page - 1) * pageSize + 1, filtered.length)}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}
                            </p>
                            <div className="flex items-center gap-2">
                                <button disabled={page <= 1} onClick={() => setPage((v) => Math.max(1, v - 1))} className="rounded-lg border border-border p-2 text-foreground disabled:opacity-40"><ChevronLeft size={17} /></button>
                                <span className="text-sm text-muted">{page} / {totalPages}</span>
                                <button disabled={page >= totalPages} onClick={() => setPage((v) => Math.min(totalPages, v + 1))} className="rounded-lg border border-border p-2 text-foreground disabled:opacity-40"><ChevronRight size={17} /></button>
                            </div>
                        </div>
                    </>
                )}
            </section>

            <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-4 text-xs leading-5 text-amber-700 dark:text-amber-300">
                <ShieldAlert size={17} className="mt-0.5 shrink-0" />
                <p>
                    Prototype only. Do not enter real patient identities, phone numbers, diagnoses, prescription images or other health information here. Browser localStorage is not secure or suitable for actual pharmacy prescription records. Real dispensing must follow applicable professional and regulatory requirements.
                </p>
            </div>

            {formOpen && (
                <Modal title={editing ? "Edit Prescription" : "Add Prescription"} onClose={() => !saving && setFormOpen(false)}>
                    <Formik<FormValues>
                        initialValues={editing ? {
                            patientName: editing.patientName,
                            patientPhone: editing.patientPhone,
                            doctorName: editing.doctorName,
                            medicine: editing.medicine,
                            prescriptionDate: editing.prescriptionDate,
                            notes: editing.notes,
                            status: editing.status,
                        } : emptyValues}
                        validationSchema={schema}
                        onSubmit={saveRecord}
                        enableReinitialize
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {([
                                        ["patientName", "Patient Name", "Enter patient name"],
                                        ["patientPhone", "Patient Phone", "+254 7XX XXX XXX"],
                                        ["doctorName", "Prescribing Doctor", "Doctor's name"],
                                        ["medicine", "Medicine / Prescription Details", "Enter medicine and dosage details"],
                                    ] as const).map(([name, label, placeholder]) => (
                                        <label key={name} className="block">
                                            <span className="mb-1.5 block text-sm font-semibold text-foreground">{label}</span>
                                            <Field
                                                name={name}
                                                placeholder={placeholder}
                                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                                            />
                                            <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500" />
                                        </label>
                                    ))}
                                    <label className="block">
                                        <span className="mb-1.5 block text-sm font-semibold text-foreground">Prescription Date</span>
                                        <Field name="prescriptionDate" type="date" className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary" />
                                        <ErrorMessage name="prescriptionDate" component="p" className="mt-1 text-xs text-red-500" />
                                    </label>
                                    <label className="block">
                                        <span className="mb-1.5 block text-sm font-semibold text-foreground">Workflow Status</span>
                                        <Field as="select" name="status" className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary">
                                            {statusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                                        </Field>
                                    </label>
                                </div>
                                <label className="block">
                                    <span className="mb-1.5 block text-sm font-semibold text-foreground">Internal Notes</span>
                                    <Field as="textarea" name="notes" rows={3} placeholder="Optional notes for this demo record" className="w-full resize-y rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary" />
                                    <ErrorMessage name="notes" component="p" className="mt-1 text-xs text-red-500" />
                                </label>
                                <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                                    <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted">Cancel</button>
                                    <button type="submit" disabled={saving || isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white disabled:opacity-50">
                                        {saving ? <RefreshCw size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                                        {editing ? "Save Changes" : "Create Record"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal>
            )}

            {viewing && (
                <Modal title="Prescription Details" onClose={() => setViewing(null)}>
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-primary">{viewing.reference}</p>
                            <StatusBadge status={viewing.status} />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {[
                                ["Patient", viewing.patientName],
                                ["Phone", viewing.patientPhone],
                                ["Doctor", viewing.doctorName],
                                ["Date", new Date(viewing.prescriptionDate).toLocaleDateString("en-KE")],
                            ].map(([label, value]) => (
                                <div key={label} className="rounded-xl bg-background p-3">
                                    <p className="text-xs text-muted">{label}</p>
                                    <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
                                </div>
                            ))}
                        </div>
                        <div className="rounded-xl border border-border p-4">
                            <p className="text-xs font-semibold uppercase text-muted">Medicine / Prescription Details</p>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{viewing.medicine}</p>
                        </div>
                        {viewing.notes && (
                            <div className="rounded-xl border border-border p-4">
                                <p className="text-xs font-semibold uppercase text-muted">Notes</p>
                                <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{viewing.notes}</p>
                            </div>
                        )}
                        <label className="block">
                            <span className="mb-1.5 block text-sm font-semibold text-foreground">Update Workflow Status</span>
                            <select
                                value={viewing.status}
                                onChange={(event) => updateStatus(viewing, event.target.value as PrescriptionStatus)}
                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground outline-none focus:border-primary"
                            >
                                {statusOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                            </select>
                        </label>
                    </div>
                </Modal>
            )}

            {deleting && (
                <Modal title="Delete Prescription Record" onClose={() => setDeleting(null)} width="max-w-md">
                    <div className="text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500"><Trash2 size={25} /></div>
                        <h3 className="mt-4 font-bold text-foreground">Are you sure?</h3>
                        <p className="mt-2 text-sm text-muted">
                            Delete demo record <strong>{deleting.reference}</strong>? This action cannot be undone.
                        </p>
                    </div>
                    <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <button onClick={() => setDeleting(null)} className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted">Cancel</button>
                        <button onClick={confirmDelete} className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700">Delete Record</button>
                    </div>
                </Modal>
            )}
        </div>
    );
}
