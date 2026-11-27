/**
 * Valida o número de colunas (C) e a chave de permutação,
 * retornando o array numérico da chave ou lançando erro explícito.
 */
export function validarParametros(colunasInput, chaveInput) {
  // 1. Validação de C (inteiro positivo >= 1)
  const cStr = String(colunasInput).trim();
  if (!/^\d+$/.test(cStr)) {
    throw new Error('O número de colunas (C) deve ser um número inteiro positivo.');
  }

  const C = Number(cStr);
  if (C < 1) {
    throw new Error('O número de colunas (C) deve ser maior ou igual a 1.');
  }

  // 2. Validação da Chave (lista separada por vírgulas com números de 1 a C)
  const chaveStr = String(chaveInput).trim();
  if (!chaveStr) {
    throw new Error('A chave de permutação não pode estar vazia.');
  }

  const partes = chaveStr.split(',');
  if (partes.length !== C) {
    throw new Error(
      `A chave deve conter exatamente ${C} números separados por vírgula (foram informados ${partes.length}).`
    );
  }

  const chave = partes.map((parte) => {
    const token = parte.trim();
    if (!/^\d+$/.test(token)) {
      throw new Error(`Valor inválido na chave: "${parte}". Use apenas números inteiros positivos.`);
    }
    return Number(token);
  });

  // 3. Verifica faixa (1..C) e ausência de duplicatas
  const numerosVistos = new Set();
  for (const num of chave) {
    if (num < 1 || num > C) {
      throw new Error(`A chave contém o número ${num}, mas os valores permitidos vão de 1 até ${C}.`);
    }
    if (numerosVistos.has(num)) {
      throw new Error(`A chave possui o número ${num} repetido. Todos os números de 1 a ${C} devem ser distintos.`);
    }
    numerosVistos.add(num);
  }

  return { C, chave };
}

/**
 * Executa a criptografia por transposição por colunas conforme especificação do Grupo 1.
 * ATENÇÃO: Não aplica .trim() nem altera caixa/acentos do texto original.
 */
export function cifrarTransposicao(textoOriginal, colunasInput, chaveInput) {
  const { C, chave } = validarParametros(colunasInput, chaveInput);

  // Array.from garante suporte seguro a caracteres acentuados e símbolos Unicode
  const caracteres = Array.from(textoOriginal);
  const totalCaracteres = caracteres.length;
  const numLinhas = Math.ceil(totalCaracteres / C);

  // Monta a grade linha por linha (esquerda -> direita)
  const grade = [];
  for (let r = 0; r < numLinhas; r++) {
    const linha = [];
    for (let c = 0; c < C; c++) {
      const idx = r * C + c;
      linha.push(idx < totalCaracteres ? caracteres[idx] : null);
    }
    grade.push(linha);
  }

  // Lê as colunas de cima para baixo na ordem especificada pela chave
  let textoCifrado = '';
  const leituraPorColuna = [];

  for (const numColuna of chave) {
    const colIndex = numColuna - 1; // chave é 1-indexada
    let segmentoColuna = '';

    for (let r = 0; r < numLinhas; r++) {
      const char = grade[r][colIndex];
      if (char !== null) {
        segmentoColuna += char;
      }
    }

    textoCifrado += segmentoColuna;
    leituraPorColuna.push({
      coluna: numColuna,
      conteudo: segmentoColuna,
    });
  }

  return {
    textoCifrado,
    C,
    chave,
    grade,
    leituraPorColuna,
  };
}