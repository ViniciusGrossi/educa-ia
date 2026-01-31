"use client";

import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { ReactNode } from "react";

export function GlobalLayout({ children }: { children: ReactNode }) {
    return (
        <SmoothScrollProvider>
            <div className="relative min-h-screen">
                <Navbar />
                <main className="relative pt-20">{children}</main>
                {/* Footer will go here */}

                {/* Background Decorative Elements */}
                <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-electric/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-brand-purple/5 rounded-full blur-[100px]" />
                </div>
            </div>
        </SmoothScrollProvider>
    );
}
