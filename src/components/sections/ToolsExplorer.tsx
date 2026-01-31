"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TOOLS, TIERS } from "@/constants";
import { Tool } from "@/types";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
    Search,
    ExternalLink,
    Clock,
    BrainCircuit,
    Lightbulb,
    ArrowRight,
    Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ToolModal } from "@/components/modals/ToolModal";

interface ToolsExplorerProps {
    isHomePage?: boolean;
}

export function ToolsExplorer({ isHomePage = false }: ToolsExplorerProps) {
    const [activeTier, setActiveTier] = React.useState<string>(isHomePage ? "S" : "ALL");
    const [search, setSearch] = React.useState("");
    const [selectedTool, setSelectedTool] = React.useState<Tool | null>(null);
    const [isAutoRotating, setIsAutoRotating] = React.useState(isHomePage);

    // Auto-rotate tiers on Home page
    React.useEffect(() => {
        if (!isHomePage || !isAutoRotating) return;

        const tierOrder = ["S", "A", "B", "C"];
        const interval = setInterval(() => {
            setActiveTier(current => {
                const currentIndex = tierOrder.indexOf(current);
                const nextIndex = (currentIndex + 1) % tierOrder.length;
                return tierOrder[nextIndex];
            });
        }, 4000); // 4 seconds between transitions

        return () => clearInterval(interval);
    }, [isHomePage, isAutoRotating]);

    // Stop auto-rotate on user interaction
    const handleTierChange = (tier: string) => {
        setIsAutoRotating(false);
        setActiveTier(tier);
    };

    const filteredTools = React.useMemo(() => {
        let tools = TOOLS.filter(tool => {
            const matchesTier = activeTier === "ALL" || tool.tier === activeTier;
            const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
                tool.category.toLowerCase().includes(search.toLowerCase());
            return matchesTier && matchesSearch;
        });

        if (isHomePage) {
            if (activeTier === "ALL") {
                const result: typeof TOOLS = [];
                TIERS.forEach(t => {
                    const tierTools = tools.filter(tool => tool.tier === t.type).slice(0, 3);
                    result.push(...tierTools);
                });
                return result;
            } else {
                return tools.slice(0, 3);
            }
        }

        return tools;
    }, [activeTier, search, isHomePage]);

    return (
        <>
            <section className="relative py-24 px-6 overflow-hidden bg-secondary/30 dark:bg-slate-900/10">
                {/* Graphic Effects - Tech Blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                            y: [0, -30, 0],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-brand-electric/10 rounded-full blur-[120px]"
                    />
                    <motion.div
                        animate={{
                            x: [0, -40, 0],
                            y: [0, 60, 0],
                            opacity: [0.2, 0.4, 0.2]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-[10%] left-[-5%] w-[30%] h-[30%] bg-brand-purple/10 rounded-full blur-[100px]"
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-150 pointer-events-none mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:40px_40px]"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-brand-electric/10 border border-brand-electric/20 text-brand-electric text-xs font-black uppercase tracking-widest">
                                <Sparkles className="w-3 h-3" />
                                Repositório Curado
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]">
                                Explorer <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-electric to-brand-purple">
                                    Digital Hub
                                </span>
                            </h2>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative group">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-brand-electric transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Pesquisar IAs..."
                                    className="bg-background border-border border rounded-xs pl-10 pr-4 h-12 w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-brand-electric font-medium transition-all"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setIsAutoRotating(false);
                                    }}
                                />
                            </div>

                            <Tabs value={activeTier} className="w-full" onValueChange={handleTierChange}>
                                <TabsList className="bg-background border border-border h-12 p-1 rounded-xs flex overflow-x-auto overflow-y-hidden no-scrollbar">
                                    {!isHomePage && (
                                        <TabsTrigger value="ALL" className="font-black uppercase tracking-widest text-[10px] data-[state=active]:bg-brand-electric data-[state=active]:text-white rounded-xs px-4">
                                            TODOS
                                        </TabsTrigger>
                                    )}
                                    {TIERS.map(tier => (
                                        <TabsTrigger
                                            key={tier.type}
                                            value={tier.type}
                                            className="font-black uppercase tracking-widest text-[10px] data-[state=active]:bg-brand-electric data-[state=active]:text-white rounded-xs px-4 transition-all duration-300"
                                        >
                                            TIER {tier.type}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </Tabs>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence mode="popLayout">
                            {filteredTools.map((tool, i) => (
                                <motion.div
                                    key={tool.id}
                                    layout
                                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    transition={{
                                        duration: 0.8,
                                        delay: i * 0.1,
                                        ease: [0.22, 1, 0.36, 1] // Custom easing - smooth and elastic
                                    }}
                                    className="group relative cursor-pointer"
                                    onClick={() => setSelectedTool(tool)}
                                >
                                    <div className="bg-background border border-border p-8 rounded-xs h-full flex flex-col transition-all duration-300 hover:border-brand-electric/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] group relative overflow-hidden">
                                        {/* Card Hover Glow */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-brand-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                        <div className="flex items-start justify-between mb-8 relative z-10">
                                            <div className="w-16 h-16 bg-muted rounded-xs flex items-center justify-center overflow-hidden border border-border group-hover:border-brand-electric/30 transition-colors">
                                                {tool.icon ? (
                                                    <img src={tool.icon} alt={tool.name} className="w-10 h-10 object-contain" />
                                                ) : (
                                                    <BrainCircuit className="w-10 h-10 text-brand-electric opacity-50" />
                                                )}
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <div
                                                    className="w-8 h-8 rounded-xs flex items-center justify-center font-black text-xs text-white shadow-sm"
                                                    style={{ backgroundColor: TIERS.find(t => t.type === tool.tier)?.color }}
                                                >
                                                    {tool.tier}
                                                </div>
                                                <Badge variant="outline" className="text-[9px] uppercase font-black tracking-widest border-brand-electric/20 text-brand-electric">
                                                    {tool.category}
                                                </Badge>
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold mb-2 group-hover:text-brand-electric transition-colors relative z-10">
                                            {tool.name}
                                        </h3>
                                        <p className="text-muted-foreground text-sm font-medium mb-6 flex-grow line-clamp-2 relative z-10">
                                            {tool.description}
                                        </p>

                                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border relative z-10">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-brand-electric" />
                                                <div>
                                                    <div className="text-[10px] font-black uppercase text-muted-foreground">Tempo Salvo</div>
                                                    <div className="text-xs font-bold">{tool.timeSaved}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Lightbulb className="w-4 h-4 text-brand-electric" />
                                                <div>
                                                    <div className="text-[10px] font-black uppercase text-muted-foreground">Curva de Aprendizado</div>
                                                    <div className="text-xs font-bold">{tool.difficulty}</div>
                                                </div>
                                            </div>
                                        </div>

                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="absolute top-4 right-4 text-muted-foreground hover:text-brand-electric opacity-0 group-hover:opacity-100 transition-all z-20"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {isHomePage && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-16 flex justify-center"
                        >
                            <Link href="/ferramentas">
                                <Button size="lg" className="bg-brand-electric hover:bg-brand-purple text-white font-black text-lg h-16 px-12 rounded-xs shadow-neo-lg group transition-all">
                                    VER TODO O HUB
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </motion.div>
                    )}
                </div>
            </section>

            <ToolModal
                tool={selectedTool}
                isOpen={!!selectedTool}
                onClose={() => setSelectedTool(null)}
            />
        </>
    );
}
