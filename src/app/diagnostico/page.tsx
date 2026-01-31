"use client";

import { GlobalLayout } from "@/components/layout/GlobalLayout";
import { Footer } from "@/components/layout/Footer";
import { MaturityDiagnostic } from "@/components/sections/MaturityDiagnostic";
import { ScrollReveal } from "@/lib/motion-utils";
import { Cpu, ShieldCheck, Target } from "lucide-react";

export default function DiagnosticoPage() {
    return (
        <GlobalLayout>
            <div className="bg-background">
                {/* Hero Section */}
                <section className="py-24 px-6 bg-brand-indigo text-white relative overflow-hidden">
                    <div className="absolute inset-0 noise-bg opacity-10"></div>
                    <div className="max-w-7xl mx-auto relative z-10">
                        <ScrollReveal>
                            <div className="text-brand-electric font-black uppercase tracking-[0.3em] text-xs mb-6">
                                Avaliação Institucional
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
                                Diagnóstico de <br />
                                <span className="text-brand-electric">Maturidade em IA</span>
                            </h1>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <p className="text-xl text-white/60 max-w-2xl font-medium leading-relaxed mb-12">
                                Descubra o nível de prontidão da sua instituição para integrar
                                Inteligência Artificial de forma segura e eficaz. Avaliação gratuita em menos de 5 minutos.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <div className="flex flex-wrap gap-6">
                                {[
                                    { icon: Cpu, label: "4 Dimensões Avaliadas" },
                                    { icon: ShieldCheck, label: "Relatório Instantâneo" },
                                    { icon: Target, label: "Recomendações Personalizadas" },
                                ].map(item => (
                                    <div key={item.label} className="flex items-center gap-3 text-white/80">
                                        <div className="w-10 h-10 rounded-xs bg-white/10 flex items-center justify-center">
                                            <item.icon className="w-5 h-5 text-brand-electric" />
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-widest">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* Diagnostic Section */}
                <section className="py-24 px-6">
                    <MaturityDiagnostic />
                </section>
            </div>
            <Footer />
        </GlobalLayout>
    );
}
