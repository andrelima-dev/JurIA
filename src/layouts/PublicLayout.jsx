import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Scale, Menu, X, ArrowRight } from 'lucide-react';

/**
 * Layout público para páginas de marketing (Home, Funcionalidades, Planos, Login, Register).
 */
export default function PublicLayout() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { label: 'Início', path: '/' },
        { label: 'Funcionalidades', path: '/funcionalidades' },
        { label: 'Planos', path: '/planos' },
    ];

    return (
        <div className="min-h-screen bg-dark-950 text-white">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 glass">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Scale className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold gradient-text">JurIA</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`text-sm font-medium transition-colors hover:text-primary-400 ${location.pathname === link.path ? 'text-primary-400' : 'text-dark-300'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                to="/login"
                                className="text-sm font-medium text-dark-300 hover:text-white transition-colors px-4 py-2"
                            >
                                Entrar
                            </Link>
                            <Link
                                to="/register"
                                className="text-sm font-medium bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white px-5 py-2.5 rounded-lg transition-all hover:shadow-lg hover:shadow-primary-500/25 flex items-center gap-2"
                            >
                                Testar grátis <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-dark-300 hover:text-white"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-dark-700/50 animate-fade-in">
                        <div className="px-4 py-4 space-y-3">
                            {navLinks.map(link => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === link.path
                                            ? 'bg-primary-500/10 text-primary-400'
                                            : 'text-dark-300 hover:bg-dark-800'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-3 border-t border-dark-700/50 space-y-2">
                                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-dark-300 hover:text-white">
                                    Entrar
                                </Link>
                                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg text-white text-center">
                                    Testar grátis
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="pt-16">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-dark-900 border-t border-dark-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1">
                            <Link to="/" className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center">
                                    <Scale className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-lg font-bold gradient-text">JurIA</span>
                            </Link>
                            <p className="text-sm text-dark-400 leading-relaxed">
                                Software jurídico com inteligência artificial para advogados modernos.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">Produto</h4>
                            <ul className="space-y-2">
                                <li><Link to="/funcionalidades" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Funcionalidades</Link></li>
                                <li><Link to="/planos" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Planos</Link></li>
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Integrações</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">Empresa</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Sobre nós</a></li>
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Blog</a></li>
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Contato</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Termos de uso</a></li>
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">Privacidade</a></li>
                                <li><a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">LGPD</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-10 pt-8 border-t border-dark-800 text-center">
                        <p className="text-sm text-dark-500">&copy; 2026 JurIA. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
