# Tipos de indicadores de desempenho de TI

Disciplina: Indicadores de Desempenho de TI · Tema 04 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Diferenciar métricas operacionais de KPIs.
- Distinguir indicadores estratégicos objetivos e de percepção, incluindo o NPS.
- Definir metas e prazos com critérios SMART e itens de backlog.
- Planejar um dashboard considerando público, gráficos e ferramentas.

## Conceitos-chave

### Métricas e KPIs operacionais
Métricas operacionais são indicadores numéricos que dão transparência imediata sobre processos como produção ou vendas. Elas ajudam a medir:
- **Eficiência**: se as tarefas são feitas da melhor forma, como chamadas atendidas por hora de trabalho.
- **Produtividade**: relação entre produção e tempo.
- **Qualidade**: se o que foi entregue precisa ser corrigido.

Uma métrica mostra o que acontece, mas não diz se o resultado é bom ou ruim. Para isso, é preciso uma referência, e essa referência é o KPI. Todo KPI é uma métrica, mas nem toda métrica é KPI. O KPI liga a métrica a um objetivo e a um valor de referência.

KPIs operacionais avaliam a qualidade do trabalho diário. Podem ser acompanhados em tempo real, semanalmente ou quinzenalmente, conforme o contexto. São quantitativos e ajudam a ver se custos, tempo, materiais e mão de obra estão sob controle. Antes de escolher indicadores, convém compreender os objetivos da organização e só então definir métricas e KPIs coerentes com eles. O acompanhamento permite detectar problemas cedo e também identificar boas situações para potencializá-las.

Etapas de avaliação: escolher os KPIs relevantes, analisar o desempenho atual frente às metas, comparar resultados reais e estimados e investigar os KPIs com baixo desempenho. Isso depende de definição prévia, ferramentas de TI para coleta e analistas qualificados.

Dois métodos de avaliação são o BSC e o OKR. O BSC, de Kaplan e Norton (1992), analisa as perspectivas financeira, de clientes, de processos internos e de aprendizado e crescimento, associando a cada uma objetivos, metas, indicadores e iniciativas. O OKR relaciona objetivos qualitativos, resultados-chave quantitativos e iniciativas.

### Exemplos de métricas operacionais
Em operações de TI, interessam a frequência e o tempo de resolução de problemas e a velocidade de resposta. Exemplos: proporção de chamados ainda abertos sobre o total de chamados do período; tempo médio de resposta, que é o tempo total de espera até o início do atendimento dividido pelo número de chamados. Em vendas: vendas acumuladas no ano, soma dos meses, útil para comparar com anos anteriores; e número potencial de clientes, relação entre a base atual e a população de uma região, útil para estimar mercado de novas unidades. A periodicidade depende do contexto: extração de minério pode exigir tempo real; manutenção preditiva pode aceitar intervalos maiores.

### Indicadores estratégicos
Indicadores estratégicos se ligam aos objetivos estratégicos e comparam a situação atual com esses objetivos. Enquanto os operacionais olham a execução das tarefas, os estratégicos mostram como o negócio avança em direção à estratégia. Indicadores são meio, não fim.

Decidir por impressões pessoais ("achismo") não é escalável, isto é, não se reproduz de forma confiável, e pode enganar. Indicadores permitem processos sistemáticos e decisões baseadas em fatos.

Alguns indicadores são objetivos, como vendas e lucro. Outros são subjetivos e são chamados indicadores de percepção, como satisfação no trabalho, importância da marca para os colaboradores, respeito entre equipes e gestores e criatividade de uma solução. Medir é contar ou comparar com uma escala e unidade; quantificar é descrever numericamente algo que não tem unidade própria.

O NPS quantifica a lealdade do cliente pela probabilidade de recomendação, em escala de 0 a 10. Promotores dão 9 ou 10; neutros, 7 ou 8; detratores, de 0 a 6. O NPS é a diferença percentual entre promotores e detratores.

