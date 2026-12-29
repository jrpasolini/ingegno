# Gestão de configuração e DevOps

Disciplina: Gerência de Configuração · Tema 04 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Explicar integração contínua, seu fluxo e suas boas práticas com Jenkins.
- Diferenciar integração, entrega e implantação contínuas.
- Descrever os princípios, a cultura e os papéis do DevOps.

## Conceitos-chave

### Integração contínua
A gerência de configuração tradicional se tornou comum e deixou de ser diferencial competitivo. Com os frameworks ágeis, surgiram práticas mais flexíveis. A integração contínua foi proposta em 1991, antes do manifesto ágil, mas ganhou força com a agilidade, sobretudo com o eXtreme Programming (XP), que a difundiu junto com participação do cliente e programação em pares.

Antes, integrar código de vários desenvolvedores podia levar semanas ou meses e gerava muitos defeitos e retrabalho. A integração contínua une com frequência as atualizações de todos em uma versão principal compartilhada, mantendo o código integrado e evitando falhas grandes. Hoje se espera que isso ocorra ao menos uma vez por dia: o código de todos é construído e testado automaticamente.

No servidor de integração contínua ocorrem: detectar mudanças no repositório de versão; levar as mudanças ao servidor; compilar e integrar; rodar testes automatizados (opcionais, mas recomendados); devolver o código ao repositório se integrar sem erros; reportar o status; e, opcionalmente, empacotar e entregar para testes.

Fluxo do desenvolvedor: obtém cópia atualizada, altera código e testes, constrói e testa localmente, atualiza com mudanças de colegas, corrige conflitos, confirma na linha principal e, por fim, a construção no servidor de integração precisa passar. Falhas devem ser corrigidas logo.

Distinções: entrega contínua mantém a aplicação pronta para implantação, mas a implantação pode ser manual; implantação contínua automatiza também a implantação.

### Vantagens e desvantagens da integração contínua
Vantagens: mudanças menores e mais fáceis; isolamento de falhas, limitando impactos; testes mais confiáveis e repetíveis; liberações mais rápidas; satisfação do cliente; redução de custos com tarefas repetitivas e retrabalho.
Desvantagens: resistência cultural; custo da transição, pesado para equipes de projetos muito pequenos; dificuldade de manter, pois criar suítes de teste deixa a equipe mais lenta no início; excesso de mensagens de erro, que leva a ignorá-las; falta de pessoal capacitado em testes, sobretudo em sistemas com muitos elementos visuais.

### Boas práticas de integração contínua
Automatizar a construção, idealmente com um comando; tornar a construção autotestável; manter a construção rápida (o XP purista fala em cerca de 10 minutos); facilitar a obtenção dos entregáveis recentes; entender as construções recentes; automatizar implantações e também a remediação, isto é, desfazer implantações; todos confirmarem na linha mestre todos os dias; cada confirmação construir a linha mestre em máquina de integração; consertar construções quebradas imediatamente, podendo reverter ao commit anterior; usar clones do ambiente de produção, incluindo banco, sistema operacional, bibliotecas, endereços e portas; permitir que qualquer pessoa obtenha o último executável; e dar visibilidade a todos sobre o estado do sistema.

### Pipeline e Jenkins
Pipeline de integração contínua é um conjunto de ferramentas integradas que hospedam, monitoram, compilam e testam código. O Jenkins atua como servidor de integração contínua. Outros elementos mínimos: controle de versão (SVN ou Git), construção (Maven ou Gradle) e automação de testes (por exemplo, Selenium). Pipelines podem ser definidos em arquivo (Jenkinsfile) ou pela interface, com plugins como Blue Ocean. O Jenkins funciona como framework de integração e orquestração e apoia entrega e implantação contínuas.

### DevOps
O termo surgiu em 2008, no contexto ágil, e já foi chamado de infraestrutura ou operações ágeis. DevOps une desenvolvimento e operações, antes tratados como fases separadas, para melhorar comunicação, encurtar o tempo e elevar a qualidade. Valoriza automação, máquinas virtuais e containers, e a participação conjunta de desenvolvimento e operação em todo o ciclo.

Três princípios: fluxo (reduzir o tempo do commit até o código em produção), feedback (ampliar o retorno entre desenvolvimento e produção) e aprendizado contínuo e experimentação. A indústria de TI lidera a adoção, seguida por serviços financeiros.

### Cultura
O ponto central é eliminar silos funcionais. As equipes podem continuar separadas, mas a fronteira fica difusa, ou podem se fundir. O DevOps acaba com a "passagem de bastão", em que desenvolvimento entregava e operações assumia. Valoriza responsabilidade compartilhada e flexibilidade. Isso também reduz o impacto da rotatividade, porque mais pessoas conhecem o todo.

Integração e entrega contínuas são pilares e devem estar internalizadas antes. A automação inclui construir cadeia de ferramentas, colaborar e simplificar, codificar controles e fluxos, monitorar e notificar. O DevOps estimula proximidade com clientes. Regulação não impede agilidade; é possível conciliar as duas.

Casos: o Walmart criou um braço tecnológico que adotou DevOps e ferramentas abertas; a Netflix, ao migrar para streaming, criou ferramentas open source de teste de infraestrutura e hoje integra e implanta milhares de vezes por dia; a Fidelity automatizou liberações, reduzindo tempo de dias para horas e economizando custos.

### Vantagens, desvantagens e papéis
Vantagens: menor tempo de desenvolvimento, possível redução de profissionais e custos pela automação, tratamento de segurança desde o ciclo (DevSecOps) e autorresponsabilização das equipes.
Desvantagens: riscos de segurança quando a equipe de segurança fica fora; mudança cultural difícil; profissionais acostumados à separação entre Dev e Ops, que precisam investigar por conta própria e escalar só quando necessário.

Função é formal; papel pode ser formal ou informal. Papéis possíveis, não universais: evangelista (promove a mudança), gerente de liberação (coordena o produto até a produção), arquiteto de integração (desenha sistemas automatizados), desenvolvedor/testador (também testa, implanta e monitora), garantia da experiência (evolução da garantia da qualidade, focada na experiência do usuário) e engenheiro de segurança (segurança desde a concepção).

## Distinções e pegadinhas comuns
- Integração contínua integra e testa; entrega contínua deixa pronto para implantar; implantação contínua implanta automaticamente.
- Integração contínua é anterior ao DevOps e não depende só da agilidade.
- DevOps é mudança cultural, não só ferramenta.
- Garantia da experiência olha a experiência do usuário, não só se algo funciona.
- Construção quebrada na linha mestre deve ser prioridade de todos.

## Termos
integração contínua · XP · linha mestre · servidor de integração contínua · entrega contínua · implantação contínua · isolamento de falhas · construção autotestável · remediação · pipeline · Jenkinsfile · Selenium · DevOps · silos funcionais · fluxo · feedback · aprendizado contínuo · DevSecOps · evangelista · gerente de liberação · arquiteto de integração · garantia da experiência · engenheiro de segurança
