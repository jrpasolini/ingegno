# Herança em Java

Disciplina: Programação Orientada a Objetos em Java · Tema 02 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos de código.

## Objetivos de aprendizagem
- Descrever hierarquias de herança e por que Java evita herança múltipla de classes.
- Distinguir subclasse de subtipo e aplicar o princípio de Liskov.
- Reconhecer herança no Java Collections Framework.
- Diferenciar tipagem estática de vinculação dinâmica.
- Usar métodos herdados de Object e o acesso protegido.

## Conceitos-chave

### Hierarquia e relação "é um"
Associações entre objetos são relações horizontais, do tipo "tem" ou "contém". A herança cria uma relação vertical, do tipo "é um": a subclasse é um tipo da superclasse. Uma hierarquia de classes é um conjunto de classes ligadas por herança, em que as de cima generalizam e as de baixo especializam. A hierarquia de classes também é uma hierarquia de tipos: a classe derivada é subtipo da superclasse. A herança se propaga por vários níveis, então um neto também é do tipo do avô.

Uma subclasse que apenas herda, sem acrescentar nada, não traz ganho prático. O valor da herança está em especializar: acrescentar atributos ou sobrescrever métodos para um comportamento particular. Por exemplo, subclasses podem redefinir um método de atualização de identificador para validar CPF, validar CNPJ ou gerar um código automaticamente.

### Herança múltipla e o diamante
Java não permite que uma classe herde de mais de uma classe. O motivo é a ambiguidade: se duas superclasses redefinem o mesmo método de formas diferentes, não há como decidir automaticamente qual versão a subclasse comum deve usar. Essa situação é chamada de problema do diamante. Linguagens como C++ deixam a desambiguação para o programador, com conversão explícita; Java prefere evitar o risco proibindo a herança múltipla de classes e oferecendo interfaces como alternativa de modelagem.

### Modificador default e classes
Sem modificador, a classe tem acesso default (de pacote) e só é visível dentro do próprio pacote, mesmo que outra classe a importe. Para ser estendida por classes de outro pacote, a superclasse precisa ser public. Para classes de nível superior, só public e default são permitidos; private e protected só valem para classes aninhadas. Resumo de visibilidade de membros: private só na classe; default na classe e no pacote; protected na classe, no pacote e em subclasses de outros pacotes; public em qualquer lugar.

### Classes internas
Uma classe interna (inner class) é declarada dentro de outra. Uma classe interna pode servir de superclasse tanto para outras classes internas quanto para classes declaradas fora do aninhamento. Como a classe interna membro existe no escopo de uma instância da classe externa, estendê-la exige criar antes uma instância da externa para chamar o construtor da superclasse. Uma classe interna é referenciada pelo nome qualificado (Externa.Interna). Os modificadores de acesso continuam valendo: uma classe interna private não pode ser acessada nem estendida de fora.

### Subclasse, subtipo e Liskov
Subclasse e subtipo não são a mesma coisa. Toda subclasse é derivada de outra, mas só é subtipo se preservar todas as propriedades da superclasse, isto é, se respeitar o contrato dela. No projeto por contrato, os métodos definem o que o cliente pode esperar. Se a subclasse muda a assinatura ou o comportamento esperado de um método, ela quebra o contrato e deixa de ser subtipo.

O princípio da substituição de Liskov, um dos princípios SOLID, diz que, se D é subtipo de B, objetos de D podem substituir objetos de B em qualquer programa sem prejudicar seu funcionamento. Métodos da superclasse redefinidos na subclasse devem manter a mesma assinatura.

### Java Collections Framework
O framework de coleções reúne classes e interfaces que implementam estruturas de dados para guardar e manipular grupos de elementos. Ele tem duas hierarquias: a que parte de Collection e a de Map (que não é propriamente uma coleção). A herança aparece aí: SortedSet especializa Set e SortedMap especializa Map, acrescentando ordenação. Collection define comportamentos genéricos como add, remove, contains, size, isEmpty, clear, iterator e toArray.
- **Set**: conjunto, sem elementos duplicados.
- **List**: lista ordenada por posição, aceita duplicados e acesso por índice.
- **Queue**: mais geral que fila; pode ser FIFO ou fila de prioridade.
- **Deque**: fila de duas pontas; serve como fila (FIFO) ou pilha (LIFO).
Interfaces e classes abstratas definem contratos, e as implementações concretas devem respeitá-los, em linha com Liskov.

