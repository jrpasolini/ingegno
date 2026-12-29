# Representação de imagens em computadores

Disciplina: Pensamento Computacional · Tema 04 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Explicar pixel, grade, coordenadas e resolução.
- Interpretar cores no modelo RGB e compará-lo ao CMYK.
- Descrever a escala de cinza e quando ela é preferível.

## Conceitos-chave

### Pixels e pensamento computacional
Computadores lidam apenas com números, então uma imagem digital é representada por muitos números pequenos. O pixel é o menor elemento da imagem, um pequeno quadrado com uma única cor por vez. Como os pixels são muito pequenos, a imagem parece natural; só com zoom os quadrados aparecem. O bordado em ponto de cruz é uma analogia: cada ponto de uma cor funciona como um pixel.

Duas habilidades do pensamento computacional aparecem aqui. A decomposição divide a imagem em pixels. A abstração escolhe quais características representar, como formas, cores e padrões.

Quanto mais pixels, mais detalhes e mais próxima da realidade a imagem parece. O total de pixels é a largura multiplicada pela altura. Um megapixel equivale a um milhão de pixels.

### Grade e coordenadas
A imagem é uma grade de pixels. Cada pixel é identificado por coordenadas (x, y): x é a coluna e y é a linha, e a contagem começa em 0 no canto superior esquerdo. Assim, cada pixel tem um endereço único, independentemente do tamanho da imagem.

Resolução é frequentemente medida em pixels por polegada (PPI); em impressão, também se usa pontos por polegada (DPI). Baixa resolução pode deixar a imagem pixelada quando ampliada; alta resolução preserva detalhes. Cores também transmitem informação, como em mapas meteorológicos e imagens médicas.

### RGB
Newton mostrou com um prisma que a luz branca se decompõe em um espectro contínuo. O RGB faz o caminho inverso: combina cores constituintes para formar outras cores.

- **RGB**: modelo aditivo, combina luz vermelha, verde e azul. Com as três no máximo, resulta branco. Usado em telas.
- **CMYK**: modelo subtrativo, combina ciano, magenta, amarelo e preto, que removem luz. Usado em impressão.

No RGB, cada componente varia de 0 a 255. Vermelho puro é máximo em R e zero nos outros; o mesmo vale para verde e azul. Preto é tudo zero; branco é tudo 255. Quando os três valores são iguais, obtém-se um tom de cinza: valores baixos dão cinza escuro, altos dão cinza claro. Vermelho e verde no máximo, sem azul, dão amarelo. Vermelho e azul no máximo, sem verde, dão tons de roxo ou magenta. Verde e azul no máximo, sem vermelho, dão ciano ou turquesa.

Cada pixel colorido guarda três números, um por componente. Um arquivo de imagem guarda a posição e a cor de cada pixel. Clarear uma imagem pode ser feito aumentando os valores RGB de cada pixel, por exemplo em 15%; diminuir esses valores escurece a imagem. Isso mostra o pensamento computacional: traduzir uma intenção visual em operações numéricas.

### Grayscale
Na escala de cinza, cada pixel tem um único valor de intensidade luminosa, de 0 (preto) a 255 (branco) em imagens de 8 bits, passando por tons de cinza. É uma imagem monocromática. A variação é linear: a diferença entre níveis vizinhos é a mesma. Profundidades maiores de bits ampliam o intervalo de tons.

A grade funciona como em qualquer imagem digital: uma matriz bidimensional em que cada posição guarda uma intensidade. Operações de realce, como redistribuir o histograma, ajustar contraste e brilho ou aplicar filtros, modificam esses valores.

Comparação: RGB usa três valores por pixel, exige mais memória e processamento e tem algoritmos mais complexos; grayscale usa um valor, é mais simples e eficiente. Grayscale é comum em diagnósticos médicos (raios X, ressonâncias, tomografias), fotografia artística e processamento de imagens e visão computacional. RGB é usado em fotografia e vídeo coloridos, design gráfico e interfaces. A desvantagem da escala de cinza é perder a informação de cor.

Converter RGB para grayscale reduz três canais a um, economizando memória e tempo, e pode acelerar o treinamento de modelos de aprendizado de máquina.

## Distinções e pegadinhas comuns
- Total de pixels é largura vezes altura, não soma.
- Coordenadas começam em 0; x é coluna e y é linha.
- RGB é aditivo e de telas; CMYK é subtrativo e de impressão.
- Valores RGB iguais geram cinza.
- Grayscale tem um valor por pixel; RGB tem três.
- Aumentar RGB clareia; diminuir escurece.

## Termos
pixel · decomposição · abstração · megapixel · grade de pixels · coordenadas · resolução · PPI · DPI · RGB · CMYK · aditivo · subtrativo · prisma de Newton · intensidade · grayscale · escala de cinza · monocromática · histograma · contraste
