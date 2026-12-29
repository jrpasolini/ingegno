# Integração com banco de dados em Java

Disciplina: Programação Orientada a Objetos em Java · Tema 06 · Período 2026.4 (4º período) · Engenharia de Software, Estácio
Síntese autoral para estudo e para orientar a geração de questões. Não reproduz o material original nem seus exemplos de código.

## Objetivos de aprendizagem
- Explicar o papel do JDBC e seus componentes.
- Descrever mapeamento objeto-relacional e o padrão DAO.
- Usar JPA para persistir entidades.
- Controlar transações com commit e rollback.

## Conceitos-chave

### Front-end, back-end e middleware
Front-end é a camada de interface do sistema; no material, aplicações Java fazem esse papel. Back-end reúne serviços que o front-end acessa, mas que ficam em outro ambiente, como bancos de dados e sistemas de mensageria (comunicação assíncrona por troca de mensagens). Antigamente, cada fornecedor de banco exigia uma versão específica do programa de acesso. Middleware é a camada intermediária que faz a comunicação entre front-end e back-end de forma transparente, permitindo trocar de fornecedor com pouca ou nenhuma mudança de código. Em Java, o JDBC (Java Database Connectivity) é o middleware para bancos de dados, e os dados são consultados e manipulados com SQL dentro do código Java. Recomenda-se usar SQL padrão (ANSI), para não ficar preso a um fornecedor.

### Derby
O Derby, também chamado Java DB, é um banco relacional escrito em Java, que pode ser embutido em programas e faz parte da distribuição padrão do JDK. No NetBeans, ele é gerenciado pela aba Services. A conexão é identificada por uma connection string com endereço, porta e nome do banco. O servidor do banco precisa estar iniciado antes do uso, e as tabelas só podem ser criadas depois de conectar ao banco.

### Componentes do JDBC
O pacote java.sql traz DriverManager, Connection, Statement, PreparedStatement e ResultSet. Quatro tipos de driver:
1. **JDBC-ODBC Bridge**: conecta por meio do ODBC.
2. **JDBC-Native API**: usa o cliente nativo do banco.
3. **JDBC-Net**: acessa servidores de middleware por sockets, em arquitetura de três camadas.
4. **Pure Java (thin driver)**: todo em Java, dispensa cliente instalado; é o mais indicado.

Passos básicos: carregar o driver; obter uma Connection pela connection string, usuário e senha; criar um Statement; executar os comandos. Consultas usam executeQuery e devolvem um ResultSet; INSERT, UPDATE e DELETE usam executeUpdate. O ResultSet começa antes do primeiro registro (BOF) e avança com next() até o fim (EOF); cada campo é lido pelo método do seu tipo, como getString ou getInt. Os recursos devem ser fechados na ordem inversa da criação. A biblioteca do driver precisa estar adicionada ao projeto.

### PreparedStatement
Permite SQL parametrizado, com "?" como marcador. Os parâmetros são posicionais e começam em 1. Cada um é preenchido com o método do tipo, como setInt ou setString. Vantagens: dispensa cuidar de delimitadores, o JDBC converte tipos como datas e há proteção contra SQL injection.

### Mapeamento objeto-relacional
Bancos cadastrais seguem o modelo relacional, com registros em linhas e campos em colunas, ótimo para consultas, mas diferente da representação por objetos. O mapeamento objeto-relacional converte entre os dois: cria-se uma classe de entidade para cada tabela (exceto tabelas de relacionamento), os atributos correspondem aos campos e cada registro vira uma instância. Uma consulta pode alimentar uma coleção de entidades, e o restante do programa passa a trabalhar com objetos.

### Padrão DAO
O DAO (Data Access Object) concentra os comandos SQL em classes próprias, facilitando a manutenção. Em geral há um DAO por entidade relevante. Como as operações se repetem, pode-se criar uma classe base abstrata e genérica, com métodos utilitários de conexão e assinaturas de incluir, excluir, alterar, obter e obter todos; os DAOs concretos herdam dela. Nos genéricos, E representa a entidade e K, a chave primária. Centralizar a conexão num único método facilita trocar de banco.

### JPA
A padronização do mapeamento e do DAO levou a frameworks de persistência, como Hibernate. Em Java, eles se organizam sob o JPA (Java Persistence API, chamado no material de Java Persistence Architecture). O JPA usa anotações:
- **@Entity**: torna a classe uma entidade.
- **@Table**: indica a tabela.
- **@Column**: liga atributo e coluna.
- **@Id**: marca a chave primária.
- **@Basic**: com optional, define obrigatoriedade.
- **@NamedQuery**: associa uma consulta à classe.
As consultas usam JPQL, que trabalha com objetos em vez de registros.

A configuração fica no arquivo persistence.xml, que define a unidade de persistência, o provedor (EclipseLink, Hibernate, entre outros), driver, URL, usuário, senha e as entidades. Persistence cria um EntityManagerFactory a partir da unidade de persistência, e a fábrica cria o EntityManager, que gerencia as entidades: persist inclui, merge altera, remove exclui, e createQuery ou createNamedQuery geram consultas, cujo getResultList devolve uma lista de entidades.

O NetBeans gera entidades a partir do banco (Entity Classes from Database) e classes controladoras JPA (JPA Controller Classes), que funcionam como DAO. Correspondências: INSERT com incluir/create/persist; UPDATE com alterar/edit/merge; DELETE com excluir/destroy/remove.

### Transações
Uma transação isola um conjunto de operações e garante consistência: começa, executa as operações e termina com commit (confirmação) ou rollback (reversão). No JDBC, a transação é controlada pela Connection: por padrão cada alteração é confirmada automaticamente; com setAutoCommit(false), é preciso chamar commit, e em caso de erro, rollback. No JPA, obtém-se a transação com getTransaction, inicia-se com begin e finaliza-se com commit ou rollback; o EntityManager é fechado em finally.

## Distinções e pegadinhas comuns
- executeQuery é para SELECT; executeUpdate é para INSERT, UPDATE e DELETE.
- Parâmetros de PreparedStatement começam em 1.
- Middleware de banco em Java é JDBC, não JEE.
- JPQL retorna objetos; SQL retorna registros.
- No DAO genérico, E é a entidade e K é a chave.
- JPA não elimina o JDBC; usa um provedor que acessa o banco por baixo.

## Termos
front-end · back-end · middleware · JDBC · SQL ANSI · Derby · Java DB · connection string · DriverManager · Connection · Statement · PreparedStatement · ResultSet · executeQuery · executeUpdate · BOF · EOF · SQL injection · mapeamento objeto-relacional · entidade · DAO · GenericDAO · JPA · @Entity · @Id · JPQL · persistence.xml · unidade de persistência · EntityManagerFactory · EntityManager · persist · merge · remove · transação · commit · rollback · setAutoCommit
