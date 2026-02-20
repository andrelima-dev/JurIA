# JurIA - Software Jurídico com Inteligência Artificial

Sistema SaaS jurídico completo com frontend em React, Vite e TailwindCSS.

## 🚀 Como executar

```bash
npm install
npm run dev
```

O projeto abrirá automaticamente em `http://localhost:3000`.

## 📋 Funcionalidades

### Páginas Públicas
- **Home** (`/`) - Landing page com hero, benefícios, funcionalidades, depoimentos
- **Funcionalidades** (`/funcionalidades`) - Lista detalhada de recursos
- **Planos** (`/planos`) - Tabela comparativa de planos e preços
- **Login** (`/login`) - Autenticação (qualquer email/senha)
- **Cadastro** (`/register`) - Registro de novo usuário

### Sistema Interno (Dashboard)
- **Dashboard** (`/app/dashboard`) - Métricas, gráficos, atalhos rápidos
- **Clientes** (`/app/clientes`) - CRUD de clientes com busca e filtros
- **Processos** (`/app/processos`) - Tabela de processos com status
- **Prazos** (`/app/prazos`) - Calendário jurídico mensal
- **Petições IA** (`/app/peticoes`) - Editor com geração automática de petições
- **Modelos** (`/app/modelos`) - Biblioteca de modelos jurídicos
- **Financeiro** (`/app/financeiro`) - Controle de receitas, despesas e gráficos
- **Chat IA** (`/app/chat-ia`) - Assistente jurídico com IA
- **Configurações** (`/app/configuracoes`) - Perfil, notificações, tema
- **Assinatura** (`/app/assinatura`) - Plano atual e histórico de pagamentos

## 🛠 Tecnologias
- React 18
- Vite 6
- TailwindCSS 3
- React Router 6
- Zustand (estado global)
- Recharts (gráficos)
- Lucide React (ícones)

## 📁 Estrutura
```
src/
├── components/     # Componentes reutilizáveis
├── hooks/          # Stores Zustand e hooks customizados
├── layouts/        # Layouts público e dashboard
├── mocks/          # Dados mockados
├── pages/
│   ├── app/        # Páginas internas do dashboard
│   └── public/     # Páginas públicas (marketing)
├── routes/         # Rotas protegidas
├── services/       # Serviço de API (mock, preparado para backend)
├── App.jsx
├── main.jsx
└── index.css
```

## 🔐 Autenticação
O sistema usa autenticação mockada. Use qualquer email e senha para entrar.

## 📌 Notas
- Todos os dados são mockados em `src/mocks/data.js`
- A camada de serviço (`src/services/api.js`) está preparada para integração com backend real
- O projeto é totalmente responsivo
