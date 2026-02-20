import { useState } from 'react';
import { Search, Plus, Filter, FolderOpen, X } from 'lucide-react';
import { mockProcessos } from '../../mocks/data';

export default function Processos() {
    const [processos] = useState(mockProcessos);
    const [search, setSearch] = useState('');
    const [filtroStatus, setFiltroStatus] = useState('Todos');
    const [showModal, setShowModal] = useState(false);

    const filtered = processos.filter(p => {
        const matchSearch = p.numero.includes(search) || p.cliente.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filtroStatus === 'Todos' || p.status === filtroStatus;
        return matchSearch && matchStatus;
    });

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Processos</h1>
                    <p className="text-dark-400 text-sm mt-1">{processos.length} processos cadastrados</p>
                </div>
                <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/25">
                    <Plus className="w-4 h-4" /> Novo Processo
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center bg-dark-800/50 rounded-xl px-3 py-2.5 border border-dark-700/50 focus-within:border-primary-500/50 transition-colors">
                    <Search className="w-4 h-4 text-dark-500 mr-2" />
                    <input type="text" placeholder="Buscar por número ou cliente..." className="bg-transparent text-sm text-white placeholder-dark-500 outline-none flex-1" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <Filter className="w-4 h-4 text-dark-400" />
                    {['Todos', 'Em andamento', 'Aguardando audiência', 'Concluído'].map(s => (
                        <button key={s} onClick={() => setFiltroStatus(s)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filtroStatus === s ? 'bg-primary-500/20 text-primary-400' : 'bg-dark-800/50 text-dark-400 hover:text-white'}`}>
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-dark-700 bg-dark-800/50">
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Número</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Cliente</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium hidden md:table-cell">Tipo</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium hidden lg:table-cell">Vara</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium hidden md:table-cell">Fase</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Status</th>
                                <th className="text-right py-3 px-4 text-dark-400 font-medium hidden sm:table-cell">Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((p) => (
                                <tr key={p.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors cursor-pointer">
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            <FolderOpen className="w-4 h-4 text-primary-400 flex-shrink-0" />
                                            <span className="text-primary-400 font-mono text-xs">{p.numero.substring(0, 25)}...</span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-white">{p.cliente}</td>
                                    <td className="py-3 px-4 hidden md:table-cell">
                                        <span className="bg-dark-700 text-dark-300 px-2 py-0.5 rounded text-xs">{p.tipo}</span>
                                    </td>
                                    <td className="py-3 px-4 text-dark-300 text-xs hidden lg:table-cell">{p.vara}</td>
                                    <td className="py-3 px-4 text-dark-300 hidden md:table-cell">{p.fase}</td>
                                    <td className="py-3 px-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${p.status === 'Em andamento' ? 'bg-primary-500/10 text-primary-400' :
                                                p.status === 'Concluído' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    'bg-amber-500/10 text-amber-400'
                                            }`}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-right text-dark-300 hidden sm:table-cell">
                                        {p.valorCausa > 0 ? `R$ ${p.valorCausa.toLocaleString('pt-BR')}` : '-'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* New Process Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-dark-800 rounded-2xl border border-dark-700 p-6 w-full max-w-lg animate-fade-in" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">Novo Processo</h2>
                            <button onClick={() => setShowModal(false)} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-dark-300 mb-1">Número do Processo</label>
                                <input type="text" className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="0000000-00.0000.0.00.0000" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-dark-300 mb-1">Cliente</label>
                                    <select className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50">
                                        <option>Selecione...</option>
                                        <option>Maria Silva Santos</option>
                                        <option>João Pedro Oliveira</option>
                                        <option>Tech Solutions LTDA</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm text-dark-300 mb-1">Tipo</label>
                                    <select className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50">
                                        <option>Cível</option>
                                        <option>Trabalhista</option>
                                        <option>Criminal</option>
                                        <option>Tributário</option>
                                        <option>Família</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-dark-300 mb-1">Vara</label>
                                <input type="text" className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="Ex: 2ª Vara Cível - SP" />
                            </div>
                            <div>
                                <label className="block text-sm text-dark-300 mb-1">Valor da Causa (R$)</label>
                                <input type="number" className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="0,00" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button onClick={() => setShowModal(false)} className="flex-1 bg-dark-700 hover:bg-dark-600 text-white py-2.5 rounded-xl text-sm font-medium transition-colors">Cancelar</button>
                                <button onClick={() => setShowModal(false)} className="flex-1 bg-gradient-to-r from-primary-500 to-purple-500 text-white py-2.5 rounded-xl text-sm font-medium transition-all">Salvar</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
