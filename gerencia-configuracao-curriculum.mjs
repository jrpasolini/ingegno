import {loadSynthesis} from "./content/load-synthesis.mjs";

/**
 * Sínteses autorais de Gerência de Configuração (2026.4).
 * PDFs originais não são redistribuídos.
 */
export const GERENCIA_CONFIGURACAO_CURRICULUM = {
  title: "Gerência de Configuração",
  source: "Sínteses autorais de Gerência de Configuração, período 2026.4",
  modules: [
    { title: "Fundamentos da gerência de configuração", guidance: loadSynthesis("sinteses/gerencia-configuracao/01-fundamentos-da-gerencia-de-configuracao.md") },
    { title: "Gerenciamento de mudanças e versões", guidance: loadSynthesis("sinteses/gerencia-configuracao/02-gerenciamento-de-mudancas-e-versoes.md") },
    { title: "Gerenciamento da construção e liberação", guidance: loadSynthesis("sinteses/gerencia-configuracao/03-gerenciamento-da-construcao-e-liberacao.md") },
    { title: "Gestão de configuração vs DevOps", guidance: loadSynthesis("sinteses/gerencia-configuracao/04-gestao-de-configuracao-vs-devops.md") },
    { title: "Auditoria e tendências da gerência de configuração", guidance: loadSynthesis("sinteses/gerencia-configuracao/05-auditoria-e-tendencias-da-gerencia-de-configuracao.md") }
  ]
};
