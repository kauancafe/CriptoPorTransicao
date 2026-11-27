export function validarParametros(colunasInput, chaveInput) {
  const cStr = String(colunasInput).trim();
  if (!/^\d+$/.test(cStr)) {
    throw new Error('O número de colunas (C) deve ser um número inteiro positivo.');
  }

  const C = Number(cStr);
  if (C < 1) {
    throw new Error('O número de colunas (C) deve ser maior ou igual a 1.');
  }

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

export function cifrarTransposicao(textoOriginal, colunasInput, chaveInput) {
  const { C, chave } = validarParametros(colunasInput, chaveInput);

  const caracteres = Array.from(textoOriginal);
  const totalCaracteres = caracteres.length;
  const numLinhas = Math.ceil(totalCaracteres / C);

  const grade = [];
  for (let r = 0; r < numLinhas; r++) {
    const linha = [];
    for (let c = 0; c < C; c++) {
      const idx = r * C + c;
      linha.push(idx < totalCaracteres ? caracteres[idx] : null);
    }
    grade.push(linha);
  }

  let textoCifrado = '';
  const leituraPorColuna = [];

  for (const numColuna of chave) {
    const colIndex = numColuna - 1;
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
