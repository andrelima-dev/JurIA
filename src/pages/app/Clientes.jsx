import { useState } from 'react';
import { Search, Plus, X, Users, Phone, Mail, MapPin, Filter } from 'lucide-react';
import { mockClientes } from '../../mocks/data';

export default function Clientes() {
    const [clientes, setClientes] = useState(mockClientes);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedCliente, setSelectedCliente] = useState(null);
    const [filtroTipo, setFiltroTipo] = useState('Todos');
    const [form, setForm] = useState({ nome: '', email: '', telefone: '', cpf: '', endereco: '', tipo: 'Pessoa Física' });

    const filtered = clientes.filter(c => {
        const matchSearch = c.nome.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
        const matchTipo = filtroTipo === 'Todos' || c.tipo === filtroTipo;
        return matchSearch && matchTipo;
    });

    const handleSave = () => {
        if (selectedCliente) {
            setClientes(clientes.map(c => c.id === selectedCliente.id ? { ...c, ...form } : c));
        } else {
            setClientes([...clientes, { id: Date.now(), ...form, status: 'Ativo', processos: 0, dataCadastro: new Date().toISOString().split('T')[0] }]);
        }
        setShowModal(false);
        setForm({ nome: '', email: '', telefone: '', cpf: '', endereco: '', tipo: 'Pessoa Física' });
        setSelectedCliente(null);
    };

    const handleEdit = (cliente) => {
        setSelectedCliente(cliente);
        setForm({ nome: cliente.nome, email: cliente.email, telefone: cliente.telefone, cpf: cliente.cpf, endereco: cliente.endereco, tipo: cliente.tipo });
        setShowModal(true);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Clientes</h1>
                    <p className="text-dark-400 text-sm mt-1">{clientes.length} clientes cadastrados</p>
                </div>
                <button
                    onClick={() => { setSelectedCliente(null); setForm({ nome: '', email: '', telefone: '', cpf: '', endereco: '', tipo: 'Pessoa Física' }); setShowModal(true); }}
                    className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/25"
                >
                    <Plus className="w-4 h-4" /> Novo Cliente
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center bg-dark-800/50 rounded-xl px-3 py-2.5 border border-dark-700/50 focus-within:border-primary-500/50 transition-colors">
                    <Search className="w-4 h-4 text-dark-500 mr-2" />
                    <input type="text" placeholder="Buscar cliente por nome ou email..." className="bg-transparent text-sm text-white placeholder-dark-500 outline-none flex-1" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-dark-400" />
                    {['Todos', 'Pessoa Física', 'Pessoa Jurídica'].map(tipo => (
                        <button key={tipo} onClick={() => setFiltroTipo(tipo)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filtroTipo === tipo ? 'bg-primary-500/20 text-primary-400' : 'bg-dark-800/50 text-dark-400 hover:text-white'}`}>
                            {tipo}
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
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Nome</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium hidden md:table-cell">Email</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium hidden lg:table-cell">Telefone</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Tipo</th>
                                <th className="text-center py-3 px-4 text-dark-400 font-medium">Processos</th>
                                <th className="text-left py-3 px-4 text-dark-400 font-medium">Status</th>
                                <th className="text-right py-3 px-4 text-dark-400 font-medium">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((c) => (
                                <tr key={c.id} className="border-b border-dark-800 hover:bg-dark-700/30 transition-colors">
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                                                {c.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <span className="text-white font-medium">{c.nome}</span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-dark-300 hidden md:table-cell">{c.email}</td>
                                    <td className="py-3 px-4 text-dark-300 hidden lg:table-cell">{c.telefone}</td>
                                    <td className="py-3 px-4">
                                        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${c.tipo === 'Pessoa Física' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                                            {c.tipo === 'Pessoa Física' ? 'PF' : 'PJ'}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-center text-dark-300">{c.processos}</td>
                                    <td className="py-3 px-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${c.status === 'Ativo' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-dark-600 text-dark-400'}`}>
                                            {c.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-right">
                                        <button onClick={() => handleEdit(c)} className="text-primary-400 hover:text-primary-300 text-xs font-medium transition-colors">
                                            Editar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-dark-800 rounded-2xl border border-dark-700 p-6 w-full max-w-lg animate-fade-in" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">{selectedCliente ? 'Editar Cliente' : 'Novo Cliente'}</h2>
                            <button onClick={() => setShowModal(false)} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-1">Nome</label>
                                <input type="text" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="Nome completo" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-dark-300 mb-1">Email</label>
                                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="email@exemplo.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-dark-300 mb-1">Telefone</label>
                                    <input type="text" value={form.telefone} onChange={e => setForm({ ...form, telefone: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="(11) 99999-9999" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-dark-300 mb-1">CPF/CNPJ</label>
                                    <input type="text" value={form.cpf} onChange={e => setForm({ ...form, cpf: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="000.000.000-00" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-dark-300 mb-1">Tipo</label>
                                    <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50">
                                        <option value="Pessoa Física">Pessoa Física</option>
                                        <option value="Pessoa Jurídica">Pessoa Jurídica</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-1">Endereço</label>
                                <input type="text" value={form.endereco} onChange={e => setForm({ ...form, endereco: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" placeholder="Rua, nº - Cidade/UF" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button onClick={() => setShowModal(false)} className="flex-1 bg-dark-700 hover:bg-dark-600 text-white py-2.5 rounded-xl text-sm font-medium transition-colors">Cancelar</button>
                                <button onClick={handleSave} className="flex-1 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white py-2.5 rounded-xl text-sm font-medium transition-all">Salvar</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
