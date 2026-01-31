"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlobalLayout } from "@/components/layout/GlobalLayout";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    BookOpen,
    ShieldCheck,
    Cpu,
    Layers,
    ArrowRight,
    CheckCircle2,
    Clock,
    Users,
    Award,
    ChevronDown,
    Palette,
    Target,
    Sparkles,
    Lightbulb,
    Settings,
    AlertTriangle
} from "lucide-react";
import { ScrollReveal, staggerContainer, staggerItem } from "@/lib/motion-utils";
import { cn } from "@/lib/utils";

// Módulos baseados na metodologia Educa+IA
const modules = [
    {
        id: 1,
        title: "Alfabetização Digital em IA",
        subtitle: "2-8 aulas | Fundamentos e primeiros passos",
        icon: Cpu,
        color: "from-brand-electric to-brand-purple",
        objectives: [
            "Compreender os fundamentos da Inteligência Artificial e tipos de IA generativa",
            "Dominar IAs conversacionais essenciais e suas diferenças (ChatGPT, Gemini, Claude)",
            "Desenvolver habilidades em Engenharia de Prompt (técnicas básicas e avançadas)",
            "Criar primeiros materiais educacionais prontos para uso em sala de aula",
        ],
        tools: [
            { name: "ChatGPT", tier: "S" },
            { name: "Gemini", tier: "S" },
            { name: "NotebookLM", tier: "S" },
            { name: "Claude", tier: "A" },
            { name: "Perplexity", tier: "A" },
            { name: "ChatPDF", tier: "A" },
        ],
        applications: [
            { title: "Planos de Aula Completos", desc: "Gerar planos alinhados à BNCC com objetivos, metodologia e avaliação em minutos" },
            { title: "Atividades Personalizadas", desc: "Exercícios adaptados ao nível da turma e contexto local" },
            { title: "Pesquisa com Fontes", desc: "Buscar informações atualizadas e confiáveis com citações automáticas" },
            { title: "Podcasts Educacionais", desc: "Transformar conteúdo escrito em podcasts conversacionais (5 minutos!)" },
        ],
    },
    {
        id: 2,
        title: "Criação de Conteúdo",
        subtitle: "6-12 aulas | Slides, vídeos, imagens, infográficos",
        icon: Palette,
        color: "from-purple-500 to-pink-500",
        objectives: [
            "Criar apresentações profissionais automatizadas em múltiplos formatos",
            "Produzir vídeos educacionais com avatares, animações e edição automática",
            "Gerar imagens didáticas, ilustrações e material visual de alta qualidade",
            "Desenvolver infográficos, diagramas e visualizações de dados interativas",
        ],
        tools: [
            { name: "Gamma", tier: "S" },
            { name: "Canva Magic", tier: "S" },
            { name: "MagicSlides", tier: "A" },
            { name: "Ideogram", tier: "A" },
            { name: "Hedra", tier: "B" },
            { name: "Kling AI", tier: "B" },
            { name: "Napkin AI", tier: "B" },
            { name: "ElevenLabs", tier: "B" },
        ],
        applications: [
            { title: "Apresentações Automáticas", desc: "Slides profissionais em 10 minutos com design moderno e diagramas" },
            { title: "Vídeos com Avatar", desc: "Videoaulas narradas por avatar realista - economize 90% do tempo" },
            { title: "Imagens com Texto", desc: "Cartazes, capas, material visual com texto legível" },
            { title: "Infográficos Instantâneos", desc: "Transformar texto em infográfico visual automaticamente" },
        ],
    },
    {
        id: 3,
        title: "Avaliação e Feedback",
        subtitle: "3-8 aulas | Economize 80% do tempo em avaliações",
        icon: Target,
        color: "from-red-500 to-orange-500",
        objectives: [
            "Criar bancos de questões organizados por taxonomia de Bloom",
            "Desenvolver rubricas de avaliação personalizadas e claras",
            "Oferecer feedback individualizado, construtivo e detalhado em escala",
            "Criar avaliações gamificadas e interativas que engajam estudantes",
        ],
        tools: [
            { name: "QuizGecko", tier: "A" },
            { name: "ChatGPT", tier: "S" },
            { name: "Claude", tier: "A" },
            { name: "Flourish", tier: "B" },
            { name: "Kahoot", tier: "C" },
            { name: "Blooket", tier: "C" },
        ],
        applications: [
            { title: "Provas Automáticas", desc: "QuizGecko cria avaliações prontas a partir de textos em 5 minutos" },
            { title: "Feedback de Redação", desc: "Claude analisa e fornece feedback detalhado em pontos fortes e melhorias" },
            { title: "Correção em Lote", desc: "Múltiplas redações com feedback individualizado simultaneamente" },
            { title: "Avaliação Gamificada", desc: "Kahoot e Blooket transformam provas em jogos competitivos" },
        ],
    },
    {
        id: 4,
        title: "Diferenciação e Inclusão",
        subtitle: "2-6 aulas | Atender todos os alunos",
        icon: Users,
        color: "from-amber-500 to-yellow-500",
        objectives: [
            "Adaptar atividades para 3 níveis de dificuldade",
            "Criar recursos acessíveis para alunos com TEA, dislexia, TDAH",
            "Simplificar textos complexos mantendo rigor acadêmico",
            "Garantir acessibilidade com audiodescrição, legendas, transcrições",
        ],
        tools: [
            { name: "Claude", tier: "A" },
            { name: "ChatGPT", tier: "S" },
            { name: "Canva Magic", tier: "S" },
            { name: "ElevenLabs", tier: "B" },
            { name: "Happy Scribe", tier: "C" },
            { name: "Character.AI", tier: "C" },
        ],
        applications: [
            { title: "Atividades em 3 Níveis", desc: "Versões básica, intermediária e avançada da mesma atividade" },
            { title: "Material para TEA", desc: "Recursos visuais estruturados: rotinas, pictogramas, passos ilustrados" },
            { title: "Textos Simplificados", desc: "Frases curtas, vocabulário acessível, mantém conceitos essenciais" },
            { title: "Audiodescrição Profissional", desc: "Narração natural de textos e descrição de imagens" },
        ],
    },
    {
        id: 5,
        title: "Workflows Avançados",
        subtitle: "2-6 aulas | Combinar ferramentas = resultados extraordinários",
        icon: Settings,
        color: "from-blue-500 to-cyan-500",
        objectives: [
            "Dominar 12 workflows que combinam 2-5 ferramentas",
            "Criar aulas completas do zero: plano + slides + vídeo + avaliação",
            "Desenvolver biblioteca pessoal de prompts reutilizáveis",
            "Executar projetos interdisciplinares complexos com múltiplas mídias",
        ],
        tools: [
            { name: "Todos os Tiers", tier: "ALL" },
        ],
        applications: [
            { title: "Aula Completa Multimídia", desc: "ChatGPT → Gamma → Hedra → Happy Scribe → QuizGecko" },
            { title: "Conteúdo Científico Visual", desc: "Perplexity → ChatGPT → Napkin AI → Flourish → PhET" },
            { title: "Material Adaptado Inclusivo", desc: "Claude → Canva → ElevenLabs → Happy Scribe" },
            { title: "Projeto Histórico Imersivo", desc: "ChatGPT → Timeline.js → Character.AI → Storybird" },
        ],
    },
    {
        id: 6,
        title: "Ética, LGPD e Uso Responsável",
        subtitle: "2-8 aulas | Obrigatório para programas públicos",
        icon: ShieldCheck,
        color: "from-emerald-500 to-teal-500",
        objectives: [
            "Compreender LGPD aplicada à educação: dados sensíveis, consentimento, proteção",
            "Identificar e mitigar vieses algorítmicos em outputs de IA",
            "Desenvolver pensamento crítico sobre IA: limitações, riscos, oportunidades",
            "Criar protocolos institucionais para uso pedagógico de IA",
        ],
        tools: [
            { name: "Estudos de Caso", tier: "DISCUSSION" },
            { name: "Análise Crítica", tier: "DISCUSSION" },
            { name: "Legislação", tier: "DISCUSSION" },
        ],
        applications: [
            { title: "Protocolos LGPD", desc: "Diretrizes: quais dados podem ir para IA, como anonimizar" },
            { title: "Detecção de Vieses", desc: "Identificar estereótipos e preconceitos em respostas de IA" },
            { title: "Checklist de Uso Responsável", desc: "Professor sempre revisa, cita quando usa IA, transparência" },
            { title: "Diretrizes Institucionais", desc: "Política escolar de uso de IA: o que é permitido, limites" },
        ],
    },
];

