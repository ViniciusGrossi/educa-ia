import { LucideIcon, Shield, Wifi, BookOpen, Users } from "lucide-react";

export interface DiagnosticPillar {
    id: string;
    name: string;
    description: string;
    icon: LucideIcon;
    color: string;
    questions: DiagnosticQuestion[];
}

export interface DiagnosticQuestion {
    id: string;
    text: string;
    options: { label: string; value: number }[];
}

export interface DiagnosticResult {
    pillarId: string;
    score: number; // 0-100
    recommendation: string;
}

export const DIAGNOSTIC_PILLARS: DiagnosticPillar[] = [
    {
        id: "governanca",
        name: "Governança",
        description: "Políticas de uso, LGPD e ética no uso de IA.",
        icon: Shield,
        color: "#7C3AED",
        questions: [
            {
                id: "g1",
                text: "A sua instituição possui diretrizes claras sobre o uso de IA Generativa em sala de aula?",
                options: [
                    { label: "Sim, documentadas e divulgadas", value: 100 },
                    { label: "Sim, mas informais", value: 50 },
                    { label: "Não possui", value: 0 },
                ],
            },
            {
                id: "g2",
                text: "Existem políticas de detecção e combate ao plágio assistido por IA?",
                options: [
                    { label: "Sim, com ferramentas e protocolos", value: 100 },
                    { label: "Apenas orientações verbais", value: 50 },
                    { label: "Não", value: 0 },
                ],
            },
        ],
    },
    {
        id: "infraestrutura",
        name: "Infraestrutura",
        description: "Conectividade e acesso a ferramentas de IA.",
        icon: Wifi,
        color: "#3B82F6",
        questions: [
            {
                id: "i1",
                text: "Os professores possuem acesso estável à internet e dispositivos em sala de aula?",
                options: [
                    { label: "Sim, totalmente equipados", value: 100 },
                    { label: "Parcialmente", value: 50 },
                    { label: "Raramente ou nunca", value: 0 },
                ],
            },
            {
                id: "i2",
                text: "A escola oferece licenças ou acesso a ferramentas de IA pagas (ex: Canva Pro, ferramentas de apresentação)?",
                options: [
                    { label: "Sim, para todos", value: 100 },
                    { label: "Para alguns professores", value: 50 },
                    { label: "Não oferece", value: 0 },
                ],
            },
        ],
    },
    {
        id: "pedagogia",
        name: "Pedagogia",
        description: "Integração da IA no currículo e práticas de ensino.",
        icon: BookOpen,
        color: "#10B981",
        questions: [
            {
                id: "p1",
                text: "A IA é utilizada ativamente no planejamento pedagógico (ex: criação de planos de aula, materiais)?",
                options: [
                    { label: "Sim, rotineiramente", value: 100 },
                    { label: "Ocasionalmente", value: 50 },
                    { label: "Não é utilizada", value: 0 },
                ],
            },
            {
                id: "p2",
                text: "Existem projetos interdisciplinares que utilizem ferramentas de IA como parte da metodologia?",
                options: [
                    { label: "Sim, em várias disciplinas", value: 100 },
                    { label: "Iniciativas pontuais", value: 50 },
                    { label: "Não existem", value: 0 },
                ],
            },
        ],
    },
    {
        id: "cultura",
        name: "Cultura & Formação",
        description: "Capacitação docente e liderança em inovação.",
        icon: Users,
        color: "#F59E0B",
        questions: [
            {
                id: "c1",
                text: "O corpo docente já participou de formação prática sobre uso de IA na educação?",
                options: [
                    { label: "Sim, nos últimos 12 meses", value: 100 },
                    { label: "Há mais de 1 ano", value: 50 },
                    { label: "Nunca", value: 0 },
                ],
            },
            {
                id: "c2",
                text: "A liderança da escola demonstra engajamento ativo com a temática de IA educacional?",
                options: [
                    { label: "Sim, é uma prioridade estratégica", value: 100 },
                    { label: "Demonstra interesse, mas sem ações", value: 50 },
                    { label: "Não demonstra interesse", value: 0 },
                ],
            },
        ],
    },
];

export const MATURITY_LEVELS = [
    {
        name: "Iniciante",
        minScore: 0,
        maxScore: 25,
        description: "A instituição está dando os primeiros passos. Recomendamos uma consultoria de diagnóstico completa.",
        color: "#EF4444",
    },
    {
        name: "Em Desenvolvimento",
        minScore: 26,
        maxScore: 50,
        description: "Existem iniciativas, mas falta estruturação. Um plano de implementação pode acelerar a jornada.",
        color: "#F59E0B",
    },
    {
        name: "Intermediário",
        minScore: 51,
        maxScore: 75,
        description: "Boas práticas em andamento. Foco agora deve ser na consolidação e escala.",
        color: "#3B82F6",
    },
    {
        name: "Avançado",
        minScore: 76,
        maxScore: 100,
        description: "Excelência em maturidade de IA! A escola está pronta para ser referência regional.",
        color: "#10B981",
    },
];
