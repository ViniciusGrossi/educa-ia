"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import {
    History,
    Zap,
    TrendingUp,
    Clock,
    Target,
    ArrowRight,
    Info
} from "lucide-react";

interface Task {
    id: string;
    name: string;
    tier: string;
    color: string;
    defaultHours: number;
    multiplier: number; // reduction factor (e.g. 0.2 means it takes 20% of the time)
}

const tasks: Task[] = [
    { id: "planning", name: "Planejamento de Aula", tier: "S", color: "#7C3AED", defaultHours: 12, multiplier: 0.2 },
    { id: "activities", name: "Criação de Atividades", tier: "A", color: "#F59E0B", defaultHours: 8, multiplier: 0.3 },
    { id: "grading", name: "Correção de Redações", tier: "S", color: "#7C3AED", defaultHours: 15, multiplier: 0.1 },
    { id: "slides", name: "Produção de Slides", tier: "B", color: "#3B82F6", defaultHours: 5, multiplier: 0.2 },
];

import { ScrollReveal } from "@/lib/motion-utils";

export function ProductivitySimulator() {
    const [hours, setHours] = React.useState<Record<string, number>>(
        tasks.reduce((acc, task) => ({ ...acc, [task.id]: task.defaultHours }), {})
    );

    const totalManual = Object.values(hours).reduce((a, b) => a + b, 0);
    const totalWithIA = tasks.reduce((acc, task) => acc + hours[task.id] * task.multiplier, 0);
    const savingsWeekly = totalManual - totalWithIA;
    const savingsMonthly = savingsWeekly * 4;
    const focusGain = ((totalManual - totalWithIA) / totalManual) * 100;

    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <ScrollReveal>
                        <div
                            className="text-brand-electric font-black uppercase tracking-[0.3em] text-xs"
                        >
                            Calculadora de Eficiência
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={0.1}>
                        <h2
                            className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]"
                        >
                            Recupere seu <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric to-brand-purple">
                                Tempo com IA
                            </span>
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <p
                            className="text-muted-foreground font-medium max-w-2xl mx-auto"
                        >
                            Calcule quanto tempo você pode economizar semanalmente utilizando nossas ferramentas de IA pedagógica avançada.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-start">
                    {/* Inputs */}
                    <Card className="p-8 bg-secondary/30 dark:bg-slate-900/10 border-border rounded-xs">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 bg-brand-electric/10 rounded-xs flex items-center justify-center">
                                <History className="text-brand-electric w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-black uppercase tracking-tight">Suas Tarefas Semanais</h3>
                        </div>

                        <div className="space-y-12">
                            {tasks.map((task) => (
                                <div key={task.id} className="space-y-6">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-lg">{task.name}</span>
                                            <div
                                                className="px-2 py-0.5 rounded-xs text-[10px] font-black uppercase tracking-widest text-white"
                                                style={{ backgroundColor: task.color }}
                                            >
                                                TIER {task.tier}
                                            </div>
                                        </div>
                                        <span className="text-brand-electric font-black text-xl italic">{hours[task.id]}h</span>
                                    </div>
                                    <Slider
                                        defaultValue={[task.defaultHours]}
                                        max={40}
                                        step={1}
                                        onValueChange={(val: number[]) => setHours(prev => ({ ...prev, [task.id]: val[0] }))}
                                        className="[&_[role=slider]]:bg-brand-electric [&_[role=slider]]:border-brand-electric"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-6 bg-brand-electric/5 border border-brand-electric/10 rounded-xs flex gap-4">
                            <Info className="text-brand-electric shrink-0 w-5 h-5" />
                            <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                                Os cálculos são baseados na média de produtividade de professores que utilizam o ecossistema <span className="text-foreground font-bold italic">Educa+IA</span> em regime integral.
                            </p>
                        </div>
                    </Card>

                    {/* Result Dashboard */}
                    <div className="space-y-6 lg:sticky lg:top-24">
                        <motion.div
                            layout
                            className="bg-brand-indigo rounded-xs p-8 text-white border border-white/5 shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-electric/20 rounded-full blur-[80px]" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-purple/20 rounded-full blur-[60px]" />

                            <div className="relative z-10 space-y-8">
                                <div className="flex items-center gap-3">
                                    <TrendingUp className="text-brand-electric w-6 h-6" />
                                    <h3 className="text-lg font-black uppercase tracking-widest">Resultado Estimado</h3>
                                </div>

                                <div className="text-center py-8 border-y border-white/10">
                                    <motion.div
                                        key={savingsMonthly}
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-7xl font-black tracking-tighter mb-2"
                                    >
                                        {Math.round(savingsMonthly)}h
                                    </motion.div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                                        Horas Recuperadas / Mês
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                                            <span>Trabalho Manual</span>
                                            <span>{totalManual}h/sem</span>
                                        </div>
                                        <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full w-full bg-white/20" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                                            <span>Com Educa+IA</span>
                                            <span className="text-brand-electric">{Math.round(totalWithIA)}h/sem</span>
                                        </div>
                                        <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                animate={{ width: `${(totalWithIA / totalManual) * 100}%` }}
                                                className="h-full bg-brand-electric shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 glass rounded-xs border-white/10">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Ganho de Foco</div>
                                        <div className="text-xl font-black text-brand-electric">+{Math.round(focusGain)}%</div>
                                    </div>
                                    <div className="p-4 glass rounded-xs border-white/10">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Impacto</div>
                                        <div className="text-xl font-black text-brand-electric">ALTO</div>
                                    </div>
                                </div>


                            </div>
                        </motion.div>

                        {/* Testimonial Lite */}
                        <div className="p-6 bg-secondary/50 dark:bg-slate-900/50 rounded-xs border border-border flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted border border-border">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="text-xs italic font-medium text-muted-foreground leading-snug">
                                    "Ganhei 10 horas por semana só automatizando meus roteiros de aula. Agora foco nos alunos."
                                </p>
                                <div className="text-[10px] font-black uppercase tracking-widest mt-1">Ana Souza, Profª de Literatura</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
