// Mock de clientes
export const mockClientes = [
    { id: 1, nome: "Maria Silva Santos", email: "maria.silva@email.com", telefone: "(11) 98765-4321", cpf: "123.456.789-00", endereco: "Rua das Flores, 123 - São Paulo/SP", tipo: "Pessoa Física", status: "Ativo", processos: 3, dataCadastro: "2025-08-15" },
    { id: 2, nome: "João Pedro Oliveira", email: "joao.oliveira@email.com", telefone: "(21) 91234-5678", cpf: "987.654.321-00", endereco: "Av. Brasil, 456 - Rio de Janeiro/RJ", tipo: "Pessoa Física", status: "Ativo", processos: 1, dataCadastro: "2025-09-20" },
    { id: 3, nome: "Empresa Tech Solutions LTDA", email: "contato@techsolutions.com", telefone: "(11) 3456-7890", cpf: "12.345.678/0001-90", endereco: "Rua da Tecnologia, 789 - São Paulo/SP", tipo: "Pessoa Jurídica", status: "Ativo", processos: 5, dataCadastro: "2025-06-10" },
    { id: 4, nome: "Ana Carolina Ferreira", email: "ana.ferreira@email.com", telefone: "(31) 99876-5432", cpf: "456.789.123-00", endereco: "Rua Minas Gerais, 321 - Belo Horizonte/MG", tipo: "Pessoa Física", status: "Inativo", processos: 0, dataCadastro: "2025-03-05" },
    { id: 5, nome: "Roberto Carlos Lima", email: "roberto.lima@email.com", telefone: "(41) 98765-1234", cpf: "789.123.456-00", endereco: "Av. Paraná, 654 - Curitiba/PR", tipo: "Pessoa Física", status: "Ativo", processos: 2, dataCadastro: "2025-10-12" },
    { id: 6, nome: "Construtora ABC S.A.", email: "juridico@construtoraabc.com", telefone: "(11) 2345-6789", cpf: "98.765.432/0001-10", endereco: "Rua Engenharia, 100 - São Paulo/SP", tipo: "Pessoa Jurídica", status: "Ativo", processos: 8, dataCadastro: "2025-01-22" },
    { id: 7, nome: "Fernanda Costa Souza", email: "fernanda.souza@email.com", telefone: "(71) 97654-3210", cpf: "321.654.987-00", endereco: "Rua Bahia, 200 - Salvador/BA", tipo: "Pessoa Física", status: "Ativo", processos: 1, dataCadastro: "2025-11-01" },
    { id: 8, nome: "Paulo Ricardo Mendes", email: "paulo.mendes@email.com", telefone: "(51) 96543-2109", cpf: "654.987.321-00", endereco: "Av. RS, 350 - Porto Alegre/RS", tipo: "Pessoa Física", status: "Ativo", processos: 4, dataCadastro: "2025-07-18" },
];

