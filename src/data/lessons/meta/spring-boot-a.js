// Learning objectives, official documentation and cross-links for the Spring Boot course, part 1
// (getting started, AOP, REST and web, HTTP clients and the first data-access lessons).
const SB = 'https://docs.spring.io/spring-boot/'
const SF = 'https://docs.spring.io/spring-framework/reference/'
const boot = (slug) => `lesson_spring_boot_${slug.replace(/-/g, '_')}`
const fw = (slug) => `lesson_spring_framework_${slug.replace(/-/g, '_')}`

export const springBootMetaA = {
  'spring-vs-spring-boot-vs-spring-mvc': {
    objectives: [
      'Place Spring Framework, Spring MVC and Spring Boot in one picture and say what each adds',
      'Describe the layers of a typical Spring Boot application from controller to database',
      'Recognise which Spring and Boot generation a code sample was written for',
    ],
    references: [
      { label: 'Spring Boot reference documentation', url: `${SB}index.html` },
      { label: 'Spring Framework: Spring Web MVC', url: `${SF}web/webmvc.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: overview and modules', lessonId: fw('spring-framework-overview-and-modules') }],
  },
  'project-setup': {
    objectives: [
      'Lay out a Spring Boot project so the application class sits at the root package',
      'Explain the three annotations behind @SpringBootApplication',
      'Start the application with SpringApplication.run() and read what it bootstraps',
    ],
    references: [
      { label: 'Spring Boot: structuring your code', url: `${SB}reference/using/structuring-your-code.html` },
      { label: 'Spring Boot: using the @SpringBootApplication annotation', url: `${SB}reference/using/using-the-springbootapplication-annotation.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: generating a project with Spring Initializr', lessonId: 'lesson_spring_framework_creating_a_project_with_spring_initializr' }],
  },
  'what-is-new-in-spring-boot-4': {
    objectives: [
      'List the Spring Boot 4 baseline: Spring Framework 7, Jakarta EE 11 and Java 17',
      'Recognise the renamed starters and per-technology test starters',
      'Plan an upgrade from Boot 3 through 3.5 with the migration guide',
    ],
    references: [
      { label: 'Spring Boot 4.0 release notes', url: 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes' },
      { label: 'Spring Boot 4.0 migration guide', url: 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide' },
      { label: 'Spring Boot 4.1 release notes', url: 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.1-Release-Notes' },
    ],
  },
  'dependency-management-and-the-starter-parent': {
    objectives: [
      'Use spring-boot-starter-parent, or import the spring-boot-dependencies BOM without it',
      'Override one managed version safely through its version property',
      'Find where a dependency version comes from with dependency:tree or dependencyInsight',
    ],
    references: [
      { label: 'Spring Boot: build systems and dependency management', url: `${SB}reference/using/build-systems.html` },
      { label: 'Spring Boot Maven plugin: using the plugin', url: `${SB}maven-plugin/using.html` },
      { label: 'Spring Boot Gradle plugin: managing dependencies', url: `${SB}gradle-plugin/managing-dependencies.html` },
    ],
  },
  starters: {
    objectives: [
      'Pick the starters a typical web, data and security application needs',
      'Explain how the libraries a starter adds switch auto-configuration on',
      'Use the Spring Boot 4 starter names and their matching test starters',
    ],
    references: [
      { label: 'Spring Boot: starters', url: `${SB}reference/using/build-systems.html#using.build-systems.starters` },
    ],
  },
  'spring-boot-annotations-reference': {
    objectives: [
      'Find the right annotation for configuration, injection, web mapping, data and testing tasks',
      'Explain which annotations work through proxies and what that means for self-calls',
      'Choose between full-context and slice test annotations',
    ],
    references: [
      { label: 'Spring Boot: Spring beans and dependency injection', url: `${SB}reference/using/spring-beans-and-dependency-injection.html` },
      { label: 'Spring Framework: annotation-based container configuration', url: `${SF}core/beans/annotation-config.html` },
    ],
  },
  'auto-configuration': {
    objectives: [
      'Explain how conditions such as @ConditionalOnMissingBean decide what Boot configures',
      'Override or exclude an auto-configuration, and prefer customizers to replacement',
      'Inspect the conditions evaluation report to see why a bean was or was not created',
    ],
    references: [
      { label: 'Spring Boot: auto-configuration', url: `${SB}reference/using/auto-configuration.html` },
      { label: 'Spring Boot: creating your own auto-configuration', url: `${SB}reference/features/developing-auto-configuration.html` },
    ],
  },
  'configuration-properties': {
    objectives: [
      'Bind a group of settings to a typed @ConfigurationProperties class or record',
      'Use durations, data sizes and lists in properties and YAML',
      'Make the application fail fast on invalid settings with @Validated',
    ],
    references: [
      { label: 'Spring Boot: type-safe configuration properties', url: `${SB}reference/features/external-config.html#features.external-config.typesafe-configuration-properties` },
    ],
  },
  'application-properties-and-common-settings': {
    objectives: [
      'Predict which value wins when the same property comes from several sources',
      'Configure an application with environment variables through relaxed binding',
      'Use the everyday properties and look up the rest in the common properties list',
    ],
    references: [
      { label: 'Spring Boot: externalized configuration', url: `${SB}reference/features/external-config.html` },
      { label: 'Spring Boot: common application properties', url: `${SB}appendix/application-properties/index.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: production configuration and secrets', lessonId: 'lesson_spring_boot_production_configuration' }],
  },
  profiles: {
    objectives: [
      'Override settings per environment with application-{profile} files',
      'Combine profiles with expressions and profile groups',
      'Work out which value wins when several active profiles set the same key',
    ],
    references: [
      { label: 'Spring Boot: profiles', url: `${SB}reference/features/profiles.html` },
      { label: 'Spring Boot: profile-specific files', url: `${SB}reference/features/external-config.html#features.external-config.files.profile-specific` },
    ],
    seeAlso: [{ label: 'Spring Framework: @Profile and the Environment without Boot', lessonId: fw('profiles') }],
  },
  'spring-boot-devtools': {
    objectives: [
      'Add DevTools and get automatic restarts while coding',
      'Explain why two class loaders make a restart faster than a cold start',
      'Configure exclusions and trigger files, and know why DevTools is off in production',
    ],
    references: [
      { label: 'Spring Boot: developer tools', url: `${SB}reference/using/devtools.html` },
    ],
  },
  'application-startup-runners-and-lifecycle-events': {
    objectives: [
      'Run code once at startup with CommandLineRunner or ApplicationRunner, in a chosen order',
      'React to lifecycle events such as ApplicationReadyEvent',
      'Write SmartLifecycle components and tune graceful shutdown',
    ],
    references: [
      { label: 'Spring Boot: SpringApplication (events, runners, shutdown)', url: `${SB}reference/features/spring-application.html` },
      { label: 'Spring Boot: graceful shutdown', url: `${SB}reference/web/graceful-shutdown.html` },
    ],
  },
  'multi-module-projects': {
    objectives: [
      'Split an application into modules with dependencies that point one way',
      'Keep library modules as plain jars and repackage only the application module',
      'Make scanning, entities and repositories work across module packages',
    ],
    references: [
      { label: 'Maven: guide to working with multiple modules', url: 'https://maven.apache.org/guides/mini/guide-multiple-modules.html' },
      { label: 'Spring Boot Maven plugin: packaging executable archives', url: `${SB}maven-plugin/packaging.html` },
    ],
  },
  'packaging-and-deployment-jar-war-and-external-tomcat': {
    objectives: [
      'Build and run the executable jar, the recommended packaging',
      'Speed up startup by extracting the jar and using CDS',
      'Package a WAR for an external Tomcat 11 when a server requires it',
    ],
    references: [
      { label: 'Spring Boot: efficient deployments (extracting, CDS)', url: `${SB}reference/packaging/efficient.html` },
      { label: 'Spring Boot: traditional deployment (WAR)', url: `${SB}how-to/deployment/traditional-deployment.html` },
    ],
  },
  'creating-a-custom-starter': {
    objectives: [
      'Structure a starter as an autoconfigure module plus a starter POM',
      'Register an auto-configuration and guard it with conditions so it backs off',
      'Test the auto-configuration with ApplicationContextRunner',
    ],
    references: [
      { label: 'Spring Boot: creating your own auto-configuration and starter', url: `${SB}reference/features/developing-auto-configuration.html` },
    ],
  },
  'aspect-oriented-programming-aop-with-spring-boot': {
    objectives: [
      'Add AOP to a Boot 4 application with spring-boot-starter-aspectj',
      'Write an annotation-driven aspect for logging, metrics or auditing',
      'Decide when an aspect is the right tool and when plain code is clearer',
    ],
    references: [
      { label: 'Spring Boot: aspect-oriented programming', url: `${SB}reference/features/aop.html` },
      { label: 'Spring Framework: @AspectJ support', url: `${SF}core/aop/ataspectj.html` },
    ],
    seeAlso: [
      { label: 'Spring Framework: AOP concepts and proxies without Boot', lessonId: fw('aop') },
      { label: 'Spring Boot: choosing the right advice type', lessonId: 'lesson_spring_boot_aop_advice_types_before_after_around_after_returning_and_after_throwing' },
    ],
  },
  'aop-advice-types-before-after-around-after-returning-and-after-throwing': {
    objectives: [
      'Pick the least powerful advice type that solves the problem',
      'Use ProceedingJoinPoint correctly in @Around advice',
      'Bind arguments and annotations into advice parameters and order several aspects',
    ],
    references: [
      { label: 'Spring Framework: declaring advice', url: `${SF}core/aop/ataspectj/advice.html` },
    ],
    seeAlso: [
      { label: 'Spring Framework: the five advice types in a plain context', lessonId: fw('aop') },
      { label: 'Spring Boot: setting up AOP with the aspectj starter', lessonId: 'lesson_spring_boot_aspect_oriented_programming_aop_with_spring_boot' },
    ],
  },
  'rest-apis': {
    objectives: [
      'Build CRUD endpoints with @RestController and the mapping annotations',
      'Return the right status code and headers for each operation with ResponseEntity',
      'Design resource URLs and use safe and idempotent methods correctly',
    ],
    references: [
      { label: 'Spring Boot: servlet web applications', url: `${SB}reference/web/servlet.html` },
      { label: 'RFC 9110: HTTP semantics (methods and status codes)', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
    ],
    seeAlso: [
      { label: 'Spring Framework: DispatcherServlet and request mapping', lessonId: fw('spring-mvc') },
      { label: 'Spring Boot: reading path variables, query parameters and headers', lessonId: 'lesson_spring_boot_request_mapping_and_parameters' },
    ],
  },
  'request-mapping-and-parameters': {
    objectives: [
      'Read path variables, query parameters, headers, cookies and bodies',
      'Bind many query parameters into a record for a search endpoint',
      'Restrict mappings with consumes and produces and explain 406 and 415 responses',
    ],
    references: [
      { label: 'Spring Framework: handler method arguments', url: `${SF}web/webmvc/mvc-controller/ann-methods/arguments.html` },
      { label: 'Spring Framework: mapping requests', url: `${SF}web/webmvc/mvc-controller/ann-requestmapping.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: designing CRUD endpoints and status codes', lessonId: 'lesson_spring_boot_rest_apis' }],
  },
  dtos: {
    objectives: [
      'Explain why returning JPA entities from controllers is risky',
      'Write separate request and response DTOs as records',
      'Map between entities and DTOs in the service layer',
    ],
    references: [
      { label: 'Java language: record classes', url: 'https://docs.oracle.com/en/java/javase/17/language/records.html' },
      { label: 'Spring Boot: JSON support', url: `${SB}reference/features/json.html` },
    ],
  },
  'json-with-jackson-3': {
    objectives: [
      'Work with Jackson 3 packages, the immutable JsonMapper and unchecked exceptions',
      'Configure JSON globally with spring.jackson properties or a JsonMapperBuilderCustomizer',
      'Shape the JSON of a DTO with Jackson annotations',
    ],
    references: [
      { label: 'Spring Boot: JSON (Jackson)', url: `${SB}reference/features/json.html` },
      { label: 'Jackson 3.0 release notes', url: 'https://github.com/FasterXML/jackson/wiki/Jackson-Release-3.0' },
    ],
  },
  validation: {
    objectives: [
      'Validate request bodies with @Valid and Bean Validation annotations on DTOs',
      'Validate query and path parameters and nested lists',
      'Return one consistent 400 response for body and parameter failures',
    ],
    references: [
      { label: 'Spring Boot: validation', url: `${SB}reference/io/validation.html` },
      { label: 'Spring Framework: validation in Spring MVC', url: `${SF}web/webmvc/mvc-config/validation.html` },
    ],
    seeAlso: [{ label: 'Spring Framework: method validation and groups on any bean', lessonId: fw('validation') }],
  },
  'exception-handling': {
    objectives: [
      'Return RFC 9457 ProblemDetail bodies for API errors',
      'Keep Spring MVC\'s own error statuses by extending ResponseEntityExceptionHandler',
      'Choose the right status code and keep internals out of error responses',
    ],
    references: [
      { label: 'Spring Framework: error responses (ProblemDetail)', url: `${SF}web/webmvc/mvc-ann-rest-exceptions.html` },
      { label: 'RFC 9457: problem details for HTTP APIs', url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
    ],
    seeAlso: [{ label: 'Spring Framework: @ExceptionHandler and @ControllerAdvice basics', lessonId: fw('exception-handling') }],
  },
  'file-upload-and-download': {
    objectives: [
      'Accept multipart uploads with size limits and type checks',
      'Store files safely under generated keys, ideally in object storage',
      'Serve downloads and stream large generated files',
    ],
    references: [
      { label: 'Spring Framework: multipart forms', url: `${SF}web/webmvc/mvc-controller/ann-methods/multipart-forms.html` },
      { label: 'Spring Boot: multipart properties', url: `${SB}appendix/application-properties/index.html#appendix.application-properties.web` },
    ],
  },
  'api-versioning': {
    objectives: [
      'Avoid breaking changes and version only when one is unavoidable',
      'Map versions with the version attribute and baseline versions such as 1.1+',
      'Configure header or path versioning and deprecate old versions',
    ],
    references: [
      { label: 'Spring Framework: API versioning', url: `${SF}web/webmvc-versioning.html` },
      { label: 'Spring Boot: API versioning properties', url: `${SB}reference/web/servlet.html#web.servlet.spring-mvc.api-versioning` },
    ],
  },
  'filters-and-interceptors': {
    objectives: [
      'Write a OncePerRequestFilter and a HandlerInterceptor, and choose between them',
      'Order filters relative to the Spring Security filter chain',
      'Clean up thread-bound state such as the MDC after every request',
    ],
    references: [
      { label: 'Spring Framework: filters', url: `${SF}web/webmvc/filters.html` },
      { label: 'Spring Framework: interceptors', url: `${SF}web/webmvc/mvc-config/interceptors.html` },
    ],
  },
  'content-negotiation-json-and-xml': {
    objectives: [
      'Explain how Accept and Content-Type choose the message converter',
      'Add XML support for the same DTOs with the Jackson 3 XML module',
      'Restrict formats per endpoint and offer a query-parameter strategy',
    ],
    references: [
      { label: 'Spring Framework: content types (MVC config)', url: `${SF}web/webmvc/mvc-config/content-negotiation.html` },
    ],
  },
  'filtering-api-responses-static-and-dynamic': {
    objectives: [
      'Hide fields everywhere with static Jackson annotations',
      'Select field sets per endpoint with @JsonView',
      'Prefer dedicated response DTOs, and allow-list client-selected fields',
    ],
    references: [
      { label: 'Spring Framework: Jackson JSON views', url: `${SF}web/webmvc/mvc-controller/ann-methods/jackson.html` },
    ],
  },
  'internationalization-i18n': {
    objectives: [
      'Store translations in message bundles and resolve the user\'s locale',
      'Translate validation and error messages',
      'Format numbers, currency and dates for the user\'s locale',
    ],
    references: [
      { label: 'Spring Boot: internationalization', url: `${SB}reference/features/internationalization.html` },
      { label: 'Spring Framework: locale resolution', url: `${SF}web/webmvc/mvc-servlet/localeresolver.html` },
    ],
    seeAlso: [{ label: 'Java Core: Locale, ResourceBundle and formatting without Spring', lessonId: 'lesson_java_core_internationalization_i18n_in_java' }],
  },
  'spring-hateoas': {
    objectives: [
      'Add links to responses with EntityModel and WebMvcLinkBuilder',
      'Produce HAL responses with _links and _embedded',
      'Centralise link building in a RepresentationModelAssembler, including state-dependent links',
    ],
    references: [
      { label: 'Spring HATEOAS reference', url: 'https://docs.spring.io/spring-hateoas/docs/current/reference/html/' },
      { label: 'Spring Boot: Spring HATEOAS support', url: `${SB}reference/web/spring-hateoas.html` },
    ],
  },
  openapi: {
    objectives: [
      'Generate an OpenAPI document and Swagger UI with springdoc-openapi',
      'Enrich the documentation with operations, responses and security schemes',
      'Turn the documentation off or protect it in production',
    ],
    references: [
      { label: 'springdoc-openapi documentation', url: 'https://springdoc.org/' },
      { label: 'OpenAPI Specification', url: 'https://spec.openapis.org/oas/latest.html' },
    ],
  },
  'server-side-rendering-with-thymeleaf': {
    objectives: [
      'Render pages from Thymeleaf templates and model attributes',
      'Bind and validate forms with th:object, th:field and th:errors',
      'Use Post/Redirect/Get and keep output escaped',
    ],
    references: [
      { label: 'Thymeleaf 3.1: using Thymeleaf', url: 'https://www.thymeleaf.org/doc/tutorials/3.1/usingthymeleaf.html' },
      { label: 'Thymeleaf + Spring tutorial', url: 'https://www.thymeleaf.org/doc/tutorials/3.1/thymeleafspring.html' },
    ],
  },
  'rest-api-best-practices-and-the-richardson-maturity-model': {
    objectives: [
      'Place an API on the Richardson Maturity Model and move it to level 2',
      'Apply consistent conventions for errors, pagination, filtering and versioning',
      'Make retried writes safe with idempotency keys and use ETags for caching',
    ],
    references: [
      { label: 'RFC 9110: HTTP semantics', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
      { label: 'RFC 9457: problem details for HTTP APIs', url: 'https://www.rfc-editor.org/rfc/rfc9457.html' },
    ],
  },
  restclient: {
    objectives: [
      'Build one RestClient per remote service from the auto-configured builder',
      'Map error statuses to domain results with onStatus',
      'Set connect and read timeouts and test clients with MockRestServiceServer',
    ],
    references: [
      { label: 'Spring Framework: REST clients (RestClient)', url: `${SF}integration/rest-clients.html` },
      { label: 'Spring Boot: calling REST services', url: `${SB}reference/io/rest-client.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: the non-blocking WebClient', lessonId: 'lesson_spring_boot_webclient' }],
  },
  'http-service-clients-with-httpexchange': {
    objectives: [
      'Declare a remote API as an @HttpExchange interface',
      'Register clients in groups with @ImportHttpServices and configure them with properties',
      'Add authentication and error handling to one group',
    ],
    references: [
      { label: 'Spring Framework: HTTP service clients', url: `${SF}integration/rest-clients.html#rest-http-service-client` },
      { label: 'Spring Boot: HTTP service interface clients', url: `${SB}reference/io/rest-client.html#io.rest-client.httpservice` },
    ],
  },
  'spring-data-jpa': {
    objectives: [
      'Get CRUD operations from a JpaRepository in a Boot application',
      'Write derived queries and pick the right return type: Optional, count or exists',
      'Run bulk updates safely with @Modifying and a transaction',
    ],
    references: [
      { label: 'Spring Data JPA: query methods', url: 'https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html' },
      { label: 'Spring Boot: using Spring Data JPA', url: `${SB}reference/data/sql.html#data.sql.jpa-and-spring-data` },
    ],
    seeAlso: [
      { label: 'Spring Framework: repository basics and CrudRepository', lessonId: fw('spring-data-fundamentals') },
      { label: 'Spring Boot: JPQL, native queries, projections and Specifications', lessonId: boot('custom-queries-and-projections') },
    ],
  },
  'h2-database-and-a-complete-crud-application': {
    objectives: [
      'Run H2 in memory or file mode and open the H2 console in development',
      'Seed data with data.sql after Hibernate creates the schema',
      'Build a complete CRUD API and switch it to PostgreSQL with configuration only',
    ],
    references: [
      { label: 'Spring Boot: embedded database support and the H2 console', url: `${SB}reference/data/sql.html` },
      { label: 'Spring Boot: database initialization', url: `${SB}how-to/data-initialization.html` },
    ],
  },
  'connecting-to-postgresql-and-mysql': {
    objectives: [
      'Connect to PostgreSQL or MySQL with a driver and three datasource properties',
      'Size the HikariCP pool and choose a safe ddl-auto value',
      'Start the database locally with Docker Compose support',
    ],
    references: [
      { label: 'Spring Boot: configuring a DataSource', url: `${SB}reference/data/sql.html#data.sql.datasource` },
      { label: 'Spring Boot: Docker Compose support', url: `${SB}reference/features/dev-services.html` },
    ],
  },
  hibernate: {
    objectives: [
      'Map entities with @Entity, @Id, @GeneratedValue, @Column and @Table',
      'Map a one-to-many association and keep both sides in sync',
      'Spot LazyInitializationException and the N+1 problem in a Boot application',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 introduction', url: 'https://docs.hibernate.org/orm/7.1/introduction/html_single/' },
    ],
    seeAlso: [
      { label: 'Spring Boot: owning sides, join entities and equals/hashCode', lessonId: boot('entity-relationships-in-depth') },
      { label: 'Advanced Java: Hibernate relationships without Spring', lessonId: 'lesson_advanced_java_hibernate_relationships_one_to_one_one_to_many_many_to_many' },
    ],
  },
  'entity-relationships-in-depth': {
    objectives: [
      'Identify the owning side of every relationship type and use mappedBy correctly',
      'Replace a many-to-many that carries data with a join entity',
      'Write safe equals and hashCode methods for entities',
    ],
    references: [
      { label: 'Hibernate ORM 7.1 user guide: associations', url: 'https://docs.hibernate.org/orm/7.1/userguide/html_single/#associations' },
      { label: 'Jakarta Persistence 3.2 specification', url: 'https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2' },
    ],
    seeAlso: [
      { label: 'Spring Boot: Hibernate mapping basics and lazy loading', lessonId: boot('hibernate') },
      { label: 'Advanced Java: Hibernate relationships without Spring', lessonId: 'lesson_advanced_java_hibernate_relationships_one_to_one_one_to_many_many_to_many' },
    ],
  },
}
