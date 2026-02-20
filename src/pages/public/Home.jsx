import { Link } from 'react-router-dom';
import {
    ArrowRight, Sparkles, Shield, Clock, Users, FileText,
    MessageSquare, CheckCircle, Star, ChevronRight, Scale,
    Zap, BarChart3, BookOpen
} from 'lucide-react';

const benefits = [
    { icon: Sparkles, title: 'IA Avançada', desc: 'Gere petições completas em segundos com nossa inteligência artificial treinada em milhares de peças jurídicas.' },
    { icon: Clock, title: 'Economia de Tempo', desc: 'Reduza em até 80% o tempo gasto na elaboração de documentos jurídicos.' },
    { icon: Shield, title: 'Segurança Total', desc: 'Seus dados protegidos com criptografia de ponta a ponta e conformidade LGPD.' },
    { icon: BarChart3, title: 'Gestão Integrada', desc: 'Controle clientes, processos, prazos e financeiro em uma única plataforma.' },
];

const features = [
    { icon: FileText, title: 'Petições com IA', desc: 'Descreva o caso e receba uma petição completa e fundamentada.' },
    { icon: Users, title: 'Gestão de Clientes', desc: 'Cadastro completo com histórico de processos e documentos.' },
    { icon: Scale, title: 'Controle de Processos', desc: 'Acompanhe todos os processos com status e movimentações.' },
    { icon: Clock, title: 'Calendário de Prazos', desc: 'Nunca perca um prazo com alertas inteligentes e automáticos.' },
    { icon: BookOpen, title: 'Modelos Prontos', desc: 'Biblioteca com centenas de modelos para todas as áreas.' },
    { icon: MessageSquare, title: 'Chat IA Jurídico', desc: 'Tire dúvidas jurídicas instantaneamente com nosso assistente.' },
];

const steps = [
    { num: '01', title: 'Descreva o caso', desc: 'Insira os detalhes do caso em linguagem natural.' },
    { num: '02', title: 'IA gera a petição', desc: 'Nossa IA analisa e gera uma petição completa e fundamentada.' },
    { num: '03', title: 'Revise e envie', desc: 'Faça ajustes finais e exporte o documento pronto para protocolar.' },
];

const testimonials = [
    { nome: 'Dra. Amanda Martins', cargo: 'Advogada Cível', oab: 'OAB/SP', texto: 'O JurIA revolucionou minha prática. Consigo elaborar petições que antes levavam horas em apenas minutos. A qualidade da IA é impressionante!', rating: 5 },
    { nome: 'Dr. Rafael Souza', cargo: 'Advogado Trabalhista', oab: 'OAB/RJ', texto: 'Melhor investimento que fiz para meu escritório. O controle de prazos e a geração automática de peças me dão uma vantagem competitiva enorme.', rating: 5 },
    { nome: 'Dra. Beatriz Lima', cargo: 'Sócia-fundadora', oab: 'OAB/MG', texto: 'Com o JurIA, nosso escritório triplicou a produtividade. A gestão integrada de clientes e processos é perfeita para escritórios em crescimento.', rating: 5 },
];