const tierColors: Record<string, string> = {
    S: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    A: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    B: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    C: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    ALL: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    DISCUSSION: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
};

export default function CapacitacaoPage() {
    const [expandedModule, setExpandedModule] = React.useState<number | null>(null);

    return (
        <GlobalLayout>
            <div className="bg-background">
                {/* Hero Section */}
                <section className="py-24 px-6 bg-gradient-to-br from-brand-indigo via-brand-indigo to-brand-purple text-white relative overflow-hidden">
                    <div className="absolute inset-0 noise-bg opacity-10"></div>
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, -20, 0], opacity: [0.2, 0.3, 0.2] }}
                        transition={{ duration: 12, repeat: Infinity }}
                        className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-electric/20 rounded-full blur-[100px]"
                    />

                    <div className="max-w-7xl mx-auto relative z-10">
                        <ScrollReveal>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xs bg-white/10 border border-white/10 text-brand-electric text-xs font-black uppercase tracking-widest mb-8">
                                <Sparkles className="w-3 h-3" />
                                Metodologia Educa+IA
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
                                Domine <br />
                                <span className="text-brand-electric">40+ Ferramentas</span> <br />
                                de IA
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <p className="text-xl text-white/70 max-w-3xl font-medium leading-relaxed mb-8">
                                Uma abordagem modular e <strong className="text-white">totalmente adaptável</strong>:
                                de 4 a 48 encontros, de 8h a 96h de formação.
                                <strong className="text-brand-electric"> 70-90% do tempo criando materiais reais</strong> prontos para uso em sala de aula.
                            </p>
                        </ScrollReveal>

                        {/* Disclaimer Box */}
                        <ScrollReveal delay={0.3}>
                            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xs p-6 max-w-2xl">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm text-white/80 font-medium">
                                            <strong className="text-white">Importante:</strong> Esta é uma sugestão modular.
                                            Cada escola, rede e projeto é único e terá suas especificidades.
                                            Os módulos, ferramentas e carga horária são adaptados conforme o contexto institucional.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Stats */}
                        <ScrollReveal delay={0.4}>
                            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
                                {[
                                    { value: "4-48", label: "Encontros possíveis" },
                                    { value: "40+", label: "Ferramentas de IA" },
                                    { value: "12", label: "Workflows integrados" },
                                    { value: "6", label: "Módulos modulares" },
                                ].map((stat) => (
                                    <div key={stat.label} className="flex items-center gap-3">
                                        <div className="text-3xl font-black text-brand-electric">{stat.value}</div>
                                        <div className="text-xs font-bold uppercase tracking-widest text-white/50">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* Tier System Explanation */}
                <section className="py-12 px-6 border-b border-border bg-secondary/30">
                    <div className="max-w-7xl mx-auto">
                        <ScrollReveal>
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Sistema de Prioridade:</span>
                                {[
                                    { tier: "S", label: "Essenciais" },
                                    { tier: "A", label: "Muito Importantes" },
                                    { tier: "B", label: "Core" },
                                    { tier: "C", label: "Especializadas" },
                                ].map((t) => (
                                    <Badge key={t.tier} className={cn("text-xs font-black", tierColors[t.tier])}>
                                        Tier {t.tier}: {t.label}
                                    </Badge>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* Modules Accordion */}
                <section className="py-24 px-6">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-16 text-center">
                            <ScrollReveal>
                                <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
                                    Módulos de Aprendizagem
                                </h2>
                            </ScrollReveal>
                            <ScrollReveal delay={0.1}>
                                <p className="text-muted-foreground font-medium max-w-2xl mx-auto">
                                    Clique em cada módulo para ver objetivos, ferramentas sugeridas e aplicações práticas.
                                    Cada módulo é independente e pode ser combinado conforme necessidade.
                                </p>
                            </ScrollReveal>
                        </div>

                        <div className="space-y-4">
                            {modules.map((module, index) => (
                                <ScrollReveal key={module.id} delay={index * 0.05}>
                                    <motion.div
                                        className="border border-border rounded-xs overflow-hidden bg-background shadow-sm"
                                        initial={false}
                                    >
                                        {/* Module Header */}
                                        <button
                                            onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                                            className={cn(
                                                "w-full p-6 flex items-center gap-6 text-left transition-all cursor-pointer",
                                                expandedModule === module.id
                                                    ? `bg-gradient-to-r ${module.color} text-white`
                                                    : "hover:bg-secondary/50"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-14 h-14 rounded-xs flex items-center justify-center shrink-0",
                                                expandedModule === module.id
                                                    ? "bg-white/20"
                                                    : "bg-secondary"
                                            )}>
                                                <module.icon className={cn(
                                                    "w-7 h-7",
                                                    expandedModule === module.id ? "text-white" : "text-brand-electric"
                                                )} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-xl font-black uppercase tracking-tight mb-1">
                                                    {module.title}
                                                </h3>
                                                <p className={cn(
                                                    "text-sm font-medium",
                                                    expandedModule === module.id ? "text-white/80" : "text-muted-foreground"
                                                )}>
                                                    {module.subtitle}
                                                </p>
                                            </div>
                                            <ChevronDown className={cn(
                                                "w-6 h-6 shrink-0 transition-transform",
                                                expandedModule === module.id && "rotate-180"
                                            )} />
                                        </button>

                                        {/* Module Content */}
                                        <AnimatePresence>
                                            {expandedModule === module.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-8 space-y-8 border-t border-border">
                                                        {/* Objectives */}
                                                        <div>
                                                            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                                                                <CheckCircle2 className="w-4 h-4 text-brand-electric" />
                                                                Objetivos de Aprendizagem
                                                            </h4>
                                                            <ul className="space-y-3">
                                                                {module.objectives.map((obj, i) => (
                                                                    <li key={i} className="flex items-start gap-3">
                                                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-electric mt-2 shrink-0" />
                                                                        <span className="text-sm font-medium text-foreground/80">{obj}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        {/* Tools */}
                                                        <div>
                                                            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                                                                <Lightbulb className="w-4 h-4 text-brand-electric" />
                                                                Ferramentas Sugeridas
                                                            </h4>
                                                            <div className="flex flex-wrap gap-2">
                                                                {module.tools.map((tool) => (
                                                                    <Badge key={tool.name} variant="outline" className="text-xs font-bold">
                                                                        {tool.name}
                                                                        <span className={cn("ml-2 px-1.5 py-0.5 rounded text-[10px]", tierColors[tool.tier])}>
                                                                            {tool.tier === "ALL" || tool.tier === "DISCUSSION" ? tool.tier : `TIER ${tool.tier}`}
                                                                        </span>
                                                                    </Badge>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Applications */}
                                                        <div>
                                                            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                                                                <BookOpen className="w-4 h-4 text-brand-electric" />
                                                                Aplicações Práticas
                                                            </h4>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                {module.applications.map((app, i) => (
                                                                    <div key={i} className={cn(
                                                                        "p-4 rounded-xs bg-secondary/50 border-l-4",
                                                                        `border-l-${module.color.split(' ')[0].replace('from-', '')}`
                                                                    )} style={{ borderLeftColor: 'var(--brand-electric)' }}>
                                                                        <div className="font-bold text-sm mb-1">{app.title}</div>
                                                                        <div className="text-xs text-muted-foreground">{app.desc}</div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Adaptability Section */}
                <section className="py-24 px-6 bg-brand-electric text-white relative overflow-hidden">
                    <div className="absolute inset-0 noise-bg opacity-20"></div>
                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <ScrollReveal>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-8">
                                Adaptação Total ao <br />
                                <span className="text-brand-indigo">Seu Contexto</span>
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <p className="text-xl text-white/80 font-medium mb-12 max-w-2xl mx-auto">
                                Escolas que precisam de formação rápida focam nos 3 primeiros módulos condensados.
                                Programas de formação continuada exploram todos os 6 módulos com aprofundamento gradual e certificação.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Button
                                    size="lg"
                                    className="bg-white text-brand-electric hover:bg-brand-indigo hover:text-white font-black h-16 px-10 rounded-xs shadow-xl transition-all"
                                >
                                    SOLICITAR PROPOSTA
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="border-white/30 text-white hover:bg-white/10 font-black h-16 px-10 rounded-xs"
                                >
                                    AGENDAR REUNIÃO
                                </Button>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                {/* Methodology Features */}
                <section className="py-24 px-6 border-t border-border">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-16 text-center">
                            <ScrollReveal>
                                <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">
                                    Diferenciais da <span className="text-brand-electric">Metodologia</span>
                                </h2>
                            </ScrollReveal>
                        </div>
                        <motion.div
                            variants={staggerContainer}
                            initial="initial"
                            whileInView="whileInView"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                        >
                            {[
                                { icon: Sparkles, label: "40+ Ferramentas", desc: "Do essencial ao especializado, organizadas por prioridade" },
                                { icon: Layers, label: "Modular e Flexível", desc: "Workshops de 8h até programas de 96h" },
                                { icon: Target, label: "70-90% Prática", desc: "Criando materiais reais prontos para usar" },
                                { icon: Award, label: "Aplicação Imediata", desc: "Cada aula resulta em recursos prontos" },
                            ].map((item) => (
                                <motion.div key={item.label} variants={staggerItem} className="text-center">
                                    <div className="w-16 h-16 rounded-xs bg-brand-electric/10 flex items-center justify-center mx-auto mb-6">
                                        <item.icon className="w-8 h-8 text-brand-electric" />
                                    </div>
                                    <h3 className="text-lg font-black uppercase tracking-tight mb-2">{item.label}</h3>
                                    <p className="text-sm text-muted-foreground font-medium">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </GlobalLayout>
    );
}
