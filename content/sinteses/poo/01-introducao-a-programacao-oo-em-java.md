# Introdução à programação OO em Java

Disciplina: Programação Orientada a Objetos em Java · Tema 01 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos de código.

## Objetivos de aprendizagem
- Explicar classes, objetos, construtores e encapsulamento.
- Distinguir associação, agregação e composição.
- Relacionar herança, visibilidade, polimorfismo e classes abstratas.
- Usar coleções para agrupar objetos.
- Diferenciar JVM, JRE e JDK.

## Conceitos-chave

### Por que orientação a objetos
A POO surgiu como resposta à crise do software, quando programas estruturados ficavam difíceis de manter e reaproveitar, e acrescentar funções aumentava tanto a complexidade que às vezes era mais fácil refazer tudo. Classes e objetos são a base do paradigma e da linguagem Java.

### Classes
Uma classe é um modelo para criar objetos com a mesma estrutura e o mesmo comportamento. Ela reúne dados (atributos), métodos que operam sobre eles e o mecanismo de instanciação. Dados e métodos formam o contrato entre quem escreve a classe e quem a usa. Uma classe pública fica em um arquivo com o mesmo nome e extensão .java. Java diferencia maiúsculas de minúsculas (case sensitive).

Na declaração, só a palavra class e o identificador são obrigatórios. Podem aparecer modificadores (public, protected, private, abstract, static, final, strictfp e anotações), parâmetros de tipo (genéricos), a superclasse (extends) e as interfaces implementadas (implements). strictfp torna cálculos de ponto flutuante independentes da plataforma.

### Objetos, construtor e ciclo de vida
Objetos são instâncias de classes. A criação passa por declarar a variável do tipo da classe e instanciar com new, que aloca memória e chama o construtor. O construtor tem exatamente o nome da classe, pode ter modificador e não tem tipo de retorno. Parâmetros do construtor definem o estado inicial. Uma variável declarada dentro de um método é local e só existe ali; atributos pertencem ao objeto.

O estado do objeto é dado pelos atributos; o comportamento, pelos métodos. Em Java o programador não destrói objetos manualmente: o coletor de lixo da JVM remove objetos que não são mais referenciados. Chamar System.gc() apenas solicita a coleta, sem garantir quando ela ocorre.

### Encapsulamento
Encapsulamento oculta o estado interno e o funcionamento da classe, expondo só o necessário por métodos públicos. Isso se apoia na visibilidade e permite abstração: quem usa a classe conhece a interface, não os detalhes internos. Getters e setters controlam leitura e escrita dos atributos privados.

### Relações entre objetos
- **Associação**: relação mais fraca; um objeto usa serviços de outro, e cada um existe de forma independente. Pode ser um para um, um para vários ou vários para vários.
- **Agregação**: um objeto "todo" contém partes, mas as partes têm ciclo de vida próprio e sobrevivem ao todo.
- **Composição**: caso mais forte e restritivo de agregação; as partes dependem do todo e deixam de existir com ele.

### Referências
Java não expõe ponteiros: toda variável de objeto guarda uma referência. Atribuir uma variável de objeto a outra faz as duas apontarem para o mesmo objeto, e alterações feitas por uma aparecem na outra. Objetos são passados a métodos por referência; tipos primitivos, por valor. O uso descuidado de referências compartilhadas dificulta a manutenção.

### Herança
Herança organiza classes em hierarquia. A superclasse (base, pai) reúne o que é comum; as subclasses (derivadas, filhas) herdam e podem especializar. Benefícios: reúso e manutenção, pois uma mudança na superclasse se propaga. Subindo a hierarquia as classes ficam mais gerais (generalização); descendo, mais específicas (especialização). A declaração de herança cita só o ancestral direto. Java não permite herança múltipla de classes, mas uma classe pode implementar várias interfaces, e uma interface pode estender várias interfaces. Toda classe descende, direta ou indiretamente, de Object. Um objeto da subclasse também é do tipo da superclasse, mas o contrário não vale.

Se a superclasse tem construtor com parâmetros, a subclasse chama esse construtor com super(...).

### Visibilidade
Quatro níveis:
- **private**: só dentro da própria classe.
- **default** (sem modificador): classes do mesmo pacote.
- **protected**: mesmo pacote e subclasses, mesmo em outros pacotes.
- **public**: sem restrição.

