# Programação paralela em Java: threads

Disciplina: Programação Orientada a Objetos em Java · Tema 05 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos de código.

## Objetivos de aprendizagem
- Distinguir processo de thread e explicar paralelismo.
- Descrever estados, prioridades e threads daemon.
- Aplicar semáforos, monitores e objetos imutáveis para evitar condições de corrida.
- Usar os principais métodos da classe Thread.

## Conceitos-chave

### Processos e threads
Um processo é um programa em execução, com espaço de memória e recursos próprios, isolado dos demais. Uma thread (processo leve) é uma linha de execução dentro de um processo; threads do mesmo processo compartilham memória e recursos. Por serem mais leves, threads são criadas, encerradas e trocadas mais rapidamente que processos, e a memória compartilhada facilita a comunicação, reduzindo a latência típica da comunicação entre processos.

### Paralelismo e preempção
Em um sistema operacional multitarefa preemptivo, o escalonador distribui o tempo de CPU. Quando o tempo de uma tarefa acaba, seu estado é salvo (troca de contexto) e outra tarefa assume. Em um único núcleo, a simultaneidade é uma ilusão criada por essa alternância. Com vários núcleos, físicos ou virtuais (hyperthreading), threads podem rodar de fato ao mesmo tempo. Threads permitem dividir tarefas grandes e aproveitar os núcleos, o que ajuda em jogos, processamento de imagens e servidores web. Nas primeiras versões, o uso de threads em Java dependia da plataforma; hoje a JVM abstrai isso.

### Prioridades
Toda thread tem prioridade, usada pelo escalonador. Prioridade maior dá preferência, mas não exclusividade: mesmo uma thread de prioridade mínima recebe algum tempo de CPU, para evitar que fique esperando indefinidamente. Por isso a prioridade não torna o comportamento determinístico. A classe Thread define MAX_PRIORITY, NORM_PRIORITY e MIN_PRIORITY. No sistema operacional também é possível mudar a prioridade de processos, por exemplo no Gerenciador de Tarefas do Windows.

### Daemon e user threads
- **Daemon**: threads de apoio, em segundo plano, que prestam serviço às threads de usuário. Quando todas as threads de usuário terminam, a JVM encerra as daemon, mesmo que não tenham concluído. O coletor de lixo é um exemplo, o que explica por que não controlamos quando ele roda.
- **User**: criadas e encerradas pela aplicação; a JVM espera que terminem. Rodam em primeiro plano e têm prioridade maior que as daemon.
A JVM segue executando até que todas as threads não daemon terminem ou até que Runtime.exit seja chamado.

### Ciclo de vida
Seis estados, definidos na enumeração Thread.State e consultados por getState():
- **NEW**: criada, ainda não iniciada.
- **RUNNABLE**: pronta para execução ou em execução.
- **BLOCKED**: esperando obter um lock (trava).
- **WAITING**: esperando sem prazo, por wait(), join() sem timeout ou park().
- **TIMED_WAITING**: esperando por um tempo, por sleep() ou por wait()/join() com timeout.
- **TERMINATED**: execução encerrada.
getState() serve para monitorar, mas não para sincronizar, porque o estado pode mudar logo depois da leitura.

A thread principal (main) existe mesmo em programas sem threads explícitas e cria as demais. A thread filha herda a prioridade da criadora e só nasce daemon se a criadora for daemon; setDaemon() pode mudar isso depois, antes de iniciar.

### Criando threads
Duas formas, ambas exigindo definir run():
- Estender Thread. Faz sentido quando se quer acrescentar ou alterar comportamentos da própria classe Thread.
- Implementar Runnable e passar o objeto para um Thread. É a opção mais adequada em geral, porque não ocupa a única herança de classe permitida.
Em ambos os casos, a execução começa com start(), não com a chamada direta de run().

### Condição de corrida
Como threads compartilham memória, duas threads podem tentar atualizar a mesma variável ao mesmo tempo. Um incremento envolve ler, somar e gravar. Se duas threads leem o mesmo valor, ambas gravam o mesmo resultado, e uma atualização se perde. A solução é coordenar o acesso para que a operação seja feita por uma thread de cada vez. Java oferece semáforos e monitores, além de objetos imutáveis.

