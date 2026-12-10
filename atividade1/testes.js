const m = require("./atividade.js");

const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const P = [
  { nome: "Caneta", preco: 5, categoria: "papelaria" },
  { nome: "Mochila", preco: 80, categoria: "bolsas" },
  { nome: "Caderno", preco: 30, categoria: "papelaria" },
];

const T = {
  parOuImpar: [
    () => eq(m.parOuImpar(4), "par"),
    () => eq(m.parOuImpar(7), "impar"),
    () => eq(m.parOuImpar(0), "par"),
  ],
  classificarNota: [
    () => eq(m.classificarNota(9), "aprovado"),
    () => eq(m.classificarNota(7), "aprovado"),
    () => eq(m.classificarNota(5), "recuperacao"),
    () => eq(m.classificarNota(4.9), "reprovado"),
  ],
  somarAte: [
    () => m.somarAte(4) === 10,
    () => m.somarAte(0) === 0,
    () => m.somarAte(100) === 5050,
  ],
  contarVogais: [
    () => m.contarVogais("Banana") === 3,
    () => m.contarVogais("XYZ") === 0,
    () => m.contarVogais("AEIOU") === 5,
  ],
  maiorDoArray: [
    () => m.maiorDoArray([3, 9, 2]) === 9,
    () => m.maiorDoArray([-5, -2, -9]) === -2,
    () => m.maiorDoArray([]) === undefined,
  ],
  criarContador: [
    () => {
      const c = m.criarContador();
      c();
      c();
      return c() === 3;
    },
    () => {
      const a = m.criarContador();
      const b = m.criarContador();
      a();
      a();
      return b() === 1;
    },
  ],
  nomesAdultos: [
    () =>
      eq(
        m.nomesAdultos([
          { nome: "Ana", idade: 17 },
          { nome: "Rui", idade: 18 },
          { nome: "Lia", idade: 30 },
        ]),
        ["Rui", "Lia"]
      ),
    () => eq(m.nomesAdultos([]), []),
  ],
  totalCarrinho: [
    () => m.totalCarrinho([{ preco: 10, qtd: 2 }, { preco: 5, qtd: 3 }]) === 35,
    () => m.totalCarrinho([]) === 0,
  ],
  ordenarPorPreco: [
    () =>
      eq(
        m.ordenarPorPreco(P).map((p) => p.nome),
        ["Mochila", "Caderno", "Caneta"]
      ),
    () => {
      m.ordenarPorPreco(P);
      return P[0].nome === "Caneta";
    },
  ],
  removerDuplicados: [
    () => eq(m.removerDuplicados([1, 2, 2, 3, 1]), [1, 2, 3]),
    () => eq(m.removerDuplicados([]), []),
  ],
  agruparPorCategoria: [
    () =>
      eq(m.agruparPorCategoria(P), {
        papelaria: ["Caneta", "Caderno"],
        bolsas: ["Mochila"],
      }),
  ],
  lerConfig: [
    () => eq(m.lerConfig('{"a":1}'), { a: 1 }),
    () => m.lerConfig("{a:1}") === null,
  ],
};

let ok = 0;
let total = 0;

for (const [nome, testes] of Object.entries(T)) {
  let pass = 0;
  for (const t of testes) {
    total++;
    try {
      if (t()) {
        pass++;
        ok++;
      }
    } catch (e) {}
  }
  console.log(`${pass === testes.length ? "✔" : "✘"} ${nome} (${pass}/${testes.length})`);
}

console.log(`\nNota: ${ok}/${total} testes (${((ok / total) * 10).toFixed(1)} de 10)`);