Pacotes (package) agrupam classes relacionadas, organizam o código e evitam conflito de nomes. Membros privados da superclasse não são acessíveis diretamente pela subclasse, mas podem ser usados indiretamente por métodos protegidos ou públicos. Ao sobrescrever, a visibilidade não pode ficar mais restrita: algo público continua público; algo protegido pode continuar protegido ou virar público.

### Polimorfismo
Polimorfismo é a capacidade de um mesmo método se comportar de formas diferentes. Pela herança, um objeto pode ser tratado como sendo do tipo da superclasse, e a versão executada de um método sobrescrito é a da classe real do objeto, decidida em execução. Pela sobrecarga, vários métodos com o mesmo nome e listas de parâmetros diferentes coexistem na mesma classe; o compilador escolhe qual chamar pelos argumentos. Polimorfismo facilita estender o sistema com novas subclasses sem alterar o código que usa a superclasse.

### Classes abstratas
Uma classe abstrata não pode ser instanciada e serve de base para subclasses. Pode ter atributos, construtores, métodos concretos (com implementação) e métodos abstratos (só a assinatura). A subclasse concreta implementa os métodos abstratos, o que é uma aplicação de polimorfismo. São úteis para definir uma interface comum a classes relacionadas.

### Agrupamento de objetos e coleções
Agrupar é separar um conjunto de objetos por um critério, produzindo pares de chave e grupo. List guarda listas que crescem e diminuem; Map associa chaves a valores e não aceita chaves repetidas. Um agrupamento manual percorre a lista, verifica se a chave já existe no mapa (containsKey), cria a lista quando necessário e adiciona o objeto. A classe Collectors oferece groupingBy, que recebe uma função classificadora e devolve um mapa de chave para coleção; versões sobrecarregadas permitem escolher o tipo de coleção (por exemplo, Set em vez de List) e o tipo de mapa (por exemplo, TreeMap, que mantém as chaves ordenadas). Queue segue a lógica de fila (FIFO); Deque permite inserir e remover nas duas pontas e pode implementar uma pilha (LIFO).

### Java, C e C++
C++ tem tipagem estática mais permissiva e prioriza desempenho e acesso ao hardware; Java impõe mais restrições e prioriza segurança, como a checagem de limites de arrays. A portabilidade do Java vem da JVM, que executa bytecode e oferece a mesma interface em qualquer plataforma; em troca, o desempenho tende a ser menor que o de C++. C segue o paradigma estruturado e não tem classes nem objetos.

### JVM, JRE, JDK e IDEs
- **JVM**: máquina virtual que executa bytecode e abstrai o hardware.
- **JRE**: JVM mais bibliotecas de execução; permite executar, mas não desenvolver.
- **JDK**: JRE mais ferramentas de desenvolvimento, como javac (compilador), java, jar e javadoc. Exemplos: Oracle JDK e OpenJDK.
Para desenvolver, bastam o JDK e um editor. Uma IDE reúne editor, compilação, depuração, testes, controle de versão e gestão de projetos. NetBeans (mantido pela Apache) e Eclipse (Eclipse Foundation) são IDEs populares e aceitam plugins.

### Estrutura e comandos
O ponto de entrada é public static void main(String[] args), com assinatura fixa, mas ele não é obrigatório para compilar. Decisões usam if/else e switch-case, útil para muitas alternativas. Repetições usam while, do-while e for. break interrompe o laço ou o switch atual.

## Distinções e pegadinhas comuns
- Classe é o modelo; objeto é a instância.
- Construtor não tem tipo de retorno, nem void.
- Agregação: partes sobrevivem; composição: partes morrem com o todo.
- Sobrescrita muda a implementação mantendo a assinatura; sobrecarga muda os parâmetros.
- JRE executa; JDK desenvolve.
- gc() é pedido, não ordem.
- protected alcança subclasses de outros pacotes; default não.

## Termos
classe · objeto · instância · construtor · new · coletor de lixo · encapsulamento · getter/setter · associação · agregação · composição · referência · superclasse · subclasse · extends · implements · Object · super · private · default · protected · public · pacote · polimorfismo · sobrescrita · sobrecarga · classe abstrata · método abstrato · List · Map · Queue · Deque · Collectors.groupingBy · TreeMap · JVM · bytecode · JRE · JDK · IDE · main · switch · break
