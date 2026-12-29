# Gerenciamento de mudanças e versões

Disciplina: Gerência de Configuração · Tema 02 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Comparar controle de versão centralizado e distribuído, usando SVN e Git como referências.
- Descrever o fluxo do controle de mudanças e os tipos de mudança da ITIL.
- Reconhecer ferramentas de apoio, como Redmine e GitLab.

## Conceitos-chave

### Controle de versão
O controle de versão registra e rastreia mudanças em itens de configuração de software e documentação. Benefícios: trabalho simultâneo de várias pessoas, cada uma com sua cópia; integração do trabalho feito em paralelo, com visibilidade de conflitos; e histórico, que funciona como seguro contra alterações problemáticas e permite voltar a uma versão estável e saber quem mudou o quê e quando.

Um sistema de controle de versão tem front-end (interface) e back-end (repositório, o banco de dados com edições e versões).

Conceitos:
- **Cópia de trabalho (working copy, sandbox ou checkout)**: cópia local em que o usuário trabalha.
- **Commit (confirmação)**: ação deliberada que torna as mudanças oficiais.
- **Changeset (grupo de mudanças)**: registro gerado a cada commit, com uma ou mais modificações.
- **Revisão**: número único de cada changeset.
- **Tag (etiqueta)**: revisão congelada, em geral somente leitura, candidata a produção.
- **Update (atualização)**: trazer do repositório a versão mais recente.
- **Diff**: comparação entre revisões, inclusive linha a linha.
- **Branch (ramificação)**: ramo alternativo que permite alterar sem mexer no tronco principal.
- **Merge (fusão)**: unir alterações de pessoas ou ramos diferentes.
- **Conflito de versão**: quando duas ou mais pessoas alteram o mesmo trecho; pode exigir intervenção manual.

### Centralizado e distribuído
No controle centralizado, o autor envia o changeset ao repositório central por commit, e os demais fazem update para baixá-lo. A ordem típica é update e depois commit. É fácil saber o que está bloqueado para edição. O Subversion (SVN) é o exemplo clássico.

No distribuído, cada usuário tem uma cópia local completa do repositório. Commit e update movem mudanças apenas entre a cópia de trabalho e o repositório local. Push envia do repositório local ao central; pull traz do central ao local. A ordem típica é pull, update, commit e push. O Git é o exemplo.

### Boas práticas de versão
Mensagens de commit descritivas; commits atômicos, com um propósito completo; evitar commits indiscriminados de todos os arquivos alterados; incorporar mudanças de terceiros com frequência; compartilhar as próprias mudanças logo após formar uma unidade lógica; coordenar com colegas; evitar versionar arquivos gerados ou não editáveis, usando recursos de ignorar arquivos; conhecer bem a ferramenta de merge; e habilitar notificações por e-mail.

### Subversion
O SVN existe desde meados dos anos 2000 e é visto como tradicional. O tronco é a linha principal, de onde saem ramos. Como ramos viram diretórios, surgem conflitos de árvore com frequência. Por ser centralizado, precisa de conexão com o servidor para commit, e deve ser instalado no servidor e nos clientes; o cliente mais comum é o TortoiseSVN. É open source e de baixo custo, e muitas organizações mantêm grandes bases nele, o que torna a migração trabalhosa.

### Git
O Git trata os dados como fotografias (snapshots) de um sistema de arquivos. Por ser distribuído, tem pouca latência e permite trabalhar offline. Estados de um arquivo: confirmado (salvo no repositório local), modificado (alterado e não marcado) e preparado ou staged (marcado para o próximo commit). Há o repositório Git, com metadados e objetos, e o repositório de trabalho, um checkout local. Arquivos inalterados não são armazenados de novo; o Git cria links para versões anteriores. Cada commit guarda referência à fotografia, autor, mensagem e commits anteriores. Ramos são apenas ponteiros para commits, o que os torna leves. No merge, o próprio Git determina a base comum. A área de preparação (índice) registra o que entrará no próximo commit e pode ser dispensada. Pode ser usado por linha de comando ou interfaces gráficas, que costumam oferecer menos funções.

### Controle de mudanças
O controle de mudanças atua como porteiro dos pedidos e das mudanças implementadas. Ele registra cada pedido, decide pela aprovação ou rejeição e acompanha as alterações feitas nos itens de configuração, sobretudo nas linhas de base. Começa por um evento, que pode ser negativo, como erro em cálculo, código ou teste, ou positivo, como pedido de melhoria, expansão ou mudança em sistemas relacionados.

Conceitos: mudança é adicionar, modificar ou remover algo em itens de configuração; solicitação de mudança formaliza a proposta; linha de base é a versão estável acordada, referência no tempo; comitê de mudanças (consultivo ou de controle) avalia, prioriza e apoia a autorização, podendo ser uma pessoa ou um grupo.

Tipos segundo a ITIL:
- **Padrão**: pré-autorizada, repetitiva, de baixo risco e bem testada, feita por procedimentos conhecidos.
- **Normal**: recebe o tratamento completo, com análise, priorização, verificação e validação; risco mediano; tende a ser o maior volume.
- **Emergencial**: responde a incidentes graves ou ações preventivas urgentes; pode pular documentação inicial e o comitê comum, com aprovação rápida da alta administração ou de um comitê de mudanças emergenciais. A dificuldade de aprovação desencoraja tratar qualquer mudança como emergencial.
Mudanças também podem ser classificadas pela origem: usuário, fornecedor ou TI.

Boas práticas: usar metadados para análise e rastreabilidade, inclusive para ver solicitações em aberto e impactos em ramos; e fazer análise de impacto, verificando requisitos afetados, consequências de não mudar, riscos, requisitos não funcionais, recursos necessários e artefatos afetados, como interfaces, código, testes, manuais e planos.

### Ferramentas de mudança
O Redmine é open source, voltado à gestão de projetos, com rastreamento de tarefas, gráficos de Gantt e wikis, e integra-se a bancos como MySQL e SQL Server e a sistemas de versão como SVN e Git. Destaca-se no rastreamento de issues, que pode servir ao controle de mudanças, com campos como prioridade e datas e relação entre issues. É expansível por plugins, mas mediano frente a ferramentas especializadas, e recebe críticas pela interface.

O GitLab é principalmente uma plataforma de repositórios Git e apoia o ciclo de desenvolvimento, podendo substituir ferramentas como o SVN. Também permite um controle de mudanças adaptado. Tem planos gratuitos e pagos e recebe críticas de interface, bugs e suporte comunitário.

## Distinções e pegadinhas comuns
- No Git, commit não publica para os outros; push publica.
- No SVN, commit envia ao servidor central.
- Tag é revisão congelada; branch é linha paralela.
- Mudança padrão é pré-autorizada; emergencial é urgente e de alto impacto.
- Verificação busca defeitos; validação confere requisitos com usuários.
- Staged significa marcado para commit, não confirmado.

## Termos
controle de versão · repositório · cópia de trabalho · checkout · commit · changeset · revisão · tag · update · diff · branch · merge · conflito · centralizado · distribuído · push · pull · SVN · TortoiseSVN · Git · snapshot · staged · índice · controle de mudanças · solicitação de mudança · comitê de mudanças · mudança padrão · mudança normal · mudança emergencial · análise de impacto · Redmine · GitLab
