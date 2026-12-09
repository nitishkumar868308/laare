"use client"
import DataModule from "@/components/admin/data-module";
import { staffConfig } from "@/data/admin-modules";

export default function StaffPage() {
    return <DataModule config={staffConfig} />;
}
