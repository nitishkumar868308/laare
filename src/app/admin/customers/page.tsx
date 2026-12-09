"use client"
import DataModule from "@/components/admin/data-module";
import { customersConfig } from "@/data/admin-modules";

export default function CustomersPage() {
    return <DataModule config={customersConfig} />;
}
