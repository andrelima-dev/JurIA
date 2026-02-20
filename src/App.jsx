import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';

// Páginas Públicas
import Home from './pages/public/Home';
import Funcionalidades from './pages/public/Funcionalidades';
import Planos from './pages/public/Planos';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// Páginas Internas
import Dashboard from './pages/app/Dashboard';
import Clientes from './pages/app/Clientes';
import Processos from './pages/app/Processos';
import Prazos from './pages/app/Prazos';
import Peticoes from './pages/app/Peticoes';
import Modelos from './pages/app/Modelos';
import Financeiro from './pages/app/Financeiro';
import ChatIA from './pages/app/ChatIA';
import Configuracoes from './pages/app/Configuracoes';
import Assinatura from './pages/app/Assinatura';

export default function App() {
    return (
        <Routes>
            {/* Rotas Públicas */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/funcionalidades" element={<Funcionalidades />} />
                <Route path="/planos" element={<Planos />} />
            </Route>

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Rotas Protegidas - Dashboard */}
            <Route
                path="/app"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="clientes" element={<Clientes />} />
                <Route path="processos" element={<Processos />} />
                <Route path="prazos" element={<Prazos />} />
                <Route path="peticoes" element={<Peticoes />} />
                <Route path="modelos" element={<Modelos />} />
                <Route path="financeiro" element={<Financeiro />} />
                <Route path="chat-ia" element={<ChatIA />} />
                <Route path="configuracoes" element={<Configuracoes />} />
                <Route path="assinatura" element={<Assinatura />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
