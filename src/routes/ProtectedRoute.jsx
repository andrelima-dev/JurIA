import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../hooks/useStore';

/**
 * Componente de rota protegida.
 * Redireciona para login se o usuário não estiver autenticado.
 */
export default function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
