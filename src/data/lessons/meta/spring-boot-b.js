// Learning objectives, official documentation and cross-links for the Spring Boot course, part 2
// (data access in depth, security, Spring AI, async and messaging, reactive, testing, production,
// microservices and the capstone).
const SB = 'https://docs.spring.io/spring-boot/'
const SF = 'https://docs.spring.io/spring-framework/reference/'
const SEC = 'https://docs.spring.io/spring-security/reference/'
const AI = 'https://docs.spring.io/spring-ai/reference/'
const DATA_JPA = 'https://docs.spring.io/spring-data/jpa/reference/'
const HIBERNATE = 'https://docs.hibernate.org/orm/7.1/userguide/html_single/'
const boot = (slug) => `lesson_spring_boot_${slug.replace(/-/g, '_')}`
const fw = (slug) => `lesson_spring_framework_${slug.replace(/-/g, '_')}`

export const springBootMetaB = {
  'custom-queries-and-projections': {
    objectives: [
      'Write JPQL and native queries with @Query and named parameters',
      'Load only the columns a use case needs with interface, record and dynamic projections',
      'Build dynamic WHERE clauses from optional filters with Specifications',
      'Choose Query by Example or keyset scrolling for the right kind of search',
    ],
    references: [
      { label: 'Spring Data JPA: projections', url: `${DATA_JPA}repositories/projections.html` },
      { label: 'Spring Data JPA: Specifications', url: `${DATA_JPA}jpa/specifications.html` },
      { label: 'Spring Data JPA: Query by Example', url: `${DATA_JPA}repositories/query-by-example.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: repositories, derived queries and CRUD', lessonId: boot('spring-data-jpa') }],
  },
  pagination: {
    objectives: [
      'Build page requests with PageRequest.of() and read the Page metadata',
      'Bind page, size and sort query parameters to a Pageable controller argument',
      'Change the default and maximum page size and return a stable JSON page shape',
      'Choose Slice instead of Page when the total count is not needed',
    ],
    references: [
      { label: 'Spring Data JPA: paging and sorting', url: `${DATA_JPA}repositories/query-methods-details.html#repositories.special-parameters` },
      { label: 'Spring Data: web support', url: `${DATA_JPA}repositories/core-extensions.html#core.web` },
    ],
  },
  'transactions-in-spring-boot': {
    objectives: [
      'Explain why only external calls to public @Transactional methods start a transaction',
      'Make checked exceptions roll back with rollbackFor',
      'Choose between REQUIRED and REQUIRES_NEW propagation for a real use case',
      'Run side effects only after commit with @TransactionalEventListener',
    ],
    references: [
      { label: 'Spring Framework: using @Transactional', url: `${SF}data-access/transaction/declarative/annotations.html` },
      { label: 'Spring Framework: transaction propagation', url: `${SF}data-access/transaction/declarative/tx-propagation.html` },
      { label: 'Spring Framework: transaction-bound events', url: `${SF}data-access/transaction/event.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: transaction managers and declarative transactions', lessonId: fw('transactions') }],
  },
  'database-migrations-with-flyway-and-liquibase': {
    objectives: [
      'Add versioned Flyway or Liquibase migrations that run at startup',
      'Keep Hibernate in check with ddl-auto=validate instead of letting it change the schema',
      'Change a live schema without downtime using expand and contract',
    ],
    references: [
      { label: 'Spring Boot: use a higher-level database migration tool', url: `${SB}how-to/data-initialization.html#howto.data-initialization.migration-tool` },
      { label: 'Flyway documentation', url: 'https://documentation.red-gate.com/fd' },
      { label: 'Liquibase documentation', url: 'https://docs.liquibase.com/' },
    ],
    seeAlso: [{ label: 'Database Design: planning schema migrations', lessonId: 'lesson_database_design_migration_strategy' }],
  },
  'solving-the-n-1-problem': {
    objectives: [
      'Detect N+1 queries with SQL logging or Hibernate statistics',
      'Load the associations a view needs in one query with join fetch or @EntityGraph',
      'Turn N+1 into a few IN queries with batch fetching, even with pagination',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: fetching', url: `${HIBERNATE}#fetching` },
      { label: 'Spring Data JPA: using @EntityGraph', url: `${DATA_JPA}jpa/query-methods.html#jpa.entity-graph` },
    ],
    seeAlso: [{ label: 'Spring Boot: Hibernate mapping basics and lazy loading', lessonId: boot('hibernate') }],
  },
  'auditing-optimistic-locking-and-soft-deletes': {
    objectives: [
      'Record who changed a row and when with Spring Data auditing and AuditorAware',
      'Detect concurrent updates with @Version and map the conflict to HTTP 409',
      'Hide deleted rows automatically with Hibernate @SoftDelete',
      'Keep a queryable revision history with Hibernate Envers',
    ],
    references: [
      { label: 'Spring Data JPA: auditing', url: `${DATA_JPA}auditing.html` },
      { label: 'Spring Data JPA: locking', url: `${DATA_JPA}jpa/locking.html` },
      { label: 'Hibernate ORM 7.1 user guide: Envers', url: `${HIBERNATE}#envers` },
    ],
    seeAlso: [{ label: 'Database Design: audit fields and soft delete as schema decisions', lessonId: 'lesson_database_design_audit_fields' }],
  },
  'jdbcclient-and-spring-data-jdbc': {
    objectives: [
      'Run SQL with named parameters and map rows to records with JdbcClient',
      'Read generated keys and insert rows in batches',
      'Model an aggregate with Spring Data JDBC and reference other aggregates by id',
      'Pick JPA, Spring Data JDBC or JdbcClient for a given data-access task',
    ],
    references: [
      { label: 'Spring Framework: JdbcClient', url: `${SF}data-access/jdbc/core.html#jdbc-JdbcClient` },
      { label: 'Spring Data JDBC reference', url: 'https://docs.spring.io/spring-data/relational/reference/jdbc.html' },
      { label: 'Spring Boot: using JdbcClient', url: `${SB}reference/data/sql.html#data.sql.jdbc-client` },
    ],
  },
  'spring-data-mongodb': {
    objectives: [
      'Decide what to embed and what to reference in a document model',
      'Query MongoDB with derived repository methods and MongoTemplate',
      'Write an aggregation pipeline and an atomic partial update',
      'Test MongoDB code with @DataMongoTest and a Testcontainers MongoDB container',
    ],
    references: [
      { label: 'Spring Boot: MongoDB', url: `${SB}reference/data/nosql.html#data.nosql.mongodb` },
      { label: 'Spring Data MongoDB reference', url: 'https://docs.spring.io/spring-data/mongodb/reference/' },
      { label: 'MongoDB: data modeling', url: 'https://www.mongodb.com/docs/manual/data-modeling/' },
    ],
    seeAlso: [{ label: 'Python: MongoDB with PyMongo', lessonId: 'lesson_python_mongodb_with_pymongo' }],
  },
  'caching-with-spring-cache': {
    objectives: [
      'Add declarative caching with @EnableCaching, @Cacheable, @CachePut and @CacheEvict',
      'Control cache keys with SpEL and use condition, unless and sync',
      'Choose Caffeine for a local cache or Redis for a shared one, and always set expiry',
    ],
    references: [
      { label: 'Spring Framework: declarative annotation-based caching', url: `${SF}integration/cache/annotations.html` },
      { label: 'Spring Boot: caching', url: `${SB}reference/io/caching.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: Redis as a shared cache and data store', lessonId: boot('redis-with-spring-boot') }],
  },
  'redis-with-spring-boot': {
    objectives: [
      'Use StringRedisTemplate and RedisTemplate with Redis data structures',
      'Turn Redis into a shared cache with configurable time-to-live values',
      'Apply Redis patterns such as rate limiting, leaderboards and distributed locks',
      'Operate Redis safely with expiries, key prefixes, memory limits and SCAN',
    ],
    references: [
      { label: 'Spring Boot: Redis', url: `${SB}reference/data/nosql.html#data.nosql.redis` },
      { label: 'Spring Data Redis reference', url: 'https://docs.spring.io/spring-data/redis/reference/' },
      { label: 'Redis data types', url: 'https://redis.io/docs/latest/develop/data-types/' },
    ],
    seeAlso: [{ label: 'Spring Boot: the Spring Cache annotations', lessonId: boot('caching-with-spring-cache') }],
  },
  'security-concepts': {
    objectives: [
      'Tell authentication apart from authorization',
      'Write access rules with SecurityFilterChain and authorizeHttpRequests in the right order',
      'Explain when a secured endpoint answers 401 and when it answers 403',
      'Store passwords only as hashes, for example with BCrypt',
    ],
    references: [
      { label: 'Spring Boot: Spring Security', url: `${SB}reference/web/spring-security.html` },
      { label: 'Spring Security: authorize HTTP requests', url: `${SEC}servlet/authorization/authorize-http-requests.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: how the security filter chain works inside', lessonId: boot('spring-security-architecture-and-the-filter-chain') }],
  },
  'jwt-concepts': {
    objectives: [
      'Name the three parts of a JWT and what the signature protects',
      'Trace the stateless flow from login to a Bearer token checked on every request',
      'Explain why a signed JWT must never carry secrets and why expiry matters',
    ],
    references: [
      { label: 'RFC 7519: JSON Web Token', url: 'https://www.rfc-editor.org/rfc/rfc7519.html' },
      { label: 'RFC 6750: Bearer token usage', url: 'https://www.rfc-editor.org/rfc/rfc6750.html' },
    ],
    seeAlso: [
      { label: 'Spring Boot: issuing and validating JWTs with Resource Server', lessonId: boot('jwt-authentication-with-oauth2-resource-server') },
      { label: 'Python: OAuth2 and JWT authentication in FastAPI', lessonId: 'lesson_python_authentication_with_oauth2_and_jwt' },
    ],
  },
  'spring-security-architecture-and-the-filter-chain': {
    objectives: [
      'Follow a request through DelegatingFilterProxy, FilterChainProxy and a SecurityFilterChain',
      'Run several SecurityFilterChains for different URL patterns',
      'Trace how AuthenticationManager and its providers verify credentials',
      'Debug a rejected request with TRACE logging for Spring Security',
    ],
    references: [
      { label: 'Spring Security: servlet architecture', url: `${SEC}servlet/architecture.html` },
      { label: 'Spring Security: authentication architecture', url: `${SEC}servlet/authentication/architecture.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: security concepts and first access rules', lessonId: boot('security-concepts') }],
  },
  'authentication-with-users-and-roles': {
    objectives: [
      'Load users from a database with a custom UserDetailsService',
      'Tell roles from authorities and use the ROLE_ prefix correctly',
      'Register users safely: validate, reject duplicates, hash passwords and assign roles',
      'Build a JSON login endpoint with an injected AuthenticationManager',
    ],
    references: [
      { label: 'Spring Security: username and password authentication', url: `${SEC}servlet/authentication/passwords/index.html` },
      { label: 'Spring Security: UserDetailsService', url: `${SEC}servlet/authentication/passwords/user-details-service.html` },
    ],
  },
  'password-encoding': {
    objectives: [
      'Explain why passwords are hashed with slow, salted algorithms and not encrypted',
      'Use DelegatingPasswordEncoder and its {id} prefix to change algorithms later',
      'Upgrade old hashes on login with UserDetailsPasswordService',
      'Block passwords known from breaches with CompromisedPasswordChecker',
    ],
    references: [
      { label: 'Spring Security: password storage', url: `${SEC}features/authentication/password-storage.html` },
    ],
  },
  'authorization-rules-and-method-security': {
    objectives: [
      'Order URL rules from specific to general in authorizeHttpRequests',
      'Protect service methods with @PreAuthorize after enabling method security',
      'Check ownership in a dedicated authorization bean called from SpEL',
      'Let higher roles inherit lower ones with a RoleHierarchy',
    ],
    references: [
      { label: 'Spring Security: method security', url: `${SEC}servlet/authorization/method-security.html` },
      { label: 'Spring Security: authorization architecture', url: `${SEC}servlet/authorization/architecture.html` },
    ],
  },
  'jwt-authentication-with-oauth2-resource-server': {
    objectives: [
      'Validate JWTs with the OAuth2 Resource Server starter instead of a hand-written filter',
      'Issue tokens with JwtEncoder and choose symmetric or asymmetric signing',
      'Trust an external identity provider with issuer-uri and audiences',
      'Map scopes and custom claims to authorities with JwtAuthenticationConverter',
    ],
    references: [
      { label: 'Spring Security: OAuth 2.0 Resource Server JWT', url: `${SEC}servlet/oauth2/resource-server/jwt.html` },
      { label: 'Spring Boot: OAuth2 resource server', url: `${SB}reference/web/spring-security.html#web.security.oauth2.server` },
    ],
    seeAlso: [{ label: 'Spring Boot: how JWTs are built and why they expire', lessonId: boot('jwt-concepts') }],
  },
  'oauth2-login-with-google-and-github': {
    objectives: [
      'Add "Sign in with Google" and "Sign in with GitHub" with the OAuth2 client starter',
      'Explain the difference between OAuth2 login and OpenID Connect login',
      'Link a social identity to a local user and its roles in a custom OAuth2UserService',
      'Call a provider API with the user\'s access token through OAuth2AuthorizedClient',
    ],
    references: [
      { label: 'Spring Security: OAuth 2.0 login', url: `${SEC}servlet/oauth2/login/core.html` },
      { label: 'Spring Boot: OAuth2 client', url: `${SB}reference/web/spring-security.html#web.security.oauth2.client` },
    ],
    seeAlso: [{ label: 'Spring Boot: running your own authorization server', lessonId: boot('spring-authorization-server') }],
  },
  'spring-authorization-server': {
    objectives: [
      'Describe the client, resource server and authorization server roles in OAuth2',
      'Pick the grant type for users, for services and for token renewal',
      'Persist registered clients and authorizations with the JDBC implementations',
      'Add role claims to issued tokens with an OAuth2TokenCustomizer',
    ],
    references: [
      { label: 'Spring Authorization Server reference', url: 'https://docs.spring.io/spring-authorization-server/reference/overview.html' },
      { label: 'Spring Boot: authorization server', url: `${SB}reference/web/spring-security.html#web.security.oauth2.authorization-server` },
    ],
    seeAlso: [{ label: 'Spring Boot: logging in with Google and GitHub', lessonId: boot('oauth2-login-with-google-and-github') }],
  },
  'csrf-and-cors-in-spring-security': {
    objectives: [
      'Decide when CSRF protection is needed and when a stateless API can disable it',
      'Make CSRF work with a single-page application through csrf.spa()',
      'Configure CORS with exact allowed origins through a CorsConfigurationSource',
    ],
    references: [
      { label: 'Spring Security: CSRF', url: `${SEC}servlet/exploits/csrf.html` },
      { label: 'Spring Security: CORS', url: `${SEC}servlet/integrations/cors.html` },
      { label: 'MDN: cross-origin resource sharing', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' },
    ],
  },
  'passkeys-and-one-time-token-login': {
    objectives: [
      'Explain why passkeys resist phishing and database leaks',
      'Add passkey registration and login with http.webAuthn()',
      'Add magic-link login with one-time tokens and deliver the link yourself',
    ],
    references: [
      { label: 'Spring Security: passkeys', url: `${SEC}servlet/authentication/passkeys.html` },
      { label: 'Spring Security: one-time token login', url: `${SEC}servlet/authentication/onetimetoken.html` },
    ],
  },
  'testing-secured-endpoints': {
    objectives: [
      'Simulate users, JWTs and OAuth2 logins in tests with @WithMockUser and request post-processors',
      'Test the anonymous, forbidden and allowed cases for every protected area',
      'Assert AccessDeniedException when testing method security on services directly',
    ],
    references: [
      { label: 'Spring Security: testing', url: `${SEC}servlet/test/index.html` },
      { label: 'Spring Security: MockMvc support', url: `${SEC}servlet/test/mockmvc/index.html` },
    ],
  },
  'security-hardening-checklist': {
    objectives: [
      'Keep HTTPS, HSTS and a Content Security Policy in place',
      'Load secrets from the environment or a secret manager and never commit them',
      'Expose only the Actuator endpoints you need, on an internal port where possible',
      'Rate-limit login endpoints and scan dependencies continuously',
    ],
    references: [
      { label: 'Spring Security: security HTTP response headers', url: `${SEC}servlet/exploits/headers.html` },
      { label: 'Spring Boot: securing Actuator endpoints', url: `${SB}reference/actuator/endpoints.html#actuator.endpoints.security` },
    ],
  },
  'introduction-to-spring-ai': {
    objectives: [
      'Describe what Spring AI offers: chat, embeddings, vector stores, tools and MCP',
      'Set up Spring AI 2.0 with the BOM and one model starter on Spring Boot 4',
      'Keep API keys in environment variables and plan for cost and wrong answers',
    ],
    references: [
      { label: 'Spring AI reference', url: `${AI}index.html` },
      { label: 'Spring AI: getting started', url: `${AI}getting-started.html` },
    ],
  },
  'chatclient-and-prompt-templates': {
    objectives: [
      'Send prompts with ChatClient and read content, the full response or an entity',
      'Set default system text, options, advisors and tools once on the builder',
      'Fill prompt templates with parameters and keep long prompts in resource files',
      'Stream answers with stream() and read token usage from the response',
    ],
    references: [
      { label: 'Spring AI: ChatClient API', url: `${AI}api/chatclient.html` },
      { label: 'Spring AI: prompts', url: `${AI}api/prompt.html` },
    ],
  },
  'structured-output': {
    objectives: [
      'Convert a model reply into a Java type with .entity()',
      'Get lists and other generic types with ParameterizedTypeReference',
      'Improve accuracy with descriptive fields and enums, then validate the result',
    ],
    references: [
      { label: 'Spring AI: structured output converter', url: `${AI}api/structured-output/converters.html` },
    ],
  },
  'chat-memory': {
    objectives: [
      'Explain why a stateless model needs memory advisors to hold a conversation',
      'Separate what to keep (ChatMemory) from where to store it (ChatMemoryRepository)',
      'Pass a server-derived conversation id and limit history to control cost',
    ],
    references: [
      { label: 'Spring AI: chat memory', url: `${AI}api/chat-memory.html` },
      { label: 'Spring AI: advisors', url: `${AI}api/advisors.html` },
    ],
  },
  'tool-calling': {
    objectives: [
      'Describe the tool loop between the model and your Java methods',
      'Expose methods as tools with @Tool and @ToolParam descriptions',
      'Pass identity data through ToolContext so the model cannot change it',
      'Guard tools with authorization, validation and human approval for risky actions',
    ],
    references: [
      { label: 'Spring AI: tool calling', url: `${AI}api/tools.html` },
    ],
  },
  'embeddings-and-vector-stores': {
    objectives: [
      'Explain how embeddings place similar meanings close together',
      'Index documents with metadata in a vector store using one embedding model',
      'Tune similarity search with topK, a similarity threshold and filter expressions',
    ],
    references: [
      { label: 'Spring AI: embeddings', url: `${AI}api/embeddings.html` },
      { label: 'Spring AI: vector databases', url: `${AI}api/vectordbs.html` },
    ],
  },
  'retrieval-augmented-generation-rag': {
    objectives: [
      'Build the ingestion pipeline: read documents, split them, embed and store the chunks',
      'Answer questions from your own data with QuestionAnswerAdvisor',
      'Compose query rewriting and retrieval with RetrievalAugmentationAdvisor',
      'Refuse to answer when nothing relevant is found and cite the sources used',
    ],
    references: [
      { label: 'Spring AI: retrieval augmented generation', url: `${AI}api/retrieval-augmented-generation.html` },
      { label: 'Spring AI: ETL pipeline', url: `${AI}api/etl-pipeline.html` },
    ],
  },
  'model-context-protocol-mcp-servers-and-clients': {
    objectives: [
      'Explain what MCP standardises: tools, resources and prompts offered by servers',
      'Turn Spring beans into an MCP server with the MCP server starter and annotations',
      'Connect to MCP servers from Spring AI and give their tools to ChatClient',
      'Secure MCP servers and trust only servers you control',
    ],
    references: [
      { label: 'Spring AI: Model Context Protocol', url: `${AI}api/mcp/mcp-overview.html` },
      { label: 'Model Context Protocol specification', url: 'https://modelcontextprotocol.io/specification/latest' },
    ],
  },
  'running-local-models-with-ollama': {
    objectives: [
      'Install Ollama, pull a model and call it from Spring AI',
      'Start Ollama automatically with Docker Compose support or Testcontainers',
      'Use several model providers in one application with one ChatClient each',
    ],
    references: [
      { label: 'Spring AI: Ollama chat', url: `${AI}api/chat/ollama-chat.html` },
      { label: 'Ollama documentation', url: 'https://docs.ollama.com/' },
    ],
  },
  'testing-and-observing-ai-applications': {
    objectives: [
      'Hide model calls behind your own service so most tests stay fast and deterministic',
      'Run integration tests against a local model with Testcontainers',
      'Measure answer quality with relevancy and fact-checking evaluators',
      'Watch latency, token usage and cost per feature in production',
    ],
    references: [
      { label: 'Spring AI: evaluation testing', url: `${AI}api/testing.html` },
      { label: 'Spring AI: observability', url: `${AI}observability/index.html` },
    ],
  },
  'async-processing-with-async': {
    objectives: [
      'Run methods in the background with @EnableAsync and @Async',
      'Return CompletableFuture to run independent calls in parallel',
      'Tune the task executor or switch it to virtual threads',
      'Handle exceptions and carry MDC and security context into async threads',
    ],
    references: [
      { label: 'Spring Framework: @Async', url: `${SF}integration/scheduling.html#scheduling-annotation-support-async` },
      { label: 'Spring Boot: task execution and scheduling', url: `${SB}reference/features/task-execution-and-scheduling.html` },
    ],
  },
  'scheduling-tasks-with-scheduled': {
    objectives: [
      'Choose fixedDelay, fixedRate or a six-field cron expression for a job',
      'Move schedules into properties and disable a job with "-"',
      'Make a job run on one instance only when the application is scaled out',
    ],
    references: [
      { label: 'Spring Framework: @Scheduled', url: `${SF}integration/scheduling.html#scheduling-annotation-support-scheduled` },
      { label: 'Spring Boot: task execution and scheduling', url: `${SB}reference/features/task-execution-and-scheduling.html` },
    ],
  },
  'spring-application-events': {
    objectives: [
      'Publish events with ApplicationEventPublisher and receive them with @EventListener',
      'Move slow listeners off the request thread with @Async',
      'React only after a successful commit with @TransactionalEventListener',
      'Know when guaranteed delivery needs Spring Modulith or a message broker',
    ],
    references: [
      { label: 'Spring Framework: annotation-based event listeners', url: `${SF}core/beans/context-introduction.html#context-functionality-events-annotation` },
      { label: 'Spring Framework: transaction-bound events', url: `${SF}data-access/transaction/event.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: ApplicationEvent basics and built-in events', lessonId: fw('events') }],
  },
  'apache-kafka-with-spring-boot': {
    objectives: [
      'Explain topics, partitions and consumer groups',
      'Send events with KafkaTemplate and keys that keep per-entity order',
      'Consume with @KafkaListener, retries with back-off and a dead-letter topic',
      'Keep the database and Kafka consistent with a transactional outbox',
    ],
    references: [
      { label: 'Spring Boot: Apache Kafka support', url: `${SB}reference/messaging/kafka.html` },
      { label: 'Spring for Apache Kafka reference', url: 'https://docs.spring.io/spring-kafka/reference/' },
      { label: 'Apache Kafka: introduction', url: 'https://kafka.apache.org/intro/' },
    ],
    seeAlso: [{ label: 'Spring Boot: broker-independent messaging with Spring Cloud Stream', lessonId: boot('event-driven-microservices-with-spring-cloud-stream') }],
  },
  'rabbitmq-with-spring-boot': {
    objectives: [
      'Route messages with direct, topic, fanout and headers exchanges',
      'Declare queues, exchanges and bindings as beans and exchange JSON messages',
      'Retry failed messages and send them to a dead-letter exchange',
      'Choose RabbitMQ for task queues and routing, and Kafka for replayable streams',
    ],
    references: [
      { label: 'Spring Boot: AMQP support', url: `${SB}reference/messaging/amqp.html` },
      { label: 'Spring AMQP reference', url: 'https://docs.spring.io/spring-amqp/reference/' },
      { label: 'RabbitMQ: AMQP 0-9-1 model explained', url: 'https://www.rabbitmq.com/tutorials/amqp-concepts' },
    ],
    seeAlso: [{ label: 'Spring Boot: broker-independent messaging with Spring Cloud Stream', lessonId: boot('event-driven-microservices-with-spring-cloud-stream') }],
  },
  'sending-email': {
    objectives: [
      'Configure JavaMailSender with spring.mail properties',
      'Send HTML email with attachments using MimeMessageHelper and a Thymeleaf template',
      'Send email asynchronously after commit and test it locally with Mailpit',
    ],
    references: [
      { label: 'Spring Boot: sending email', url: `${SB}reference/io/email.html` },
      { label: 'Spring Framework: email', url: `${SF}integration/email.html` },
    ],
  },
  'websockets-and-stomp': {
    objectives: [
      'Choose between WebSocket with STOMP and Server-Sent Events',
      'Configure the STOMP endpoint, application prefix and broker destinations',
      'Handle messages with @MessageMapping and push updates with SimpMessagingTemplate',
      'Secure messages and scale out with an external broker relay',
    ],
    references: [
      { label: 'Spring Framework: STOMP', url: `${SF}web/websocket/stomp.html` },
      { label: 'Spring Boot: WebSockets', url: `${SB}reference/messaging/websockets.html` },
    ],
  },
  'reactive-programming-with-project-reactor': {
    objectives: [
      'Transform and combine streams with map, flatMap and zip',
      'Handle errors in a pipeline with onErrorResume, retryWhen and timeout',
      'Move unavoidable blocking work to Schedulers.boundedElastic()',
      'Test reactive code with StepVerifier, including virtual time',
    ],
    references: [
      { label: 'Reactor reference: which operator do I need?', url: 'https://projectreactor.io/docs/core/release/reference/apdx-operatorChoice.html' },
      { label: 'Reactor reference: testing', url: 'https://projectreactor.io/docs/core/release/reference/testing.html' },
    ],
    seeAlso: [{ label: 'Spring Framework: why reactive, and where it fits', lessonId: fw('spring-reactive-programming-overview') }],
  },
  'spring-webflux': {
    objectives: [
      'Build WebFlux endpoints with annotated controllers and with functional routes',
      'Stream Server-Sent Events to a browser from a Flux',
      'Keep the whole request chain non-blocking from controller to database',
      'Test WebFlux endpoints with @WebFluxTest and WebTestClient',
    ],
    references: [
      { label: 'Spring Framework: Spring WebFlux', url: `${SF}web/webflux.html` },
      { label: 'Spring Boot: reactive web applications', url: `${SB}reference/web/reactive.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: why reactive, and where it fits', lessonId: fw('spring-reactive-programming-overview') }],
  },
  webclient: {
    objectives: [
      'Call HTTP APIs without blocking using WebClient',
      'Add timeouts, retries with back-off and fallbacks to remote calls',
      'Run several calls in parallel with Mono.zip and consume streamed responses',
    ],
    references: [
      { label: 'Spring Framework: WebClient', url: `${SF}web/webflux-webclient.html` },
      { label: 'Spring Boot: calling REST services', url: `${SB}reference/io/rest-client.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: the blocking RestClient', lessonId: boot('restclient') }],
  },
  'r2dbc-reactive-database-access': {
    objectives: [
      'Set up non-blocking SQL access with the R2DBC starter and a driver',
      'Query with R2dbcRepository methods that return Mono and Flux',
      'Load related data explicitly, since R2DBC has no lazy loading or relationship mapping',
    ],
    references: [
      { label: 'Spring Data R2DBC reference', url: 'https://docs.spring.io/spring-data/relational/reference/r2dbc.html' },
      { label: 'Spring Boot: R2DBC', url: `${SB}reference/data/sql.html#data.sql.r2dbc` },
    ],
  },
  testing: {
    objectives: [
      'Choose between a full @SpringBootTest and a faster test slice',
      'Test a controller with @WebMvcTest, MockMvc and @MockitoBean',
      'Test repositories with @DataJpaTest and per-test rollback',
    ],
    references: [
      { label: 'Spring Boot: testing Spring Boot applications', url: `${SB}reference/testing/spring-boot-applications.html` },
      { label: 'Spring Boot: test-starter dependencies', url: `${SB}reference/testing/test-scope-dependencies.html` },
    ],
    seeAlso: [
      { label: 'Spring Framework: the TestContext framework without Boot', lessonId: fw('testing') },
      { label: 'Spring Boot: web layer tests in depth', lessonId: boot('web-layer-tests-with-webmvctest') },
    ],
  },
  'unit-testing-with-junit-and-mockito': {
    objectives: [
      'Create any Spring component in a plain unit test thanks to constructor injection',
      'Structure tests as arrange, act, assert and name them after behaviour',
      'Make time-dependent code repeatable by injecting a Clock',
      'Decide when to stub, when to verify and what not to mock',
    ],
    references: [
      { label: 'JUnit user guide', url: 'https://docs.junit.org/current/user-guide/' },
      { label: 'Mockito documentation', url: 'https://javadoc.io/doc/org.mockito/mockito-core/latest/org.mockito/org/mockito/Mockito.html' },
    ],
  },
  'web-layer-tests-with-webmvctest': {
    objectives: [
      'Know which beans @WebMvcTest loads and which you replace with @MockitoBean',
      'Write fluent web assertions with MockMvcTester',
      'Cover happy paths, validation errors, error mappings and security for each endpoint',
    ],
    references: [
      { label: 'Spring Boot: auto-configured Spring MVC tests', url: `${SB}reference/testing/spring-boot-applications.html#testing.spring-boot-applications.spring-mvc-tests` },
      { label: 'Spring Framework: MockMvc with AssertJ', url: `${SF}testing/mockmvc/assertj.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: overview of test slices', lessonId: boot('testing') }],
  },
  'data-layer-tests-with-datajpatest': {
    objectives: [
      'Know what @DataJpaTest configures and why each test rolls back',
      'Run repository tests on the real database engine with Testcontainers',
      'Flush and clear the persistence context before asserting on query results',
    ],
    references: [
      { label: 'Spring Boot: auto-configured Data JPA tests', url: `${SB}reference/testing/spring-boot-applications.html#testing.spring-boot-applications.autoconfigured-spring-data-jpa` },
      { label: 'Spring Boot: Testcontainers', url: `${SB}reference/testing/testcontainers.html` },
    ],
  },
  'integration-tests-with-testcontainers': {
    objectives: [
      'Run the full application on a random port in a @SpringBootTest',
      'Call it with RestTestClient and assert on real HTTP responses',
      'Wire containers into Spring Boot with @ServiceConnection and share them between tests',
      'Run the application locally against the same containers',
    ],
    references: [
      { label: 'Spring Boot: Testcontainers', url: `${SB}reference/testing/testcontainers.html` },
      { label: 'Spring Boot: Testcontainers at development time', url: `${SB}reference/features/dev-services.html#features.dev-services.testcontainers` },
      { label: 'Testcontainers for Java', url: 'https://java.testcontainers.org/' },
    ],
  },
  actuator: {
    objectives: [
      'Add Actuator and read /actuator/health and /actuator/metrics',
      'Expose only the endpoints you need and control how much health detail is shown',
      'Add a custom HealthIndicator and record business metrics with MeterRegistry',
    ],
    references: [
      { label: 'Spring Boot: Actuator endpoints', url: `${SB}reference/actuator/endpoints.html` },
      { label: 'Spring Boot: enabling production-ready features', url: `${SB}reference/actuator/enabling.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: liveness and readiness probes', lessonId: boot('health-checks-readiness-and-liveness-probes') }],
  },
  'health-checks-readiness-and-liveness-probes': {
    objectives: [
      'Tell a liveness failure (restart me) from a readiness failure (stop sending traffic)',
      'Expose the liveness and readiness health groups for Kubernetes',
      'Control readiness during warm-up by publishing AvailabilityChangeEvent',
    ],
    references: [
      { label: 'Spring Boot: Kubernetes probes', url: `${SB}reference/actuator/endpoints.html#actuator.endpoints.kubernetes-probes` },
      { label: 'Spring Boot: application availability', url: `${SB}reference/features/spring-application.html#features.spring-application.application-availability` },
      { label: 'Kubernetes: liveness, readiness and startup probes', url: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/' },
    ],
    seeAlso: [{ label: 'Spring Boot: Actuator endpoints and custom health indicators', lessonId: boot('actuator') }],
  },
  logging: {
    objectives: [
      'Log with SLF4J placeholders and pass exceptions so the stack trace is kept',
      'Set levels per package and per logging group in application properties',
      'Add a correlation id to every line with MDC and write logs to a rolling file',
      'Change a logger\'s level at runtime with /actuator/loggers',
    ],
    references: [
      { label: 'Spring Boot: logging', url: `${SB}reference/features/logging.html` },
      { label: 'SLF4J user manual', url: 'https://www.slf4j.org/manual.html' },
    ],
    seeAlso: [
      { label: 'Spring Boot: JSON logs for log platforms', lessonId: boot('structured-logging') },
      { label: 'Advanced Java: java.util.logging, SLF4J and Logback', lessonId: 'lesson_advanced_java_logging_in_java_applications' },
    ],
  },
  'structured-logging': {
    objectives: [
      'Switch console or file logs to ECS, GELF or Logstash JSON',
      'Turn MDC values and SLF4J key-value pairs into searchable fields',
      'Correlate logs with traces through the automatic trace and span ids',
    ],
    references: [
      { label: 'Spring Boot: structured logging', url: `${SB}reference/features/logging.html#features.logging.structured` },
    ],
    seeAlso: [{ label: 'Spring Boot: logging basics, levels and log files', lessonId: boot('logging') }],
  },
  'metrics-with-micrometer-and-prometheus': {
    objectives: [
      'Read the HTTP, JVM, pool and cache metrics Spring Boot records automatically',
      'Let Prometheus scrape the application through the prometheus endpoint',
      'Record business metrics with counters, timers, gauges and distribution summaries',
      'Keep tag values bounded to avoid a cardinality explosion',
    ],
    references: [
      { label: 'Spring Boot: metrics', url: `${SB}reference/actuator/metrics.html` },
      { label: 'Micrometer: concepts', url: 'https://docs.micrometer.io/micrometer/reference/concepts.html' },
      { label: 'Prometheus overview', url: 'https://prometheus.io/docs/introduction/overview/' },
    ],
  },
  'distributed-tracing-with-opentelemetry': {
    objectives: [
      'Explain traces, spans and how context travels in the traceparent header',
      'Export traces over OTLP with the Spring Boot 4 OpenTelemetry starter',
      'Find a request\'s logs from its trace id',
      'Set the sampling probability for production and add custom spans',
    ],
    references: [
      { label: 'Spring Boot: tracing', url: `${SB}reference/actuator/tracing.html` },
      { label: 'OpenTelemetry: traces', url: 'https://opentelemetry.io/docs/concepts/signals/traces/' },
    ],
  },
  'resilience-retries-rate-limits-and-circuit-breakers': {
    objectives: [
      'Add retries with back-off using @Retryable from core Spring Framework 7',
      'Decide which failures are safe to retry and at which layer',
      'Limit concurrent calls with @ConcurrencyLimit as a bulkhead',
      'Fail fast with a circuit breaker and combine it with timeouts and fallbacks',
    ],
    references: [
      { label: 'Spring Framework: resilience features', url: `${SF}core/resilience.html` },
      { label: 'Spring Cloud Circuit Breaker', url: 'https://docs.spring.io/spring-cloud-circuitbreaker/reference/' },
      { label: 'Resilience4j: CircuitBreaker', url: 'https://resilience4j.readme.io/docs/circuitbreaker' },
    ],
  },
  'virtual-threads-in-spring-boot': {
    objectives: [
      'Explain how a virtual thread unmounts while it waits for I/O',
      'Switch Tomcat, @Async, scheduling and listeners to virtual threads with one property',
      'Protect database pools and fragile APIs when thousands of threads can run',
    ],
    references: [
      { label: 'Spring Boot: virtual threads', url: `${SB}reference/features/spring-application.html#features.spring-application.virtual-threads` },
      { label: 'JEP 444: virtual threads', url: 'https://openjdk.org/jeps/444' },
    ],
  },
  'production-configuration': {
    objectives: [
      'Override settings for production with environment variables and command-line arguments',
      'Fail fast at startup when a required secret is missing',
      'Read mounted Kubernetes or Docker secrets with configtree',
      'Tune pools, Actuator exposure, log levels and shutdown time for production',
    ],
    references: [
      { label: 'Spring Boot: externalized configuration', url: `${SB}reference/features/external-config.html` },
      { label: 'Spring Boot: configuration trees', url: `${SB}reference/features/external-config.html#features.external-config.files.configtree` },
      { label: 'Spring Boot: graceful shutdown', url: `${SB}reference/web/graceful-shutdown.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: application properties and where they come from', lessonId: boot('application-properties-and-common-settings') }],
  },
  'docker-deployment-concepts': {
    objectives: [
      'Write a multi-stage Dockerfile that ships the jar on a small JRE image',
      'Split the jar into layers so dependencies are cached apart from your code',
      'Run as a non-root user with the exec form of ENTRYPOINT and sensible memory limits',
    ],
    references: [
      { label: 'Spring Boot: Dockerfiles', url: `${SB}reference/packaging/container-images/dockerfiles.html` },
      { label: 'Docker: multi-stage builds', url: 'https://docs.docker.com/build/building/multi-stage/' },
    ],
    seeAlso: [{ label: 'Spring Boot: building images without a Dockerfile', lessonId: boot('building-container-images-with-buildpacks') }],
  },
  'building-container-images-with-buildpacks': {
    objectives: [
      'Build an OCI image with spring-boot:build-image or bootBuildImage',
      'Describe what buildpacks add: patched JRE, layers, memory calculator and non-root user',
      'Configure the image name, Java version and JVM options in the build plugin',
    ],
    references: [
      { label: 'Spring Boot: Cloud Native Buildpacks', url: `${SB}reference/packaging/container-images/cloud-native-buildpacks.html` },
      { label: 'Spring Boot Maven plugin: packaging OCI images', url: `${SB}maven-plugin/build-image.html` },
      { label: 'Paketo buildpacks documentation', url: 'https://paketo.io/docs/' },
    ],
    seeAlso: [{ label: 'Spring Boot: writing your own Dockerfile', lessonId: boot('docker-deployment-concepts') }],
  },
  'spring-boot-3-and-graalvm-native-images': {
    objectives: [
      'Explain what ahead-of-time compilation to a native executable changes at startup',
      'Describe how Spring AOT generates the hints GraalVM needs',
      'Weigh faster startup and lower memory against long builds and library limits',
    ],
    references: [
      { label: 'Spring Boot: GraalVM native image support', url: `${SB}reference/packaging/native-image/index.html` },
      { label: 'GraalVM: Native Image', url: 'https://www.graalvm.org/latest/reference-manual/native-image/' },
    ],
  },
  'deploying-to-kubernetes': {
    objectives: [
      'Run and expose the application with a Deployment, Service and Ingress',
      'Configure it from ConfigMaps and Secrets',
      'Map probes, resources and graceful shutdown for zero-downtime rolling updates',
      'Scale with the Horizontal Pod Autoscaler and plan for many instances',
    ],
    references: [
      { label: 'Spring Boot: deploying to Kubernetes', url: `${SB}how-to/deployment/cloud.html#howto.deployment.cloud.kubernetes` },
      { label: 'Kubernetes: Deployments', url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/' },
    ],
  },
  'ci-cd-with-github-actions': {
    objectives: [
      'Build and test every push and pull request, including Testcontainers tests',
      'Speed up the pipeline with dependency caching and parallel jobs',
      'Push images tagged with the commit SHA and promote them through protected environments',
    ],
    references: [
      { label: 'GitHub Actions: building and testing Java with Maven', url: 'https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven' },
      { label: 'GitHub Actions: deployment environments', url: 'https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments' },
    ],
  },
  'microservices-architecture-with-spring-boot': {
    objectives: [
      'Decide between a monolith, a modular monolith and microservices',
      'Draw service boundaries around business capabilities that own their data',
      'Choose synchronous calls or events for communication between services',
      'Map the Spring Cloud 2025.1 projects to the problems they solve',
    ],
    references: [
      { label: 'Spring Cloud project overview', url: 'https://spring.io/projects/spring-cloud/' },
    ],
    seeAlso: [{ label: 'Spring Boot: modular monoliths with Spring Modulith', lessonId: boot('modular-monoliths-with-spring-modulith') }],
  },
  'centralized-configuration-with-spring-cloud-config': {
    objectives: [
      'Serve versioned configuration from Git with a Config Server',
      'Connect a client with spring.config.import and spring.application.name',
      'Refresh @RefreshScope and @ConfigurationProperties beans at runtime',
    ],
    references: [
      { label: 'Spring Cloud Config reference', url: 'https://docs.spring.io/spring-cloud-config/reference/' },
    ],
  },
  'service-discovery-with-eureka-and-load-balancing': {
    objectives: [
      'Run a Eureka server and register services with the Eureka client',
      'Call services by logical name with @LoadBalanced RestClient and WebClient builders',
      'Decide when Kubernetes Services make Eureka unnecessary',
    ],
    references: [
      { label: 'Spring Cloud Netflix: Eureka', url: 'https://docs.spring.io/spring-cloud-netflix/reference/' },
      { label: 'Spring Cloud LoadBalancer', url: 'https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/loadbalancer.html' },
    ],
  },
  'api-gateway-with-spring-cloud-gateway': {
    objectives: [
      'Route requests with predicates and change them with filters',
      'Choose between the WebFlux and Web MVC variants of the gateway',
      'Validate JWTs, rate-limit requests and add circuit breakers at the edge',
    ],
    references: [
      { label: 'Spring Cloud Gateway reference', url: 'https://docs.spring.io/spring-cloud-gateway/reference/' },
    ],
  },
  'event-driven-microservices-with-spring-cloud-stream': {
    objectives: [
      'Bind Supplier, Function and Consumer beans to broker destinations by configuration',
      'Publish events from business code with StreamBridge',
      'Share work with consumer groups and keep per-key order with partitions',
      'Configure retries and dead-letter queues and test with the test binder',
    ],
    references: [
      { label: 'Spring Cloud Stream reference', url: 'https://docs.spring.io/spring-cloud-stream/reference/' },
    ],
    seeAlso: [
      { label: 'Spring Boot: Kafka directly with KafkaTemplate and @KafkaListener', lessonId: boot('apache-kafka-with-spring-boot') },
      { label: 'Spring Boot: RabbitMQ directly with RabbitTemplate', lessonId: boot('rabbitmq-with-spring-boot') },
    ],
  },
  'distributed-transactions-and-the-saga-pattern': {
    objectives: [
      'Explain why microservices use sagas instead of global transactions',
      'Compare choreography with events and orchestration with a coordinator',
      'Design a compensating action for every saga step and keep participants idempotent',
    ],
    references: [
      { label: 'Spring Modulith: event publication registry', url: 'https://docs.spring.io/spring-modulith/reference/events.html' },
    ],
  },
  'modular-monoliths-with-spring-modulith': {
    objectives: [
      'Treat each direct sub-package as a module with a public API and hidden internals',
      'Verify module boundaries and catch cycles with ApplicationModules.verify()',
      'Connect modules reliably with @ApplicationModuleListener and the publication registry',
      'Test one module in isolation and generate architecture documentation',
    ],
    references: [
      { label: 'Spring Modulith: fundamentals', url: 'https://docs.spring.io/spring-modulith/reference/fundamentals.html' },
      { label: 'Spring Modulith: working with application events', url: 'https://docs.spring.io/spring-modulith/reference/events.html' },
      { label: 'Spring Modulith: integration testing application modules', url: 'https://docs.spring.io/spring-modulith/reference/testing.html' },
    ],
  },
  'batch-processing-with-spring-batch': {
    objectives: [
      'Describe jobs, steps and chunk-oriented read, process and write',
      'Restart failed jobs from the persistent JobRepository',
      'Add skip and retry policies and scale with partitioning',
      'Use the Spring Batch 6 changes: JobOperator and the chunk builder',
    ],
    references: [
      { label: 'Spring Batch: domain language of batch', url: 'https://docs.spring.io/spring-batch/reference/domain.html' },
      { label: 'Spring Batch: what is new', url: 'https://docs.spring.io/spring-batch/reference/whatsnew.html' },
      { label: 'Spring Boot: Spring Batch', url: `${SB}how-to/batch.html` },
    ],
  },
  'graphql-with-spring-boot': {
    objectives: [
      'Map a GraphQL schema to @QueryMapping, @MutationMapping and @SchemaMapping methods',
      'Load nested data for many parents in one call with @BatchMapping',
      'Secure GraphQL operations and limit query depth and complexity',
      'Test GraphQL controllers with @GraphQlTest and GraphQlTester',
    ],
    references: [
      { label: 'Spring for GraphQL: annotated controllers', url: 'https://docs.spring.io/spring-graphql/reference/controllers.html' },
      { label: 'Spring Boot: Spring for GraphQL', url: `${SB}reference/web/spring-graphql.html` },
      { label: 'GraphQL: introduction', url: 'https://graphql.org/learn/' },
    ],
  },
  'grpc-with-spring-boot': {
    objectives: [
      'Define a service contract in Protocol Buffers and generate stubs',
      'Implement a gRPC server with @GrpcService and call it from a client channel',
      'Choose gRPC for internal service calls and REST for public and browser APIs',
    ],
    references: [
      { label: 'gRPC: introduction', url: 'https://grpc.io/docs/what-is-grpc/introduction/' },
      { label: 'Protocol Buffers: proto3 language guide', url: 'https://protobuf.dev/programming-guides/proto3/' },
      { label: 'Spring gRPC reference', url: 'https://docs.spring.io/spring-grpc/reference/' },
    ],
  },
  'capstone-project-building-a-production-ready-course-platform-api': {
    objectives: [
      'Plan a complete API in milestones that each ship tests, migrations and security rules',
      'Combine REST, JPA, Flyway, JWT security, Redis, events and Spring AI in one application',
      'Finish with a container image, a CI/CD pipeline and production observability',
    ],
    references: [
      { label: 'Spring Boot reference documentation', url: `${SB}reference/index.html` },
      { label: 'Spring Modulith reference', url: 'https://docs.spring.io/spring-modulith/reference/' },
    ],
    seeAlso: [{ label: 'Spring Boot: modular monoliths with Spring Modulith', lessonId: boot('modular-monoliths-with-spring-modulith') }],
  },
  'spring-boot-interview-questions-and-answers': {
    objectives: [
      'Answer fundamentals questions on auto-configuration, starters and bean wiring',
      'Explain web, data and transaction behaviour with concrete examples',
      'Discuss security, testing, production and architecture choices at an experienced level',
    ],
    references: [
      { label: 'Spring Boot reference documentation', url: `${SB}reference/index.html` },
      { label: 'Spring Framework reference documentation', url: `${SF}index.html` },
    ],
  },
}
