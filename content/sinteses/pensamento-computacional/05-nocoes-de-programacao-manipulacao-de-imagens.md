# Noções de programação: exemplos com manipulação de imagens digitais

Disciplina: Pensamento Computacional · Tema 05 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Alterar pixels individualmente com instruções simples.
- Usar repetição para percorrer todos os pixels de uma imagem.
- Montar expressões que ajustam componentes de cor.
- Usar condicionais para selecionar pixels por características.

## Conceitos-chave

### Manipulação singular de dados
Manipulação singular é escrever códigos simples que tratam dados individualmente, sem lidar com muitos dados de forma eficiente. Nos exemplos, manipula-se um pixel por vez, usando funções de uma biblioteca de imagens em JavaScript.

Sequência básica: carregar a imagem em uma variável, definir o zoom e exibir a imagem. A ordem importa: não se pode aplicar zoom antes de carregar a imagem. Zoom maior que 1 amplia; zoom entre 0 e 1 afasta, por exemplo 0,5 equivale a afastar duas vezes.

Para alterar um pixel, obtém-se uma referência ao pixel por suas coordenadas e guarda-se em uma variável. Depois, ajustam-se os componentes vermelho, verde e azul com funções específicas, cada uma recebendo um valor de 0 a 255. O canto superior esquerdo é o pixel (0, 0). Valores menores de um componente deixam aquela cor mais escura. Para obter amarelo em um pixel preto, colocam-se vermelho e verde no máximo.

Manipular cada pixel escrevendo uma instrução por pixel é inviável: uma imagem de 10 por 10 já tem 100 pixels, e imagens reais têm milhões. O código ficaria longo, difícil de ler e de manter.

### Estrutura de repetição for
Estruturas de repetição permitem escrever poucas linhas que o computador executa repetidamente, uma vez para cada dado. O for, ou loop for, percorre coleções e controla o número de iterações.

Em Python, dois fors aninhados podem percorrer as posições horizontais e verticais da imagem. O bloco que pertence ao for é marcado pela indentação, isto é, o recuo das linhas, e não por chaves. Sem o recuo correto, o código não funciona. Para cada pixel, pode-se ler os três componentes, somar um valor de aumento sem passar de 255 (usando uma função de mínimo) e gravar a nova cor, deixando a imagem mais clara.

Exemplos de uso: zerar os três componentes de todos os pixels deixa a imagem preta; zerar verde e azul deixa apenas o canal vermelho, o que ajuda a ver quais partes da imagem dependiam dos outros canais. Comentários documentam o código e fazem o computador ignorar instruções; em JavaScript, comentários de linha começam com duas barras, e em Python, com cerquilha.

O material usa uma sintaxe de for simplificada para JavaScript; o objetivo é entender o princípio, não decorar a sintaxe.

### Expressões
Expressões combinam valores para calcular parâmetros. Quando encontra uma expressão, o computador primeiro a avalia e depois usa o resultado. Expressões podem aparecer onde valores numéricos são aceitos.

Funções de leitura devolvem o valor atual de cada componente de um pixel. Assim, é possível fazer ajustes relativos: dobrar o vermelho atual, multiplicando-o por 2, ou reduzi-lo à metade, dividindo por 2 ou multiplicando por 0,5. O operador de multiplicação é o asterisco e o de divisão é a barra.

Reduzir o componente verde de pixels amarelos, por exemplo multiplicando por 0,7, aproxima a cor do laranja; reduzir ainda mais aproxima do vermelho. Para converter em escala de cinza, calcula-se a média dos três componentes de cada pixel e atribui-se essa média aos três. Multiplicar a média por um fator maior que 1 clareia a imagem em cinza. Uma imagem muito escura pode ser clareada multiplicando os componentes por um fator grande.

Traduzir um objetivo em português, como "deixar a imagem mais laranja", em instruções executáveis é uma habilidade central do pensamento computacional, aprimorada por tentativas e correção de erros.

### Estrutura condicional if
Estruturas condicionais, ou de decisão, expressam lógica e seletividade. O if faz um teste verdadeiro ou falso e decide se um bloco será executado. O else trata o caso contrário. Em Python, a condição não exige parênteses, e o bloco é definido pela indentação.

Exemplo: calcular a intensidade média de um pixel e, se ela for maior que um limiar, pintar de vermelho; caso contrário, de azul. Se a intensidade for igual ao limiar, a condição "maior que" é falsa. O if costuma aparecer dentro de laços que percorrem todos os pixels.

Para selecionar uma cor específica, não basta testar um componente. Testar só se o vermelho é 255 também seleciona amarelo, branco e magenta. É preciso combinar condições com o operador lógico "e": vermelho igual a 255, verde igual a 0 e azul igual a 0. A igualdade é testada com dois sinais de igual.

Em imagens reais, cores variam por iluminação. Selecionar pixels amarelos por limiares fixos pode pegar áreas claras da calçada ou perder tons escuros do meio-fio. Uma estratégia melhor usa o padrão do amarelo: vermelho e verde parecidos e azul bem menor. Comparar os componentes com a média dos três ajuda a identificar esse padrão.

## Distinções e pegadinhas comuns
- Zoom entre 0 e 1 afasta a imagem.
- for repete; if decide.
- Indentação em Python define blocos.
- "=" atribui; "==" compara.
- Condição "maior que" é falsa quando os valores são iguais.
- Um único teste de componente pode selecionar outras cores.

## Termos
manipulação singular · carregar imagem · zoom · pixel · coordenadas · setRed · getPixel · estrutura de repetição · for · loop · indentação · canal de cor · comentário · expressão · avaliação · getRed · média · escala de cinza · estrutura condicional · if · else · limiar · operador lógico · igualdade