// Mock de processos
export const mockProcessos = [
    { id: 1, numero: "0001234-56.2025.8.26.0100", clienteId: 1, cliente: "Maria Silva Santos", tipo: "Cível", vara: "2ª Vara Cível - SP", status: "Em andamento", fase: "Instrução", valorCausa: 85000, dataAbertura: "2025-08-20", ultimaMovimentacao: "2026-02-15" },
    { id: 2, numero: "0005678-90.2025.8.26.0100", clienteId: 3, cliente: "Empresa Tech Solutions LTDA", tipo: "Trabalhista", vara: "15ª Vara do Trabalho - SP", status: "Em andamento", fase: "Recurso", valorCausa: 250000, dataAbertura: "2025-06-15", ultimaMovimentacao: "2026-02-10" },
    { id: 3, numero: "0009012-34.2025.8.13.0001", clienteId: 5, cliente: "Roberto Carlos Lima", tipo: "Criminal", vara: "1ª Vara Criminal - Curitiba/PR", status: "Aguardando audiência", fase: "Instrução", valorCausa: 0, dataAbertura: "2025-10-20", ultimaMovimentacao: "2026-01-28" },
    { id: 4, numero: "0003456-78.2025.8.26.0100", clienteId: 6, cliente: "Construtora ABC S.A.", tipo: "Cível", vara: "5ª Vara Cível - SP", status: "Em andamento", fase: "Petição Inicial", valorCausa: 1500000, dataAbertura: "2025-02-10", ultimaMovimentacao: "2026-02-18" },
    { id: 5, numero: "0007890-12.2025.8.26.0100", clienteId: 1, cliente: "Maria Silva Santos", tipo: "Família", vara: "3ª Vara da Família - SP", status: "Concluído", fase: "Sentença", valorCausa: 120000, dataAbertura: "2025-08-25", ultimaMovimentacao: "2026-01-15" },
    { id: 6, numero: "0002345-67.2025.8.26.0100", clienteId: 8, cliente: "Paulo Ricardo Mendes", tipo: "Tributário", vara: "1ª Vara da Fazenda - SP", status: "Em andamento", fase: "Contestação", valorCausa: 430000, dataAbertura: "2025-07-30", ultimaMovimentacao: "2026-02-12" },
    { id: 7, numero: "0006789-01.2025.8.26.0100", clienteId: 3, cliente: "Empresa Tech Solutions LTDA", tipo: "Consumidor", vara: "JEC - SP", status: "Aguardando audiência", fase: "Conciliação", valorCausa: 15000, dataAbertura: "2025-12-05", ultimaMovimentacao: "2026-02-01" },
    { id: 8, numero: "0004567-89.2025.8.26.0100", clienteId: 2, cliente: "João Pedro Oliveira", tipo: "Cível", vara: "10ª Vara Cível - RJ", status: "Em andamento", fase: "Instrução", valorCausa: 95000, dataAbertura: "2025-09-25", ultimaMovimentacao: "2026-02-14" },
];

// Mock de prazos
export const mockPrazos = [
    { id: 1, processoId: 1, titulo: "Contestação - Maria Silva", tipo: "Fatal", data: "2026-02-25", hora: "23:59", status: "Pendente", prioridade: "Alta", processo: "0001234-56.2025.8.26.0100" },
    { id: 2, processoId: 2, titulo: "Recurso Ordinário - Tech Solutions", tipo: "Fatal", data: "2026-02-28", hora: "23:59", status: "Pendente", prioridade: "Alta", processo: "0005678-90.2025.8.26.0100" },
    { id: 3, processoId: 3, titulo: "Audiência de Instrução - Roberto Lima", tipo: "Audiência", data: "2026-03-05", hora: "14:00", status: "Pendente", prioridade: "Média", processo: "0009012-34.2025.8.13.0001" },
    { id: 4, processoId: 4, titulo: "Juntada de documentos - Construtora ABC", tipo: "Diligência", data: "2026-03-10", hora: "23:59", status: "Pendente", prioridade: "Média", processo: "0003456-78.2025.8.26.0100" },
    { id: 5, processoId: 6, titulo: "Impugnação - Paulo Mendes", tipo: "Fatal", data: "2026-02-22", hora: "23:59", status: "Pendente", prioridade: "Urgente", processo: "0002345-67.2025.8.26.0100" },
    { id: 6, processoId: 7, titulo: "Audiência de Conciliação - Tech Solutions", tipo: "Audiência", data: "2026-03-15", hora: "10:00", status: "Pendente", prioridade: "Média", processo: "0006789-01.2025.8.26.0100" },
    { id: 7, processoId: 8, titulo: "Réplica - João Oliveira", tipo: "Fatal", data: "2026-03-01", hora: "23:59", status: "Pendente", prioridade: "Alta", processo: "0004567-89.2025.8.26.0100" },
    { id: 8, processoId: 1, titulo: "Perícia técnica - Maria Silva", tipo: "Diligência", data: "2026-03-20", hora: "09:00", status: "Pendente", prioridade: "Baixa", processo: "0001234-56.2025.8.26.0100" },
];

