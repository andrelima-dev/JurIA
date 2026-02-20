import { useState } from 'react';
import { User, Mail, Building, Scale, Bell, Moon, Sun, Save, Camera } from 'lucide-react';
import { useAuthStore } from '../../hooks/useStore';

export default function Configuracoes() {
    const { user, updateUser } = useAuthStore();
    const [activeTab, setActiveTab] = useState('perfil');
    const [perfil, setPerfil] = useState({
        nome: user?.nome || 'Dr. Carlos Advogado',
        email: user?.email || 'carlos@advogados.com',
        oab: user?.oab || 'OAB/SP 123.456',
        escritorio: user?.escritorio || 'Advogados Associados',
        telefone: '(11) 98765-4321',
    });
    const [notificacoes, setNotificacoes] = useState({
        email: true, push: true, prazos: true, movimentacoes: true, marketing: false,
    });
    const [tema, setTema] = useState('dark');
    const [saved, setSaved] = useState(false);

    const handleSave = () => { updateUser(perfil); setSaved(true); setTimeout(() => setSaved(false), 2000); };

    const tabs = [
        { id: 'perfil', label: 'Perfil', icon: User },
        { id: 'notificacoes', label: 'Notificações', icon: Bell },
        { id: 'tema', label: 'Aparência', icon: Moon },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Configurações</h1>
                <p className="text-dark-400 text-sm mt-1">Gerencie suas preferências e perfil</p>
            </div>
            <div className="grid lg:grid-cols-4 gap-6">
                <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-3 h-fit">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-primary-500/15 text-primary-400' : 'text-dark-400 hover:bg-dark-700 hover:text-white'}`}>
                                <Icon className="w-4 h-4" /> {tab.label}
                            </button>
                        );
                    })}
                </div>
                <div className="lg:col-span-3 bg-dark-800/50 rounded-2xl border border-dark-700/50 p-6">
                    {activeTab === 'perfil' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-white">Informações do Perfil</h2>
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">CA</div>
                                <button className="flex items-center gap-2 bg-dark-700 hover:bg-dark-600 text-white text-sm px-4 py-2 rounded-xl transition-colors"><Camera className="w-4 h-4" /> Alterar foto</button>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {Object.entries({ nome: 'Nome completo', email: 'Email', oab: 'OAB', escritorio: 'Escritório', telefone: 'Telefone' }).map(([k, l]) => (
                                    <div key={k}>
                                        <label className="block text-sm font-medium text-dark-300 mb-2">{l}</label>
                                        <input type="text" value={perfil[k]} onChange={e => setPerfil({ ...perfil, [k]: e.target.value })} className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50" />
                                    </div>
                                ))}
                            </div>
                            <button onClick={handleSave} className="flex items-center gap-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white font-medium py-2.5 px-6 rounded-xl"><Save className="w-4 h-4" /> {saved ? 'Salvo!' : 'Salvar'}</button>
                        </div>
                    )}
                    {activeTab === 'notificacoes' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-white">Notificações</h2>
                            {[
                                { key: 'email', label: 'Notificações por email', desc: 'Receba updates por email' },
                                { key: 'push', label: 'Notificações push', desc: 'Notificações no navegador' },
                                { key: 'prazos', label: 'Alertas de prazos', desc: 'Alertas de prazos próximos' },
                                { key: 'movimentacoes', label: 'Movimentações', desc: 'Alertas de movimentações processuais' },
                                { key: 'marketing', label: 'Novidades', desc: 'Novos recursos e ofertas' },
                            ].map(n => (
                                <div key={n.key} className="flex items-center justify-between py-3 border-b border-dark-700/50">
                                    <div><p className="text-sm font-medium text-white">{n.label}</p><p className="text-xs text-dark-400">{n.desc}</p></div>
                                    <button onClick={() => setNotificacoes({ ...notificacoes, [n.key]: !notificacoes[n.key] })}
                                        className={`w-11 h-6 rounded-full transition-colors relative ${notificacoes[n.key] ? 'bg-primary-500' : 'bg-dark-600'}`}>
                                        <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform" style={{ left: '2px', transform: notificacoes[n.key] ? 'translateX(20px)' : 'translateX(0)' }} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    {activeTab === 'tema' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-white">Aparência</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[{ id: 'dark', label: 'Modo Escuro', icon: Moon, bg: 'bg-dark-900', bar: 'bg-dark-700' }, { id: 'light', label: 'Modo Claro', icon: Sun, bg: 'bg-gray-100', bar: 'bg-gray-300' }].map(t => (
                                    <button key={t.id} onClick={() => setTema(t.id)} className={`p-4 rounded-xl border-2 transition-all ${tema === t.id ? 'border-primary-500 bg-primary-500/5' : 'border-dark-700'}`}>
                                        <div className="flex items-center gap-3 mb-3"><t.icon className="w-5 h-5 text-primary-400" /><span className="text-white font-medium">{t.label}</span></div>
                                        <div className={`${t.bg} rounded-lg p-3 space-y-2`}><div className={`h-2 w-3/4 ${t.bar} rounded`} /><div className={`h-2 w-1/2 ${t.bar} rounded`} /></div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
