# Implementação de tratamento de exceções em Java

Disciplina: Programação Orientada a Objetos em Java · Tema 04 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos de código.

## Objetivos de aprendizagem
- Classificar exceções na hierarquia de Throwable e separar implícitas de explícitas.
- Usar try, catch, finally, throw e throws corretamente.
- Explicar propagação, relançamento e encadeamento de exceções.

## Conceitos-chave

### O que é uma exceção
Exceção é a forma abreviada de "evento excepcional": algo que acontece durante a execução e interrompe o fluxo normal das instruções, como uma divisão por zero. Erros de sintaxe são de compilação e não são exceções. Um desvio provocado por if ou while também não é exceção, porque foi previsto pelo programador. Operações indevidas podem abrir caminho para falhas de segurança, e por isso Java, pensada para programas seguros, traz um mecanismo próprio de tratamento.

### Como o mecanismo funciona
1. Quando ocorre uma exceção, é criado um objeto de exceção que registra o erro, sua categoria e a situação do programa naquele momento.
2. Esse objeto é entregue ao sistema de execução da JVM: é o lançamento.
3. A JVM procura na pilha de chamadas um tratador (handler) adequado, começando pelo bloco try mais próximo e seguindo para os mais externos.
4. Se encontrar um catch compatível com o tipo da exceção, ela é capturada e tratada. Se não encontrar, o tratador padrão encerra o programa e mostra o rastreamento da pilha.

Vantagens do mecanismo: separa o código de tratamento de erros do código funcional; propaga o erro pela pilha até quem tem interesse nele, sem repassar códigos de erro método a método; e permite agrupar e diferenciar tipos de erro pela hierarquia de classes.

### Hierarquia
Todas as exceções derivam de Throwable, que deriva de Object. Throwable se divide em:
- **Error**: problemas graves do ambiente de execução, como estouro de pilha (StackOverflowError) ou falta de memória (OutOfMemoryError). Em geral não se espera que o programa os capture.
- **Exception**: situações que os programas devem tratar e que o programador pode estender. Inclui RuntimeException, com casos como divisão por zero (ArithmeticException), referência nula (NullPointerException) e índice inválido (IndexOutOfBoundsException).

### Exceções implícitas e explícitas
- **Implícitas**: subclasses de Error e de RuntimeException. Podem ocorrer em qualquer ponto e são lançadas pelo próprio runtime, sem throw obrigatório. O compilador não exige tratamento; por isso são chamadas de contornáveis, embora ignorá-las leve ao encerramento anormal. O programador também pode lançá-las manualmente.
- **Explícitas**: as demais exceções derivadas de Exception (checked). São incontornáveis: precisam ser capturadas ou declaradas com throws. Se um método lança uma exceção explícita e não a trata, o compilador exige throws na assinatura, e quem chama precisa usar try-catch ou também propagar.

### Criando exceções próprias
Para criar uma exceção, estende-se uma classe de exceção existente, herdando o mecanismo. A superclasse ideal é a mais específica que ainda generalize a nova exceção; em último caso, Throwable. Uma classe de exceção conta com quatro construtores padrão: sem argumentos (mensagem padrão), com mensagem, com mensagem e causa, e só com a causa. Todo objeto derivado de Throwable guarda um retrato da pilha de execução no momento da criação. Reescrever toString ajuda a deixar a mensagem mais legível. Exceções próprias são boa prática em bibliotecas e componentes.

### try, catch e finally
- **try**: delimita o código monitorado.
- **catch**: captura e trata um tipo de exceção; vários catch podem ser encadeados, e só o primeiro compatível é executado. catch não existe sozinho nem pode ser aninhado.
- **finally**: executa sempre depois do try, com ou sem exceção, e mesmo com return, break ou continue. Só não executa se o programa terminar por System.exit. É indicado para liberar recursos (conexões, arquivos, dispositivos) e evitar vazamentos, que o coletor de lixo não resolve para esses recursos.
Um try precisa de pelo menos um catch ou de um finally. Cada try tem no máximo um finally.

### throw e throws
- **throw** lança uma exceção manualmente. O objeto precisa ser Throwable ou subclasse; tipos primitivos não podem ser lançados. Depois de throw, as instruções seguintes do bloco não são executadas, e a busca por um tratador começa. Um throw incondicional no fluxo principal, antes de outras instruções, gera código inalcançável e erro de compilação, a menos que esteja num caminho alternativo, como dentro de um if.
- **throws**, na assinatura do método, notifica os chamadores das exceções explícitas que o método pode lançar e não trata. Omitir uma exceção explícita não tratada causa erro de compilação. Exceções implícitas não precisam ser listadas; listá-las não é erro e não obriga o chamador a tratá-las.

### Notificação, sinalização, propagação
O material trata sinalização e lançamento como sinônimos: criar a instância da exceção. A notificação é o aviso feito por throws. A propagação pode chegar até main; se main também declarar throws, a exceção vai ao tratador padrão.

### Blocos try aninhados
Blocos try podem ser aninhados, inclusive de forma indireta quando métodos chamados têm seus próprios contextos de tratamento. A busca vai do contexto mais interno para o mais externo.

### Pré-condições e pós-condições
Pré-condições são condições que devem valer antes de o método começar; se falham, pode-se lançar uma exceção. Pós-condições são restrições sobre o resultado e os efeitos do método; se não forem atendidas, também se pode lançar uma exceção. É boa prática de programação.

### Relançamento
Um catch pode tratar a exceção, tratá-la em parte ou não tratá-la. Nos dois últimos casos, pode relançá-la com throw seguido da referência capturada, reiniciando a busca por outro tratador. Isso adia o tratamento. Não é possível relançar a partir de finally, porque a referência da exceção só existe no catch.

### Encadeamento
Quando uma exceção causa outra, por exemplo se o tratamento de uma lança outra, o encadeamento preserva a causa original, o que facilita a depuração. A causa pode ser passada pelos construtores que recebem um Throwable ou definida depois com initCause; getCause devolve a causa, ou null se não houver. A causa só pode ser definida uma vez: se o construtor recebeu null como causa, initCause não pode mais associar outra. O encadeamento permite criar exceções no nível de abstração do método que as originou.

## Distinções e pegadinhas comuns
- throw lança; throws declara.
- Implícita (Error, RuntimeException) não exige tratamento; explícita exige catch ou throws.
- finally roda mesmo com return; não roda após System.exit.
- Relançar usa throw com a referência, dentro do catch.
- Capturar IOException com catch (Error e) não funciona, porque IOException não é Error.
- Erro de compilação ≠ exceção.

## Termos
exceção · Throwable · Error · Exception · RuntimeException · ArithmeticException · NullPointerException · IndexOutOfBoundsException · StackOverflowError · OutOfMemoryError · implícita · explícita · checked · unchecked · try · catch · finally · throw · throws · tratador · pilha de chamadas · propagação · notificação · relançamento · encadeamento · getCause · initCause · pré-condição · pós-condição · vazamento de recursos