// Mock de petições
export const mockPeticoes = [
    { id: 1, titulo: "Petição Inicial - Danos Morais", cliente: "Maria Silva Santos", processo: "0001234-56.2025.8.26.0100", tipo: "Inicial", status: "Concluída", dataCriacao: "2025-08-20", dataModificacao: "2025-08-22" },
    { id: 2, titulo: "Contestação Trabalhista", cliente: "Empresa Tech Solutions LTDA", processo: "0005678-90.2025.8.26.0100", tipo: "Contestação", status: "Em edição", dataCriacao: "2026-02-10", dataModificacao: "2026-02-15" },
    { id: 3, titulo: "Recurso de Apelação", cliente: "Roberto Carlos Lima", processo: "0009012-34.2025.8.13.0001", tipo: "Recurso", status: "Concluída", dataCriacao: "2026-01-15", dataModificacao: "2026-01-20" },
    { id: 4, titulo: "Petição Inicial Cível", cliente: "Construtora ABC S.A.", processo: "0003456-78.2025.8.26.0100", tipo: "Inicial", status: "Rascunho", dataCriacao: "2026-02-18", dataModificacao: "2026-02-18" },
];

// Mock de modelos
export const mockModelos = [
    { id: 1, titulo: "Petição Inicial Cível", descricao: "Modelo padrão para ações cíveis com pedido de indenização por danos materiais e morais.", categoria: "Cível", uso: 234, icone: "FileText" },
    { id: 2, titulo: "Reclamação Trabalhista", descricao: "Modelo completo para reclamação trabalhista com pedidos de verbas rescisórias.", categoria: "Trabalhista", icone: "Briefcase", uso: 189 },
    { id: 3, titulo: "Contestação Cível", descricao: "Modelo de contestação para ações cíveis com preliminares e mérito.", categoria: "Cível", icone: "Shield", uso: 156 },
    { id: 4, titulo: "Recurso de Apelação", descricao: "Modelo de recurso de apelação para tribunais estaduais.", categoria: "Recursal", icone: "ArrowUpCircle", uso: 98 },
    { id: 5, titulo: "Habeas Corpus", descricao: "Modelo de habeas corpus para garantia do direito de liberdade.", categoria: "Criminal", icone: "Scale", uso: 67 },
    { id: 6, titulo: "Mandado de Segurança", descricao: "Modelo de mandado de segurança contra ato de autoridade coatora.", categoria: "Constitucional", icone: "ShieldCheck", uso: 45 },
    { id: 7, titulo: "Divórcio Consensual", descricao: "Modelo para ação de divórcio consensual com partilha de bens.", categoria: "Família", icone: "Heart", uso: 112 },
    { id: 8, titulo: "Execução de Título", descricao: "Modelo de execução de título extrajudicial para cobrança de dívidas.", categoria: "Cível", icone: "DollarSign", uso: 78 },
];

// Mock de dados financeiros
export const mockFinanceiro = {
    resumo: {
        receitasMes: 45800,
        despesasMes: 12300,
        lucroMes: 33500,
        honorariosPendentes: 28900,
    },
    receitas: [
        { id: 1, descricao: "Honorários - Maria Silva", valor: 8500, data: "2026-02-01", tipo: "Honorário", status: "Pago" },
        { id: 2, descricao: "Honorários - Tech Solutions", valor: 15000, data: "2026-02-05", tipo: "Honorário", status: "Pago" },
        { id: 3, descricao: "Consultoria - Roberto Lima", valor: 3500, data: "2026-02-08", tipo: "Consultoria", status: "Pago" },
        { id: 4, descricao: "Honorários - Construtora ABC", valor: 25000, data: "2026-02-15", tipo: "Honorário", status: "Pendente" },
        { id: 5, descricao: "Honorários - Paulo Mendes", valor: 6800, data: "2026-02-18", tipo: "Honorário", status: "Pago" },
    ],
    despesas: [
        { id: 1, descricao: "Custas processuais", valor: 2500, data: "2026-02-03", tipo: "Custas" },
        { id: 2, descricao: "Aluguel escritório", valor: 4500, data: "2026-02-01", tipo: "Fixo" },
        { id: 3, descricao: "Software jurídico", valor: 149, data: "2026-02-01", tipo: "Fixo" },
        { id: 4, descricao: "Diligências", valor: 800, data: "2026-02-10", tipo: "Variável" },
        { id: 5, descricao: "Material escritório", valor: 350, data: "2026-02-12", tipo: "Variável" },
    ],
    receitasMensais: [
        { mes: "Set", valor: 32000 }, { mes: "Out", valor: 38000 }, { mes: "Nov", valor: 41000 },
        { mes: "Dez", valor: 35000 }, { mes: "Jan", valor: 42000 }, { mes: "Fev", valor: 45800 },
    ],
};

