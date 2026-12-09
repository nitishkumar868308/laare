"use client"
import DataModule from "@/components/admin/data-module";
import { batchesConfig } from "@/data/admin-modules";

export default function BatchesPage() {
    return <DataModule config={batchesConfig} />;
}
