"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { TIERS } from "@/constants";
import { TierInfo } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, staggerContainer, staggerItem } from "@/lib/motion-utils";
import { TierModal } from "@/components/modals/TierModal";

export function TierShowcase() {
    const [selectedTier, setSelectedTier] = React.useState<TierInfo | null>(null);

    return (
        <>
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-20 space-y-4">
                        <ScrollReveal>
                            <div className="text-brand-electric font-black uppercase tracking-[0.3em] text-xs">
                                Categorização de Impacto
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]">
                                Sistema de <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric to-brand-purple">
                                    Tiers Educacionais
                                </span>
                            </h2>
                        </ScrollReveal>
                    </div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        {TIERS.map((tier) => (
                            <motion.div
                                key={tier.type}
                                variants={staggerItem}
                                whileHover={{ y: -10 }}
                                className="group cursor-pointer"
                                onClick={() => setSelectedTier(tier)}
                            >
                                <Card
                                    className="h-full bg-secondary/50 dark:bg-slate-900/50 border-white/5 backdrop-blur-sm rounded-xs flex flex-col relative overflow-hidden transition-all duration-300 group-hover:border-brand-electric/50 group-hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]"
                                >
                                    {/* Visual Accent */}
                                    <div
                                        className="absolute top-0 right-0 w-32 h-32 blur-3xl opacity-10 group-hover:opacity-30 transition-opacity"
                                        style={{ backgroundColor: tier.color }}
                                    />

                                    <CardHeader className="relative p-8">
                                        <div className="flex items-center justify-between mb-6">
                                            <div
                                                className="w-12 h-12 rounded-xs flex items-center justify-center font-black text-2xl shadow-lg transition-transform group-hover:rotate-12"
                                                style={{ backgroundColor: tier.color, color: "#fff" }}
                                            >
                                                {tier.type}
                                            </div>
                                            <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-electric" />
                                        </div>
                                        <CardTitle className="text-2xl font-black uppercase tracking-tight mb-2">
                                            {tier.name}
                                        </CardTitle>
                                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                                            {tier.label}
                                        </div>
                                    </CardHeader>

                                    <CardContent className="p-8 pt-0 flex-grow relative">
                                        <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                                            {tier.description}
                                        </p>
                                    </CardContent>

                                    {/* Bottom Bar */}
                                    <div
                                        className="h-1.5 w-full mt-auto opacity-30 group-hover:opacity-100 transition-opacity"
                                        style={{ backgroundColor: tier.color }}
                                    />
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Background Decorative */}
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent -z-10" />
            </section>

            <TierModal
                tier={selectedTier}
                isOpen={!!selectedTier}
                onClose={() => setSelectedTier(null)}
            />
        </>
    );
}
