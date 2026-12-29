import {loadSynthesis} from "./content/load-synthesis.mjs";

/**
 * Sínteses autorais dos temas de Programação Orientada a Objetos (2026.4).
 * Os nomes de tópico já usados no repositório foram mantidos; Polimorfismo
 * entra como tema novo. PDFs e exemplos de código originais não são redistribuídos.
 */
export const POO_CURRICULUM = {
  title: "Programação Orientada a Objetos",
  source: "Sínteses autorais de Programação Orientada a Objetos em Java, período 2026.4. Quatro alternativas e uma única resposta correta.",
  modules: [
    { title: "Introdução à programação OO em Java", guidance: loadSynthesis("sinteses/poo/01-introducao-a-programacao-oo-em-java.md") },
    { title: "Herança em Java", guidance: loadSynthesis("sinteses/poo/02-heranca-em-java.md") },
    { title: "Polimorfismo em Java", guidance: loadSynthesis("sinteses/poo/03-polimorfismo-em-java.md") },
    { title: "Exceções em Java", guidance: loadSynthesis("sinteses/poo/04-implementacao-de-tratamento-de-excecoes-em-java.md") },
    { title: "Threads e multiprogramação", guidance: loadSynthesis("sinteses/poo/05-programacao-paralela-em-java-threads.md") },
    { title: "Persistência com JPA e ORM", guidance: loadSynthesis("sinteses/poo/06-integracao-com-banco-de-dados-em-java.md") }
  ]
};