export default function Home() {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-950/30" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in">
                            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-6">
                                <Sparkles className="w-4 h-4 text-primary-400" />
                                <span className="text-sm text-primary-300 font-medium">Powered by IA</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                                Crie petições em segundos com{' '}
                                <span className="gradient-text">Inteligência Artificial</span>
                            </h1>

                            <p className="mt-6 text-lg text-dark-300 leading-relaxed max-w-xl">
                                O software jurídico mais avançado do Brasil. Gere petições, gerencie clientes,
                                controle processos e organize prazos — tudo com o poder da IA.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/register"
                                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
                                >
                                    Testar grátis <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link
                                    to="/funcionalidades"
                                    className="inline-flex items-center justify-center gap-2 border border-dark-600 text-white font-medium px-8 py-4 rounded-xl text-lg hover:bg-dark-800 transition-all"
                                >
                                    Ver funcionalidades
                                </Link>
                            </div>

                            <div className="mt-10 flex items-center gap-6">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-purple-400 border-2 border-dark-950 flex items-center justify-center text-xs font-bold text-white">
                                            {['AM', 'RS', 'BL', 'JC'][i - 1]}
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                                    </div>
                                    <p className="text-sm text-dark-400 mt-0.5">+2.500 advogados já usam</p>
                                </div>
                            </div>
                        </div>

                        {/* Hero Image - Mock Dashboard */}
                        <div className="relative animate-slide-up hidden lg:block">
                            <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-4 shadow-2xl backdrop-blur">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <span className="text-xs text-dark-500 ml-2">JurIA — Dashboard</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { label: 'Processos Ativos', value: '47', color: 'from-primary-500/20 to-primary-500/5' },
                                            { label: 'Petições Geradas', value: '145', color: 'from-purple-500/20 to-purple-500/5' },
                                            { label: 'Prazos esta Semana', value: '8', color: 'from-emerald-500/20 to-emerald-500/5' },
                                        ].map((card, i) => (
                                            <div key={i} className={`bg-gradient-to-br ${card.color} rounded-xl p-3 border border-dark-700/30`}>
                                                <p className="text-xs text-dark-400">{card.label}</p>
                                                <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-dark-800/80 rounded-xl p-4 border border-dark-700/30">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Sparkles className="w-4 h-4 text-primary-400" />
                                            <span className="text-sm font-medium text-white">Gerar Petição com IA</span>
                                        </div>
                                        <div className="bg-dark-700/50 rounded-lg p-3 text-sm text-dark-400">
                                            Descreva o caso: "Cliente sofreu acidente de trânsito por culpa..."
                                        </div>
                                        <div className="mt-2 bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg py-2 text-center text-sm font-medium text-white">
                                            ✨ Gerar Petição
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20 bg-dark-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            Por que escolher o <span className="gradient-text">JurIA</span>?
                        </h2>
                        <p className="mt-4 text-dark-400 text-lg max-w-2xl mx-auto">
                            A plataforma completa que transforma a forma como advogados trabalham.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((b, i) => (
                            <div key={i} className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50 card-hover group">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <b.icon className="w-6 h-6 text-primary-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{b.title}</h3>
                                <p className="text-dark-400 text-sm leading-relaxed">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            Funcionalidades <span className="gradient-text">Poderosas</span>
                        </h2>
                        <p className="mt-4 text-dark-400 text-lg max-w-2xl mx-auto">
                            Tudo que você precisa para gerenciar seu escritório com eficiência.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <div key={i} className="bg-dark-800/30 rounded-2xl p-6 border border-dark-700/50 card-hover group">
                                <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center mb-4">
                                    <f.icon className="w-5 h-5 text-primary-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
                                <Link to="/funcionalidades" className="inline-flex items-center gap-1 text-primary-400 text-sm font-medium mt-4 hover:text-primary-300 transition-colors">
                                    Saiba mais <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-20 bg-dark-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            Como <span className="gradient-text">funciona</span>?
                        </h2>
                        <p className="mt-4 text-dark-400 text-lg max-w-2xl mx-auto">
                            Em apenas 3 passos simples, transforme seu trabalho jurídico.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((s, i) => (
                            <div key={i} className="relative text-center">
                                <div className="text-6xl font-extrabold text-primary-500/10 mb-4">{s.num}</div>
                                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/20">
                                    {i === 0 && <FileText className="w-7 h-7 text-white" />}
                                    {i === 1 && <Zap className="w-7 h-7 text-white" />}
                                    {i === 2 && <CheckCircle className="w-7 h-7 text-white" />}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                                <p className="text-dark-400 text-sm">{s.desc}</p>
                                {i < 2 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary-500/50 to-transparent" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            O que nossos <span className="gradient-text">clientes</span> dizem
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50 card-hover">
                                <div className="flex items-center gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, j) => (
                                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-dark-300 text-sm leading-relaxed mb-6">"{t.texto}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-purple-400 flex items-center justify-center text-sm font-bold text-white">
                                        {t.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">{t.nome}</p>
                                        <p className="text-xs text-dark-400">{t.cargo} • {t.oab}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-dark-900/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="bg-gradient-to-br from-primary-500/10 via-dark-800 to-purple-500/10 rounded-3xl p-12 border border-primary-500/20">
                        <Sparkles className="w-10 h-10 text-primary-400 mx-auto mb-6" />
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                            Pronto para transformar sua prática jurídica?
                        </h2>
                        <p className="text-dark-300 text-lg mb-8 max-w-2xl mx-auto">
                            Junte-se a mais de 2.500 advogados que já economizam horas todos os dias com o JurIA.
                            Teste grátis por 7 dias, sem cartão de crédito.
                        </p>
                        <Link
                            to="/register"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold px-10 py-4 rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5"
                        >
                            Começar agora — é grátis <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
