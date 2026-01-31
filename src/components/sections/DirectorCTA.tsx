"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/lib/motion-utils";
import { ArrowRight, Building2, Users, Shield } from "lucide-react";
import Link from "next/link";

export function DirectorCTA() {
    return (
        <section className="py-24 px-6 bg-gradient-to-br from-brand-indigo via-brand-indigo to-brand-purple relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 noise-bg opacity-10"></div>
            <motion.div
                animate={{
                    x: [0, 30, 0],
                    y: [0, -20, 0],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-electric/20 rounded-full blur-[100px]"
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <ScrollReveal>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xs bg-white/10 border border-white/10 text-brand-electric text-xs font-black uppercase tracking-widest">
                                <Building2 className="w-3 h-3" />
                                Para Gestores Escolares
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] text-white">
                                Sua escola está <br />
                                <span className="text-brand-electric">pronta para a IA?</span>
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <p className="text-xl text-white/60 font-medium leading-relaxed max-w-lg">
                                Descubra em menos de 5 minutos o nível de maturidade da sua instituição
                                em Inteligência Artificial Educacional. Diagnóstico gratuito e personalizado.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <div className="flex flex-wrap gap-6">
                                {[
                                    { icon: Users, label: "4 Dimensões Avaliadas" },
                                    { icon: Shield, label: "Relatório Instantâneo" },
                                ].map(item => (
                                    <div key={item.label} className="flex items-center gap-2 text-white/70">
                                        <item.icon className="w-4 h-4 text-brand-electric" />
                                        <span className="text-sm font-bold">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.4}>
                            <Link href="/diagnostico">
                                <Button
                                    size="lg"
                                    className="bg-white text-brand-indigo hover:bg-brand-electric hover:text-white font-black h-16 px-10 rounded-xs shadow-xl transition-all duration-500 group"
                                >
                                    FAZER DIAGNÓSTICO AGORA
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </ScrollReveal>
                    </div>

                    {/* Visual Card */}
                    <ScrollReveal delay={0.2} className="hidden lg:block">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xs p-10 space-y-6 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-electric/10 to-transparent"></div>

                            <div className="relative z-10">
                                <div className="text-xs font-black uppercase tracking-widest text-white/50 mb-4">
                                    Exemplo de Resultado
                                </div>

                                {/* Mock Radar */}
                                <div className="aspect-square max-w-[200px] mx-auto mb-6 relative">
                                    <svg viewBox="0 0 100 100" className="w-full h-full">
                                        {/* Background hexagon */}
                                        <polygon
                                            points="50,10 90,30 90,70 50,90 10,70 10,30"
                                            fill="none"
                                            stroke="rgba(255,255,255,0.1)"
                                            strokeWidth="1"
                                        />
                                        <polygon
                                            points="50,25 75,37.5 75,62.5 50,75 25,62.5 25,37.5"
                                            fill="none"
                                            stroke="rgba(255,255,255,0.1)"
                                            strokeWidth="1"
                                        />
                                        {/* Score polygon */}
                                        <motion.polygon
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                            points="50,18 82,35 78,68 50,82 22,65 28,38"
                                            fill="rgba(124,58,237,0.3)"
                                            stroke="#7C3AED"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {["Governança", "Infraestrutura", "Pedagogia", "Cultura"].map((label, i) => (
                                        <div key={label} className="bg-white/5 rounded-xs p-3">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">
                                                {label}
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${65 + i * 10}%` }}
                                                    transition={{ delay: 0.6 + i * 0.1 }}
                                                    className="h-full bg-brand-electric rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
