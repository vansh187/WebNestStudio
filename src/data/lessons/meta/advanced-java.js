// Learning objectives, official documentation and cross-links for the Advanced Java course
// (JDBC, servlets and JSP, Hibernate, networking, reflection, NIO, patterns, build tools and testing).
const TUT = 'https://docs.oracle.com/javase/tutorial/'
const SQL_API = 'https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/'
const API = 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/'
const DEV = 'https://dev.java/learn/'
const HIBERNATE = 'https://docs.hibernate.org/orm/7.1/userguide/html_single/'
const TOMCAT = 'https://tomcat.apache.org/tomcat-10.1-doc/'
const SERVLET_SPEC = 'https://jakarta.ee/specifications/servlet/6.0/jakarta-servlet-spec-6.0'
const PAGES_SPEC = 'https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1'
const boot = (slug) => `lesson_spring_boot_${slug.replace(/-/g, '_')}`

export const advancedJavaMeta = {
  'jdbc-introduction-and-architecture': {
    objectives: [
      'Describe what JDBC standardises and where it sits under JPA and Hibernate',
      'Name the core JDBC types: DriverManager, Connection, Statement and ResultSet',
      'Explain the job of a vendor driver',
    ],
    references: [
      { label: 'Java Tutorials: JDBC architecture', url: `${TUT}jdbc/overview/architecture.html` },
      { label: 'Java 17 API: java.sql package', url: `${SQL_API}package-summary.html` },
    ],
  },
  'jdbc-drivers': {
    objectives: [
      'Tell the four historical driver types apart',
      'Explain why Type 4 drivers are the modern standard',
      'Explain why Class.forName() is no longer needed to load a driver',
    ],
    references: [
      { label: 'Java 17 API: DriverManager (automatic driver loading)', url: `${SQL_API}DriverManager.html` },
      { label: 'Java 17 API: Driver', url: `${SQL_API}Driver.html` },
    ],
  },
  'connecting-to-a-database-with-drivermanager': {
    objectives: [
      'Write a JDBC URL and open a connection with DriverManager',
      'Diagnose "No suitable driver" and read SQLState codes',
      'Close connections, statements and result sets with try-with-resources',
    ],
    references: [
      { label: 'Java Tutorials: establishing a connection', url: `${TUT}jdbc/basics/connecting.html` },
      { label: 'Java 17 API: DriverManager.getConnection', url: `${SQL_API}DriverManager.html#getConnection(java.lang.String,java.lang.String,java.lang.String)` },
    ],
  },
  'statement-preparedstatement-and-callablestatement': {
    objectives: [
      'Run parameterised SQL with PreparedStatement and prevent SQL injection',
      'Choose executeQuery, executeUpdate or execute for a statement',
      'Call a stored procedure with CallableStatement and OUT parameters',
    ],
    references: [
      { label: 'Java Tutorials: using prepared statements', url: `${TUT}jdbc/basics/prepared.html` },
      { label: 'Java Tutorials: using stored procedures', url: `${TUT}jdbc/basics/storedprocedures.html` },
    ],
  },
  'working-with-resultset': {
    objectives: [
      'Walk a ResultSet with next() and read columns with typed getters',
      'Detect SQL NULL with wasNull() or getObject(column, Type.class)',
      'Read dates as java.time types and inspect columns with ResultSetMetaData',
    ],
    references: [
      { label: 'Java Tutorials: retrieving and modifying values from result sets', url: `${TUT}jdbc/basics/retrieving.html` },
      { label: 'Java 17 API: ResultSet', url: `${SQL_API}ResultSet.html` },
    ],
  },
  'transactions-in-jdbc': {
    objectives: [
      'Turn off auto-commit to group statements into one transaction',
      'Commit on success and roll back on any failure',
      'Undo part of a transaction with a savepoint',
    ],
    references: [
      { label: 'Java Tutorials: using transactions', url: `${TUT}jdbc/basics/transactions.html` },
      { label: 'Java 17 API: Connection.setAutoCommit', url: `${SQL_API}Connection.html#setAutoCommit(boolean)` },
    ],
    seeAlso: [
      { label: 'SQL: transactions and ACID in the database', lessonId: 'lesson_database_sql_transactions' },
      { label: 'PostgreSQL: transactions and isolation levels', lessonId: 'lesson_postgresql_transactions' },
    ],
  },
  'connection-pooling-concepts': {
    objectives: [
      'Explain why opening connections is expensive and how a pool helps',
      'Tune minimum idle, maximum size and the timeouts of a pool',
      'Explain why close() on a pooled connection returns it instead of closing it',
    ],
    references: [
      { label: 'Java Tutorials: connecting with DataSource objects', url: `${TUT}jdbc/basics/sqldatasources.html` },
      { label: 'HikariCP', url: 'https://github.com/brettwooldridge/HikariCP' },
    ],
  },
  'servlet-introduction-and-lifecycle': {
    objectives: [
      'Handle requests by extending HttpServlet',
      'Trace the init, service and destroy lifecycle',
      'Avoid mutable instance fields in a servlet shared by many threads',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
    ],
  },
  'servlet-configuration-web-xml-vs-annotations': {
    objectives: [
      'Map a servlet in web.xml and with @WebServlet',
      'Predict which configuration wins when both exist',
      'Read init parameters with getInitParameter()',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
      { label: 'Tomcat 10.1: deployment descriptor and application layout', url: `${TOMCAT}appdev/deployment.html` },
    ],
  },
  'request-and-response-objects': {
    objectives: [
      'Read parameters, headers and attributes from HttpServletRequest',
      'Set the status, headers, content type and body on HttpServletResponse',
      'Handle missing parameters safely',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
    ],
  },
  'session-tracking-cookies-httpsession-url-rewriting': {
    objectives: [
      'Explain why HTTP needs session tracking',
      'Store per-user data in HttpSession and read cookies',
      'Fall back to URL rewriting with encodeURL()',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
      { label: 'MDN: using HTTP cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
    ],
  },
  'servlet-filters-and-listeners': {
    objectives: [
      'Write a filter that runs code before and after chain.doFilter()',
      'React to application and session events with listeners',
      'Register filters and listeners with annotations or web.xml',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
    ],
  },
  'requestdispatcher-forward-vs-include': {
    objectives: [
      'Compare forward, include and sendRedirect',
      'Predict which request attributes survive each one',
      'Choose server-side dispatch or a client redirect for a task',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
    ],
  },
  'jsp-introduction-and-lifecycle': {
    objectives: [
      'Explain how a JSP is translated into a servlet and compiled',
      'Trace jspInit, _jspService and jspDestroy',
    ],
    references: [
      { label: 'Jakarta Server Pages 3.1 specification', url: PAGES_SPEC },
      { label: 'Tomcat 10.1: Jasper JSP engine', url: `${TOMCAT}jasper-howto.html` },
    ],
  },
  'jsp-scripting-elements': {
    objectives: [
      'Tell scriptlets, expressions and declarations apart',
      'Explain why declared variables are shared across all requests',
      'Replace scriptlets with Expression Language and JSTL',
    ],
    references: [
      { label: 'Jakarta Server Pages 3.1 specification', url: PAGES_SPEC },
      { label: 'Jakarta Standard Tag Library 3.0', url: 'https://jakarta.ee/specifications/tags/3.0/' },
    ],
  },
  'jsp-implicit-objects': {
    objectives: [
      'Name the nine implicit objects and what each maps to',
      'Use the four attribute scopes through pageContext',
      'Use the exception object on an error page',
    ],
    references: [
      { label: 'Jakarta Server Pages 3.1 specification', url: PAGES_SPEC },
    ],
  },
  'jsp-directives-and-actions': {
    objectives: [
      'Tell translation-time directives from request-time actions',
      'Choose between the include directive and the include action',
      'Declare a tag library with taglib before using it',
    ],
    references: [
      { label: 'Jakarta Server Pages 3.1 specification', url: PAGES_SPEC },
    ],
  },
  'mvc-architecture-with-servlets-and-jsp': {
    objectives: [
      'Split a web feature into model, view and controller',
      'Route a request through a servlet controller to a JSP view',
      'Keep business logic out of views',
    ],
    references: [
      { label: 'Jakarta Servlet 6.0 specification', url: SERVLET_SPEC },
      { label: 'Jakarta Server Pages 3.1 specification', url: PAGES_SPEC },
    ],
    seeAlso: [{ label: 'Spring Framework: the same pattern with Spring MVC', lessonId: 'lesson_spring_framework_spring_mvc' }],
  },
  'hibernate-introduction-and-architecture': {
    objectives: [
      'Explain what an ORM does and what Hibernate generates for you',
      'Tell the long-lived SessionFactory from the short-lived Session',
      'Explain automatic dirty checking of managed entities',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 introduction', url: 'https://docs.hibernate.org/orm/7.1/introduction/html_single/' },
      { label: 'Hibernate ORM 7.1 user guide: architecture', url: `${HIBERNATE}#architecture` },
    ],
  },
  'entity-mapping-and-configuration': {
    objectives: [
      'Map a class to a table with @Entity, @Table, @Id and @GeneratedValue',
      'Choose IDENTITY or SEQUENCE id generation',
      'Map enums as strings and validate the schema in production',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: entity types', url: `${HIBERNATE}#entity` },
      { label: 'Hibernate ORM 7.1 user guide: identifiers', url: `${HIBERNATE}#identifiers` },
    ],
  },
  'hibernate-relationships-one-to-one-one-to-many-many-to-many': {
    objectives: [
      'Map one-to-one, one-to-many and many-to-many relationships',
      'Identify the owning side and use mappedBy',
      'Choose fetch types and cascade settings deliberately',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: associations', url: `${HIBERNATE}#associations` },
      { label: 'Hibernate ORM 7.1 user guide: cascading', url: `${HIBERNATE}#pc-cascade` },
    ],
    seeAlso: [
      { label: 'Spring Boot: relationships in depth with Spring Data JPA', lessonId: boot('entity-relationships-in-depth') },
      { label: 'Database Design: cardinality in the data model', lessonId: 'lesson_database_design_cardinality' },
      { label: 'Spring Boot: Hibernate mapping basics in a Boot application', lessonId: 'lesson_spring_boot_hibernate' },
    ],
  },
  'hibernate-inheritance-mapping-strategies': {
    objectives: [
      'Map a class hierarchy with SINGLE_TABLE, JOINED or TABLE_PER_CLASS',
      'Compare the strategies on nulls, joins and polymorphic queries',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: inheritance', url: `${HIBERNATE}#entity-inheritance` },
    ],
  },
  'hibernate-caching-first-level-and-second-level': {
    objectives: [
      'Explain the first-level cache of a Session',
      'Enable the second-level cache for selected entities',
      'Explain how the query cache depends on the second-level cache',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: caching', url: `${HIBERNATE}#caching` },
      { label: 'Hibernate ORM 7.1 user guide: query cache', url: `${HIBERNATE}#caching-query` },
    ],
  },
  'hql-and-the-criteria-api': {
    objectives: [
      'Write entity-oriented HQL queries with named parameters',
      'Build type-safe dynamic queries with the Criteria API',
      'Choose HQL for fixed queries and Criteria for dynamic ones',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: HQL and JPQL', url: `${HIBERNATE}#query-language` },
      { label: 'Hibernate ORM 7.1 user guide: Criteria', url: `${HIBERNATE}#criteria` },
    ],
  },
  'networking-basics-socket-serversocket-and-url': {
    objectives: [
      'Write a TCP client with Socket and a server with ServerSocket',
      'Handle each client on its own thread',
      'Fetch a URL and know when to use HttpClient instead',
    ],
    references: [
      { label: 'Java Tutorials: writing the server side of a socket', url: `${TUT}networking/sockets/clientServer.html` },
      { label: 'Java 17 API: ServerSocket', url: `${API}java/net/ServerSocket.html` },
    ],
    seeAlso: [{ label: 'Java Core: sockets, URL, HttpURLConnection and InetAddress', lessonId: 'lesson_java_core_java_networking_sockets_url_urlconnection_httpurlconnection_and_inetaddress' }],
  },
  'reflection-api': {
    objectives: [
      'Read runtime annotations the way frameworks do',
      'Unwrap InvocationTargetException to find the real failure',
      'Use MethodHandles for repeated calls and open modules for deep reflection',
    ],
    references: [
      { label: 'dev.java: reading annotations with reflection', url: `${DEV}api/reflection-method-handles/reflection/annotations/` },
      { label: 'dev.java: introduction to method handles', url: `${DEV}api/reflection-method-handles/introduction_to_method_handles/` },
    ],
    seeAlso: [{ label: 'Java Core: reflection basics and javap', lessonId: 'lesson_java_core_java_reflection_api_and_the_javap_tool' }],
  },
  'java-annotations': {
    objectives: [
      'Use the common built-in annotations',
      'Declare a custom annotation with @Retention and @Target',
      'Explain why an annotation does nothing until something reads it',
    ],
    references: [
      { label: 'dev.java: annotations', url: `${DEV}language/annotations-exceptions/annotations/` },
    ],
  },
  'enums-in-java': {
    objectives: [
      'Give enum constants fields, constructors and methods',
      'Use values() and valueOf()',
      'Explain why enums are safer than int constants',
    ],
    references: [
      { label: 'dev.java: enums', url: `${DEV}language/oop/classes-objects/enums/` },
      { label: 'Java Language Specification 17: enum classes', url: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.9' },
    ],
  },
  'java-nio-basics-channels-and-buffers': {
    objectives: [
      'Explain position, limit and capacity in a Buffer',
      'Switch buffer modes with flip() and clear()',
      'Read a file in blocks with FileChannel',
    ],
    references: [
      { label: 'Java 17 API: Buffer', url: `${API}java/nio/Buffer.html` },
      { label: 'Java 17 API: FileChannel', url: `${API}java/nio/channels/FileChannel.html` },
    ],
  },
  'design-patterns-overview-singleton-factory-builder-observer': {
    objectives: [
      'Implement a thread-safe singleton',
      'Hide concrete classes behind a factory',
      'Build immutable objects with a builder',
      'Notify listeners of changes with the observer pattern',
    ],
    references: [
      { label: 'Java 17 API: Runtime, a singleton in the JDK', url: `${API}java/lang/Runtime.html` },
      { label: 'Java 17 API: HttpClient.Builder, a builder in the JDK', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.Builder.html' },
      { label: 'Java 17 API: Flow, publish-subscribe interfaces in the JDK', url: `${API}java/util/concurrent/Flow.html` },
    ],
  },
  'build-tools-maven-basics': {
    objectives: [
      'Read a pom.xml and declare dependencies by coordinates',
      'Run the lifecycle phases and know that each runs the earlier ones',
    ],
    references: [
      { label: 'Maven: introduction to the POM', url: 'https://maven.apache.org/guides/introduction/introduction-to-the-pom.html' },
      { label: 'Maven: introduction to the build lifecycle', url: 'https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html' },
    ],
  },
  'build-tools-gradle-basics': {
    objectives: [
      'Read a Gradle build script in the Groovy or Kotlin DSL',
      'Declare dependencies in implementation, api and testImplementation',
      'Compare the flexibility of Gradle with the conventions of Maven',
    ],
    references: [
      { label: 'Gradle: build file basics', url: 'https://docs.gradle.org/current/userguide/build_file_basics.html' },
      { label: 'Gradle: declaring dependencies', url: 'https://docs.gradle.org/current/userguide/declaring_dependencies.html' },
    ],
  },
  'logging-in-java-applications': {
    objectives: [
      'Explain why System.out.println is not enough in production',
      'Use log levels from TRACE to ERROR',
      'Log through SLF4J with Logback as the implementation',
    ],
    references: [
      { label: 'SLF4J user manual', url: 'https://www.slf4j.org/manual.html' },
      { label: 'Java 17 API: java.util.logging', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.logging/java/util/logging/package-summary.html' },
    ],
    seeAlso: [{ label: 'Spring Boot: logging configuration in a Boot application', lessonId: boot('logging') }],
  },
  'unit-testing-with-junit': {
    objectives: [
      'Write tests with @Test and set up fixtures with @BeforeEach',
      'Check results with assertEquals, assertTrue and assertThrows',
      'Structure each test as arrange, act, assert',
    ],
    references: [
      { label: 'JUnit user guide', url: 'https://docs.junit.org/current/user-guide/' },
    ],
    seeAlso: [{ label: 'JavaScript: testing fundamentals', lessonId: 'lesson_javascript_testing_fundamentals' }],
  },
  'mockito-and-testing-spring-applications': {
    objectives: [
      'Tell stubs, mocks and spies apart',
      'Program mocks with when().thenReturn() and check calls with verify()',
      'Pick plain Mockito, @WebMvcTest or @SpringBootTest for a test',
    ],
    references: [
      { label: 'Mockito documentation', url: 'https://javadoc.io/doc/org.mockito/mockito-core/latest/org.mockito/org/mockito/Mockito.html' },
      { label: 'Spring Boot: testing Spring Boot applications', url: 'https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html' },
    ],
    seeAlso: [{ label: 'Spring Framework: the TestContext framework', lessonId: 'lesson_spring_framework_testing' }],
  },
  'packaging-and-deployment-jar-and-war': {
    objectives: [
      'Build a runnable JAR with a Main-Class manifest entry',
      'Package and deploy a WAR to a servlet container',
      'Compare WAR deployment with self-contained JARs',
    ],
    references: [
      { label: 'dev.java: jar, the archive tool', url: `${DEV}jvm/core-tools/jar/` },
      { label: 'Tomcat 10.1: deploying web applications', url: `${TOMCAT}deployer-howto.html` },
    ],
  },
}
