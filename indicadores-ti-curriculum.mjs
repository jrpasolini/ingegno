import {loadSynthesis} from "./content/load-synthesis.mjs";

/**
 * Sínteses autorais de Indicadores de Desempenho de TI (2026.4).
 * PDFs originais não são redistribuídos.
 */
export const INDICADORES_TI_CURRICULUM = {
  title: "Indicadores de Desempenho de TI",
  source: "Sínteses autorais de Indicadores de Desempenho de TI, período 2026.4",
  modules: [
    { title: "Introdução aos indicadores de desempenho", guidance: loadSynthesis("sinteses/indicadores-ti/01-introducao-aos-indicadores-de-desempenho.md") },
    { title: "Teoria sobre indicadores de desempenho de TI", guidance: loadSynthesis("sinteses/indicadores-ti/02-teoria-sobre-indicadores-de-desempenho-de-ti.md") },
    { title: "O uso do OKR para alcançar os objetivos estratégicos", guidance: loadSynthesis("sinteses/indicadores-ti/03-uso-do-okr-para-alcancar-os-objetivos-estrategicos.md") },
    { title: "Tipos de indicadores de desempenho TI", guidance: loadSynthesis("sinteses/indicadores-ti/04-tipos-de-indicadores-de-desempenho-ti.md") }
  ]
};
