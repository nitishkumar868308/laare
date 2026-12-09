
import type { ReactNode } from "react";
import Header from "@/components/website/header";
import Footer from "@/components/website/footer";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Header />
            <main className="min-h-[60vh]">{children}</main>
            <Footer />
        </>
    );
}
