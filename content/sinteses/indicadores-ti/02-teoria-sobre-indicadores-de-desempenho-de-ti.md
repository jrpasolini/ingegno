# Teoria sobre indicadores de desempenho de TI

Disciplina: Indicadores de Desempenho de TI · Tema 02 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Distinguir medida, medição, métrica e indicador.
- Classificar indicadores em operacionais, táticos e estratégicos.
- Relacionar demanda, capacidade e SLA.
- Diferenciar KPIs, perspectivas do BSC e KRIs.

## Conceitos-chave

### Medida, medição, métrica e indicador
Na engenharia de software, medida é a indicação de extensão, quantidade, capacidade ou tamanho de um atributo de produto ou processo. Medição é o ato de determinar uma medida, reunindo um ou mais pontos de dados. Métrica é uma medida quantitativa do grau em que algo possui um atributo, combinando medidas individuais. Indicador é uma métrica, ou a combinação de várias, usada para informar sobre processos ou produtos e permite ao gestor ajustá-los para melhorar.

### Indicadores operacionais, táticos e estratégicos
- **Operacionais**: mostram o desempenho das atividades de produção ou serviço, com padrões e boas práticas. Podem ser quantitativos ou qualitativos e ajudam a reduzir não conformidades. Exemplos em TI: erros em um módulo, tickets em aberto, tempo de desenvolvimento, custo por hora, disponibilidade de um serviço.
- **Táticos**: mais analíticos e contextuais; orientam gestores sobre como alcançar um objetivo, ligando-se ao plano de ação. Exemplo: desempenho de vendas de uma oferta específica.
- **Estratégicos**: mostram, com números gerais, se os objetivos estratégicos estão sendo alcançados. Exemplos: receita total, lucratividade, satisfação dos clientes, volume de vendas.

A escolha dos indicadores depende das características do negócio e do departamento. Não se deve usar um indicador só porque é popular. É preciso conhecer o processo de desenvolvimento e os serviços oferecidos.

### Processo de desenvolvimento e serviços de TI
O RUP (Rational Unified Process) é um processo tradicional descrito em duas dimensões. O eixo horizontal traz as fases: concepção (comunicação e planejamento), elaboração (análise detalhada e arquitetura básica), construção (desenvolvimento dos componentes, onde ocorre a maior parte da codificação) e transição (entrega, testes beta e treinamento). O eixo vertical traz fluxos de trabalho, como modelagem de negócios, requisitos, análise e projeto, implementação, teste, implantação, gerenciamento de configuração e mudança, gerenciamento de projeto e ambiente.

A ITIL é um conjunto de boas práticas para gerenciar serviços de TI, alinhando-os aos objetivos do negócio. A ITIL 4 define quatro dimensões da cocriação de valor. Serviços "as a service":
- **IaaS**: infraestrutura (armazenamento, rede, servidores) paga conforme o uso.
- **PaaS**: ambiente em nuvem para desenvolver e entregar aplicações.
- **SaaS**: software acessado pela internet, por assinatura.
Outros serviços: análise de dados, gerenciamento de segurança (inclusive por provedores de serviços gerenciados, MSPs), rede e infraestrutura, e suporte ao usuário.

### Demanda e capacidade
Demanda é o que é pedido à TI: chamados, requisições e solicitações. A gestão de demandas organiza essas solicitações. Sem ela, há sobrecarga, acúmulo e risco de descumprir o SLA (acordo de nível de serviço), contrato que define responsabilidades, normas, metas e penalidades.

A sazonalidade cria períodos de maior e menor demanda. Critérios de prioridade podem considerar custo, esforço, recursos críticos, relação com metas estratégicas e volume de demandas.

