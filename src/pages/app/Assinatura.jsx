import { CheckCircle, ArrowUpRight, CreditCard, Calendar, Star } from 'lucide-react';
import { mockPlanos, mockPagamentos } from '../../mocks/data';

export default function Assinatura() {
    const planoAtual = mockPlanos[1]; // Profissional

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Assinatura</h1>
                <p className="text-dark-400 text-sm mt-1">Gerencie seu plano e pagamentos</p>
            </div>

            {/* Current Plan */}
            <div className="bg-gradient-to-br from-primary-500/10 via-dark-800/50 to-purple-500/10 rounded-2xl border border-primary-500/20 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Star className="w-5 h-5 text-primary-400 fill-primary-400" />
                            <span className="text-sm font-medium text-primary-400">Plano Atual</span>
                        </div>
                        <h2 className="text-3xl font-bold text-white">{planoAtual.nome}</h2>
                        <p className="text-dark-300 mt-1">R$ {planoAtual.preco}/{planoAtual.periodo}</p>
                        <p className="text-sm text-dark-400 mt-2">Próxima cobrança: 01/03/2026</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="bg-dark-700 hover:bg-dark-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
                            Cancelar plano
                        </button>
                        <button className="bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all flex items-center gap-2">
                            <ArrowUpRight className="w-4 h-4" /> Fazer upgrade
                        </button>
                    </div>
                </div>

                {/* Usage */}
                <div className="grid sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-primary-500/10">
                    {[
                        { label: 'Petições usadas', used: 145, total: 200 },
                        { label: 'Clientes cadastrados', used: 83, total: 100 },
                        { label: 'Usuários', used: 2, total: 3 },
                    ].map((u, i) => (
                        <div key={i}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-dark-300">{u.label}</span>
                                <span className="text-white font-medium">{u.used}/{u.total}</span>
                            </div>
                            <div className="bg-dark-800 rounded-full h-2">
                                <div className="bg-gradient-to-r from-primary-500 to-purple-500 h-2 rounded-full transition-all" style={{ width: `${(u.used / u.total) * 100}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Plans */}
            <div>
                <h3 className="text-lg font-semibold text-white mb-4">Alterar Plano</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {mockPlanos.map((p) => (
                        <div key={p.id} className={`bg-dark-800/50 rounded-2xl p-5 border ${p.nome === 'Profissional' ? 'border-primary-500/50' : 'border-dark-700/50'} relative`}>
                            {p.nome === 'Profissional' && (
                                <span className="absolute -top-2.5 left-4 bg-primary-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Atual</span>
                            )}
                            <h4 className="text-lg font-bold text-white">{p.nome}</h4>
                            <div className="mt-2">
                                {p.preco ? (
                                    <span className="text-2xl font-bold text-white">R$ {p.preco}<span className="text-sm text-dark-400 font-normal">/mês</span></span>
                                ) : (
                                    <span className="text-lg font-bold text-white">Sob consulta</span>
                                )}
                            </div>
                            <ul className="mt-4 space-y-2">
                                {p.recursos.slice(0, 4).map((r, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs text-dark-300">
                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> {r}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full mt-4 py-2 rounded-xl text-sm font-medium transition-colors ${p.nome === 'Profissional' ? 'bg-primary-500/20 text-primary-400 cursor-default' :
                                    'bg-dark-700 hover:bg-dark-600 text-white'
                                }`} disabled={p.nome === 'Profissional'}>
                                {p.nome === 'Profissional' ? 'Plano atual' : p.preco ? 'Selecionar' : 'Contato'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment History */}
            <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden">
                <div className="p-4 border-b border-dark-700">
                    <h3 className="text-lg font-semibold text-white">Histórico de Pagamentos</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-dark-700 bg-dark-800/30">
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Data</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Plano</th>
                                <th className="text-right py-3 px-4 text-dark-400 font-medium">Valor</th>
                                <th className="text-center py-3 px-4 text-dark-400 font-medium">Método</th>
                                <th className="text-center py-3 px-4 text-dark-400 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockPagamentos.map(p => (
                                <tr key={p.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors">
                                    <td className="py-3 px-4 text-white">{new Date(p.data).toLocaleDateString('pt-BR')}</td>
                                    <td className="py-3 px-4 text-dark-300">{p.plano}</td>
                                    <td className="py-3 px-4 text-right text-white font-medium">R$ {p.valor}</td>
                                    <td className="py-3 px-4 text-center text-dark-300 flex items-center justify-center gap-1"><CreditCard className="w-3.5 h-3.5" /> {p.metodo}</td>
                                    <td className="py-3 px-4 text-center"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full text-xs font-medium">{p.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
