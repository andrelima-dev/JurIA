import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { mockFinanceiro } from '../../mocks/data';

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];
const despesasPorTipo = [
    { name: 'Custas', value: 2500 },
    { name: 'Aluguel', value: 4500 },
    { name: 'Software', value: 149 },
    { name: 'Outros', value: 1150 },
];

export default function Financeiro() {
    const { resumo, receitas, despesas, receitasMensais } = mockFinanceiro;

    const stats = [
        { label: 'Receitas do Mês', valor: `R$ ${resumo.receitasMes.toLocaleString('pt-BR')}`, change: '+18%', up: true, icon: TrendingUp, bg: 'bg-emerald-500/10', color: 'text-emerald-400' },
        { label: 'Despesas do Mês', valor: `R$ ${resumo.despesasMes.toLocaleString('pt-BR')}`, change: '+5%', up: false, icon: TrendingDown, bg: 'bg-red-500/10', color: 'text-red-400' },
        { label: 'Lucro Líquido', valor: `R$ ${resumo.lucroMes.toLocaleString('pt-BR')}`, change: '+22%', up: true, icon: DollarSign, bg: 'bg-primary-500/10', color: 'text-primary-400' },
        { label: 'Honorários Pendentes', valor: `R$ ${resumo.honorariosPendentes.toLocaleString('pt-BR')}`, change: '3 pendentes', up: false, icon: DollarSign, bg: 'bg-amber-500/10', color: 'text-amber-400' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Financeiro</h1>
                <p className="text-dark-400 text-sm mt-1">Controle de receitas, despesas e honorários</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <div key={i} className="bg-dark-800/50 rounded-2xl p-5 border border-dark-700/50">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center`}>
                                <s.icon className={`w-5 h-5 ${s.color}`} />
                            </div>
                            <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${s.up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-dark-700 text-dark-400'}`}>
                                {s.up ? <ArrowUpRight className="w-3 h-3" /> : null} {s.change}
                            </span>
                        </div>
                        <p className="text-xl font-bold text-white">{s.valor}</p>
                        <p className="text-sm text-dark-400 mt-1">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Evolução de Receitas</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={receitasMensais}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="mes" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickFormatter={v => `${v / 1000}k`} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }} formatter={(v) => [`R$ ${v.toLocaleString('pt-BR')}`, 'Receita']} />
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="valor" stroke="#10b981" fill="url(#colorRev)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Despesas por Categoria</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie data={despesasPorTipo} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                                {despesasPorTipo.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }} formatter={(v) => [`R$ ${v.toLocaleString('pt-BR')}`]} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-2">
                        {despesasPorTipo.map((d, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                                    <span className="text-dark-300">{d.name}</span>
                                </div>
                                <span className="text-white font-medium">R$ {d.value.toLocaleString('pt-BR')}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tables */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Receitas */}
                <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden">
                    <div className="p-4 border-b border-dark-700">
                        <h3 className="text-lg font-semibold text-white">Receitas</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-dark-700 bg-dark-800/30">
                                    <th className="text-left py-2.5 px-4 text-dark-400 font-medium">Descrição</th>
                                    <th className="text-right py-2.5 px-4 text-dark-400 font-medium">Valor</th>
                                    <th className="text-center py-2.5 px-4 text-dark-400 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {receitas.map((r) => (
                                    <tr key={r.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors">
                                        <td className="py-2.5 px-4">
                                            <p className="text-white">{r.descricao}</p>
                                            <p className="text-xs text-dark-500">{new Date(r.data).toLocaleDateString('pt-BR')}</p>
                                        </td>
                                        <td className="py-2.5 px-4 text-right text-emerald-400 font-medium">R$ {r.valor.toLocaleString('pt-BR')}</td>
                                        <td className="py-2.5 px-4 text-center">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === 'Pago' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                                                {r.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Despesas */}
                <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden">
                    <div className="p-4 border-b border-dark-700">
                        <h3 className="text-lg font-semibold text-white">Despesas</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-dark-700 bg-dark-800/30">
                                    <th className="text-left py-2.5 px-4 text-dark-400 font-medium">Descrição</th>
                                    <th className="text-right py-2.5 px-4 text-dark-400 font-medium">Valor</th>
                                    <th className="text-center py-2.5 px-4 text-dark-400 font-medium">Tipo</th>
                                </tr>
                            </thead>
                            <tbody>
                                {despesas.map((d) => (
                                    <tr key={d.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors">
                                        <td className="py-2.5 px-4">
                                            <p className="text-white">{d.descricao}</p>
                                            <p className="text-xs text-dark-500">{new Date(d.data).toLocaleDateString('pt-BR')}</p>
                                        </td>
                                        <td className="py-2.5 px-4 text-right text-red-400 font-medium">R$ {d.valor.toLocaleString('pt-BR')}</td>
                                        <td className="py-2.5 px-4 text-center">
                                            <span className="bg-dark-700 text-dark-300 px-2 py-0.5 rounded text-xs">{d.tipo}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
