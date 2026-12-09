"use client"
import DataModule from "@/components/admin/data-module";
import { purchasesConfig } from "@/data/admin-modules";

export default function PurchasesPage() {
    return <DataModule config={purchasesConfig} />;
}
