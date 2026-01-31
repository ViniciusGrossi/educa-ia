"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Clock, Lightbulb, Star, BookOpen, CheckCircle2, AlertCircle } from "lucide-react";
import { Tool, TierType } from "@/types";
import { TIERS } from "@/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ToolModalProps {
    tool: Tool | null;
    isOpen: boolean;
    onClose: () => void;
}

const getToolDetails = (tool: Tool) => {
    const baseDetails = {
        strengths: [
            "Interface intuitiva e fácil de usar",
            `Categoria: ${tool.category}`,
            `Economia de tempo: ${tool.timeSaved}`,
        ],
        useCases: [
            tool.description,
            `Dificuldade: ${tool.difficulty}`,
            `Impacto Pedagógico: ${tool.pedagogicalImpact}`,
        ],
        tips: [
            "Experimente começar com prompts simples e ir refinando",
            "Combine com outras ferramentas do mesmo tier para melhores resultados",
            "Explore os templates prontos antes de criar do zero",
        ],
    };

    return baseDetails;
};

export function ToolModal({ tool, isOpen, onClose }: ToolModalProps) {
    const tier = tool ? TIERS.find(t => t.type === tool.tier) : null;
    const details = tool ? getToolDetails(tool) : null;
    const modalRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.documentElement.style.overflow = "hidden";
            window.addEventListener("keydown", handleEsc);
        }
        return () => {
            document.body.style.overflow = "";
            document.documentElement.style.overflow = "";
            window.removeEventListener("keydown", handleEsc);
        };
    }, [isOpen, onClose]);

    // Prevent scroll from propagating to the background
    const handleWheel = (e: React.WheelEvent) => {
        const target = modalRef.current;
        if (!target) return;

        const { scrollTop, scrollHeight, clientHeight } = target;
        const isAtTop = scrollTop === 0 && e.deltaY < 0;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight && e.deltaY > 0;

        if (!isAtTop && !isAtBottom) {
            e.stopPropagation();
        } else {
            e.preventDefault();
            e.stopPropagation();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && tool && tier && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden"
                    onWheel={(e) => e.stopPropagation()}
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative bg-background border border-border rounded-xs max-w-2xl w-full max-h-[85vh] overflow-y-auto overscroll-none shadow-2xl"
                        onWheel={handleWheel}
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-border relative">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 w-10 h-10 rounded-xs bg-secondary hover:bg-secondary/80 flex items-center justify-center transition-colors cursor-pointer"
                                aria-label="Fechar modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="flex items-start gap-6">
                                {/* Tool Icon */}
                                <div className="w-20 h-20 bg-muted rounded-xs flex items-center justify-center overflow-hidden border border-border shrink-0">
                                    {tool.icon ? (
                                        <img src={tool.icon} alt={tool.name} className="w-14 h-14 object-contain" />
                                    ) : (
                                        <Star className="w-10 h-10 text-brand-electric" />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div
                                            className="w-6 h-6 rounded-xs flex items-center justify-center font-black text-xs text-white"
                                            style={{ backgroundColor: tier.color }}
                                        >
                                            {tier.type}
                                        </div>
                                        <Badge variant="outline" className="text-[10px] uppercase font-black tracking-widest">
                                            {tool.category}
                                        </Badge>
                                        <Badge
                                            variant={tool.free === "SIM" ? "default" : "secondary"}
                                            className="text-[10px] uppercase font-black tracking-widest"
                                        >
                                            {tool.free === "SIM" ? "Gratuito" : tool.free === "Parcial" ? "Freemium" : "Pago"}
                                        </Badge>
                                    </div>
                                    <h2 className="text-2xl font-black uppercase tracking-tight mb-1">
                                        {tool.name}
                                    </h2>
                                    <p className="text-muted-foreground text-sm">{tool.type}</p>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 max-h-[50vh] overflow-y-auto space-y-6">
                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-xs text-center">
                                    <Clock className="w-5 h-5 text-brand-electric mx-auto mb-2" />
                                    <div className="text-[10px] font-black uppercase text-muted-foreground mb-1">Tempo Salvo</div>
                                    <div className="text-sm font-bold">{tool.timeSaved}</div>
                                </div>
                                <div className="p-4 bg-secondary/30 rounded-xs text-center">
                                    <Lightbulb className="w-5 h-5 text-brand-electric mx-auto mb-2" />
                                    <div className="text-[10px] font-black uppercase text-muted-foreground mb-1">Dificuldade</div>
                                    <div className="text-sm font-bold">{tool.difficulty}</div>
                                </div>
                                <div className="p-4 bg-secondary/30 rounded-xs text-center">
                                    <Star className="w-5 h-5 text-brand-electric mx-auto mb-2" />
                                    <div className="text-[10px] font-black uppercase text-muted-foreground mb-1">Impacto</div>
                                    <div className="text-sm font-bold">{tool.pedagogicalImpact}</div>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <h3 className="text-lg font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-brand-electric" />
                                    Descrição
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {tool.description}
                                </p>
                            </div>

                            {/* Strengths */}
                            {details && (
                                <div>
                                    <h3 className="text-lg font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-brand-electric" />
                                        Pontos Fortes
                                    </h3>
                                    <ul className="space-y-2">
                                        {details.strengths.map((strength, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                                {strength}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tips */}
                            {details && (
                                <div className="p-4 bg-brand-electric/5 rounded-xs border border-brand-electric/20">
                                    <h3 className="text-sm font-black uppercase tracking-tight mb-2 flex items-center gap-2 text-brand-electric">
                                        <AlertCircle className="w-4 h-4" />
                                        Dicas de Uso
                                    </h3>
                                    <ul className="space-y-1">
                                        {details.tips.map((tip, i) => (
                                            <li key={i} className="text-xs text-muted-foreground">
                                                • {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-border flex justify-between items-center">
                            <Button variant="outline" onClick={onClose} className="rounded-xs">
                                Fechar
                            </Button>
                            <Button
                                className="bg-brand-electric hover:bg-brand-purple text-white rounded-xs font-black gap-2"
                                onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(tool.name)}`, "_blank")}
                            >
                                <ExternalLink className="w-4 h-4" />
                                Acessar Ferramenta
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
