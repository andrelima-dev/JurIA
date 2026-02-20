import { useState } from 'react';
import { Search, FileText, Briefcase, Shield, ArrowUpCircle, Scale, ShieldCheck, Heart, DollarSign, Eye, Download } from 'lucide-react';
import { mockModelos } from '../../mocks/data';

const iconMap = {
    FileText, Briefcase, Shield, ArrowUpCircle, Scale, ShieldCheck, Heart, DollarSign,
};

const categorias = ['Todas', 'Cível', 'Trabalhista', 'Criminal', 'Recursal', 'Constitucional', 'Família'];

export default function Modelos() {
    const [search, setSearch] = useState('');
    const [categoria, setCategoria] = useState('Todas');

    const filtered = mockModelos.filter(m => {
        const matchSearch = m.titulo.toLowerCase().includes(search.toLowerCase());
        const matchCat = categoria === 'Todas' || m.categoria === categoria;
        return matchSearch && matchCat;
    });

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Modelos Prontos</h1>
                <p className="text-dark-400 text-sm mt-1">Biblioteca de modelos jurídicos para todas as áreas</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center bg-dark-800/50 rounded-xl px-3 py-2.5 border border-dark-700/50 focus-within:border-primary-500/50 transition-colors">
                    <Search className="w-4 h-4 text-dark-500 mr-2" />
                    <input type="text" placeholder="Buscar modelo..." className="bg-transparent text-sm text-white placeholder-dark-500 outline-none flex-1" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    {categorias.map(c => (
                        <button key={c} onClick={() => setCategoria(c)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${categoria === c ? 'bg-primary-500/20 text-primary-400' : 'bg-dark-800/50 text-dark-400 hover:text-white'}`}>
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Models Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((modelo) => {
                    const Icon = iconMap[modelo.icone] || FileText;
                    return (
                        <div key={modelo.id} className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-5 card-hover group flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Icon className="w-6 h-6 text-primary-400" />
                                </div>
                                <span className="bg-dark-700 text-dark-400 px-2 py-0.5 rounded text-xs">{modelo.categoria}</span>
                            </div>
                            <h3 className="text-base font-semibold text-white mb-2">{modelo.titulo}</h3>
                            <p className="text-dark-400 text-sm leading-relaxed flex-1">{modelo.descricao}</p>
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-dark-700/50">
                                <span className="text-xs text-dark-500">{modelo.uso} usos</span>
                                <button className="flex items-center gap-1.5 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">
                                    <FileText className="w-3.5 h-3.5" /> Usar modelo
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
