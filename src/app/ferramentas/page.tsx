"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
    Search,
    Sparkles,
    LayoutDashboard,
    Zap,
    Target,
    Layers,
    Moon,
    Sun,
    ArrowRight,
    Clock,
    SignalHigh,
    ExternalLink,
    BookOpen,
    BrainCircuit,
    ChevronRight,
    SearchX
} from "lucide-react";
import { TOOLS, TIERS } from "@/constants";
import { Tool } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ToolModal } from "@/components/modals/ToolModal";

export default function FerramentasPage() {
    const [activeTier, setActiveTier] = React.useState<string>("S");
    const [search, setSearch] = React.useState("");
    const [selectedTool, setSelectedTool] = React.useState<Tool | null>(null);

    const filteredTools = React.useMemo(() => {
        return TOOLS.filter(tool => {
            const matchesTier = tool.tier === activeTier;
            const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
                tool.category.toLowerCase().includes(search.toLowerCase());
            return matchesTier && matchesSearch;
        });
    }, [activeTier, search]);

    const activeTierData = TIERS.find(t => t.type === activeTier);

    return (
        <div className="min-h-screen transition-colors duration-500 font-sans selection:bg-brand-electric/30">
            <Navbar />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.15, 0.1]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-brand-electric/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.1, 0.1]
                    }}
                    transition={{ duration: 15, repeat: Infinity, delay: 2 }}
                    className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-brand-purple/20 rounded-full blur-[100px]"
                />
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
            </div>

            <div className="flex relative z-10 pt-20">
                {/* Sidebar */}
                <aside className="w-80 h-[calc(100vh-5rem)] sticky top-20 border-r border-border/50 bg-background/50 backdrop-blur-xl p-8 flex flex-col gap-12 hidden lg:flex">
                    <nav className="flex flex-col gap-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-4 mb-4">Escolha de Tier</p>
                        {TIERS.map((tier) => (
                            <button
                                key={tier.type}
                                onClick={() => setActiveTier(tier.type)}
                                className={cn(
                                    "flex items-center gap-4 px-4 py-3 rounded-xl transition-all group",
                                    activeTier === tier.type
                                        ? "bg-brand-electric text-white shadow-lg shadow-brand-electric/20"
                                        : "hover:bg-accent/50 text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <div className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm transition-colors",
                                    activeTier === tier.type ? "bg-white/20" : "bg-accent"
                                )}>
                                    {tier.type}
                                </div>
                                <span className="font-bold flex-1 text-left">Tier {tier.type}</span>
                                {activeTier === tier.type && <ChevronRight className="w-4 h-4" />}
                            </button>
                        ))}
                    </nav>


                </aside>

                {/* Main Content */}
                <main className="flex-1 p-8 md:p-12 lg:p-20 min-h-screen">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 text-brand-electric font-black uppercase tracking-[0.2em] text-[10px]"
                            >
                                <LayoutDashboard className="w-3 h-3" />
                                Dashboard Explorer
                            </motion.div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]">
                                Tier {activeTier} <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric to-brand-purple">
                                    Digital Suite
                                </span>
                            </h2>
                            <p className="text-muted-foreground font-medium max-w-xl">
                                {activeTierData?.description || "Curadoria especializada de ferramentas de alto impacto pedagógico."}
                            </p>
                        </div>

                        <div className="relative group w-full md:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-brand-electric transition-colors" />
                            <input
                                type="text"
                                placeholder="Buscar ferramenta ou recurso..."
                                className="w-full bg-background/50 border-border border rounded-2xl pl-12 pr-4 h-14 focus:outline-none focus:ring-2 focus:ring-brand-electric font-medium transition-all backdrop-blur-sm shadow-sm"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Tools Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredTools.map((tool, i) => (
                                <motion.div
                                    key={tool.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                    className="group cursor-pointer"
                                    onClick={() => setSelectedTool(tool)}
                                >
                                    <div className="bg-background/80 border border-border p-8 rounded-[2rem] h-full flex flex-col transition-all duration-500 hover:border-brand-electric/50 hover:shadow-[0_0_40px_rgba(124,58,237,0.1)] relative overflow-hidden backdrop-blur-md">
                                        {/* Hover Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-brand-electric/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                        <div className="flex items-start justify-between mb-8 relative z-10">
                                            <div className="w-16 h-16 rounded-2xl bg-secondary/30 flex items-center justify-center overflow-hidden border border-border group-hover:border-brand-electric/30 transition-colors">
                                                {tool.icon ? (
                                                    <img src={tool.icon} alt={tool.name} className="w-10 h-10 object-contain transition-all duration-500" />
                                                ) : (
                                                    <BrainCircuit className="w-10 h-10 text-brand-electric opacity-50" />
                                                )}
                                            </div>
                                            <Badge className="bg-brand-electric/10 text-brand-electric border-brand-electric/20 font-black uppercase text-[10px] tracking-widest px-3 py-1 rounded-full">
                                                Tier {tool.tier}
                                            </Badge>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-electric transition-colors relative z-10 leading-none">
                                            {tool.name}
                                        </h3>
                                        <p className="text-muted-foreground text-sm font-medium mb-8 flex-grow line-clamp-2 relative z-10">
                                            {tool.description}
                                        </p>

                                        <div className="flex items-center gap-4 mb-8 relative z-10">
                                            <div className="flex-1 py-3 px-4 rounded-2xl bg-accent/30 border border-border/50">
                                                <p className="text-[9px] font-black text-muted-foreground uppercase mb-1 tracking-widest">Dificuldade</p>
                                                <div className="flex items-center gap-1.5 text-brand-electric">
                                                    <SignalHigh className="w-3.5 h-3.5" />
                                                    <span className="text-xs font-black italic">{tool.difficulty}</span>
                                                </div>
                                            </div>
                                            <div className="flex-1 py-3 px-4 rounded-2xl bg-accent/30 border border-border/50">
                                                <p className="text-[9px] font-black text-muted-foreground uppercase mb-1 tracking-widest">Tempo Salvo</p>
                                                <div className="flex items-center gap-1.5 text-emerald-500">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span className="text-xs font-black italic">{tool.timeSaved}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4 mb-8 relative z-10">
                                            <p className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-2 mb-2 tracking-[0.2em] italic">
                                                <BookOpen className="w-3.5 h-3.5 text-brand-electric" />
                                                Casos de Uso
                                            </p>
                                            <ul className="space-y-2">
                                                {tool.useCase?.slice(0, 3).map((use, idx) => (
                                                    <li key={idx} className="flex items-start gap-3 text-xs font-medium text-muted-foreground group-hover:text-foreground/80 transition-colors">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-electric mt-1 shrink-0" />
                                                        {use}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedTool(tool);
                                            }}
                                            className="w-full py-4 bg-brand-electric text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-brand-purple shadow-lg shadow-brand-electric/10 transition-all flex items-center justify-center gap-2 relative z-10"
                                        >
                                            Explorar Ferramenta
                                            <ArrowRight className="w-4 h-4" />
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}

                            {filteredTools.length === 0 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="col-span-full py-20 flex flex-col items-center text-center gap-4"
                                >
                                    <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mb-4">
                                        <SearchX className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-2xl font-black uppercase tracking-tighter">Nenhuma ferramenta encontrada</h3>
                                    <p className="text-muted-foreground max-w-sm">Tente ajustar sua busca ou mudar o filtro de Tier para encontrar o que precisa.</p>
                                    <Button variant="outline" onClick={() => setSearch("")} className="mt-4 rounded-xl font-bold uppercase tracking-widest text-xs h-12 px-8">
                                        Limpar Busca
                                    </Button>
                                </motion.div>
                            )}

                            {/* Suggest Tool Card */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="rounded-[2rem] border-2 border-dashed border-border p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-brand-electric hover:bg-brand-electric/5 transition-all duration-300 min-h-[400px]"
                            >
                                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-6 group-hover:bg-brand-electric/10 transition-colors">
                                    <Zap className="w-6 h-6 text-muted-foreground group-hover:text-brand-electric transition-colors" />
                                </div>
                                <p className="text-sm font-black uppercase tracking-widest text-muted-foreground group-hover:text-brand-electric transition-colors">Sugerir Ferramenta</p>
                                <p className="text-xs text-muted-foreground/60 mt-2 max-w-[200px]">Conhece uma IA incrível? <br /> Compartilhe com a comunidade.</p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>

            {/* Floating FAB */}
            <div className="fixed bottom-10 right-10 z-50">
                <motion.button
                    whileHover={{ rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-electric to-brand-purple text-white shadow-2xl flex items-center justify-center group cursor-pointer hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] transition-shadow"
                    aria-label="Ação rápida"
                >
                    <Target className="w-8 h-8 transition-transform group-hover:scale-110" />
                </motion.button>
            </div>

            <Footer />

            <ToolModal
                tool={selectedTool}
                isOpen={!!selectedTool}
                onClose={() => setSelectedTool(null)}
            />
        </div>
    );
}
