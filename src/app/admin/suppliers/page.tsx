"use client"
import DataModule from "@/components/admin/data-module";
import { suppliersConfig } from "@/data/admin-modules";

export default function SuppliersPage() {
    return <DataModule config={suppliersConfig} />;
}
