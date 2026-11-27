import { useState } from 'react';
import { cifrarTransposicao } from './utils/transpositionCipher';

const CASOS_TESTE = [
  {
    nome: 'Exemplo Obrigatório 1',
    texto: 'ABCDEFGHIJ',
    colunas: '4',
    chave: '3,1,4,2',
    esperado: 'CGAEIDHBFJ',
  },
  {
    nome: 'Exemplo Integração 2',
    texto: 'ABCDE',
    colunas: '3',
    chave: '2,3,1',
    esperado: 'BECAD',
  },
  {
    nome: 'Espaços e Pontuação',
    texto: 'Ataque ao amanhecer!',
    colunas: '4',
    chave: '4,2,1,3',
    esperado: 'uea!Aa nq mrtaaoehce',
  },
  {
    nome: 'Texto Vazio',
    texto: '',
    colunas: '3',
    chave: '2,1,3',
    esperado: '',
  },
];

export default function App() {
  const [texto, setTexto] = useState('ABCDEFGHIJ');
  const [colunas, setColunas] = useState('4');
  const [chave, setChave] = useState('3,1,4,2');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');
  const [copiado, setCopiado] = useState(false);

  const handleCriptografar = (e) => {
    e.preventDefault();
    setErro('');
    setCopiado(false);

    try {
      const res = cifrarTransposicao(texto, colunas, chave);
      setResultado(res);
    } catch (err) {
      setResultado(null);
      setErro(err.message);
    }
  };

  const aplicarCasoTeste = (caso) => {
    setTexto(caso.texto);
    setColunas(caso.colunas);
    setChave(caso.chave);
    setErro('');
    setCopiado(false);
    try {
      setResultado(cifrarTransposicao(caso.texto, caso.colunas, caso.chave));
    } catch (err) {
      setResultado(null);
      setErro(err.message);
    }
  };

  const handleCopiar = async () => {
    if (!resultado) return;
    // Contrato III: copia exatamente o texto cifrado sem aspas, espaços ou quebras extras
    await navigator.clipboard.writeText(resultado.textoCifrado);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Cabeçalho */}
        <header className="border-b border-slate-800 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Grupo 1 • Transposição por Colunas
              </span>
              <h1 className="text-2xl font-bold text-white mt-1">
                Criptografia em Sistemas Computacionais
              </h1>
            </div>
            <span className="text-xs bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-full text-slate-300">
              Contrato v1.0 • UTF-8 / Preservação Literal
            </span>
          </div>
        </header>

        {/* Atalhos para Testes de Aceite */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
          <p className="text-xs font-medium text-slate-400 mb-2.5">
            Casos de Teste da Especificação (clique para carregar):
          </p>
          <div className="flex flex-wrap gap-2">
            {CASOS_TESTE.map((caso) => (
              <button
                key={caso.nome}
                type="button"
                onClick={() => aplicarCasoTeste(caso)}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                {caso.nome}
              </button>
            ))}
          </div>
        </section>

        {/* Formulário de Entrada */}
        <form
          onSubmit={handleCriptografar}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5 shadow-lg"
        >
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="texto" className="text-sm font-medium text-slate-200">
                Texto Original
              </label>
              <span className="text-xs text-slate-400">
                Tamanho: {Array.from(texto).length} caractere(s)
              </span>
            </div>
            <textarea
              id="texto"
              rows={3}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite a mensagem (espaços, acentos e maiúsculas/minúsculas serão preservados)..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="colunas" className="block text-sm font-medium text-slate-200 mb-1.5">
                Número de Colunas (C)
              </label>
              <input
                id="colunas"
                type="text"
                inputMode="numeric"
                value={colunas}
                onChange={(e) => setColunas(e.target.value)}
                placeholder="Ex: 4"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="chave" className="block text-sm font-medium text-slate-200 mb-1.5">
                Chave de Permutação (ordem de leitura)
              </label>
              <input
                id="chave"
                type="text"
                value={chave}
                onChange={(e) => setChave(e.target.value)}
                placeholder="Ex: 3,1,4,2"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Alerta de Erro Estrito (Contrato IV) */}
          {erro && (
            <div
              role="alert"
              className="bg-red-950/60 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-sm"
            >
              <strong className="font-semibold">Erro de Validação: </strong>
              {erro}
            </div>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-lg transition cursor-pointer"
          >
            Criptografar Texto
          </button>
        </form>

        {/* Resultado e Auditoria Visual */}
        {resultado && (
          <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">Resultado da Criptografia</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Colunas (C): <strong className="text-slate-200">{resultado.C}</strong> • Chave
                  utilizada:{' '}
                  <strong className="text-emerald-400 font-mono">
                    {resultado.chave.join(',')}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopiar}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition cursor-pointer"
              >
                {copiado ? 'Copiado sem alterações!' : 'Copiar Texto Cifrado'}
              </button>
            </div>

            {/* Caixa de Saída Literal */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>Texto Cifrado (sem padding ou separadores):</span>
                <span>{Array.from(resultado.textoCifrado).length} caractere(s)</span>
              </div>
              <pre className="w-full overflow-x-auto bg-slate-950 border border-emerald-500/40 rounded-lg p-4 font-mono text-base text-emerald-300 select-all">
                {resultado.textoCifrado === '' ? (
                  <span className="text-slate-500 italic">(string vazia)</span>
                ) : (
                  resultado.textoCifrado
                )}
              </pre>
            </div>

            {/* Grade de Transposição (Apoio à Demonstração Integrada) */}
            {resultado.grade.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-slate-300">
                  Visualização da Grade (preenchimento por linha)
                </h3>
                <div className="overflow-x-auto">
                  <table className="border-collapse font-mono text-sm">
                    <thead>
                      <tr>
                        {Array.from({ length: resultado.C }, (_, i) => i + 1).map((colNum) => (
                          <th
                            key={colNum}
                            className="border border-slate-700 bg-slate-800/80 px-4 py-1.5 text-xs text-slate-300"
                          >
                            Col {colNum}
                            <span className="block text-[10px] text-emerald-400">
                              ({resultado.chave.indexOf(colNum) + 1}ª lida)
                            </span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {resultado.grade.map((linha, rIdx) => (
                        <tr key={rIdx}>
                          {linha.map((celula, cIdx) => (
                            <td
                              key={cIdx}
                              className={`border border-slate-800 px-4 py-2 text-center ${
                                celula === null
                                  ? 'bg-slate-950/40 text-slate-600'
                                  : 'bg-slate-950 text-slate-100'
                              }`}
                            >
                              {celula === null ? '∅' : celula === ' ' ? '␣' : celula}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500">
                  Legenda: <code className="text-slate-300">␣</code> representa espaço em branco
                  preservado; <code className="text-slate-400">∅</code> indica célula não preenchida
                  na última linha (ignorada na leitura).
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}