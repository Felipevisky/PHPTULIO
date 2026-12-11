// ATIVIDADE PRÁTICA DE JAVASCRIPT
// Complete cada função abaixo (apague o throw). Não altere os nomes.
// Para testar: node testes.js
// Retorna "par" ou "impar" conforme o número n.
function parOuImpar(n) {
  if (n % 2 == 0) {
    return "par";
  } else {
    return "impar";
  }
}
// nota >= 7: "aprovado"; >= 5: "recuperacao"; senão "reprovado".
function classificarNota(n) {
  if (n >= 7) {
    return "aprovado";
  } else if (n >= 5) {
    return "recuperacao";
  } else {
    return "reprovado";
  }
}
// Soma os inteiros de 1 até n usando um laço. somar Ate(4) -> 10
function somarAte(n) {
  let soma = 0;
  for (let i = 1; i <= n; i++) {
    soma = soma + i;
  }
  return soma;
}
// Conta as vogais (maiúsculas ou minúsculas) do texto. contarVogais("Banana") -> 3
function contarVogais(t) {
  let palavra = t.toUpperCase();
  let vogais = ["A", "E", "I", "O", "U"];
  let numVogais = 0;
  for (const letra of palavra) {
    if (vogais.includes(letra)) {
      numVogais++;
    }
  }
  return numVogais;
}
// Retorna o maior número do array SEM usar Math.max. Array vazio -> undefined
function maiorDoArray(a) {
  if (a.length != 0) {
    let maiorNum = a[0];
    for (const numero of a) {
      if (numero > maiorNum) {
        maiorNum = numero;
      }
    }
    return maiorNum;
  } else {
    return undefined;
  }
}
// Retorna uma função que, a cada chamada, devolve 1, 2, 3... (closure). Cada contador é independente.
function criarContador() {
  let contagem = 0;
  return () => {
    contagem++;
    return contagem;
  };
}
// Recebe [{nome, idade}] e retorna só os nomes de quem tem 18 anos ou mais (filter + map).
function nomesAdultos(p) {
  let adultos = p.filter((pessoa) => pessoa.idade >= 18);
  let listaNomes = adultos.map((adulto) => adulto.nome);
  return listaNomes;
}
// Recebe [{preco, qtd}] e retorna a soma de preco*qtd (reduce).
function totalCarrinho(i) {
  let multi = i.map((item) => item.preco * item.qtd);
  let soma = multi.reduce((acumulador, atual) => acumulador + atual, 0);
  return soma;
}
// Retorna NOVO array ordenado do mais caro ao mais barato, sem alterar o original.
function ordenarPorPreco(p) {
  return p.toSorted((a, b) => b.preco - a.preco);
}
// Retorna novo array sem repetições, mantendo a ordem. [1,2,2,3] -> [1,2,3]
function removerDuplicados(a) {
  return a.filter((numero, indice) => a.indexOf(numero) === indice);
}
// Recebe [{nome, categoria}] e retorna {categoria: [nomes]}.
function agruparPorCategoria(p) {
  lista = {};

  for (const { nome, categoria } of p) {
    if (!lista[categoria]) {
      lista[categoria] = [];
    }
    lista[categoria].push(nome);
  }

  return lista;
}
// Converte texto JSON em objeto. Se o JSON for inválido, retorna null (try/catch).
function lerConfig(t) {
  try {
    const objeto = JSON.parse(t);
    return objeto;
  } catch {
    return null;
  }
}
module.exports = {
  parOuImpar,
  classificarNota,
  somarAte,
  contarVogais,
  maiorDoArray,
  criarContador,
  nomesAdultos,
  totalCarrinho,
  ordenarPorPreco,
  removerDuplicados,
  agruparPorCategoria,
  lerConfig,
};
