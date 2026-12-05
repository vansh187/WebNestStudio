// Learning objectives, official documentation and cross-links for the Spring Framework course.
// Lessons here teach the framework mechanism itself; the matching Spring Boot lessons teach what Boot adds.
const SF = 'https://docs.spring.io/spring-framework/reference/'
const boot = (slug) => `lesson_spring_boot_${slug.replace(/-/g, '_')}`

export const springFrameworkMeta = {
  'spring-framework-overview-and-modules': {
    objectives: [
      'Explain what the Spring container does for your objects and why that removes wiring code',
      'Name the main framework modules (core, AOP, data access, web, test) and what each one is for',
      'Tell apart Spring Framework, Spring Boot and other Spring projects, and know which versions this course uses',
    ],
    references: [
      { label: 'Spring Framework reference: overview', url: `${SF}overview.html` },
      { label: 'Spring Framework 7.0 release notes', url: 'https://github.com/spring-projects/spring-framework/wiki/Spring-Framework-7.0-Release-Notes' },
    ],
    seeAlso: [{ label: 'Spring Boot: Spring vs Spring Boot vs Spring MVC', lessonId: 'lesson_spring_boot_spring_vs_spring_boot_vs_spring_mvc' }],
  },
  'installing-the-jdk-on-windows-macos-and-linux': {
    objectives: [
      'Pick a JDK distribution and an LTS version that Spring Boot 4.1 supports',
      'Install the JDK on Windows, macOS or Linux, including with SDKMAN',
      'Set JAVA_HOME and PATH, and prove the setup with java -version and javac -version',
    ],
    references: [
      { label: 'Eclipse Temurin installation guide', url: 'https://adoptium.net/installation/' },
      { label: 'Oracle: JDK 17 installation guide', url: 'https://docs.oracle.com/en/java/javase/17/install/overview-jdk-installation.html' },
      { label: 'Spring Boot system requirements', url: 'https://docs.spring.io/spring-boot/system-requirements.html' },
    ],
    seeAlso: [
      { label: 'Java Core: setting up the Java development environment', lessonId: 'lesson_java_core_setting_up_the_java_development_environment' },
      { label: 'Spring Framework: installing Maven and Gradle', lessonId: 'lesson_spring_framework_installing_maven_and_gradle' },
    ],
  },
  'installing-maven-and-gradle': {
    objectives: [
      'Build a project with the Maven or Gradle wrapper without installing either tool',
      'Install Maven or Gradle manually when you need them outside a project',
      'Choose between Maven and Gradle and run the everyday build, test and package commands',
    ],
    references: [
      { label: 'Apache Maven: installing Maven', url: 'https://maven.apache.org/install.html' },
      { label: 'Apache Maven Wrapper', url: 'https://maven.apache.org/tools/wrapper/' },
      { label: 'Gradle: the Gradle wrapper', url: 'https://docs.gradle.org/current/userguide/gradle_wrapper.html' },
    ],
    seeAlso: [
      { label: 'Spring Framework: installing the JDK', lessonId: 'lesson_spring_framework_installing_the_jdk_on_windows_macos_and_linux' },
      { label: 'Spring Framework: generating a project with Spring Initializr', lessonId: 'lesson_spring_framework_creating_a_project_with_spring_initializr' },
    ],
  },
  'setting-up-your-ide-for-spring': {
    objectives: [
      'Open a Spring project in IntelliJ IDEA, Eclipse with Spring Tools or VS Code so the build is detected',
      'Point the IDE at the same JDK as your terminal and enable annotation processing',
      'Run and debug the application class from the IDE',
    ],
    references: [
      { label: 'Spring Tools', url: 'https://spring.io/tools/' },
      { label: 'VS Code: Spring Boot in Visual Studio Code', url: 'https://code.visualstudio.com/docs/java/java-spring-boot' },
      { label: 'IntelliJ IDEA: Spring support', url: 'https://www.jetbrains.com/help/idea/spring-support.html' },
    ],
    seeAlso: [{ label: 'Spring Framework: generating a project with Spring Initializr', lessonId: 'lesson_spring_framework_creating_a_project_with_spring_initializr' }],
  },
  'setting-up-a-spring-project': {
    objectives: [
      'Create a plain Spring project with only spring-context and the standard Maven layout',
      'Read a pom.xml line by line and explain each element',
      'Describe how spring-boot-starter-parent and starters change version management',
    ],
    references: [
      { label: 'Maven: introduction to the POM', url: 'https://maven.apache.org/guides/introduction/introduction-to-the-pom.html' },
      { label: 'Maven: standard directory layout', url: 'https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html' },
      { label: 'Spring Boot: build systems and dependency management', url: 'https://docs.spring.io/spring-boot/reference/using/build-systems.html' },
    ],
    seeAlso: [{ label: 'Spring Framework: generating a project with Spring Initializr', lessonId: 'lesson_spring_framework_creating_a_project_with_spring_initializr' }],
  },
  'creating-a-project-with-spring-initializr': {
    objectives: [
      'Generate a runnable project at start.spring.io with the right build tool, Java version and dependencies',
      'Generate the same project from the command line or an IDE',
      'Recognise every file Initializr creates and what it is for',
    ],
    references: [
      { label: 'Spring Initializr', url: 'https://start.spring.io/' },
      { label: 'Spring Boot: developing your first application', url: 'https://docs.spring.io/spring-boot/tutorial/first-application/index.html' },
    ],
    seeAlso: [
      { label: 'Spring Framework: building a Spring project by hand', lessonId: 'lesson_spring_framework_setting_up_a_spring_project' },
      { label: 'Spring Framework: setting up your IDE', lessonId: 'lesson_spring_framework_setting_up_your_ide_for_spring' },
      { label: 'Spring Boot: project structure and the main class', lessonId: 'lesson_spring_boot_project_setup' },
      { label: 'Spring Framework: installing Maven and Gradle', lessonId: 'lesson_spring_framework_installing_maven_and_gradle' },
    ],
  },
  'your-first-spring-application': {
    objectives: [
      'Write a service bean and inject it into another bean through its constructor',
      'Start an AnnotationConfigApplicationContext from a configuration class with component scanning',
      'Read the output to see which beans the container created and under what names',
    ],
    references: [
      { label: 'Spring Framework: the IoC container', url: `${SF}core/beans/introduction.html` },
      { label: 'Spring Framework: Java-based container configuration', url: `${SF}core/beans/java.html` },
    ],
  },
  'your-first-spring-boot-web-application': {
    objectives: [
      'Build a web application from one @SpringBootApplication class and one @RestController',
      'Run it on the embedded server and call its endpoints',
      'Read the startup log and explain what Spring Boot configured for you',
    ],
    references: [
      { label: 'Spring Boot: developing your first application', url: 'https://docs.spring.io/spring-boot/tutorial/first-application/index.html' },
      { label: 'Spring Boot: structuring your code', url: 'https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html' },
    ],
    seeAlso: [{ label: 'Spring Boot: building REST APIs', lessonId: boot('rest-apis') }],
  },
  'running-packaging-and-troubleshooting-spring-applications': {
    objectives: [
      'Run a Spring Boot application from the IDE, with spring-boot:run and as an executable jar',
      'Package an executable jar and override settings on the command line',
      'Find the root cause of a startup failure and free a port that is already in use',
    ],
    references: [
      { label: 'Spring Boot: running your application', url: 'https://docs.spring.io/spring-boot/reference/using/running-your-application.html' },
      { label: 'Spring Boot: the executable jar format', url: 'https://docs.spring.io/spring-boot/specification/executable-jar/index.html' },
      { label: 'Spring Boot: externalized configuration', url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html' },
    ],
  },
  'ioc-and-dependency-injection': {
    objectives: [
      'Explain inversion of control and how the container builds the dependency graph',
      'Use constructor injection by default and know when setter injection fits',
      'Recognise the testing cost of field injection',
    ],
    references: [
      { label: 'Spring Framework: dependency injection', url: `${SF}core/beans/dependencies/factory-collaborators.html` },
    ],
  },
  beans: {
    objectives: [
      'Register beans with @Component, @Service, @Repository and @Controller',
      'Choose between singleton and prototype scope and declare the scope explicitly',
      'Keep singleton beans stateless or thread-safe',
    ],
    references: [
      { label: 'Spring Framework: bean scopes', url: `${SF}core/beans/factory-scopes.html` },
      { label: 'Spring Framework: classpath scanning and stereotype annotations', url: `${SF}core/beans/classpath-scanning.html` },
    ],
  },
  'application-context': {
    objectives: [
      'Compare BeanFactory with ApplicationContext and know why the context is the default',
      'Bootstrap a context from @Configuration classes and close it properly',
      'List what the context adds: events, messages, environment, resources and eager singletons',
    ],
    references: [
      { label: 'Spring Framework: additional capabilities of the ApplicationContext', url: `${SF}core/beans/context-introduction.html` },
      { label: 'Spring Framework: the BeanFactory API', url: `${SF}core/beans/beanfactory.html` },
    ],
  },
  'component-scanning': {
    objectives: [
      'Predict which packages @ComponentScan covers by default',
      'Target packages with basePackages or the type-safe basePackageClasses',
      'Diagnose a missing bean caused by a class outside the scanned packages',
    ],
    references: [
      { label: 'Spring Framework: classpath scanning and managed components', url: `${SF}core/beans/classpath-scanning.html` },
    ],
  },
  configuration: {
    objectives: [
      'Declare beans with @Configuration and @Bean, and read legacy XML configuration',
      'Explain why @Bean methods in a @Configuration class return the same singleton',
      'Resolve two beans of the same type with @Primary or @Qualifier',
    ],
    references: [
      { label: 'Spring Framework: using the @Bean annotation', url: `${SF}core/beans/java/bean-annotation.html` },
      { label: 'Spring Framework: fine-tuning autowiring with qualifiers', url: `${SF}core/beans/annotation-config/autowired-qualifiers.html` },
    ],
  },
  'bean-lifecycle': {
    objectives: [
      'Put the lifecycle steps in order, from construction to destroy callbacks',
      'Use @PostConstruct and @PreDestroy, and the initMethod and destroyMethod of @Bean',
      'Know why prototype beans never get destroy callbacks and when context.close() is needed',
    ],
    references: [
      { label: 'Spring Framework: customizing the nature of a bean (lifecycle callbacks)', url: `${SF}core/beans/factory-nature.html` },
    ],
  },
  profiles: {
    objectives: [
      'Restrict beans and configuration classes to a profile with @Profile, including negated expressions',
      'Activate one or several profiles with spring.profiles.active outside Spring Boot',
      'Swap environment-specific implementations such as a mail sender with profiles',
    ],
    references: [
      { label: 'Spring Framework: environment abstraction and bean definition profiles', url: `${SF}core/beans/environment.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: profile-specific properties files and profile groups', lessonId: boot('profiles') }],
  },
  events: {
    objectives: [
      'Publish your own events with ApplicationEventPublisher and receive them with @EventListener',
      'Explain why listeners run synchronously on the publisher\'s thread by default',
      'React to the framework\'s built-in events such as ContextRefreshedEvent',
    ],
    references: [
      { label: 'Spring Framework: standard and custom events', url: `${SF}core/beans/context-introduction.html#context-functionality-events` },
    ],
    seeAlso: [{ label: 'Spring Boot: application events and @TransactionalEventListener', lessonId: boot('spring-application-events') }],
  },
  'resource-handling': {
    objectives: [
      'Read files from the class path, the file system or a URL through the Resource interface',
      'Inject a Resource with @Value and the classpath: or file: prefix',
      'Load several files at once with ResourcePatternResolver and classpath*: patterns',
    ],
    references: [
      { label: 'Spring Framework: resources', url: `${SF}core/resources.html` },
    ],
  },
  'spring-mvc': {
    objectives: [
      'Trace a request through DispatcherServlet to a handler method',
      'Choose between @Controller and @RestController',
      'Map requests with @GetMapping and friends and bind @PathVariable, @RequestParam and @RequestBody',
    ],
    references: [
      { label: 'Spring Framework: DispatcherServlet', url: `${SF}web/webmvc/mvc-servlet.html` },
      { label: 'Spring Framework: mapping requests', url: `${SF}web/webmvc/mvc-controller/ann-requestmapping.html` },
    ],
    seeAlso: [
      { label: 'Spring Boot: designing REST APIs', lessonId: boot('rest-apis') },
      { label: 'Advanced Java: MVC with plain servlets and JSP', lessonId: 'lesson_advanced_java_mvc_architecture_with_servlets_and_jsp' },
    ],
  },
  validation: {
    objectives: [
      'Configure the Validator bean and validate objects programmatically',
      'Validate method parameters and return values of any bean with @Validated',
      'Apply different rules with validation groups and write a custom constraint',
    ],
    references: [
      { label: 'Spring Framework: Java Bean Validation', url: `${SF}core/validation/beanvalidation.html` },
      { label: 'Jakarta Validation 3.1 specification', url: 'https://jakarta.ee/specifications/bean-validation/3.1/jakarta-validation-spec-3.1' },
    ],
    seeAlso: [{ label: 'Spring Boot: validating request bodies and parameters', lessonId: boot('validation') }],
  },
  'exception-handling': {
    objectives: [
      'Handle exceptions for one controller with @ExceptionHandler',
      'Centralise handling in @ControllerAdvice and know which handler wins',
      'Control the status code and body with ResponseEntity or @ResponseStatus',
    ],
    references: [
      { label: 'Spring Framework: @ExceptionHandler methods', url: `${SF}web/webmvc/mvc-controller/ann-exceptionhandler.html` },
      { label: 'Spring Framework: controller advice', url: `${SF}web/webmvc/mvc-controller/ann-advice.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: ProblemDetail error responses for REST APIs', lessonId: boot('exception-handling') }],
  },
  aop: {
    objectives: [
      'Use the AOP vocabulary: aspect, advice, pointcut and join point',
      'Write the five advice types and pointcut expressions in a plain Spring context with @EnableAspectJAutoProxy',
      'Explain how proxies work and why self-invocation skips advice',
    ],
    references: [
      { label: 'Spring Framework: aspect-oriented programming', url: `${SF}core/aop.html` },
      { label: 'Spring Framework: @AspectJ support', url: `${SF}core/aop/ataspectj.html` },
    ],
    seeAlso: [
      { label: 'Spring Boot: AOP with the aspectj starter', lessonId: boot('aspect-oriented-programming-aop-with-spring-boot') },
      { label: 'Spring Boot: choosing the right advice type', lessonId: boot('aop-advice-types-before-after-around-after-returning-and-after-throwing') },
    ],
  },
  'spring-data-fundamentals': {
    objectives: [
      'Get a repository implementation from an interface without writing DAO code',
      'Choose between CrudRepository and JpaRepository',
      'Write derived query methods and switch to @Query when a name gets unreadable',
    ],
    references: [
      { label: 'Spring Data JPA: core concepts', url: 'https://docs.spring.io/spring-data/jpa/reference/repositories/core-concepts.html' },
      { label: 'Spring Data JPA: defining query methods', url: 'https://docs.spring.io/spring-data/jpa/reference/repositories/query-methods-details.html' },
    ],
    seeAlso: [{ label: 'Spring Boot: Spring Data JPA in a Boot application', lessonId: boot('spring-data-jpa') }],
  },
  transactions: {
    objectives: [
      'Explain how @Transactional wraps a method in a proxy',
      'Choose between REQUIRED and REQUIRES_NEW propagation',
      'Make checked exceptions roll back with rollbackFor, and spot the self-invocation trap',
    ],
    references: [
      { label: 'Spring Framework: declarative transaction management', url: `${SF}data-access/transaction/declarative.html` },
      { label: 'Spring Framework: using @Transactional', url: `${SF}data-access/transaction/declarative/annotations.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: transactions, isolation and after-commit actions', lessonId: boot('transactions-in-spring-boot') }],
  },
  testing: {
    objectives: [
      'Load a Spring context in a test and inject beans into it',
      'Replace a bean with a mock using @MockitoBean',
      'Decide when a plain unit test without Spring is the better choice',
    ],
    references: [
      { label: 'Spring Framework: integration testing', url: `${SF}testing/integration.html` },
      { label: 'Spring Framework: @MockitoBean and @MockitoSpyBean', url: `${SF}testing/annotations/integration-spring/annotation-mockitobean.html` },
    ],
    seeAlso: [
      { label: 'Spring Boot: test slices and testing strategy', lessonId: boot('testing') },
      { label: 'Advanced Java: Mockito and testing Spring applications', lessonId: 'lesson_advanced_java_mockito_and_testing_spring_applications' },
    ],
  },
  'spring-reactive-programming-overview': {
    objectives: [
      'Explain why non-blocking I/O and backpressure let few threads serve many connections',
      'Describe Mono and Flux and the fact that nothing runs until subscription',
      'Decide between Spring MVC and WebFlux for a given workload',
    ],
    references: [
      { label: 'Spring Framework: Spring WebFlux overview', url: `${SF}web/webflux/new-framework.html` },
      { label: 'Reactor reference: Flux, an asynchronous sequence of 0-N items', url: 'https://projectreactor.io/docs/core/release/reference/coreFeatures/flux.html' },
      { label: 'Reactor reference: Mono, an asynchronous 0-1 result', url: 'https://projectreactor.io/docs/core/release/reference/coreFeatures/mono.html' },
    ],
    seeAlso: [
      { label: 'Spring Boot: Project Reactor operators in practice', lessonId: boot('reactive-programming-with-project-reactor') },
      { label: 'Spring Boot: building endpoints with WebFlux', lessonId: boot('spring-webflux') },
    ],
  },
}