O gerenciamento da capacidade garante desempenho esperado sem exceder custos. Capacidade em excesso gera custo desnecessário; capacidade insuficiente prejudica o serviço e limita o crescimento. Classificações: capacidade de negócio (necessidades atuais e futuras), de serviço (cumprimento dos SLAs) e de recursos (uso de software, hardware e pessoas). Processos: gerenciamento da demanda (usar melhor a capacidade atual em vez de aumentá-la), dimensionamento de aplicação, modelagem (prever capacidade por simulação ou modelos), plano de capacidade (baseado no banco de dados da capacidade) e relatórios.

### KPIs
KPI (indicador-chave de desempenho) mede quantitativamente os principais processos ligados aos objetivos estratégicos. Nem todo indicador é KPI: uma métrica vira KPI quando se torna relevante para a estratégia. Para escolher KPIs, primeiro é preciso ter objetivos claros e dados acessíveis. Características de bons KPIs: disponibilidade, periodicidade e relevância (medir tem custo). Tipos: produtividade, qualidade, vendas, capacidade, lucratividade, rentabilidade e competitividade.

Exemplos em TI: ticket médio, nível de serviço de entregas, taxa de sucesso em vendas, cumprimento do SLA, tempo médio de atendimento (TMA), índice de disponibilidade do sistema (uptime), tempo de entrega de projetos, qualidade do projeto, geração de receita e satisfação dos clientes.

### Balanced Scorecard
O BSC é uma ferramenta de planejamento e gestão estratégica que supera a visão apenas financeira. Tem quatro perspectivas, cada uma com KPIs:
- **Financeiro**: desempenho e uso de recursos financeiros.
- **Clientes e stakeholders**: desempenho visto por clientes e partes interessadas.
- **Processos internos**: qualidade e eficiência de produtos e serviços.
- **Capacidade organizacional**: capital humano, infraestrutura, tecnologia, cultura e capacidade de inovar.
Etapas: mapa estratégico, objetivos estratégicos, indicadores e metas. Benefícios incluem melhor visão do futuro, melhoria contínua, comunicação e alinhamento dos indicadores aos objetivos.

### KRIs
Risco é o efeito da incerteza sobre os objetivos e pode ser ameaça ou oportunidade. KRI (indicador-chave de risco) mede a probabilidade combinada de um evento e avalia se suas consequências afetam a capacidade de atingir objetivos. KPIs cuidam do desempenho; KRIs, do risco.

No gerenciamento de riscos, probabilidade é a chance de o risco ocorrer e impacto é a consequência caso ocorra. A matriz de probabilidade e impacto cruza esses eixos para definir prioridade. Como um único indicador raramente cobre todo o risco, trabalha-se com mensurações de probabilidade, de impacto e do plano de ação.

Bons KRIs são mensuráveis, previsíveis (dão sinais antecipados), têm um responsável, estão no contexto do negócio, são revisados continuamente e aprovados pela alta administração. Benefícios: aviso prévio de riscos e identificação de pontos fracos no monitoramento. Desafios: obter dados precisos, quantificar riscos, conseguir apoio da alta administração, criar métricas compreensíveis, monitorar continuamente e definir respostas a desvios.

## Distinções e pegadinhas comuns
- Medida é um valor de atributo; medição é o ato de coletar; métrica combina medidas.
- Indicador tático responde "como"; estratégico responde "se" o objetivo é alcançado.
- No RUP, concepção vem antes de elaboração, construção e transição.
- IaaS é infraestrutura; PaaS é plataforma de desenvolvimento; SaaS é software pronto.
- KPI não é sinônimo de indicador de desempenho.
- Capacidade organizacional no BSC trata de pessoas, tecnologia e cultura, não de capacidade de atendimento de chamados.
- Risco pode ser oportunidade, não só ameaça.

## Termos
medida · medição · métrica · indicador · indicador operacional · tático · estratégico · RUP · ITIL · IaaS · PaaS · SaaS · MSP · demanda · gestão de demandas · SLA · sazonalidade · prioridade · capacidade · banco de dados da capacidade · KPI · disponibilidade · periodicidade · relevância · TMA · uptime · BSC · mapa estratégico · KRI · risco · probabilidade · impacto · matriz de probabilidade e impacto
