import { Link } from 'react-router-dom';
import {
    FolderOpen, Users, Calendar, FileText, TrendingUp,
    Clock, AlertTriangle, ArrowUpRight, Plus, ChevronRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { mockProcessos, mockPrazos, mockFinanceiro } from '../../mocks/data';

const stats = [
    { label: 'Processos Ativos', value: '47', change: '+5', icon: FolderOpen, color: 'from-primary-500 to-blue-600', bg: 'bg-primary-500/10' },
    { label: 'Clientes', value: '83', change: '+12', icon: Users, color: 'from-emerald-500 to-emerald-600', bg: 'bg-emerald-500/10' },
    { label: 'Petições Geradas', value: '145', change: '+23', icon: FileText, color: 'from-purple-500 to-purple-600', bg: 'bg-purple-500/10' },
    { label: 'Receita do Mês', value: 'R$ 45.800', change: '+18%', icon: TrendingUp, color: 'from-amber-500 to-amber-600', bg: 'bg-amber-500/10' },
];

const chartData = [
    { mes: 'Set', processos: 12, peticoes: 18 },
    { mes: 'Out', processos: 15, peticoes: 24 },
    { mes: 'Nov', processos: 18, peticoes: 32 },
    { mes: 'Dez', processos: 14, peticoes: 28 },
    { mes: 'Jan', processos: 22, peticoes: 38 },
    { mes: 'Fev', processos: 20, peticoes: 35 },
];

const shortcuts = [
    { label: 'Nova Petição', icon: FileText, path: '/app/peticoes', color: 'from-primary-500 to-blue-600' },
    { label: 'Novo Cliente', icon: Users, path: '/app/clientes', color: 'from-emerald-500 to-emerald-600' },
    { label: 'Novo Processo', icon: FolderOpen, path: '/app/processos', color: 'from-purple-500 to-purple-600' },
    { label: 'Chat IA', icon: FileText, path: '/app/chat-ia', color: 'from-amber-500 to-amber-600' },
];

export default function Dashboard() {
    const prazosProximos = mockPrazos
        .filter(p => p.status === 'Pendente')
        .sort((a, b) => new Date(a.data) - new Date(b.data))
        .slice(0, 5);

    const processosRecentes = mockProcessos.slice(0, 5);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                    <p className="text-dark-400 text-sm mt-1">Bem-vindo de volta, Dr. Carlos</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link
                        to="/app/peticoes"
                        className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/25"
                    >
                        <Plus className="w-4 h-4" /> Nova Petição
                    </Link>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <div key={i} className="bg-dark-800/50 rounded-2xl p-5 border border-dark-700/50 card-hover">
                        <div className="flex items-start justify-between">
                            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center`}>
                                <s.icon className="w-5 h-5 text-primary-400" />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                <ArrowUpRight className="w-3 h-3" /> {s.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-white mt-3">{s.value}</p>
                        <p className="text-sm text-dark-400 mt-1">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Activity Chart */}
                <div className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Atividade Mensal</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="mes" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }}
                            />
                            <Bar dataKey="processos" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Processos" />
                            <Bar dataKey="peticoes" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Petições" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Revenue Chart */}
                <div className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Receita Mensal</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={mockFinanceiro.receitasMensais}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="mes" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickFormatter={v => `${v / 1000}k`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }}
                                formatter={(v) => [`R$ ${v.toLocaleString('pt-BR')}`, 'Receita']}
                            />
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="valor" stroke="#3b82f6" fill="url(#colorRevenue)" strokeWidth={2} name="Receita" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Quick Access & Upcoming Deadlines */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Quick Access */}
                <div className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Atalhos Rápidos</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {shortcuts.map((s, i) => (
                            <Link
                                key={i}
                                to={s.path}
                                className="flex flex-col items-center gap-2 bg-dark-700/50 hover:bg-dark-700 rounded-xl p-4 transition-all hover:-translate-y-0.5 group"
                            >
                                <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <s.icon className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xs font-medium text-dark-300">{s.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Upcoming Deadlines */}
                <div className="lg:col-span-2 bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Próximos Prazos</h3>
                        <Link to="/app/prazos" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
                            Ver todos <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {prazosProximos.map((p) => (
                            <div key={p.id} className="flex items-center gap-4 bg-dark-700/30 rounded-xl p-3 hover:bg-dark-700/50 transition-colors">
                                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${p.prioridade === 'Urgente' ? 'bg-red-500' :
                                        p.prioridade === 'Alta' ? 'bg-amber-500' :
                                            p.prioridade === 'Média' ? 'bg-primary-500' : 'bg-dark-500'
                                    }`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white truncate">{p.titulo}</p>
                                    <p className="text-xs text-dark-400">{p.processo}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <p className="text-sm font-medium text-white">{new Date(p.data).toLocaleDateString('pt-BR')}</p>
                                    <p className={`text-xs ${p.prioridade === 'Urgente' ? 'text-red-400' :
                                            p.prioridade === 'Alta' ? 'text-amber-400' : 'text-dark-400'
                                        }`}>{p.prioridade}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Processes */}
            <div className="bg-dark-800/50 rounded-2xl p-6 border border-dark-700/50">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Processos Recentes</h3>
                    <Link to="/app/processos" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
                        Ver todos <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-dark-700">
                                <th className="text-left py-3 px-3 text-dark-400 font-medium">Processo</th>
                                <th className="text-left py-3 px-3 text-dark-400 font-medium">Cliente</th>
                                <th className="text-left py-3 px-3 text-dark-400 font-medium hidden sm:table-cell">Tipo</th>
                                <th className="text-left py-3 px-3 text-dark-400 font-medium hidden md:table-cell">Fase</th>
                                <th className="text-left py-3 px-3 text-dark-400 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {processosRecentes.map((p) => (
                                <tr key={p.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors">
                                    <td className="py-3 px-3 text-primary-400 font-mono text-xs">{p.numero.substring(0, 20)}...</td>
                                    <td className="py-3 px-3 text-white">{p.cliente}</td>
                                    <td className="py-3 px-3 text-dark-300 hidden sm:table-cell">{p.tipo}</td>
                                    <td className="py-3 px-3 text-dark-300 hidden md:table-cell">{p.fase}</td>
                                    <td className="py-3 px-3">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${p.status === 'Em andamento' ? 'bg-primary-500/10 text-primary-400' :
                                                p.status === 'Concluído' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    'bg-amber-500/10 text-amber-400'
                                            }`}>
                                            {p.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
