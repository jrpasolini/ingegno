# Gerenciamento da construção e liberação

Disciplina: Gerência de Configuração · Tema 03 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Explicar o gerenciamento de construção e o papel das dependências diretas e transitivas.
- Comparar Maven e Gradle e aplicar boas práticas de construção.
- Classificar liberações por impacto e por agrupamento e reconhecer o papel do Jenkins.

## Conceitos-chave

### Gerenciamento de construção
A gestão de construção reúne os ativos e itens de configuração e os une em uma construção (build). Isso pode ocorrer por nova implementação, correção de defeitos, mudanças, preparação de liberação ou implantação. Gerir significa automatizar e orquestrar tarefas de compilar, construir, empacotar e, possivelmente, testar e implantar em ambientes de teste. É um passo inicial rumo à integração contínua e ao DevOps. A construção concretiza funcionalidades e modificações exigidas por requisitos funcionais e não funcionais.

### Dependências
Software atual é formado por componentes reutilizáveis que se relacionam. Esses relacionamentos são dependências. O gerenciamento de dependências declara, resolve e usa dependências de forma automatizada, viabilizando construções e o reuso, inclusive de bibliotecas de terceiros e código open source. Dependências podem existir entre código-fonte, arquivos, pacotes, bibliotecas internas ou externas, projetos inteiros e outros itens de configuração.

- **Dependências diretas**: usadas diretamente pelo código do desenvolvedor.
- **Dependências transitivas**: usadas pelas coisas que o código usa, de forma recursiva.

Benefícios: melhor segurança, ao manter componentes atualizados contra vulnerabilidades; ganhos de desempenho com versões recentes; qualidade, evitando referências circulares ou conflitantes; e melhor aderência a licenças, inclusive de software open source.

### Boas práticas de construção
No início, mapear subtarefas, tipos de construção e ferramentas. Depois, responder quem constrói, o que, quando, onde, como, quem responde pelo sucesso, quem contatar em caso de erro e quais são as dependências.

Duas práticas recebem destaque:
- **Segregação de funções**: quem codifica deve ser separado de quem constrói, ao menos para builds de teste e produção. Isso evita que código chegue aos ambientes sem o check-in normal. Em emergências, a regra pode ser relaxada, mas deve voltar ao normal depois.
- **Manter a capacidade de construção manual**: a automação pode falhar por saída de quem a configurou, mudanças de sistema operacional ou atualizações que quebram o processo, e o reparo pode levar dias ou semanas.

Outras práticas: construir produtos em alteração ao menos semanalmente, se possível diariamente; limitar a no máximo um ramo por componente; iniciar construções durante o dia; publicar o cronograma oficial; usar padrão consistente de nomes; e fazer check-ins atômicos, com todos os artefatos juntos.

### Maven
O Maven foi idealizado em 2002 para gestão de projetos, mas ficou popular pela automação de construção, sobretudo em Java, embora suporte outras linguagens. Baseia-se no POM (Project Object Model), um arquivo XML que descreve projeto, dependências, ordem de construção, diretórios e plugins. Projetos grandes podem ser divididos em módulos, cada um com seu POM ligado a um POM raiz. POMs filhos podem herdar configuração do pai. O super POM é fornecido pelo próprio Maven. Críticas: o XML pode ficar desorganizado com o crescimento e o tempo de construção pode variar.

### Gradle
O Gradle é conhecido pelo Android Studio e serve a outras plataformas e linguagens, em parte por rodar sobre a máquina virtual Java. Organiza tarefas em um grafo dirigido acíclico baseado nas dependências entre tarefas, o que ajuda a definir a melhor ordem de execução. Críticas: exige mais habilidade técnica e tem comunidade menor que a do Maven, o que pode atrasar a solução de dúvidas.

### Gerenciamento de liberação
O controle de mudanças aceita ou rejeita e implementa mudanças, mas a liberação é o que leva essas mudanças para fora do desenvolvimento, ao ambiente usado por usuários. Envolve identificar, empacotar e entregar componentes como executáveis, documentação, manuais, notas de liberação e dados de configuração. A liberação se liga a testes de verificação (defeitos) e de validação (requisitos).

Não é prático liberar a cada mudança; decide-se quando uma liberação se justifica, por exemplo pela severidade dos problemas. O empacotamento identifica os itens e seleciona as variantes corretas. O documento de descrição de versão registra a informação. As notas de liberação descrevem novas capacidades, problemas conhecidos e requisitos de plataforma, e o pacote pode trazer instruções de instalação ou atualização. Usuários podem estar em versões antigas, por isso a liberação pode manter a rastreabilidade da distribuição e usar mecanismos como assinatura digital.

Tipos por impacto (ITIL), cada um podendo conter uma ou várias mudanças:
- **Maior**: entrega novas funcionalidades amplas e pode eliminar soluções temporárias de liberações menores ou emergenciais. Exemplo de versão: avanço de número principal.
- **Menor**: corrige problemas e, se traz funcionalidade, é pequena melhoria. Avança a numeração de forma intermediária.
- **Emergencial**: consertos rápidos ou ações preventivas; deve ser usada com parcimônia. Avança um nível mais fino da numeração.

Tipos por agrupamento:
- **Delta**: só os itens alterados.
- **Completa**: todos os itens do grupo, mesmo os não alterados.
- **Em pacote**: várias liberações delta e/ou completas agrupadas por interdependência, recursos, cronograma ou prioridade.

### Boas práticas de liberação
- Definir o papel de gerente de liberações, com responsabilidades, autoridade e escopo claros, mesmo se acumulado; uma opção é o rodízio de gerentes de projeto.
- Estabelecer ciclo regular, que dá previsibilidade a usuários e engenharia.
- Considerar ciclo ágil, com comitê de mudanças descentralizado e liberações ligadas às iterações.
- Ter requisitos claros e critérios de aceitação ainda mais claros, para saber quando algo está pronto.
- Definir cedo a infraestrutura de liberação: hardware, software, redes e permissões.

### Jenkins
O Jenkins, antes chamado Hudson, é open source e voltado a integração contínua e gestão de construção, suportando tecnologias como Java, PHP, Ruby on Rails e Groovy. Pode servir à gestão de liberação. Roda isolado ou em servidor de aplicação Java e exige Java. Integra-se a Git, SVN, ferramentas de controle de ativos como JFrog e de construção como Maven, ajudando a promover versões intermediárias a definitivas e a rastrear o que foi liberado em cada ambiente.

Desvantagens: métricas pobres, dificuldade de rastrear mudanças feitas por vários membros porque construções costumam rodar sob um único usuário, pouca colaboração sobre mudanças alheias e pouca flexibilidade de customização.

## Distinções e pegadinhas comuns
- Dependência direta é usada pelo próprio código; transitiva é usada por uma dependência.
- Liberação delta leva só o que mudou; completa leva o grupo inteiro.
- Construção gera o build; liberação distribui para fora do desenvolvimento.
- Segregação de funções separa quem codifica de quem constrói.
- Jenkins é forte em automação, mas fraco em métricas e rastreabilidade de autoria.

## Termos
construção · build · gerenciamento de dependências · dependência direta · dependência transitiva · segregação de funções · construção manual · check-in atômico · Maven · POM · super POM · Gradle · grafo dirigido acíclico · liberação · notas de liberação · descrição de versão · liberação maior · menor · emergencial · delta · completa · em pacote · gerente de liberações · infraestrutura de liberação · Jenkins · Hudson · JFrog
