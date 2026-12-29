import {loadSynthesis} from "./content/load-synthesis.mjs";

/**
 * Sínteses autorais de Pensamento Computacional (2026.4).
 * PDFs originais não são redistribuídos.
 */
export const PENSAMENTO_COMPUTACIONAL_CURRICULUM = {
  title: "Pensamento Computacional",
  source: "Sínteses autorais de Pensamento Computacional, período 2026.4",
  modules: [
    { title: "Introdução aos princípios fundamentais da computação", guidance: loadSynthesis("sinteses/pensamento-computacional/01-introducao-aos-principios-fundamentais-da-computacao.md") },
    { title: "Pensamento computacional e aplicações nas áreas de conhecimento", guidance: loadSynthesis("sinteses/pensamento-computacional/02-pensamento-computacional-e-aplicacoes.md") },
    { title: "Sistemas computacionais", guidance: loadSynthesis("sinteses/pensamento-computacional/03-sistemas-computacionais.md") },
    { title: "Representação de imagens em computadores", guidance: loadSynthesis("sinteses/pensamento-computacional/04-representacao-de-imagens-em-computadores.md") },
    { title: "Noções de programação - exemplos com manipulação de imagens digitais", guidance: loadSynthesis("sinteses/pensamento-computacional/05-nocoes-de-programacao-manipulacao-de-imagens.md") },
    { title: "A revolução da inteligência artificial", guidance: loadSynthesis("sinteses/pensamento-computacional/06-a-revolucao-da-inteligencia-artificial.md") }
  ]
};
