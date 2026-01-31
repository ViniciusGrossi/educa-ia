"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    { name: "Início", href: "/" },
    { name: "Capacitação", href: "/capacitacao" },
    { name: "Governança", href: "/governanca" },
    { name: "Diagnóstico", href: "/diagnostico" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const { scrollY } = useScroll();
    const { theme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        [
            "rgba(255, 255, 255, 0)",
            theme === "dark" ? "rgba(2, 6, 23, 0.9)" : "rgba(255, 255, 255, 0.95)"
        ]
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 100],
        ["blur(0px)", "blur(12px)"]
    );

    const textColor = useTransform(
        scrollY,
        [0, 100],
        [
            theme === "dark" || !mounted ? "rgba(255, 255, 255, 1)" : "rgba(15, 23, 42, 1)",
            theme === "dark" ? "rgba(255, 255, 255, 1)" : "rgba(15, 23, 42, 1)"
        ]
    );

    const borderOpacity = useTransform(
        scrollY,
        [0, 100],
        ["rgba(255, 255, 255, 0)", theme === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"]
    );

    return (
        <motion.nav
            style={{
                backgroundColor,
                backdropFilter: backdropBlur,
                borderColor: borderOpacity,
                color: textColor
            }}
            className="fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-brand-electric rounded-xs flex items-center justify-center group-hover:rotate-12 transition-transform shadow-neo">
                        <Sparkles className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-black tracking-tighter uppercase">
                        Educa<span className="text-brand-electric">+</span>IA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-bold uppercase tracking-widest hover:text-brand-electric transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <ThemeToggle />
                    <Link href="/ferramentas">
                        <Button className="bg-brand-electric hover:bg-brand-purple text-white font-black rounded-xs shadow-neo transition-all active:scale-95">
                            FERRAMENTAS
                        </Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-foreground cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-white/10"
            >
                <div className="px-6 py-8 flex flex-col gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-black uppercase tracking-tighter hover:text-brand-electric transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Tema</span>
                        <ThemeToggle />
                    </div>
                    <Link href="/ferramentas" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-brand-electric text-white font-black rounded-xs h-12 shadow-neo">
                            FERRAMENTAS
                        </Button>
                    </Link>
                </div>
            </motion.div>
        </motion.nav>
    );
}
