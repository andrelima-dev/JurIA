import {
    FileText, Users, Scale, Clock, MessageSquare, BookOpen,
    DollarSign, Shield, BarChart3, Zap, Search, Bell,
    Brain, Globe, Lock, Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const allFeatures = [
    {
        category: 'Inteligência Artificial',
        items: [
            { icon: Brain, title: 'Geração de Petições com IA', desc: 'Descreva o caso em linguagem natural e receba uma petição completa, fundamentada com legislação e jurisprudência atualizadas.' },
            { icon: MessageSquare, title: 'Assistente Jurídico IA', desc: 'Chat inteligente que responde dúvidas jurídicas, sugere estratégias e auxilia na pesquisa de legislação.' },
            { icon: Zap, title: 'Resumo Automático', desc: 'Resuma documentos extensos, decisões judiciais e contratos em segundos com IA avançada.' },
            { icon: Search, title: 'Pesquisa Inteligente', desc: 'Busque jurisprudência e legislação com processamento de linguagem natural.' },
        ]
    },
    {
        category: 'Gestão de Escritório',
        items: [
            { icon: Users, title: 'Gestão de Clientes', desc: 'Cadastro completo de clientes com histórico de processos, documentos, contatos e timeline de interações.' },
            { icon: Scale, title: 'Controle de Processos', desc: 'Acompanhe todos os processos com status, fases, movimentações e vinculação com clientes e prazos.' },
            { icon: Clock, title: 'Calendário de Prazos', desc: 'Calendário jurídico inteligente com alertas automáticos, cores por prioridade e sincronização com tribunais.' },
            { icon: Bell, title: 'Notificações Inteligentes', desc: 'Receba alertas de prazos, movimentações processuais e atualizações importantes por e-mail e push.' },
        ]
    },
    {
        category: 'Documentos e Modelos',
        items: [
            { icon: FileText, title: 'Editor de Petições', desc: 'Editor profissional com formatação avançada, inserção de citações e exportação em múltiplos formatos.' },
            { icon: BookOpen, title: 'Biblioteca de Modelos', desc: 'Centenas de modelos para todas as áreas do direito, atualizados conforme as mudanças legislativas.' },
            { icon: Globe, title: 'Exportação Multi-formato', desc: 'Exporte documentos em PDF, DOCX, ou envie diretamente para sistemas de tribunais.' },
        ]
    },
    {
        category: 'Financeiro e Segurança',
        items: [
            { icon: DollarSign, title: 'Controle Financeiro', desc: 'Gerencie honorários, custas, receitas e despesas com relatórios detalhados e gráficos.' },
            { icon: BarChart3, title: 'Relatórios e Analytics', desc: 'Dashboards completos com métricas de produtividade, financeiro e performance do escritório.' },
            { icon: Lock, title: 'Segurança LGPD', desc: 'Criptografia de ponta a ponta, backup automático e total conformidade com a LGPD.' },
            { icon: Smartphone, title: 'Acesso Mobile', desc: 'Acesse de qualquer dispositivo. Interface responsiva otimizada para smartphones e tablets.' },
        ]
    },
];

export default function Funcionalidades() {
    return (
        <div className="py-20">
            {/* Header */}
            <section className="py-16 text-center relative">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-950/20 to-transparent" />
                <div className="relative max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
                        Funcionalidades <span className="gradient-text">Completas</span>
                    </h1>
                    <p className="text-lg text-dark-300 max-w-2xl mx-auto">
                        Tudo que um escritório de advocacia moderno precisa, potencializado por inteligência artificial de última geração.
                    </p>
                </div>
            </section>

            {/* Features by category */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                {allFeatures.map((cat, ci) => (
                    <section key={ci}>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-1 h-8 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full" />
                            <h2 className="text-2xl font-bold text-white">{cat.category}</h2>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {cat.items.map((f, i) => (
                                <div key={i} className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50 card-hover group">
                                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <f.icon className="w-6 h-6 text-primary-400" />
                                    </div>
                                    <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                                    <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* CTA */}
            <section className="mt-20 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Experimente todas as funcionalidades</h2>
                    <p className="text-dark-300 mb-8">7 dias grátis. Sem cartão de crédito.</p>
                    <Link
                        to="/register"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-primary-500/25"
                    >
                        Testar grátis agora
                    </Link>
                </div>
            </section>
        </div>
    );
}
