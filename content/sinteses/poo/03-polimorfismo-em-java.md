# Polimorfismo em Java

Disciplina: Programação Orientada a Objetos em Java · Tema 03 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Fonte: notas autorais do tema (o PDF oficial não foi baixado), complementadas pelo que o tema 01 da mesma disciplina apresenta sobre polimorfismo, sobrescrita, sobrecarga e classes abstratas.

## Objetivos de aprendizagem
- Explicar polimorfismo e o papel das classes abstratas.
- Distinguir tipo estático e tipo real, upcasting e downcasting.
- Descrever interfaces como contratos, incluindo interfaces aninhadas e funcionais.

## Conceitos-chave

### Polimorfismo
Polimorfismo é a capacidade de tratar objetos de classes diferentes por meio de um tipo comum, deixando que o comportamento efetivo dependa do objeto real. No tema introdutório, ele aparece de duas formas: pela sobrescrita, quando a subclasse redefine um método herdado, e pela sobrecarga, quando métodos de mesmo nome têm parâmetros diferentes.

### Classes abstratas
Uma classe abstrata não pode ser instanciada diretamente. Ela pode ter estado (atributos), construtores e métodos concretos ou abstratos. Métodos abstratos são declarados sem implementação, e as subclasses concretas precisam implementá-los. Classes abstratas servem para definir uma base comum a um grupo de classes relacionadas.

### Tipo estático e tipo real
Uma variável declarada com o tipo base pode guardar objetos de qualquer subclasse. O tipo estático é o tipo declarado da variável; o tipo real é a classe do objeto criado. Quando um método sobrescrito é chamado, a implementação executada é escolhida em tempo de execução, conforme o tipo real. Isso é a vinculação dinâmica.

### Upcasting e downcasting
- **Upcasting**: converter uma referência de subclasse para um supertipo. Normalmente é implícito e seguro, porque todo objeto da subclasse é do tipo da superclasse.
- **Downcasting**: converter uma referência de supertipo para um subtipo. Exige conversão explícita e pode falhar em execução (ClassCastException) se o objeto real não for do subtipo pedido. Verificar antes com instanceof reduz esse risco.

### Modificador final
final pode impedir a sobrescrita de um método ou a extensão de uma classe. Uma variável final não pode receber outro valor depois de inicializada. Uma classe final não tem subclasses, e por isso seus métodos não podem ser sobrescritos.

### Interfaces
Uma interface define um contrato de capacidades: diz o que as classes devem oferecer, sem impor como. Uma classe pode implementar várias interfaces, o que contorna a falta de herança múltipla de classes. Interfaces podem estender outras interfaces, inclusive mais de uma. Classes abstratas podem combinar contrato com implementação e estado compartilhado, enquanto a interface é voltada ao contrato.

Métodos abstratos da interface definem comportamentos que as classes implementadoras precisam oferecer. Métodos default (com implementação padrão) e static são recursos do Java moderno; detalhes de visibilidade e exceções dependem da versão da linguagem, então vale consultar a documentação da versão usada.

Programar contra tipos abstratos, como declarar uma variável como List em vez de ArrayList, permite substituir a implementação concreta mantendo intacto o código que a utiliza, desde que o contrato seja preservado.

### Interfaces avançadas
- **Interface aninhada**: uma interface declarada dentro de outro tipo. É um tipo membro, não uma herança automática dos métodos do tipo externo. Quem implementa a interface interna não fica obrigado a implementar a externa.
- **Interface funcional**: tem exatamente um método abstrato, consideradas as regras da linguagem. Pode ser alvo de expressões lambda. A anotação @FunctionalInterface faz o compilador verificar esse contrato.

## Distinções e pegadinhas comuns
- Classe abstrata pode ser instanciada? Não. Mas pode ter construtor, chamado pelas subclasses.
- Sobrescrita: mesma assinatura, decidida em execução. Sobrecarga: parâmetros diferentes, decidida na compilação.
- Upcasting é implícito; downcasting é explícito e pode falhar.
- Tipo estático define o que pode ser chamado; tipo real define qual implementação roda.
- Interface funcional: exatamente um método abstrato; métodos default e static não contam como abstratos.
- Implementar interface aninhada não implementa a externa.

## Termos
polimorfismo · classe abstrata · método abstrato · método concreto · sobrescrita · sobrecarga · tipo estático · tipo real · vinculação dinâmica · upcasting · downcasting · ClassCastException · final · interface · contrato · implements · extends · método default · método static · interface aninhada · interface funcional · lambda · @FunctionalInterface · List · ArrayList
