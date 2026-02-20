import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore, useUIStore } from '../hooks/useStore';
import {
    LayoutDashboard, Users, FolderOpen, Calendar, FileText,
    BookTemplate, DollarSign, MessageSquare, Settings, CreditCard,
    Scale, Menu, X, Bell, Search, ChevronDown, LogOut, User
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
    { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Clientes', path: '/app/clientes', icon: Users },
    { label: 'Processos', path: '/app/processos', icon: FolderOpen },
    { label: 'Prazos', path: '/app/prazos', icon: Calendar },
    { label: 'Petições IA', path: '/app/peticoes', icon: FileText },
    { label: 'Modelos', path: '/app/modelos', icon: BookTemplate },
    { label: 'Financeiro', path: '/app/financeiro', icon: DollarSign },
    { label: 'Chat IA', path: '/app/chat-ia', icon: MessageSquare },
    { label: 'Configurações', path: '/app/configuracoes', icon: Settings },
    { label: 'Assinatura', path: '/app/assinatura', icon: CreditCard },
];

/**
 * Layout do dashboard interno com sidebar e topbar.
 */
export default function DashboardLayout() {
    const { user, logout } = useAuthStore();
    const { sidebarOpen, toggleSidebar, sidebarMobileOpen, toggleMobileSidebar, closeMobileSidebar } = useUIStore();
    const location = useLocation();
    const navigate = useNavigate();
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-dark-950 text-white overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            {sidebarMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    onClick={closeMobileSidebar}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:static inset-y-0 left-0 z-50
          ${sidebarOpen ? 'w-64' : 'w-20'}
          ${sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-dark-900 border-r border-dark-800 flex flex-col
          transition-all duration-300 ease-in-out
        `}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-dark-800">
                    <Link to="/app/dashboard" className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Scale className="w-5 h-5 text-white" />
                        </div>
                        {sidebarOpen && <span className="text-lg font-bold gradient-text">JurIA</span>}
                    </Link>
                    <button onClick={closeMobileSidebar} className="lg:hidden text-dark-400 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={closeMobileSidebar}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 group
                  ${isActive
                                        ? 'bg-primary-500/15 text-primary-400 shadow-sm'
                                        : 'text-dark-400 hover:bg-dark-800 hover:text-white'
                                    }
                `}
                                title={!sidebarOpen ? item.label : undefined}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-400' : 'text-dark-500 group-hover:text-primary-400'} transition-colors`} />
                                {sidebarOpen && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Sidebar Footer */}
                {sidebarOpen && (
                    <div className="p-4 border-t border-dark-800">
                        <div className="bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-lg p-3 border border-primary-500/20">
                            <p className="text-xs text-primary-300 font-medium">Plano {user?.plano || 'Profissional'}</p>
                            <p className="text-xs text-dark-400 mt-1">145/200 petições usadas</p>
                            <div className="mt-2 bg-dark-800 rounded-full h-1.5">
                                <div className="bg-gradient-to-r from-primary-500 to-purple-500 h-1.5 rounded-full" style={{ width: '72%' }} />
                            </div>
                        </div>
                    </div>
                )}
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-dark-900/80 backdrop-blur-lg border-b border-dark-800 flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={toggleMobileSidebar} className="lg:hidden text-dark-400 hover:text-white">
                            <Menu className="w-6 h-6" />
                        </button>
                        <button onClick={toggleSidebar} className="hidden lg:block text-dark-400 hover:text-white">
                            <Menu className="w-5 h-5" />
                        </button>
                        {/* Search */}
                        <div className="hidden sm:flex items-center bg-dark-800 rounded-lg px-3 py-2 w-64 lg:w-80 border border-dark-700 focus-within:border-primary-500/50 transition-colors">
                            <Search className="w-4 h-4 text-dark-500 mr-2" />
                            <input
                                type="text"
                                placeholder="Buscar processos, clientes..."
                                className="bg-transparent text-sm text-white placeholder-dark-500 outline-none flex-1"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Notifications */}
                        <button className="relative p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                        </button>

                        {/* User Menu */}
                        <div className="relative">
                            <button
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-dark-800 transition-colors"
                            >
                                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full flex items-center justify-center">
                                    <User className="w-4 h-4 text-white" />
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-sm font-medium text-white">{user?.nome || 'Dr. Carlos'}</p>
                                    <p className="text-xs text-dark-400">{user?.oab || 'OAB/SP 123.456'}</p>
                                </div>
                                <ChevronDown className="w-4 h-4 text-dark-400 hidden sm:block" />
                            </button>

                            {userMenuOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-dark-800 rounded-xl border border-dark-700 shadow-xl py-2 animate-fade-in z-50">
                                    <Link to="/app/configuracoes" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-700 hover:text-white transition-colors">
                                        <Settings className="w-4 h-4" /> Configurações
                                    </Link>
                                    <Link to="/app/assinatura" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-dark-300 hover:bg-dark-700 hover:text-white transition-colors">
                                        <CreditCard className="w-4 h-4" /> Assinatura
                                    </Link>
                                    <hr className="my-2 border-dark-700" />
                                    <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-dark-700 w-full text-left transition-colors">
                                        <LogOut className="w-4 h-4" /> Sair
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