### Semáforos
Um semáforo controla o acesso a um recurso compartilhado por meio de um contador de permissões. Ao pedir acesso, se houver permissão disponível, o contador diminui; se não houver, a thread espera. Ao liberar, o contador aumenta e uma thread em espera é acordada. Desde o Java 5 existe a classe Semaphore: acquire() pede permissão e bloqueia até obtê-la ou ser interrompida; release() libera. O construtor define o número de permissões e, opcionalmente, se a fila de espera é justa (FIFO). Há versões que pedem ou liberam várias permissões.
Com uma única permissão, o semáforo faz exclusão mútua, mas difere de um mutex: o mutex verifica se quem libera é quem adquiriu; o semáforo não. Por isso o semáforo também serve para sinalização: criado com zero permissões, uma thread espera em acquire() até outra chamar release(). Dois semáforos permitem alternância entre duas threads. Mesmo assim, o escalonamento não é determinístico; o que se garante é a ordem dentro das regiões sincronizadas.

### Monitores
Um monitor oferece exclusão mútua, por meio de um lock, e cooperação, permitindo que uma thread libere temporariamente o acesso enquanto espera uma condição. Em Java, cada objeto tem um monitor, e a palavra synchronized marca métodos ou blocos monitorados. Um método sincronizado só começa depois de obter o lock e o libera ao terminar, mesmo se terminar com erro. Método de instância sincronizado trava o monitor do objeto; método static sincronizado trava o monitor do objeto Class. Código seguro para uso concorrente é chamado thread-safe. Tornar uma operação indivisível a torna atômica.

Cooperação usa o wait-set de cada objeto:
- **wait()**: coloca a thread no conjunto de espera e libera o lock.
- **notify()**: acorda uma thread em espera.
- **notifyAll()**: acorda todas, mas só uma obtém o lock por vez.

### Objetos imutáveis
Objetos imutáveis não mudam de estado depois de criados, então podem ser compartilhados sem risco de condição de corrida e são thread-safe. String é imutável; StringBuffer e StringBuilder permitem textos mutáveis. Para criar uma classe imutável: não oferecer setters, usar campos private final, declarar a classe final e não expor objetos mutáveis internos. Se for preciso "alterar", cria-se um novo objeto. Para compartilhar, as threads recebem a referência do objeto.

### Problemas de concorrência
Uso incorreto de semáforos e monitores pode causar condições de corrida, resultados imprevisíveis, inconsistência de dados e deadlock, quando threads ficam bloqueadas esperando recursos que nunca serão liberados.

### Métodos da classe Thread
- getPriority() e setPriority(int): ler e alterar prioridade, dentro dos limites.
- getState(): estado atual.
- getId() e getName(): identificador (long, único, pode ser reutilizado depois) e nome (não precisa ser único).
- setName(): define o nome.
- currentThread(): referência à thread em execução.
- join(): faz a thread atual esperar outra terminar; versões com timeout evitam espera infinita.
- run(): contém o comportamento da thread.
- setDaemon() e isDaemon(): marcar e verificar daemon, antes de start().
- sleep(): suspende por um tempo; a duração real depende de temporizadores e escalonador.
- start(): inicia a thread; chamá-lo de novo numa thread já iniciada é ilegal. stop() está depreciado.
- yield(): sugere ao escalonador ceder tempo de CPU; pode ser ignorado.

## Distinções e pegadinhas comuns
- Processo tem memória própria; threads do mesmo processo compartilham memória.
- Prioridade alta não garante execução imediata.
- Daemon termina quando acabam as user threads.
- BLOCKED espera lock; WAITING espera sinal ou outra thread.
- start() inicia nova linha de execução; chamar run() diretamente executa na thread atual.
- Semáforo com uma permissão parece mutex, mas não checa o dono.
- String é imutável; StringBuilder não é.

## Termos
processo · thread · processo leve · escalonador · preempção · troca de contexto · multinúcleo · hyperthreading · prioridade · daemon · user thread · NEW · RUNNABLE · BLOCKED · WAITING · TIMED_WAITING · TERMINATED · Runnable · start · run · condição de corrida · região crítica · semáforo · Semaphore · acquire · release · mutex · monitor · synchronized · wait · notify · notifyAll · thread-safe · atômico · imutável · StringBuilder · deadlock · join · sleep · yield
