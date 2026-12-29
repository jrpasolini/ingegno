import {loadSynthesis} from "./content/load-synthesis.mjs";

/**
 * Sínteses autorais dos temas de Comportamento Organizacional (2026.4).
 * Os PDFs e o plano de ensino originais não são redistribuídos.
 * O título de cada módulo coincide com o tópico em SUBJECTS.
 */
export const COMPORTAMENTO_CURRICULUM = {
  title: "Comportamento Organizacional",
  source: "Sínteses autorais de Comportamento Organizacional, período 2026.4",
  modules: [
    { title: "As pessoas nas organizações", guidance: loadSynthesis("sinteses/comportamento/01-as-pessoas-nas-organizacoes.md") },
    { title: "A motivação e o trabalho", guidance: loadSynthesis("sinteses/comportamento/02-motivacao-e-trabalho.md") },
    { title: "Comunicação no ambiente de trabalho", guidance: loadSynthesis("sinteses/comportamento/03-comunicacao-no-ambiente-de-trabalho.md") },
    { title: "Liderança, poder e autoridade", guidance: loadSynthesis("sinteses/comportamento/04-lideranca-poder-e-autoridade.md") },
    { title: "Ética, inclusão e diversidade", guidance: loadSynthesis("sinteses/comportamento/05-etica-inclusao-e-diversidade.md") },
    { title: "Desenvolvimento de equipes de alta performance", guidance: loadSynthesis("sinteses/comportamento/06-desenvolvimento-de-equipes-de-alta-performance.md") }
  ]
};
