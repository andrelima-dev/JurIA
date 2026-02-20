import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { mockChatMessages } from '../../mocks/data';

export default function ChatIA() {
    const [messages, setMessages] = useState(mockChatMessages);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = {
            id: Date.now(),
            tipo: 'user',
            texto: input,
            timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        // Simula resposta da IA
        await new Promise(r => setTimeout(r, 1500));

        const respostas = [
            `Com base na sua pergunta, posso esclarecer que:\n\nDe acordo com a legislação brasileira vigente e a jurisprudência consolidada dos tribunais superiores, a matéria envolve aspectos relevantes.\n\n**Fundamentos legais:**\n• Código Civil, arts. 186, 187 e 927\n• Código de Processo Civil, arts. 319 e seguintes\n• Súmulas aplicáveis do STJ\n\nDeseja que eu aprofunde em algum desses pontos ou elabore uma petição?`,
            `Analisando sua consulta, destaco:\n\n1. **Aspecto legal**: A questão encontra respaldo na legislação atual\n2. **Jurisprudência**: Os tribunais têm se posicionado favoravelmente\n3. **Prazo**: Atenção ao prazo prescricional aplicável\n\n**Recomendação:** Sugiro documentar todas as evidências e preparar uma petição fundamentada.\n\nPosso ajudar com a elaboração da peça processual?`,
            `Sobre essa questão jurídica, é importante considerar:\n\n**Base Legal:**\nO art. 5º da Constituição Federal garante os direitos fundamentais envolvidos neste caso.\n\n**Jurisprudência Relevante:**\nO STJ tem entendimento consolidado na Súmula XXX sobre essa matéria.\n\n**Estratégia Recomendada:**\n1. Reunir documentação comprobatória\n2. Verificar prazos prescricionais\n3. Elaborar petição fundamentada\n\nGostaria que eu gerasse um modelo de petição para este caso?`,
        ];

        const aiMsg = {
            id: Date.now() + 1,
            tipo: 'assistant',
            texto: respostas[Math.floor(Math.random() * respostas.length)],
            timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, aiMsg]);
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const sugestoes = [
        'Quais os prazos para recurso de apelação?',
        'Como contestar uma ação de cobrança?',
        'Requisitos para habeas corpus',
        'Diferença entre danos morais e materiais',
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-7rem)] animate-fade-in">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-white">Chat IA Jurídico</h1>
                <p className="text-dark-400 text-sm mt-1">Tire suas dúvidas jurídicas com inteligência artificial</p>
            </div>

            <div className="flex-1 bg-dark-800/50 rounded-2xl border border-dark-700/50 flex flex-col overflow-hidden">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.tipo === 'user' ? 'justify-end' : ''} animate-fade-in`}>
                            {msg.tipo === 'assistant' && (
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            )}
                            <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${msg.tipo === 'user'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-dark-700/50 text-dark-200'
                                }`}>
                                <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.texto}</div>
                                <p className={`text-xs mt-2 ${msg.tipo === 'user' ? 'text-primary-200' : 'text-dark-500'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                            {msg.tipo === 'user' && (
                                <div className="w-8 h-8 rounded-xl bg-dark-600 flex items-center justify-center flex-shrink-0">
                                    <User className="w-4 h-4 text-dark-300" />
                                </div>
                            )}
                        </div>
                    ))}

                    {loading && (
                        <div className="flex gap-3 animate-fade-in">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-dark-700/50 rounded-2xl px-4 py-3">
                                <div className="flex items-center gap-2 text-sm text-dark-400">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Analisando sua pergunta...
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggestions */}
                {messages.length <= 3 && (
                    <div className="px-4 pb-2">
                        <p className="text-xs text-dark-500 mb-2">Sugestões:</p>
                        <div className="flex flex-wrap gap-2">
                            {sugestoes.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => setInput(s)}
                                    className="text-xs bg-dark-700/50 hover:bg-dark-700 text-dark-300 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-dark-700">
                    <div className="flex items-end gap-3">
                        <div className="flex-1 bg-dark-700/50 rounded-xl border border-dark-600 focus-within:border-primary-500/50 transition-colors">
                            <textarea
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Digite sua pergunta jurídica..."
                                className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder-dark-500 outline-none resize-none max-h-32"
                                rows={1}
                            />
                        </div>
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            className="w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 rounded-xl flex items-center justify-center transition-all disabled:opacity-50 flex-shrink-0"
                        >
                            <Send className="w-4 h-4 text-white" />
                        </button>
                    </div>
                    <p className="text-xs text-dark-600 mt-2 text-center">JurIA pode cometer erros. Sempre verifique as informações jurídicas.</p>
                </div>
            </div>
        </div>
    );
}
