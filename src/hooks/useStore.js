import { create } from 'zustand';

/**
 * Store global de autenticação usando Zustand.
 * Gerencia estado do usuário logado e funções de login/logout.
 */
export const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,

    login: async (email, senha) => {
        set({ isLoading: true });
        try {
            // Simula autenticação
            await new Promise(resolve => setTimeout(resolve, 800));
            const user = {
                id: 1,
                nome: 'Dr. Carlos Advogado',
                email: email,
                oab: 'OAB/SP 123.456',
                escritorio: 'Advogados Associados',
                avatar: null,
                plano: 'Profissional',
            };
            set({ user, isAuthenticated: true, isLoading: false });
            return true;
        } catch (error) {
            set({ isLoading: false });
            return false;
        }
    },

    logout: () => {
        set({ user: null, isAuthenticated: false });
    },

    updateUser: (dados) => {
        set((state) => ({ user: { ...state.user, ...dados } }));
    },
}));

/**
 * Store para controle do sidebar e tema.
 */
export const useUIStore = create((set) => ({
    sidebarOpen: true,
    sidebarMobileOpen: false,
    theme: 'dark',

    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    toggleMobileSidebar: () => set((state) => ({ sidebarMobileOpen: !state.sidebarMobileOpen })),
    closeMobileSidebar: () => set({ sidebarMobileOpen: false }),
    setTheme: (theme) => set({ theme }),
}));
