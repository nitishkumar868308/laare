
import type { ReactNode } from "react";
import Link from "next/link";
import { HeartPulse, ShieldCheck, Clock3, Leaf } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <div className="grid min-h-screen lg:grid-cols-2">
                <section className="relative hidden overflow-hidden bg-[#104C3A] p-12 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/10" />

                    <Link href="/" className="relative z-10 inline-flex w-fit items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#176B50]">
                            <HeartPulse size={27} />
                        </span>
                        <span>
                            <span className="block text-2xl font-bold tracking-[0.18em]">LAARE</span>
                            <span className="text-xs tracking-[0.25em] text-white/70">PHARMACY</span>
                        </span>
                    </Link>

                    <div className="relative z-10 max-w-xl">
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90">
                            <Leaf size={16} /> Your health, our priority
                        </span>
                        <h1 className="text-5xl font-semibold leading-[1.15] xl:text-6xl">
                            Better care starts with
                            <span className="text-[#D9A441]"> better choices.</span>
                        </h1>
                        <p className="mt-6 max-w-md text-lg leading-8 text-white/70">
                            Your trusted pharmacy partner for medicines, healthcare essentials
                            and everyday wellness.
                        </p>

                        <div className="mt-12 grid gap-5 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                                <ShieldCheck className="mb-3 text-[#D9A441]" size={25} />
                                <h3 className="font-semibold">Trusted care</h3>
                                <p className="mt-1 text-sm text-white/65">A better experience for your health needs.</p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                                <Clock3 className="mb-3 text-[#D9A441]" size={25} />
                                <h3 className="font-semibold">Convenient access</h3>
                                <p className="mt-1 text-sm text-white/65">Manage your pharmacy account with ease.</p>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-sm text-white/50">
                        © 2026 LAARE Pharmacy. All rights reserved.
                    </p>
                </section>

                <section className="flex min-h-screen flex-col">
                    <div className="flex items-center justify-between px-6 py-5 lg:hidden">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                                <HeartPulse size={23} />
                            </span>
                            <span className="font-bold tracking-widest">LAARE</span>
                        </Link>
                        <span className="text-xs text-muted">PHARMACY</span>
                    </div>

                    <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10 lg:px-14">
                        <div className="w-full max-w-md">{children}</div>
                    </div>

                    <div className="px-6 pb-6 text-center text-xs text-muted">
                        Secure account access · LAARE Pharmacy
                    </div>
                </section>
            </div>
        </main>
    );
}
