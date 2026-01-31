"use client";

import { motion } from "framer-motion";
import { GlobalLayout } from "@/components/layout/GlobalLayout";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
    ShieldAlert,
    Lock,
    Eye,
    Scale,
    FileCheck,
    Users,
    Shield,
    ArrowRight
} from "lucide-react";
import { ScrollReveal, staggerContainer, staggerItem } from "@/lib/motion-utils";

const pillars = [
    {
        icon: Lock,
        title: "Privacidade & Dados",
        desc: "Garantia de conformidade com LGPD e proteção total dos dados de alunos e professores em todas as ferramentas sugeridas.",
        points: ["Criptografia de Ponta", "Anonimização de Alunos", "Controle de Acesso"]
    },
    {
        icon: Scale,
        title: "Ética e Integridade",
        desc: "Diretrizes claras sobre o uso de IA na avaliação, evitando plágio e incentivando o pensamento crítico e autoria real.",
        points: ["Guia Anti-Plágio", "Algoritmos Éticos", "Responsabilidade Humana"]
    },
    {
        icon: Eye,
        title: "Transparência",
        desc: "Políticas institucionais transparentes que comunicam para pais e alunos como a IA está sendo usada no processo educativo.",
        points: ["Comunicação Clara", "Consentimento Informado", "Auditoria de IA"]
    },
    {
        icon: ShieldAlert,
        title: "Segurança Cibernética",
        desc: "Implementação de protocolos de segurança robustos para proteger sistemas e dados contra ameaças cibernéticas.",
        points: ["Proteção de Perímetro", "Prevenção de Ataques", "Resiliência de Backup"]
    },
];

const roadmap = [
    { step: "01", title: "Diagnóstico", desc: "Avaliação do nível de maturidade digital da rede." },
    { step: "02", title: "Política", desc: "Desenvolvimento do guia de uso ético personalizado." },
    { step: "03", title: "Capacitação", desc: "Treinamento estratégico para gestores e líderes." },
    { step: "04", title: "Execução", desc: "Acompanhamento técnico nas primeiras adoções." },
];

export default function GovernancaPage() {
    return (
        <GlobalLayout>
            <div className="bg-background">
                {/* Hero Section */}
                <section className="py-24 px-6 bg-brand-indigo text-white relative overflow-hidden">
                    <div className="absolute inset-0 noise-bg opacity-10"></div>
                    <div className="max-w-7xl mx-auto relative z-10">
                        <ScrollReveal>
                            <div className="text-brand-electric font-black uppercase tracking-[0.3em] text-xs mb-6">
                                Segurança & Ética Digital
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
                                Governança de <br />
                                <span className="text-brand-electric">IA Educacional</span>
                            </h1>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <p className="text-xl text-white/60 max-w-2xl font-medium leading-relaxed mb-12">
                                Proteja sua instituição com frameworks robustos, políticas de dados transparentes
                                e conformidade técnica rigorosa. IA segura não é opção, é fundação.
                            </p>
                        </ScrollReveal>
                    </div>
                </section>

                {/* Pillars Grid */}
                <section className="py-24 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-20">
                            <ScrollReveal>
                                <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">Pilares de Sustentação</h2>
                            </ScrollReveal>
                            <ScrollReveal delay={0.1}>
                                <p className="text-muted-foreground font-medium">Arquitetura de segurança para o ecossistema escolar.</p>
                            </ScrollReveal>
                        </div>

                        <motion.div
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="whileInView"
                            viewport={{ once: true, margin: "-50px" }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {pillars.map((pillar) => (
                                <motion.div
                                    key={pillar.title}
                                    variants={staggerItem}
                                    className="group p-10 rounded-xs border border-border bg-secondary/30 hover:border-brand-electric/50 transition-all duration-500 flex flex-col md:flex-row gap-8 items-start hover:shadow-neo-sm"
                                >
                                    <div className="w-16 h-16 shrink-0 rounded-xs bg-brand-indigo flex items-center justify-center text-brand-electric group-hover:bg-brand-electric group-hover:text-white transition-colors duration-500 shadow-neo">
                                        <pillar.icon className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{pillar.title}</h3>
                                        <p className="text-muted-foreground text-sm font-medium mb-6 leading-relaxed">
                                            {pillar.desc}
                                        </p>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {pillar.points.map(point => (
                                                <li key={point} className="flex items-center gap-2 text-[10px] font-bold uppercase text-foreground/70">
                                                    <FileCheck className="w-3 h-3 text-brand-electric" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Roadmap Section */}
                <section className="py-24 px-6 bg-secondary/20">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-12">
                            <ScrollReveal>
                                <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">
                                    Roadmap de <br />
                                    <span className="text-brand-electric">Implementação</span>
                                </h2>
                            </ScrollReveal>
                            <div className="space-y-8">
                                {roadmap.map((step, i) => (
                                    <ScrollReveal key={step.step} delay={i * 0.1} className="flex gap-6 items-start group">
                                        <div className="text-5xl font-black text-muted-foreground/30 group-hover:text-brand-electric transition-colors duration-500">
                                            {step.step}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{step.title}</h4>
                                            <p className="text-muted-foreground text-sm font-medium">{step.desc}</p>
                                        </div>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>

                        <ScrollReveal className="relative">
                            <div className="absolute inset-0 bg-brand-electric/20 blur-[100px] -z-10" />
                            <div className="p-12 bg-brand-indigo rounded-xs border border-white/5 shadow-2xl space-y-8 text-white relative overflow-hidden group">
                                <div className="absolute inset-0 noise-bg opacity-10 group-hover:opacity-20 transition-opacity"></div>
                                <Shield className="w-12 h-12 text-brand-electric relative z-10" />
                                <h3 className="text-3xl font-black uppercase tracking-tighter relative z-10">Nosso Compromisso</h3>
                                <p className="text-white/70 font-medium text-lg leading-relaxed relative z-10">
                                    Apoiamos sua secretaria ou colégio na construção de um ecossistema digital onde a IA potencializa o professor sem comprometer a integridade do ensino.
                                </p>
                                <Button className="w-full bg-brand-electric hover:bg-white hover:text-brand-electric text-white font-black h-16 rounded-xs relative z-10 transition-all">
                                    CONSULTAR ESPECIALISTA
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>
            </div>
            <Footer />
        </GlobalLayout>
    );
}
