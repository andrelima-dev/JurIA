import { CheckCircle, X, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockPlanos } from '../../mocks/data';

export default function Planos() {
    return (
        <div className="py-20">
            {/* Header */}
            <section className="py-16 text-center relative">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-950/20 to-transparent" />
                <div className="relative max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
                        Planos e <span className="gradient-text">Preços</span>
                    </h1>
                    <p className="text-lg text-dark-300 max-w-2xl mx-auto">
                        Escolha o plano ideal para o seu escritório. Todos incluem 7 dias de teste grátis.
                    </p>
                </div>
            </section>

            {/* Plans */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mockPlanos.map((plano) => (
                        <div
                            key={plano.id}
                            className={`relative bg-dark-800/50 rounded-2xl p-6 border ${plano.popular
                                    ? 'border-primary-500/50 shadow-lg shadow-primary-500/10'
                                    : 'border-dark-700/50'
                                } card-hover flex flex-col`}
                        >
                            {plano.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <div className="bg-gradient-to-r from-primary-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-white" /> Mais Popular
                                    </div>
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-white mb-2">{plano.nome}</h3>
                                <div className="flex items-baseline justify-center gap-1">
                                    {plano.preco ? (
                                        <>
                                            <span className="text-sm text-dark-400">R$</span>
                                            <span className="text-4xl font-extrabold text-white">{plano.preco}</span>
                                            <span className="text-dark-400">/{plano.periodo}</span>
                                        </>
                                    ) : (
                                        <span className="text-2xl font-bold text-white">Sob consulta</span>
                                    )}
                                </div>
                            </div>

                            <ul className="space-y-3 mb-8 flex-1">
                                {plano.recursos.map((recurso, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-dark-300">{recurso}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/register"
                                className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm transition-all ${plano.popular
                                        ? 'bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white shadow-lg shadow-primary-500/20'
                                        : 'bg-dark-700 hover:bg-dark-600 text-white'
                                    }`}
                            >
                                {plano.preco ? 'Assinar agora' : 'Fale conosco'}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Comparison Table */}
            <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-white text-center mb-10">Comparação detalhada</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-dark-700">
                                <th className="text-left py-4 px-4 text-dark-400 font-medium">Recurso</th>
                                <th className="text-center py-4 px-4 text-white font-semibold">Starter</th>
                                <th className="text-center py-4 px-4 text-primary-400 font-semibold">Profissional</th>
                                <th className="text-center py-4 px-4 text-white font-semibold">Escritório</th>
                                <th className="text-center py-4 px-4 text-white font-semibold">Enterprise</th>
                            </tr>
                        </thead>
                        <tbody className="text-dark-300">
                            {[
                                ['Petições/mês', '50', '200', 'Ilimitadas', 'Ilimitadas'],
                                ['Clientes', '30', '100', 'Ilimitados', 'Ilimitados'],
                                ['Usuários', '1', '3', '10', 'Ilimitados'],
                                ['IA para petições', true, true, true, true],
                                ['IA Avançada (GPT-4)', false, true, true, true],
                                ['Modelos prontos', 'Básicos', 'Todos', 'Todos', 'Personalizados'],
                                ['Relatórios', 'Básico', 'Avançado', 'Personalizado', 'Personalizado'],
                                ['API de integração', false, false, true, true],
                                ['Suporte', 'Email', 'Prioritário', '24/7', 'Dedicado'],
                                ['SLA garantido', false, false, false, true],
                            ].map(([label, ...values], i) => (
                                <tr key={i} className="border-b border-dark-800 hover:bg-dark-800/30 transition-colors">
                                    <td className="py-3 px-4 text-dark-300">{label}</td>
                                    {values.map((val, j) => (
                                        <td key={j} className="text-center py-3 px-4">
                                            {typeof val === 'boolean' ? (
                                                val ? <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" /> : <X className="w-5 h-5 text-dark-600 mx-auto" />
                                            ) : (
                                                <span>{val}</span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
