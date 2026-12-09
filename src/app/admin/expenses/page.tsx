"use client"
import DataModule from "@/components/admin/data-module";
import { expensesConfig } from "@/data/admin-modules";

export default function ExpensesPage() {
    return <DataModule config={expensesConfig} />;
}
