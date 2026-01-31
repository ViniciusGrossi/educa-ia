"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Clock, Target, CheckCircle2 } from "lucide-react";
import { TierInfo } from "@/types";
import { TOOLS } from "@/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TierModalProps {
    tier: TierInfo | null;
    isOpen: boolean;
    onClose: () => void;
}

const tierDetails: Record<string, {
    benefits: string[];
    examples: string[];
    recommendation: string;
}> = {
    "S": {
        benefits: [
            "Redução imediata de carga de trabalho administrativo",
            "Curva de aprendizado mínima - ideal para iniciantes",
            "Integração natural com fluxos de trabalho existentes",
            "Custo-benefício excepcional (maioria gratuita)",
        ],
        examples: [
            "ChatGPT para planejamento de aulas e criação de rubricas",
            "Gamma para apresentações profissionais em minutos",
            "NotebookLM para transformar documentos em podcasts",
        ],
        recommendation: "Comece por aqui. Estas são as ferramentas que todo professor deveria dominar antes de avançar para os outros tiers.",
    },
    "A": {
        benefits: [
            "Expansão significativa das possibilidades pedagógicas",
            "Personalização avançada de materiais",
            "Recursos visuais de alta qualidade",
            "Automação de tarefas criativas",
        ],
        examples: [
            "Ideogram para geração de imagens didáticas personalizadas",
            "ElevenLabs para narração de conteúdos",
            "Quillbot para refinamento de textos acadêmicos",
        ],
        recommendation: "Após dominar o Tier S, estas ferramentas vão amplificar sua produtividade e criatividade em sala de aula.",
    },
    "B": {
        benefits: [
            "Outputs diferenciados (vídeo, áudio, 3D, música)",
            "Engajamento visual superior dos alunos",
            "Conteúdos multimídia de alta qualidade",
            "Storytelling educacional avançado",
        ],
        examples: [
            "Lumen5 para transformar textos em vídeos",
            "Suno para criação de músicas educativas",
            "HistoryMaps para visualizações históricas interativas",
        ],
        recommendation: "Ideal para professores que querem surpreender os alunos com conteúdos multimídia e experiências imersivas.",
    },
    "C": {
        benefits: [
            "Soluções para necessidades muito específicas",
            "Apoio a disciplinas especializadas",
            "Recursos de acessibilidade e inclusão",
            "Ferramentas para laboratórios e experimentos",
        ],
        examples: [
            "Chemix para desenho de materiais de laboratório",
            "Mathway para resolução passo a passo de equações",
            "Speechify para conversão de texto em fala acessível",
        ],
        recommendation: "Reserve para casos especiais onde uma ferramenta generalista não atende à necessidade específica da sua disciplina.",
    },
};

export function TierModal({ tier, isOpen, onClose }: TierModalProps) {
    const toolsInTier = tier ? TOOLS.filter(t => t.tier === tier.type).slice(0, 4) : [];
    const details = tier ? tierDetails[tier.type] : null;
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

        // Only prevent default if we're not at the edges or if we're scrolling into the content
        if (!isAtTop && !isAtBottom) {
            e.stopPropagation();
        } else {
            e.preventDefault();
            e.stopPropagation();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && tier && (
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
                        className="relative bg-background border border-border rounded-xs max-w-3xl w-full max-h-[85vh] overflow-y-auto overscroll-none shadow-2xl"
                        onWheel={handleWheel}
                    >
                        {/* Header */}
                        <div
                            className="p-8 text-white relative overflow-hidden"
                            style={{ backgroundColor: tier.color }}
                        >
                            <div className="absolute inset-0 noise-bg opacity-20"></div>
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 w-10 h-10 rounded-xs bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                                aria-label="Fechar modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/20 rounded-xs flex items-center justify-center font-black text-3xl mb-4">
                                    {tier.type}
                                </div>
                                <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
                                    Tier {tier.type}: {tier.name}
                                </h2>
                                <p className="text-white/70 font-medium">{tier.description}</p>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-8 space-y-8">
                            {/* Benefits */}
                            {details && (
                                <>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                                            <Target className="w-5 h-5 text-brand-electric" />
                                            Benefícios
                                        </h3>
                                        <ul className="space-y-2">
                                            {details.benefits.map((benefit, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle2 className="w-4 h-4 text-brand-electric mt-0.5 shrink-0" />
                                                    <span className="text-muted-foreground">{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Examples */}
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                                            <BookOpen className="w-5 h-5 text-brand-electric" />
                                            Exemplos de Uso
                                        </h3>
                                        <ul className="space-y-2">
                                            {details.examples.map((example, i) => (
                                                <li key={i} className="text-sm text-muted-foreground pl-4 border-l-2 border-brand-electric/30">
                                                    {example}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Recommendation */}
                                    <div
                                        className="p-4 rounded-xs border-l-4"
                                        style={{ borderColor: tier.color, backgroundColor: `${tier.color}10` }}
                                    >
                                        <p className="text-sm font-medium">{details.recommendation}</p>
                                    </div>
                                </>
                            )}

                            {/* Tools Preview */}
                            <div>
                                <h3 className="text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-brand-electric" />
                                    Ferramentas ({TOOLS.filter(t => t.tier === tier.type).length} disponíveis)
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {toolsInTier.map(tool => (
                                        <div key={tool.id} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xs">
                                            {tool.icon && (
                                                <img src={tool.icon} alt={tool.name} className="w-8 h-8 object-contain" />
                                            )}
                                            <div>
                                                <div className="font-bold text-sm">{tool.name}</div>
                                                <div className="text-[10px] text-muted-foreground uppercase">{tool.category}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-border flex flex-col sm:flex-row justify-end gap-4 sticky bottom-0 bg-background">
                            <Button variant="outline" onClick={onClose} className="rounded-xs h-12 px-6">
                                Fechar
                            </Button>
                            <Button
                                size="lg"
                                className="bg-brand-electric hover:bg-brand-purple text-white rounded-xs font-black h-14 px-8 text-base shadow-lg group"
                                onClick={() => {
                                    onClose();
                                    window.location.href = `/ferramentas?tier=${tier.type}`;
                                }}
                            >
                                VER TODAS AS FERRAMENTAS
                                <motion.span
                                    className="ml-2"
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    →
                                </motion.span>
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
