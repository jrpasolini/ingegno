# Fundamentos da gerência de configuração

Disciplina: Gerência de Configuração · Tema 01 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Explicar o propósito da gerência de configuração, seus ganhos e os riscos de não adotá-la.
- Usar os conceitos de item, linha de base, versão e biblioteca, e descrever as atividades do processo.
- Escolher boas práticas e um ponto de partida realista para implantar a disciplina.

## Conceitos-chave

### O que é
Sistema é um conjunto de elementos que se relacionam e formam um todo: software, hardware, documentação e especificações. A disciplina foca principalmente software e, em segundo lugar, documentação. Configuração são as características funcionais e físicas de um sistema. Como software e documentos mudam com facilidade, o ciclo de vida gera um fluxo contínuo de novas configurações, que precisa de gestão.

A gerência de configuração, primeiro, estabelece, formaliza e torna rastreáveis os atributos funcionais e físicos dos sistemas sob sua gestão. Depois, mantém esses registros consistentes e atualizados conforme surgem novas versões. Funciona como um inventário: o estado dos sistemas e suas mudanças devem ser conhecidos e rastreáveis a qualquer momento. É um processo de suporte, que sustenta gestão de projetos, desenvolvimento, manutenção e, indiretamente, usuários e clientes.

### Riscos da não adoção
Organizações costumam priorizar desenvolvimento e análise e deixar a configuração em segundo plano. Mesmo quem faz backup pode não conseguir se recuperar se faltar a documentação de configuração acumulada.

Casos conhecidos: o lançamento do portal do programa de saúde americano em 2013 sofreu grande indisponibilidade poucas horas depois, em parte por uma liberação malsucedida e falta de cuidado com integração e visibilidade dos componentes e suas configurações. Em 2012, uma corretora financeira implantou manualmente uma versão errada em um de seus servidores, com código já desativado, e perdeu centenas de milhões de dólares em menos de uma hora.

Sinais de problemas: sistemas inativos com frequência por erros de implantação; desenvolvimento paralelo inseguro, com risco de perda de código; ambientes diferentes entre si, sobretudo não produção e produção, dificultando reproduzir defeitos; liberações e remediações manuais; defeitos corrigidos que reaparecem.

Impactos: gastos desnecessários com retrabalho e correções, danos à reputação e perda de proatividade, com equipes presas a apagar incêndios.

### Benefícios
Eficiência e rastreabilidade, redução de custos e retrabalho, resolução mais rápida de incidentes, confiabilidade, capacidade de seguir políticas formais, gestão de mudanças mais eficiente, restauração rápida de configurações válidas, recuperação de desastres e reversão de implantações ruins, maior similaridade entre ambientes, provisionamento mais seguro e integração mais fácil de novos profissionais.

Não basta ter o processo: é preciso disciplina. Adiar ajustes "para depois" cria falsa segurança. Também se deve evitar não definir objetivos, alimentar o banco de dados de configuração sem padrões, adotar sem conscientizar as partes interessadas, começar de forma ampla demais e ignorar treinamentos.

### Conceitos centrais
- **Item de configuração (IC)**: entidade protegida pelo processo. Pode ser hardware, software (código, componentes, módulos, aplicativos, ferramentas) ou documentação (planos, especificações, procedimentos).
- **Granularidade**: nível de detalhe dos ICs. Granularidade baixa demais torna o processo pesado; alta demais reduz visibilidade e controle.
- **Atributos de configuração**: informações descritivas do IC, como identificação e fornecedor. **Metadados**: os valores desses atributos.
- **Versão**: variação identificada de um IC ao longo do tempo.
- **Linha de base**: versão formalmente aprovada para uso. Não significa ausência de defeitos, mas maior estabilidade ou acordo formal. Depois de estabelecida, só muda com autorização formal pelo controle de mudanças; mudanças aprovadas geram nova linha de base.
- **Biblioteca**: local de armazenamento das versões, geralmente uma ferramenta com banco de dados, que permite recuperar, alterar e marcar linhas de base. Pode ser separada por destino: desenvolvimento, teste, homologação (aceitação) e produção.

### Atividades do processo
- **Gestão do processo**: entende o contexto organizacional, escopo, apoio da alta administração, papéis, treinamentos e ferramentas. Definições de um projeto ficam no plano de gerência de configuração; definições organizacionais, no plano mestre. Inclui vigilância por métricas.
- **Identificação da configuração**: decide quais ativos são relevantes o bastante para virar ICs, pois controlar tudo tem custo; define rotulagem, atributos, metadados, relacionamentos e regras de linhas de base.
- **Controle da configuração**: gestão de mudanças, com requisição, avaliação, aprovação e novas linhas de base. As solicitações de mudança têm papel central.
- **Contabilidade do status da configuração**: registra e reporta o status, sobretudo as linhas de base de cada IC num momento. É o que faz a gerência de configuração ser vista como suporte a outros processos. Relatórios podem ser formais e periódicos ou informais e sob demanda.
- **Gestão da entrega e liberação**: liberação é gerar e implantar um IC em ambiente que não seja de desenvolvimento, como teste, homologação ou produção. Envolve identificar, documentar, empacotar e entregar, na liberação inicial e nas seguintes.
- **Auditoria da configuração**: verifica a conformidade dos ICs com as características funcionais e físicas acordadas.

### Boas práticas e por onde começar
Boas práticas: testar a própria gerência de configuração; estabelecer linhas de base em marcos do ciclo de vida; usar sandboxes, áreas de trabalho baratas e descartáveis para experimentar antes de firmar uma versão; ter mecanismos redundantes de versionamento; segregar ambientes; e manter os ambientes segregados sincronizados.

Para começar: planejar com cronograma realista e escopo básico, priorizando pontos críticos; estabelecer cedo um repositório de configuração, decidindo entre ferramenta própria ou de mercado; e definir a granularidade adequada dos ICs.

## Distinções e pegadinhas comuns
- Linha de base não é versão perfeita; é versão aprovada.
- Atributo é o campo; metadado é o valor.
- Liberação não é implantação em desenvolvimento.
- Contabilidade do status é o procedimento que mais serve a outros processos.
- Granularidade baixa significa muitos itens pequenos.

## Termos
sistema · configuração · gerência de configuração · item de configuração · granularidade · atributo de configuração · metadado · versão · linha de base · biblioteca · plano de gerência de configuração · plano mestre · identificação · controle da configuração · solicitação de mudança · contabilidade do status · liberação · auditoria · sandbox · repositório de configuração · banco de dados de gestão de configuração
