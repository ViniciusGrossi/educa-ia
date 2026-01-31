import Link from "next/link";
import { Sparkles, Linkedin, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-20 px-6 border-t border-border bg-secondary/30 dark:bg-slate-900/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
                <div className="max-w-sm">
                    <Link href="/" className="flex items-center gap-2 mb-8 group">
                        <div className="w-10 h-10 bg-brand-electric rounded-xs flex items-center justify-center group-hover:rotate-12 transition-transform shadow-neo">
                            <Sparkles className="text-white w-6 h-6" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase">
                            Educa<span className="text-brand-electric">+</span>IA
                        </span>
                    </Link>
                    <p className="text-muted-foreground font-medium text-sm leading-relaxed mb-8">
                        Pioneiros em capacitação técnica e governança de IA para instituições de ensino brasileiras.
                        Educação do futuro, hoje.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-background border border-border rounded-xs hover:border-brand-electric transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-background border border-border rounded-xs hover:border-brand-electric transition-colors">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-background border border-border rounded-xs hover:border-brand-electric transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                    <div className="space-y-6">
                        <h4 className="font-black uppercase tracking-widest text-xs">Projeto</h4>
                        <ul className="space-y-4">
                            <li><Link href="/capacitacao" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">Capacitação</Link></li>
                            <li><Link href="/governanca" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">Governança</Link></li>
                            <li><Link href="/ferramentas" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">Ferramentas</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-black uppercase tracking-widest text-xs">Suporte</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">Contato</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">FAQ</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-brand-electric">Privacidade</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-6 col-span-2 sm:col-span-1">
                        <h4 className="font-black uppercase tracking-widest text-xs">Newsletter</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Seu e-mail"
                                className="bg-background border border-border rounded-xs px-4 h-11 text-xs focus:ring-1 focus:ring-brand-electric focus:outline-none w-full"
                            />
                            <button className="bg-brand-electric p-3 rounded-xs text-white hover:bg-brand-purple transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    © 2026 Educa+IA. Todos os direitos reservados.
                </p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                    Design by <span className="text-brand-electric">Antigravity AI</span>
                </p>
            </div>
        </footer>
    );
}

function ArrowRight(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}