Escolha de indicadores estratégicos: revisar objetivos e identificar elementos de impacto, relacionar indicadores aos objetivos e definir como quantificá-los, e implantar monitoramento e avaliação. Armadilhas: esquecer a qualificação de quem define e analisa, e tratar indicadores de percepção quantificados como se fossem tangíveis.

### Metas e prazos
Meta é o que se planeja entregar; prazo é o tempo limite. Benefícios de defini-los: priorização adequada, objetivos claros, motivação, estímulo à criatividade diante de imprevistos, cumprimento do planejamento, qualidade conforme o combinado e confiança das equipes. Prazos irreais inviabilizam o planejado; prazos longos demais geram ineficiência. Histórico ajuda a estimar melhor. Envolver quem executa aumenta a confiança.

No Scrum, o sprint é o ciclo curto e o backlog é a lista de tarefas priorizadas. Itens de backlog:
- **Recurso (história de usuário)**: funcionalidade pedida pelo cliente que agrega valor.
- **Mudança**: alteração em recurso já entregue; difícil de planejar porque pode afetar vários módulos.
- **Defeito**: problema em algo entregue, priorizado principalmente pela severidade.
- **Dívida técnica**: consequência de decisões equivocadas, muitas vezes por prazos inadequados, com ganho de curto prazo e custo futuro.

Metas SMART: específicas, mensuráveis, alcançáveis, relevantes e limitadas no tempo. Outros pontos: recompensas e, quando necessário, penalidades; e concentrar-se em poucos prazos, porque dividir a atenção entre muitas frentes reduz a qualidade.

### Dashboard
Dashboard é um painel visual dos principais indicadores, para que decisores vejam rapidamente o estado dos KPIs. É dinâmico e ligado a um banco de dados organizado para responder rápido. Na construção, considera-se:
- **Público-alvo**: cada área pode ter seu painel; é um relatório executivo resumido.
- **Relevância**: KPIs alinhados à estratégia, escolhidos para revelar problemas, sem excesso de informação.
- **Terminologia**: nomes que façam sentido para quem usa.

Elementos: KPIs dos principais processos, título, identificação do proprietário (como logotipo), data da análise e gráficos históricos em ordem de prioridade, da esquerda para a direita.

Gráficos: barras para comparar características; mapas para distribuição geográfica; linhas para tendências; além de pizza, mapas de calor, bolhas e dispersão. Cores podem indicar estados, como vermelho para queda e verde para alta, ou seguir a marca. Filtros permitem focar uma região de dados ou período e detalhar pontos. A mídia (celular, computador, tela grande) influencia a disposição.

Ferramentas: o Excel é acessível e bom para painéis de qualidade; o Power BI oferece recursos sofisticados, mas pede conhecimento intermediário de programação e ajuda saber bancos de dados. Ferramentas fáceis são limitadas; soluções programáveis permitem mais personalização.

Gestão efetiva combina conhecimento do negócio, conhecimento teórico de métricas e KPIs, e ferramentas computacionais.

## Distinções e pegadinhas comuns
- Métrica descreve; KPI qualifica com uma referência.
- Operacional olha a execução; estratégico olha o avanço rumo à estratégia.
- Neutros no NPS dão 7 ou 8; detratores, até 6.
- Recurso agrega uma capacidade nova; mudança altera uma capacidade existente.
- Linhas mostram tendências; mapas mostram distribuição geográfica.
- Indicador de percepção quantificado continua intangível.

## Termos
métrica operacional · eficiência · produtividade · qualidade · KPI · KPI operacional · BSC · OKR · chamados abertos · tempo médio de resposta · número potencial de clientes · indicador estratégico · achismo · escalabilidade · indicador de percepção · NPS · promotores · neutros · detratores · meta · prazo · backlog · sprint · recurso · história de usuário · mudança · defeito · dívida técnica · SMART · dashboard · filtros · Power BI · Excel
