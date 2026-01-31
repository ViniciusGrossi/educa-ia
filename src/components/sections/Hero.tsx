"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Shield, Zap, Target, Sparkles } from "lucide-react";
import { ScrollReveal, ParallaxElement } from "@/lib/motion-utils";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden py-20 px-6">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-20 items-center">

                {/* Left Content - Massive Typographic Focus */}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-brand-electric/10 border border-brand-electric/20 text-brand-electric text-xs font-black uppercase tracking-widest mb-8">
                            <Zap className="w-3 h-3" />
                            A Nova Era da Educação Digital
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase mb-8">
                            Domine a <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric via-brand-purple to-brand-indigo">
                                Inteligência
                            </span> <br />
                            Generativa
                        </h1>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <p className="text-xl text-muted-foreground font-medium max-w-xl mb-12 leading-relaxed">
                            Capacitação institucional de elite para redes de ensino.
                            Eleve a produtividade pedagógica com <span className="text-foreground font-bold italic">governança, segurança e inovação</span> real.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.3}>
                        <div className="flex flex-wrap gap-4">
                            <Button size="lg" className="bg-brand-electric hover:bg-brand-purple text-white font-black text-lg h-16 px-10 rounded-xs shadow-neo-lg group transition-all">
                                COMEÇAR AGORA
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="outline" size="lg" className="border-brand-electric/30 hover:bg-brand-electric/5 text-foreground font-black text-lg h-16 px-10 rounded-xs">
                                <Play className="mr-2 w-5 h-5 fill-current" />
                                VER DEMO
                            </Button>
                        </div>
                    </ScrollReveal>

                    {/* Metrics Overlay - Staggered */}
                    <div className="mt-20 flex gap-12 border-t border-border pt-12">
                        {[
                            { icon: Shield, label: "Governança", val: "100%" },
                            { icon: Target, label: "Eficiência", val: "+80%" },
                            { icon: Zap, label: "Adoção", val: "95%" },
                        ].map((stat, i) => (
                            <ScrollReveal key={stat.label} delay={0.4 + (i * 0.1)}>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xs bg-muted flex items-center justify-center">
                                        <stat.icon className="w-5 h-5 text-brand-electric" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-black tracking-tighter">{stat.val}</div>
                                        <div className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">{stat.label}</div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

                {/* Right Visual - Asymmetric & Layered */}
                <div className="relative lg:block hidden">
                    <ParallaxElement speed={-0.3}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            {/* Decorative Layers */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-brand-electric/20 to-transparent rounded-xs -rotate-6 scale-95 blur-2xl" />

                            <div className="relative aspect-[4/5] bg-brand-indigo rounded-xs border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center group">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center grayscale opacity-40 group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo via-transparent to-transparent" />

                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative p-8 glass rounded-xs border-brand-electric/20 shadow-neo"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-brand-electric rounded-xs flex items-center justify-center">
                                            <Sparkles className="text-white w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="text-xs font-black uppercase tracking-widest text-brand-electric">Educa+IA OS</div>
                                            <div className="text-lg font-bold">Iniciando Sistema...</div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-1.5 w-48 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                animate={{ width: ["0%", "100%"] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="h-full bg-brand-electric"
                                            />
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="h-10 w-10 bg-white/5 rounded-xs" />
                                            <div className="h-10 w-10 bg-white/5 rounded-xs" />
                                            <div className="h-10 w-10 bg-white/5 rounded-xs" />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Floating Artifacts */}
                            <motion.div
                                animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 -right-10 w-40 h-40 glass rounded-xs border-brand-electric/30 flex items-center justify-center p-6 shadow-neo rotate-12"
                            >
                                <div className="text-center font-black">
                                    <div className="text-4xl text-brand-electric">T-S</div>
                                    <div className="text-[10px] uppercase opacity-50">Tier Supremo</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </ParallaxElement>
                </div>

            </div>

            {/* Background Grid/Noise Effect applied via GlobalLayout, but custom Hero elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-electric/5 to-transparent -z-10" />
        </section>
    );
}
