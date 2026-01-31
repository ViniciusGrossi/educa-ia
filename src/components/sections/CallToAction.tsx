"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Download } from "lucide-react";
import { ScrollReveal } from "@/lib/motion-utils";

export function CallToAction() {
    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="bg-brand-electric rounded-xs p-12 md:p-20 text-white relative overflow-hidden group">
                    <div className="absolute inset-0 noise-bg opacity-20 group-hover:opacity-30 transition-opacity"></div>

                    {/* Animated Background Artifacts */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-24 -right-24 w-64 h-64 border border-white/10 rounded-xs -rotate-12"
                    />

                    <div className="relative z-10 max-w-2xl">
                        <ScrollReveal>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
                                Pronto para a <br />
                                <span className="text-brand-indigo">Transformação?</span>
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <p className="text-xl text-white/80 font-medium mb-12">
                                Junte-se a dezenas de instituições que já estão definindo o futuro da educação com inteligência e segurança.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="flex flex-wrap gap-4">
                                <Button
                                    size="lg"
                                    className="bg-white text-brand-electric hover:bg-brand-indigo hover:text-white font-black h-16 px-10 rounded-xs shadow-xl transition-all duration-700 ease-in-out border-none"
                                >
                                    <Calendar className="mr-2 w-5 h-5" />
                                    AGENDAR CONSULTORIA
                                </Button>
                                <Button
                                    size="lg"
                                    className="bg-white text-brand-electric hover:bg-brand-indigo hover:text-white font-black h-16 px-10 rounded-xs shadow-xl transition-all duration-700 ease-in-out border-none"
                                >
                                    <Download className="mr-2 w-5 h-5" />
                                    BAIXAR NOSSO PORTFÓLIO
                                </Button>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
