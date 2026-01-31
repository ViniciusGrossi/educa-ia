"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DIAGNOSTIC_PILLARS, MATURITY_LEVELS, DiagnosticPillar } from "@/constants/diagnostic";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface DiagnosticAnswers {
    [questionId: string]: number;
}

export function MaturityDiagnostic() {
    const [currentPillarIndex, setCurrentPillarIndex] = React.useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [answers, setAnswers] = React.useState<DiagnosticAnswers>({});
    const [showResults, setShowResults] = React.useState(false);

    const currentPillar = DIAGNOSTIC_PILLARS[currentPillarIndex];
    const currentQuestion = currentPillar?.questions[currentQuestionIndex];
    const totalQuestions = DIAGNOSTIC_PILLARS.reduce((acc, p) => acc + p.questions.length, 0);
    const answeredQuestions = Object.keys(answers).length;
    const progress = (answeredQuestions / totalQuestions) * 100;

    const handleAnswer = (value: number) => {
        if (!currentQuestion) return;

        setAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: value
        }));

        // Move to next question or pillar
        if (currentQuestionIndex < currentPillar.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else if (currentPillarIndex < DIAGNOSTIC_PILLARS.length - 1) {
            setCurrentPillarIndex(prev => prev + 1);
            setCurrentQuestionIndex(0);
        } else {
            setShowResults(true);
        }
    };

    const handleBack = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        } else if (currentPillarIndex > 0) {
            setCurrentPillarIndex(prev => prev - 1);
            setCurrentQuestionIndex(DIAGNOSTIC_PILLARS[currentPillarIndex - 1].questions.length - 1);
        }
    };

    const handleReset = () => {
        setAnswers({});
        setCurrentPillarIndex(0);
        setCurrentQuestionIndex(0);
        setShowResults(false);
    };

    const calculatePillarScore = (pillar: DiagnosticPillar): number => {
        const pillarAnswers = pillar.questions.map(q => answers[q.id] ?? 0);
        if (pillarAnswers.length === 0) return 0;
        return pillarAnswers.reduce((a, b) => a + b, 0) / pillarAnswers.length;
    };

    const calculateOverallScore = (): number => {
        const scores = DIAGNOSTIC_PILLARS.map(p => calculatePillarScore(p));
        return scores.reduce((a, b) => a + b, 0) / scores.length;
    };

    const getMaturityLevel = (score: number) => {
        return MATURITY_LEVELS.find(l => score >= l.minScore && score <= l.maxScore) || MATURITY_LEVELS[0];
    };

    if (showResults) {
        const overallScore = calculateOverallScore();
        const level = getMaturityLevel(overallScore);

        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto p-8"
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
                        Resultado do <span className="text-brand-electric">Diagnóstico</span>
                    </h2>
                    <p className="text-muted-foreground font-medium">Análise de maturidade em IA da sua instituição</p>
                </div>

                {/* Overall Score */}
                <div className="bg-secondary/30 border border-border rounded-xs p-8 mb-8 text-center">
                    <div className="text-7xl font-black mb-2" style={{ color: level.color }}>
                        {Math.round(overallScore)}%
                    </div>
                    <div className="text-2xl font-black uppercase tracking-tight mb-4" style={{ color: level.color }}>
                        {level.name}
                    </div>
                    <p className="text-muted-foreground font-medium max-w-xl mx-auto">
                        {level.description}
                    </p>
                </div>

                {/* Pillar Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {DIAGNOSTIC_PILLARS.map(pillar => {
                        const score = calculatePillarScore(pillar);
                        const Icon = pillar.icon;
                        return (
                            <div key={pillar.id} className="bg-secondary/20 border border-border rounded-xs p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div
                                        className="w-10 h-10 rounded-xs flex items-center justify-center"
                                        style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-black uppercase tracking-tight">{pillar.name}</div>
                                        <div className="text-xs text-muted-foreground">{pillar.description}</div>
                                    </div>
                                </div>
                                <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${score}%` }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className="absolute inset-y-0 left-0 rounded-full"
                                        style={{ backgroundColor: pillar.color }}
                                    />
                                </div>
                                <div className="text-right text-sm font-bold mt-2" style={{ color: pillar.color }}>
                                    {Math.round(score)}%
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        onClick={handleReset}
                        variant="outline"
                        className="rounded-xs font-black uppercase tracking-widest text-xs h-14 px-8"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Refazer Diagnóstico
                    </Button>
                    <Button
                        className="bg-brand-electric hover:bg-brand-purple text-white rounded-xs font-black uppercase tracking-widest text-xs h-14 px-8 shadow-neo"
                    >
                        Agendar Consultoria Personalizada
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto p-8">
            {/* Progress Bar */}
            <div className="mb-12">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                        Progresso
                    </span>
                    <span className="text-xs font-black text-brand-electric">
                        {answeredQuestions}/{totalQuestions}
                    </span>
                </div>
                <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                        className="absolute inset-y-0 left-0 bg-brand-electric rounded-full"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Current Pillar Indicator */}
            <div className="flex gap-2 mb-8">
                {DIAGNOSTIC_PILLARS.map((pillar, i) => {
                    const Icon = pillar.icon;
                    const isActive = i === currentPillarIndex;
                    const isCompleted = i < currentPillarIndex;
                    return (
                        <div
                            key={pillar.id}
                            className={cn(
                                "flex-1 p-3 rounded-xs border transition-all",
                                isActive ? "border-brand-electric bg-brand-electric/10" : "border-border",
                                isCompleted && "border-brand-electric/50"
                            )}
                        >
                            <div className="flex items-center gap-2">
                                <Icon className={cn(
                                    "w-4 h-4",
                                    isActive ? "text-brand-electric" : "text-muted-foreground"
                                )} />
                                <span className={cn(
                                    "text-[10px] font-black uppercase tracking-widest hidden sm:inline",
                                    isActive ? "text-brand-electric" : "text-muted-foreground"
                                )}>
                                    {pillar.name}
                                </span>
                                {isCompleted && <CheckCircle2 className="w-3 h-3 text-brand-electric ml-auto" />}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion?.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-secondary/30 border border-border rounded-xs p-8 mb-8"
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-xs text-xs font-black uppercase tracking-widest mb-6"
                        style={{ backgroundColor: `${currentPillar?.color}20`, color: currentPillar?.color }}
                    >
                        {currentPillar && <currentPillar.icon className="w-3 h-3" />}
                        {currentPillar?.name}
                    </div>

                    <h3 className="text-2xl font-bold mb-8 leading-relaxed">
                        {currentQuestion?.text}
                    </h3>

                    <div className="space-y-3">
                        {currentQuestion?.options.map((option, i) => (
                            <motion.button
                                key={option.label}
                                onClick={() => handleAnswer(option.value)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={cn(
                                    "w-full text-left p-4 rounded-xs border transition-all",
                                    "hover:border-brand-electric hover:bg-brand-electric/5",
                                    answers[currentQuestion?.id] === option.value
                                        ? "border-brand-electric bg-brand-electric/10"
                                        : "border-border"
                                )}
                            >
                                <span className="font-bold">{option.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between">
                <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentPillarIndex === 0 && currentQuestionIndex === 0}
                    className="rounded-xs font-black uppercase tracking-widest text-xs"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                </Button>
            </div>
        </div>
    );
}
