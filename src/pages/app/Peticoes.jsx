import { useState } from 'react';
import { Sparkles, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, Download, Copy, FileText, Loader2 } from 'lucide-react';

export default function Peticoes() {
    const [descricao, setDescricao] = useState('');
    const [conteudo, setConteudo] = useState('');
    const [gerando, setGerando] = useState(false);
    const [tipoPeticao, setTipoPeticao] = useState('inicial-civel');

    const gerarPeticao = async () => {
        if (!descricao.trim()) return;
        setGerando(true);
        // Simula geração com IA
        await new Promise(r => setTimeout(r, 2500));
        setConteudo(`EXCELENTÍSSIMO(A) SENHOR(A) DOUTOR(A) JUIZ(A) DE DIREITO DA ___ VARA CÍVEL DA COMARCA DE ___


${descricao ? `Considerando os fatos narrados: "${descricao}"\n\n` : ''}FULANO DE TAL, brasileiro(a), [estado civil], [profissão], portador(a) do RG nº ___ e CPF nº ___, residente e domiciliado(a) na [endereço completo], por seu(sua) advogado(a) que esta subscreve, conforme procuração anexa, vem, respeitosamente, perante Vossa Excelência, propor a presente

AÇÃO DE INDENIZAÇÃO POR DANOS MORAIS E MATERIAIS

em face de CICLANO DE TAL, [qualificação completa], pelos fatos e fundamentos a seguir expostos.

I - DOS FATOS

O(A) Autor(a) mantinha relação [descrever relação] com o(a) Réu(é), quando em [data], ocorreu [descrever fato gerador do dano].

A conduta do(a) Réu(é) causou ao(à) Autor(a) danos de natureza moral e material, conforme se demonstrará a seguir.

II - DO DIREITO

A conduta do(a) Réu(é) configura ato ilícito, nos termos do artigo 186 do Código Civil, que dispõe: "Aquele que, por ação ou omissão voluntária, negligência ou imprudência, violar direito e causar dano a outrem, ainda que exclusivamente moral, comete ato ilícito."

O dever de indenizar encontra fundamento no artigo 927 do Código Civil: "Aquele que, por ato ilícito (arts. 186 e 187), causar dano a outrem, fica obrigado a repará-lo."

A jurisprudência do Superior Tribunal de Justiça é pacífica no sentido de que o dano moral, em casos como o presente, é presumido (in re ipsa), dispensando prova do efetivo prejuízo.

III - DOS DANOS MORAIS

Os danos morais sofridos pelo(a) Autor(a) são evidentes, configurando lesão à honra, dignidade e integridade psicológica.

O montante indenizatório deve ser fixado em valor que cumpra tanto a função compensatória quanto a pedagógica, desestimulando a reiteração da conduta ilícita.

IV - DOS DANOS MATERIAIS

O(A) Autor(a) sofreu prejuízos materiais no valor de R$ [valor], conforme documentos comprobatórios anexos.

V - DO PEDIDO

Ante o exposto, requer:

a) A citação do(a) Réu(é) para, querendo, contestar a presente ação no prazo legal;
b) A concessão dos benefícios da justiça gratuita, nos termos do art. 98 do CPC;
c) A procedência total dos pedidos, com a condenação do(a) Réu(é) ao pagamento de:
   - Indenização por danos morais no valor de R$ [valor];
   - Indenização por danos materiais no valor de R$ [valor];
d) A condenação do(a) Réu(é) ao pagamento das custas processuais e honorários advocatícios;
e) A produção de todas as provas admitidas em direito.

Dá-se à causa o valor de R$ [valor].

Nestes termos,
pede deferimento.

[Cidade], [data].

_________________________
Advogado(a) - OAB/__ nº ___`);
        setGerando(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Petições com IA</h1>
                <p className="text-dark-400 text-sm mt-1">Gere petições completas automaticamente com inteligência artificial</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Panel - AI Input */}
                <div className="space-y-4">
                    <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary-400" /> Gerar com IA
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">Tipo de Petição</label>
                                <select
                                    value={tipoPeticao}
                                    onChange={e => setTipoPeticao(e.target.value)}
                                    className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary-500/50"
                                >
                                    <option value="inicial-civel">Petição Inicial Cível</option>
                                    <option value="contestacao">Contestação</option>
                                    <option value="recurso">Recurso de Apelação</option>
                                    <option value="trabalhista">Reclamação Trabalhista</option>
                                    <option value="habeas-corpus">Habeas Corpus</option>
                                    <option value="mandado-seguranca">Mandado de Segurança</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">Descreva o caso</label>
                                <textarea
                                    value={descricao}
                                    onChange={e => setDescricao(e.target.value)}
                                    className="w-full bg-dark-700/50 border border-dark-600 rounded-xl px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 min-h-[160px] resize-none"
                                    placeholder="Ex: Meu cliente sofreu um acidente de trânsito por culpa do réu, que avançou o sinal vermelho. Houve danos materiais no veículo (R$ 15.000) e o cliente ficou 30 dias sem poder trabalhar..."
                                />
                            </div>

                            <button
                                onClick={gerarPeticao}
                                disabled={gerando || !descricao.trim()}
                                className="w-full bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-500/25 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {gerando ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Gerando petição...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        Gerar Petição com IA
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Recent petitions */}
                    <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-6">
                        <h3 className="text-sm font-semibold text-dark-300 mb-3">Petições Recentes</h3>
                        <div className="space-y-2">
                            {[
                                { titulo: 'Danos Morais - Maria Silva', data: '15/02/2026' },
                                { titulo: 'Contestação Trabalhista', data: '10/02/2026' },
                                { titulo: 'Recurso de Apelação', data: '20/01/2026' },
                            ].map((p, i) => (
                                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-dark-700/50 cursor-pointer transition-colors">
                                    <FileText className="w-4 h-4 text-dark-500" />
                                    <div>
                                        <p className="text-sm text-white">{p.titulo}</p>
                                        <p className="text-xs text-dark-500">{p.data}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel - Editor */}
                <div className="lg:col-span-2 bg-dark-800/50 rounded-2xl border border-dark-700/50 flex flex-col overflow-hidden">
                    {/* Toolbar */}
                    <div className="flex items-center gap-1 p-3 border-b border-dark-700 flex-wrap">
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><Bold className="w-4 h-4" /></button>
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><Italic className="w-4 h-4" /></button>
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><Underline className="w-4 h-4" /></button>
                        <div className="w-px h-6 bg-dark-700 mx-1" />
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><AlignLeft className="w-4 h-4" /></button>
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><AlignCenter className="w-4 h-4" /></button>
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><AlignRight className="w-4 h-4" /></button>
                        <div className="w-px h-6 bg-dark-700 mx-1" />
                        <button className="p-2 rounded hover:bg-dark-700 text-dark-300 transition-colors"><List className="w-4 h-4" /></button>
                        <div className="flex-1" />
                        <button onClick={() => navigator.clipboard?.writeText(conteudo)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-300 text-xs font-medium transition-colors">
                            <Copy className="w-3.5 h-3.5" /> Copiar
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/20 hover:bg-primary-500/30 text-primary-400 text-xs font-medium transition-colors">
                            <Download className="w-3.5 h-3.5" /> Exportar PDF
                        </button>
                    </div>

                    {/* Editor area */}
                    <div className="flex-1 p-6">
                        {conteudo ? (
                            <textarea
                                value={conteudo}
                                onChange={e => setConteudo(e.target.value)}
                                className="w-full h-full bg-transparent text-white text-sm leading-relaxed outline-none resize-none min-h-[500px] font-mono"
                            />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full min-h-[500px] text-center">
                                <div className="w-20 h-20 bg-dark-700/50 rounded-2xl flex items-center justify-center mb-4">
                                    <FileText className="w-10 h-10 text-dark-600" />
                                </div>
                                <h3 className="text-lg font-medium text-dark-400 mb-2">Nenhuma petição aberta</h3>
                                <p className="text-sm text-dark-500 max-w-sm">
                                    Descreva o caso no painel lateral e clique em "Gerar Petição com IA" para começar.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
