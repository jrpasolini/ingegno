# Sistemas computacionais

Disciplina: Pensamento Computacional · Tema 03 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos.

## Objetivos de aprendizagem
- Descrever CPU, memórias, armazenamento e unidades de medida.
- Distinguir tipos de software, sistema operacional, firmware e middleware.
- Comparar linguagens compiladas e interpretadas, níveis e paradigmas.

## Conceitos-chave

### Hardware
Hardware é a parte física de um dispositivo eletrônico, isto é, tudo aquilo que pode ser visto e tocado. É o alicerce do sistema, onde as operações ocorrem e o software é executado. Inclui placa-mãe, processador, memórias, armazenamento e periféricos; em celulares, também câmeras, sensores e microfones.

A evolução do hardware se deve em parte à miniaturização dos transistores. A lei de Moore, de 1965, observou que o número de transistores em um chip dobrava a cada 18 a 24 meses; hoje o ritmo desacelera por limites físicos. Sistemas embarcados e microcontroladores são hardware especializado em tarefas específicas.

Componentes:
- **CPU**: executa instruções, processa dados e coordena os demais componentes. Pode ter vários núcleos. A velocidade é medida em gigahertz.
- **Registradores**: pequenas memórias dentro da CPU, muito rápidas, guardam dados e instruções em uso.
- **Cache**: memória veloz entre CPU e RAM, guarda dados usados com frequência; há níveis L1, L2 e L3.
- **RAM**: memória principal, temporária e volátil; perde o conteúdo ao desligar.
- **Armazenamento persistente**: mantém dados sem energia. HD usa discos magnéticos, é mais lento e barato por capacidade; SSD usa memória flash, é mais rápido e resistente; pen drives e cartões SD são portáteis.
- **Microcontroladores**: pequenos computadores em um único chip, com CPU, memória e armazenamento, comuns em eletrodomésticos, carros e internet das coisas.

Os componentes são interdependentes. Lentidão ao abrir vários programas costuma envolver RAM e cache insuficientes.

### Unidades de armazenamento
Bit é a menor unidade de informação, com valor 0 ou 1. Um byte tem 8 bits e pode representar um caractere. Unidades maiores: kilobyte (1.024 bytes), megabyte (1.024 KB), gigabyte (1.024 MB), terabyte, petabyte, exabyte, zettabyte e yottabyte. As maiores medem volumes de empresas, nuvem e dados globais.

### Lógica binária
Circuitos digitais trabalham com dois estados, ligado e desligado, o que reduz erros e simplifica a construção. Por isso o sistema binário é a linguagem das máquinas. Dois bits formam quatro combinações; um byte, 256. Transistores funcionam como interruptores. Em HDs, a gravação usa propriedades magnéticas; em SSDs e flash, cargas elétricas. Números decimais são convertidos para binário; caracteres seguem tabelas como ASCII ou Unicode; cores de pixels podem usar RGB, por exemplo com 24 bits por pixel. O tamanho de uma imagem depende, entre outros fatores, da quantidade de bits por pixel.

### Software
Software reúne as instruções, os programas e os dados que fazem o dispositivo funcionar. Ao abrir um programa, ele é carregado do armazenamento persistente para a RAM, e a CPU executa as instruções.

- **Código fechado**: o código-fonte não é divulgado; só o desenvolvedor pode alterá-lo.
- **Código aberto**: o código-fonte é liberado para estudo, modificação e distribuição, estimulando colaboração.

Programa é um conjunto de instruções para uma tarefa específica. Software pode reunir vários programas, bibliotecas e arquivos auxiliares.

### Sistema operacional
O sistema operacional administra os recursos do hardware e oferece interface ao usuário. Funções: gerenciar processos, memória, arquivos e dispositivos (por meio de drivers), além de segurança e controle de acesso. Exemplos: Windows, Linux (código aberto, comum em servidores, com distribuições como Ubuntu, Fedora e Debian), macOS, Android e iOS.

### Firmware e middleware
Firmware é software gravado em chip que controla funções fundamentais do hardware e faz a ponte com o software principal. No boot, o firmware (BIOS ou UEFI) testa o hardware e prepara o carregamento do sistema operacional. Reboot é o reinício. O firmware pode ser atualizado.

Middleware é software intermediário que integra sistemas, aplicações ou software e hardware. Aparece em servidores web, integração de sistemas antigos e novos, e internet das coisas.

### Linguagens compiladas e interpretadas
- **Compilada**: o compilador traduz todo o código antes da execução, gerando um executável. Exemplos: C, C++, Go, Rust. Vantagens: desempenho e controle. Desvantagens: recompilar a cada mudança e dependência de plataforma.
- **Interpretada**: o interpretador lê e executa linha por linha. Exemplos: Python, JavaScript, PHP, Ruby. Vantagens: testes rápidos e portabilidade com o interpretador. Desvantagens: desempenho menor e maior exposição do código-fonte.

### Níveis de linguagem
Baixo nível fica perto do hardware: linguagem de máquina, em binário, e Assembly. Alto nível fica perto da lógica humana: Python, Java, C#, JavaScript. Baixo nível dá controle e eficiência, útil em sistemas embarcados e drivers; alto nível aumenta produtividade e facilita manutenção.

### Paradigmas e IDEs
- **Procedural ou estruturado**: sequência de instruções organizada em funções ou rotinas.
- **Orientado a objetos**: objetos com atributos e métodos, representando entidades.
- **Imperativo**: foco em instruções que mudam o estado do programa; base de outros paradigmas, como o procedural.
- **Funcional**: funções matemáticas puras, sem efeitos colaterais.

IDEs reúnem editor, depuração, arquivos, controle de versão e sugestões de código. Exemplos: Visual Studio Code, Eclipse, PyCharm e NetBeans.

## Distinções e pegadinhas comuns
- RAM é volátil; armazenamento persistente não.
- Registradores ficam dentro da CPU; cache fica entre CPU e RAM.
- Firmware inicializa o hardware; middleware integra sistemas.
- Compilada gera executável antes; interpretada traduz durante a execução.
- Baixo nível é próximo do hardware; alto nível, da lógica humana.
- Código aberto não significa necessariamente gratuito.

## Termos
hardware · CPU · núcleos · registradores · cache · RAM · volátil · HD · SSD · microcontrolador · sistemas embarcados · IoT · bit · byte · binário · ASCII · Unicode · software · código aberto · código fechado · sistema operacional · driver · Linux · firmware · BIOS · UEFI · boot · reboot · middleware · compilador · interpretador · linguagem de máquina · Assembly · alto nível · baixo nível · paradigma · procedural · orientado a objetos · imperativo · funcional · IDE