// Mock de mensagens do chat IA
export const mockChatMessages = [
    { id: 1, tipo: "assistant", texto: "Olá! Sou a JurIA, sua assistente jurídica com inteligência artificial. Como posso ajudá-lo hoje?", timestamp: "2026-02-20T10:00:00" },
    { id: 2, tipo: "user", texto: "Preciso saber quais são os prazos prescricionais para ações de danos morais.", timestamp: "2026-02-20T10:01:00" },
    { id: 3, tipo: "assistant", texto: "Os prazos prescricionais para ações de danos morais variam conforme a natureza da relação jurídica:\n\n• **Relações de consumo**: 5 anos (art. 27, CDC)\n• **Responsabilidade civil geral**: 3 anos (art. 206, §3º, V, CC)\n• **Fazenda Pública**: 5 anos (Decreto 20.910/32)\n• **Relações trabalhistas**: 2 anos após a extinção do contrato (art. 7º, XXIX, CF)\n\nDeseja que eu elabore uma petição sobre algum desses casos?", timestamp: "2026-02-20T10:01:30" },
];

// Mock de planos
export const mockPlanos = [
    {
        id: 1, nome: "Starter", preco: 39, periodo: "mês",
        recursos: ["50 petições/mês", "30 clientes", "1 usuário", "IA básica", "Modelos básicos", "Suporte por email"],
        popular: false, cor: "from-blue-500 to-blue-600"
    },
    {
        id: 2, nome: "Profissional", preco: 79, periodo: "mês",
        recursos: ["200 petições/mês", "100 clientes", "3 usuários", "IA avançada", "Todos os modelos", "Suporte prioritário", "Relatórios avançados"],
        popular: true, cor: "from-purple-500 to-purple-600"
    },
    {
        id: 3, nome: "Escritório", preco: 149, periodo: "mês",
        recursos: ["Petições ilimitadas", "Clientes ilimitados", "10 usuários", "IA avançada + GPT-4", "Todos os modelos", "Suporte 24/7", "API de integração", "Relatórios personalizados"],
        popular: false, cor: "from-emerald-500 to-emerald-600"
    },
    {
        id: 4, nome: "Enterprise", preco: null, periodo: "mês",
        recursos: ["Tudo do Escritório", "Usuários ilimitados", "IA personalizada", "Servidor dedicado", "SLA garantido", "Gerente de conta", "Treinamento incluso", "Personalização total"],
        popular: false, cor: "from-amber-500 to-amber-600"
    },
];

// Mock de pagamentos (assinatura)
export const mockPagamentos = [
    { id: 1, data: "2026-02-01", valor: 79, plano: "Profissional", status: "Pago", metodo: "Cartão ****1234" },
    { id: 2, data: "2026-01-01", valor: 79, plano: "Profissional", status: "Pago", metodo: "Cartão ****1234" },
    { id: 3, data: "2025-12-01", valor: 79, plano: "Profissional", status: "Pago", metodo: "Cartão ****1234" },
    { id: 4, data: "2025-11-01", valor: 39, plano: "Starter", status: "Pago", metodo: "Cartão ****1234" },
    { id: 5, data: "2025-10-01", valor: 39, plano: "Starter", status: "Pago", metodo: "Cartão ****1234" },
];
