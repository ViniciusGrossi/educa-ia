"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Users } from "lucide-react";
import { ScrollReveal } from "@/lib/motion-utils";
import { CountUp } from "@/components/ui/CountUp";

const metrics = [
    { val: "80%", label: "Eficiência Operacional", desc: "Redução de tempo em tarefas burocráticas.", icon: TrendingUp },
    { val: "95%", label: "Adoção Pedagógica", desc: "Professores que integram IA no planejamento.", icon: Users },
    { val: "4.9/5", label: "Satisfação de Gestão", desc: "Avaliação média sobre governança de dados.", icon: ShieldCheck }
];

export function ImpactMetrics() {
    return (
        <section className="py-24 px-6 relative overflow-hidden bg-brand-indigo text-white">
            <div className="absolute inset-0 opacity-10 pointer-events-none noise-bg"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {metrics.map((metric, i) => (
                        <ScrollReveal
                            key={metric.label}
                            delay={i * 0.1}
                            className="text-center group"
                        >
                            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-xs flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-electric/20 group-hover:border-brand-electric/50 transition-all duration-500">
                                <metric.icon className="w-8 h-8 text-brand-electric" />
                            </div>
                            <div className="text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                                <CountUp end={metric.val} />
                            </div>
                            <div className="text-xl font-bold uppercase tracking-widest text-brand-electric mb-2">
                                {metric.label}
                            </div>
                            <p className="text-white/60 font-medium max-w-[250px] mx-auto leading-relaxed">
                                {metric.desc}
                            </p>
                        </ScrollReveal>
                    ))}
                </div>
            </div>

            {/* Decorative Lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </section>
    );
}
