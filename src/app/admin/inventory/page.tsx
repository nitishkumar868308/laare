"use client"
import DataModule from "@/components/admin/data-module";
import { inventoryConfig } from "@/data/admin-modules";

export default function InventoryPage() {
    return <DataModule config={inventoryConfig} />;
}
