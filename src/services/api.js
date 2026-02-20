// Serviço mock de API - Estruturado para futura integração com backend real
const API_BASE_URL = '/api/v1';

// Simula delay de rede
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Serviço de API Mock
 * Substituir as funções por chamadas fetch reais quando o backend estiver disponível.
 * Exemplo:
 *   const response = await fetch(`${API_BASE_URL}/clientes`);
 *   return response.json();
 */
export const apiService = {
    // Auth
    login: async (email, senha) => {
        await delay(800);
        if (email && senha) {
            return { success: true, user: { id: 1, nome: 'Dr. Carlos Advogado', email, avatar: null, plano: 'Profissional' } };
        }
        throw new Error('Credenciais inválidas');
    },

    register: async (dados) => {
        await delay(800);
        return { success: true, user: { id: 2, ...dados } };
    },

    // Clientes
    getClientes: async () => {
        await delay(300);
        const { mockClientes } = await import('../mocks/data');
        return mockClientes;
    },

    createCliente: async (dados) => {
        await delay(500);
        return { id: Date.now(), ...dados, status: 'Ativo', processos: 0, dataCadastro: new Date().toISOString().split('T')[0] };
    },

    // Processos
    getProcessos: async () => {
        await delay(300);
        const { mockProcessos } = await import('../mocks/data');
        return mockProcessos;
    },

    // Prazos
    getPrazos: async () => {
        await delay(300);
        const { mockPrazos } = await import('../mocks/data');
        return mockPrazos;
    },

    // Petições
    getPeticoes: async () => {
        await delay(300);
        const { mockPeticoes } = await import('../mocks/data');
        return mockPeticoes;
    },

    gerarPeticao: async (descricao) => {
        await delay(2000); // Simula processamento IA
        return {
            texto: `EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___\n\n\n${descricao ? `Considerando os fatos narrados: "${descricao}"\n\n` : ''}FULANO DE TAL, brasileiro(a), [estado civil], [profissão], portador(a) do RG nº ___ e CPF nº ___, residente e domiciliado(a) na [endereço completo], por seu(sua) advogado(a) que esta subscreve, conforme procuração anexa, vem, respeitosamente, perante Vossa Excelência, propor a presente\n\nAÇÃO DE INDENIZAÇÃO POR DANOS MORAIS E MATERIAIS\n\nem face de CICLANO DE TAL, [qualificação completa], pelos fatos e fundamentos a seguir expostos.\n\nI - DOS FATOS\n\nO(A) Autor(a) mantinha relação [descrever relação] com o(a) Réu(é), quando em [data], ocorreu [descrever fato gerador do dano].\n\n[Continuar narração dos fatos...]\n\nII - DO DIREITO\n\nA conduta do(a) Réu(é) configura ato ilícito, nos termos do artigo 186 do Código Civil, que dispõe: "Aquele que, por ação ou omissão voluntária, negligência ou imprudência, violar direito e causar dano a outrem, ainda que exclusivamente moral, comete ato ilícito."\n\nO dever de indenizar encontra fundamento no artigo 927 do Código Civil: "Aquele que, por ato ilícito (arts. 186 e 187), causar dano a outrem, fica obrigado a repará-lo."\n\nIII - DOS DANOS MORAIS\n\nOs danos morais sofridos pelo(a) Autor(a) são evidentes, configurando lesão à honra, dignidade e integridade psicológica.\n\nIV - DO PEDIDO\n\nAnte o exposto, requer:\n\na) A citação do(a) Réu(é) para, querendo, contestar a presente ação;\nb) A procedência total dos pedidos;\nc) A condenação do(a) Réu(é) ao pagamento de indenização por danos morais no valor de R$ [valor];\nd) A condenação do(a) Réu(é) ao pagamento das custas processuais e honorários advocatícios.\n\nDá-se à causa o valor de R$ [valor].\n\nNestes termos,\npede deferimento.\n\n[Cidade], [data].\n\n_________________________\nAdvogado(a) - OAB/__ nº ___`,
        };
    },

    // Modelos
    getModelos: async () => {
        await delay(300);
        const { mockModelos } = await import('../mocks/data');
        return mockModelos;
    },

    // Financeiro
    getFinanceiro: async () => {
        await delay(300);
        const { mockFinanceiro } = await import('../mocks/data');
        return mockFinanceiro;
    },

    // Chat IA
    sendMessage: async (mensagem) => {
        await delay(1500);
        const respostas = [
            `Com base na sua pergunta sobre "${mensagem}", posso informar que:\n\nDe acordo com a legislação brasileira vigente e a jurisprudência consolidada dos tribunais superiores, a matéria em questão envolve aspectos relevantes que devem ser considerados.\n\nRecomendo a análise dos seguintes dispositivos legais:\n• Código Civil, arts. 186, 187 e 927\n• Código de Processo Civil, arts. 319 e seguintes\n• Súmulas aplicáveis do STJ\n\nDeseja que eu aprofunde em algum desses pontos?`,
            `Analisando sua consulta sobre "${mensagem}", destaco os seguintes pontos:\n\n1. **Aspecto legal**: A questão encontra respaldo na legislação atual, conforme precedentes do STF e STJ.\n\n2. **Jurisprudência**: Os tribunais têm se posicionado de forma favorável nesses casos.\n\n3. **Recomendação prática**: Sugiro a elaboração de uma petição fundamentada nos dispositivos mencionados.\n\nPosso ajudar com a elaboração da peça processual?`,
        ];
        return { texto: respostas[Math.floor(Math.random() * respostas.length)] };
    },

    // Planos
    getPlanos: async () => {
        await delay(300);
        const { mockPlanos } = await import('../mocks/data');
        return mockPlanos;
    },

    // Assinatura
    getAssinatura: async () => {
        await delay(300);
        const { mockPagamentos } = await import('../mocks/data');
        return {
            planoAtual: { nome: 'Profissional', preco: 79, proximaCobranca: '2026-03-01' },
            pagamentos: mockPagamentos,
        };
    },
};
