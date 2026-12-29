# Auditoria e tendências da gerência de configuração

Disciplina: Gerência de Configuração · Tema 05 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Explicar por que auditar a configuração e quem deve conduzir a auditoria.
- Diferenciar auditorias de linha de base, funcionais e físicas.
- Relacionar IA fraca, IA forte, aprendizado de máquina e aprendizado profundo.
- Avaliar ganhos e limites da IA aplicada ao DevOps.

## Conceitos-chave

### Importância da auditoria
O próprio produto de software é um item de configuração e precisa aderir a requisitos e restrições documentados. Esses requisitos mudam, e alterações aprovadas devem se refletir nos itens e na documentação. Verificação é feita pela equipe de testes ou qualidade e busca defeitos; validação é feita por clientes ou usuários e confere aderência aos requisitos. A auditoria de configuração soma-se a essas duas.

Auditoria remete a exame formal ou de autoridade. As auditorias dão mais segurança de que as capacidades contratadas serão entregues e apoiam todo o ciclo de vida, inclusive a operação, que costuma durar muito mais que o projeto. A documentação do produto deve representar fielmente o que foi entregue, pois será usada depois.

Se houver problemas, a auditoria os aponta e indica ações a fechar antes de considerar o desenvolvimento bem-sucedido. A expectativa de auditoria também renova o compromisso das equipes com as práticas de configuração. Por isso, auditorias devem ser independentes, conduzidas por áreas que não desenvolvem o software ou por terceiros.

### Fases e tipos
Três fases: pré-auditoria (definir instalações, pessoal, regras e agenda), auditoria em si e acompanhamento das respostas aos problemas. Podem ocorrer várias vezes no ciclo de vida.

Auditorias de linha de base, ou inter-processo, são recorrentes durante o desenvolvimento, muitas vezes informais e internas, e verificam o status de elementos específicos. O escopo cresce aos poucos e depois se estabiliza.

Auditorias formais nem sempre são exigidas e, quando são, costumam ser feitas por equipes externas:
- **Auditoria de configuração funcional**: verifica se o item atende às especificações, isto é, aos requisitos funcionais e não funcionais. Usa dados de verificação e validação e pode envolver teste, inspeção, demonstração ou análise. Confere se mudanças aprovadas foram incorporadas ao produto e à documentação. Em softwares grandes, pode ser feita por incrementos, com relatório final.
- **Auditoria de configuração física**: verifica se desenho e documentação técnica estão sincronizados com o produto construído e adequados para as fases pós-desenvolvimento, incluindo mudanças aprovadas. Pode checar itens alterados depois da auditoria funcional.

### Procedimentos
Auditorias devem ser planejadas e usar ferramentas adequadas. Listas de checagem ajudam. Exemplos de perguntas: se cada item com linha de base implementa os requisitos documentados; se defeitos foram resolvidos ou tiveram dispensas e se soluções de contorno constam da documentação de liberação; se não conformidades anteriores foram resolvidas; se itens identificados receberam linha de base; se atendem padrões de construção, nomes e documentação; se há políticas, planos e procedimentos adequados e atualizados; se critérios de entrada e saída foram verificados; se as pessoas têm capacitação; se seguem as políticas; e se ambientes e ferramentas são adequados. Evidências vêm de revisão documental, amostras, entrevistas e observação.

### Papéis
- **Dono do processo de gerência de configuração**: ponto único de contato no nível organizacional, responsável pela qualidade geral, melhorias, recursos e treinamentos.
- **Gerente do processo**: gestão operacional, planejamento, monitoramento, relatórios de status, ferramentas e banco de dados de configuração.
- **Dono de item de configuração**: responde pelos itens sob sua responsabilidade, pelo registro de atributos e relacionamentos e pela correção de erros achados em auditorias.
- **Analista de item de configuração**: mantém, controla e atualiza itens específicos, identifica e armazena itens e registra incidentes.
- **Auditor de configuração**: conduz ou supervisiona auditorias, consolida observações e não conformidades e distribui relatórios.

### Inteligência artificial
Alan Turing, nos anos 1950, perguntou se máquinas poderiam pensar. Uma definição atual descreve IA como sistema capaz de realizar tarefas que exigem inteligência humana comum, habilitado por aprendizado de máquina, aprendizado profundo ou regras.

- **IA estrita ou fraca**: inteligência em contexto limitado, focada em uma tarefa. É a IA viável hoje.
- **IA geral ou forte**: inteligência ampla, capaz de resolver quase qualquer problema; ainda não é prática.

Exemplos de IA fraca: assistentes virtuais, recomendações, filtros de spam, veículos autônomos, reconhecimento de imagem e voz. Os avanços vêm do aprendizado de máquina e do aprendizado profundo. Dados são a matéria-prima: algoritmos precisam de volume e qualidade. Dados "sujos" precisam ser limpos e normalizados, trabalho típico de cientistas de dados. Depois escolhem-se características (features), criam-se modelos, treina-se com dados e testa-se com dados novos para fazer inferências.

Aprendizado de máquina tradicional exige muita intervenção humana na escolha de características e no ajuste; exemplos: árvores de decisão, máquinas de suporte vetorial, redes bayesianas e k-vizinhos mais próximos. Aprendizado profundo usa redes neurais com várias camadas e reduz a intervenção manual; exemplos: redes convolucionais, recorrentes e modulares. O aprendizado atual consiste em encontrar correlações nos dados e usá-las para inferir.

### IA na gerência de configuração: AI DevOps
O DevOps gera muitos dados por causa da automação, o que favorece a IA para aprender padrões, antecipar problemas e sugerir ações. Vantagens: monitoramento proativo com recomendações; melhor comunicação por chatbots; correlação de dados de várias plataformas; gestão da avalanche de alertas, priorizando por padrões, magnitude e fonte; avaliação de desempenho passado para recomendar práticas; apoio a testes, identificando práticas ruins de codificação; previsão de falhas por sinais sutis; melhor gestão de recursos; e análise de causa-raiz mais rápida.

Desvantagens: distração pelo aspecto "artificial", tratando a IA como solução mágica quando pessoas ainda precisam liderar a melhoria; e adoção ainda mais complicada, pois aplicações com IA exigem mais dados, infraestrutura e competências.

## Distinções e pegadinhas comuns
- Auditoria funcional compara com requisitos; física compara documentação e desenho com o produto construído.
- Verificação busca defeitos; validação confere requisitos.
- Auditorias inter-processo são recorrentes e muitas vezes informais.
- IA fraca é específica; IA forte é geral.
- Aprendizado profundo reduz a seleção manual de características.

## Termos
auditoria de configuração · verificação · validação · pré-auditoria · auditoria inter-processo · auditoria de linha de base · auditoria funcional · auditoria física · checklist · dono do processo · gerente do processo · dono de item de configuração · analista de item de configuração · auditor de configuração · inteligência artificial · Alan Turing · IA fraca · IA forte · aprendizado de máquina · aprendizado profundo · features · redes neurais · AI DevOps · causa-raiz