Para ordenar objetos de classes próprias em estruturas como TreeSet (que implementa SortedSet com uma árvore e operações em tempo logarítmico), é preciso fornecer um critério de comparação, por exemplo com um Comparator cujo método compare devolve negativo, zero ou positivo. TreeSet não aceita elementos considerados iguais pelo critério e descarta a duplicata sem avisar. ArrayList não ordena os elementos e mantém a ordem de inserção; implementar um Comparator na classe não muda isso se ele não for usado pela estrutura.

### Tipagem estática, dinâmica e vinculação dinâmica
Tipar é atribuir um tipo a uma variável. Na tipagem estática o tipo é determinado em tempo de compilação, mesmo quando inferido, como acontece com var em Java, que exige inicialização e não muda de tipo depois. Na tipagem dinâmica o tipo só é conhecido em execução. Java é de tipagem estática.

Uma variável do tipo da superclasse pode referenciar objetos de subclasses. Quando um método sobrescrito é chamado por essa referência, a versão executada é escolhida em execução conforme a classe real do objeto. Isso é vinculação dinâmica (dynamic binding), não tipagem dinâmica: o tipo declarado da variável não muda.

### Métodos da classe Object
- **toString**: devolve uma representação textual. O padrão mostra o nome qualificado da classe, "@" e o hash em hexadecimal, o que diz pouco sobre o conteúdo; por isso costuma ser sobrescrito para mostrar dados úteis. Subclasses herdam a versão sobrescrita da superclasse.
- **equals**: na versão padrão, só é verdadeiro quando as duas referências apontam para o mesmo objeto. Deve respeitar reflexividade, simetria, transitividade e consistência, e comparar com null sempre dá falso. Pode ser sobrescrito para comparar conteúdo, e cabe ao programador escolher quais atributos entram na comparação.
- **hashCode**: devolve um inteiro que funciona como impressão digital. Contrato: objetos iguais por equals devem ter o mesmo hashCode; o inverso não é obrigatório. Por isso, ao sobrescrever equals, normalmente também se sobrescreve hashCode.
- **==**: compara o conteúdo das variáveis; para objetos, compara referências. Dois objetos distintos com o mesmo conteúdo podem ser diferentes por == e iguais por um equals sobrescrito.
- **instanceof**: verifica se um objeto é instância de um tipo, incluindo os supertipos. Um objeto da subclasse é instanceof da superclasse, qualquer que seja o tipo da variável que o referencia; o contrário não vale.

### Acesso protegido
protected libera o membro para o pacote e para as subclasses, mesmo em outros pacotes. Uma subclasse em outro pacote pode usar o membro protegido herdado diretamente, mas não por meio de uma referência a um objeto da superclasse. Outra classe do mesmo pacote da subclasse, que não descenda da superclasse, também não acessa esse membro protegido. A herança vai da superclasse para a subclasse: a superclasse não acessa membros definidos na subclasse.

## Distinções e pegadinhas comuns
- Subclasse ≠ subtipo: subtipo exige respeitar o contrato.
- Vinculação dinâmica ≠ tipagem dinâmica.
- equals padrão compara identidade; == em objetos também compara referências.
- Objetos iguais por equals precisam ter o mesmo hashCode; hashes iguais não garantem igualdade.
- Classe sem modificador não é visível fora do pacote.
- Herança múltipla de classes é proibida; de interfaces, permitida.

## Termos
herança · hierarquia · generalização · especialização · superclasse · subclasse · subtipo · herança múltipla · diamante · default · inner class · projeto por contrato · Liskov · SOLID · Collections Framework · Collection · Set · List · Queue · Deque · Map · SortedSet · TreeSet · ArrayList · Comparator · tipagem estática · tipagem dinâmica · var · vinculação dinâmica · Object · toString · equals · hashCode · instanceof · protected
