// Hand-written practice for the Spring Boot course, module "Getting Started with Spring Boot".
// Spring Boot code needs a project, so every exercise is runnable: false.
export const practiceSpringBoot1 = {
  'spring-vs-spring-boot-vs-spring-mvc': {
    exercise: {
      runnable: false,
      prompt: `For each item, write whether it is provided by Spring Framework (core), Spring MVC or Spring Boot: (a) the ApplicationContext and dependency injection, (b) DispatcherServlet, (c) the embedded Tomcat started by <code>java -jar</code>, (d) <code>@RestController</code>, (e) auto-configuration of Jackson, (f) Actuator health endpoints.

Expected result: a correct label for all six items, with one sentence explaining how the three relate.`,
      starterCode: `(a) ApplicationContext / DI ........ TODO
(b) DispatcherServlet ............... TODO
(c) embedded Tomcat via java -jar ... TODO
(d) @RestController ................. TODO
(e) Jackson auto-configuration ...... TODO
(f) Actuator health endpoints ....... TODO

How they relate: TODO`,
      hints: [
        'Spring MVC is the servlet-based web module of Spring Framework.',
        'Anything that configures itself or starts a server for you comes from Spring Boot.',
      ],
      solution: `(a) Spring Framework (core container)
(b) Spring MVC
(c) Spring Boot
(d) Spring MVC
(e) Spring Boot (auto-configuration)
(f) Spring Boot (Actuator)

How they relate: Spring MVC is a module of Spring Framework, and Spring Boot sits on top of
both, choosing compatible versions, configuring them automatically and running them in an
embedded server.`,
    },
    quiz: [
      {
        question: 'What happens if you add @EnableWebMvc to a Spring Boot application?',
        options: ['Nothing changes, because Spring Boot already enables MVC with the same settings', 'The application switches to the reactive WebFlux stack', 'Spring Boot\'s MVC auto-configuration backs off', 'Actuator endpoints become available automatically'],
        answer: 2,
        explanation: 'You then configure Spring MVC yourself: converters, static resources and other Boot defaults are no longer applied. Use WebMvcConfigurer beans to customise MVC without switching off Boot\'s defaults.',
      },
      {
        question: 'Which Spring Boot generation introduced the jakarta.* packages and a Java 17 baseline?',
        options: ['Spring Boot 2', 'Spring Boot 4', 'Spring Boot 1.5', 'Spring Boot 3'],
        answer: 3,
        explanation: 'Boot 4 keeps Java 17 and moves to Spring Framework 7 and Jackson 3.',
      },
      {
        question: 'Are REST APIs built with @RestController part of Spring MVC?',
        options: ['Yes, Spring MVC serves both views and REST APIs', 'No, @RestController belongs to Spring Boot and is not part of Spring MVC', 'Only when the WebFlux starter is added to the project', 'Only in Spring Framework 7 and later versions'],
        answer: 0,
        explanation: 'DispatcherServlet routes requests to @RestController methods as well.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between Spring, Spring MVC and Spring Boot?',
        answer: `Spring Framework provides the IoC container, AOP, transactions and data-access support. Spring MVC is its servlet-based web module, built around DispatcherServlet. Spring Boot is an opinionated layer on top that picks compatible dependency versions through starters, configures beans automatically, embeds a server so the application runs with <code>java -jar</code>, and adds production features such as Actuator.`,
      },
      {
        question: 'What does a request pass through in a typical Spring Boot REST application?',
        answer: `The embedded Tomcat accepts the connection and hands the request through the servlet filter chain (security, logging) to DispatcherServlet, which finds the matching controller method, converts the JSON body, and calls it. The controller delegates to a service with the business logic, which uses a repository to reach the database; the return value is serialised to JSON by Jackson.`,
      },
    ],
  },

  'project-setup': {
    exercise: {
      runnable: false,
      prompt: `A generated project has <code>com.webnest.shop.ShopApplication</code>. A teammate added <code>com.webnest.api.ProductController</code> and every request to it returns 404. Fix the problem in two different ways and say which you prefer.

Expected result: <code>GET /products</code> reaches the controller.`,
      starterCode: `package com.webnest.shop;

@SpringBootApplication
public class ShopApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
}

// The controller lives in com.webnest.api (a sibling package)`,
      hints: [
        '@SpringBootApplication scans its own package and sub-packages only.',
        'Either move the class, or tell the annotation which packages to scan.',
      ],
      solution: `// Option 1 (preferred): move the controller under the application package
package com.webnest.shop.api;     // was com.webnest.api

// Option 2: widen the scan
@SpringBootApplication(scanBasePackages = "com.webnest")
public class ShopApplication { ... }

// Option 1 keeps the convention (application class at the root of the package tree);
// option 2 also widens entity and repository discovery questions you then have to manage.`,
    },
    quiz: [
      {
        question: '@SpringBootApplication combines which three annotations?',
        options: ['@Component, @Service and @Repository applied to the main class', '@SpringBootConfiguration, @EnableAutoConfiguration, @ComponentScan', '@Configuration, @EnableWebMvc and @Bean on the main method', '@RestController, @Service and @Entity for the main package'],
        answer: 1,
        explanation: '@SpringBootConfiguration is a specialised @Configuration.',
      },
      {
        question: 'What does SpringApplication.run() do?',
        options: ['Compiles the source code and packages it into a jar', 'Downloads missing dependencies from Maven Central before starting', 'Creates the context, applies auto-configuration, starts the server', 'Runs every test class found on the class path'],
        answer: 2,
        explanation: 'It is the single entry point that bootstraps the application.',
      },
      {
        question: 'You declare your own DataSource bean although Boot would create one. What usually happens?',
        options: ['Startup fails with a duplicate-bean error', 'Both DataSources are created and used in turn', 'Boot keeps its own DataSource and ignores yours', 'Boot\'s DataSource backs off and yours is used'],
        answer: 3,
        explanation: 'Most auto-configurations use @ConditionalOnMissingBean.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does the main application class belong in the root package?',
        answer: `Component scanning, entity scanning and repository scanning all start from the package of the @SpringBootApplication class. In the root package they cover every sub-package; in a nested package, sibling packages are silently skipped and their beans, entities or repositories are missing.`,
      },
      {
        question: 'How can a Spring Boot application run code when it starts?',
        answer: `Implement <code>CommandLineRunner</code> or <code>ApplicationRunner</code> in a bean, or listen for <code>ApplicationReadyEvent</code>. Runners run after the context is refreshed; ApplicationReadyEvent fires when the application is ready to serve requests. Avoid doing slow work in constructors or @PostConstruct, which delays startup.`,
      },
    ],
  },

  'what-is-new-in-spring-boot-4': {
    exercise: {
      runnable: false,
      prompt: `Update this Spring Boot 3 test and dependency list to Spring Boot 4: rename the starters that changed and replace the removed test annotation.

Expected result: <code>spring-boot-starter-webmvc</code>, <code>spring-boot-starter-aspectj</code>, a webmvc test starter, and <code>@MockitoBean</code>.`,
      starterCode: `<!-- Spring Boot 3 -->
<artifactId>spring-boot-starter-web</artifactId>
<artifactId>spring-boot-starter-aop</artifactId>
<artifactId>spring-boot-starter-test</artifactId>

// test
@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @MockBean ProductService service;
}`,
      hints: [
        'Boot 4 names the servlet web starter after Spring MVC and the AOP starter after AspectJ.',
        'Test slices have their own starters (for example <code>spring-boot-starter-webmvc-test</code>); mocks use <code>@MockitoBean</code>.',
      ],
      solution: `<!-- Spring Boot 4 -->
<artifactId>spring-boot-starter-webmvc</artifactId>
<artifactId>spring-boot-starter-aspectj</artifactId>
<artifactId>spring-boot-starter-webmvc-test</artifactId>   <!-- scope test -->

// test
@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @MockitoBean ProductService service;   // org.springframework.test.context.bean.override.mockito
}`,
    },
    quiz: [
      {
        question: 'Which Jackson major version does Spring Boot 4 configure?',
        options: ['Jackson 3 (tools.jackson)', 'Jackson 2 (com.fasterxml)', 'Gson', 'No JSON library'],
        answer: 0,
        explanation: 'Boot 4 auto-configures a JsonMapper from the tools.jackson packages.',
      },
      {
        question: 'What is the recommended path to upgrade an old Spring Boot 2.7 application to 4?',
        options: ['Change the version number to 4.0 and fix compiler errors as they appear', 'Upgrade to 3.5.x first, fix deprecations, then move to 4', 'Rewrite the application from scratch on a new Spring Boot 4 project', 'Switch to the classic starters and keep them permanently'],
        answer: 1,
        explanation: 'Each step stays small, and the migration guide plus OpenRewrite recipes automate much of the change. Deprecations in 3.5 point at exactly what 4.0 removes.',
      },
      {
        question: 'Which embedded server is no longer supported in Spring Boot 4?',
        options: ['Tomcat', 'Jetty', 'Undertow', 'Reactor Netty (WebFlux)'],
        answer: 2,
        explanation: 'Undertow does not support Servlet 6.1, which Boot 4 requires.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Name the most important changes in Spring Boot 4.',
        answer: `It is built on Spring Framework 7 and Jakarta EE 11 with Java 17 as the minimum. The code base is modularised, so starters are smaller and named per technology (webmvc, aspectj) with matching test starters. It moves to Jackson 3, adds API versioning, HTTP service client support, core retry and concurrency annotations, JSpecify null-safety, RestTestClient and an OpenTelemetry starter; 4.1 adds features such as gRPC support.`,
      },
      {
        question: 'What are the spring-boot-starter-classic starters for?',
        answer: `They restore a Spring Boot 3-like class path with the broad set of auto-configurations, so a large application can upgrade to Boot 4 first and then move to the focused starters step by step. They are a migration bridge, not a long-term setup.`,
      },
    ],
  },

  'dependency-management-and-the-starter-parent': {
    exercise: {
      runnable: false,
      prompt: `A project must use the company parent POM, so it cannot use <code>spring-boot-starter-parent</code>. Configure Spring Boot 4.1.1 dependency management with the BOM, override the managed Jackson version through its property instead of a single artifact, and keep the jar executable.

Expected result: the BOM imported in <code>dependencyManagement</code>, starters without versions, and the repackage goal configured.`,
      starterCode: `<parent>
    <groupId>com.webnest</groupId>
    <artifactId>company-parent</artifactId>
    <version>3.0.0</version>
</parent>

<!-- TODO: dependencyManagement with the Spring Boot BOM -->
<!-- TODO: spring-boot-maven-plugin with the repackage goal -->`,
      hints: [
        'Import <code>org.springframework.boot:spring-boot-dependencies</code> with <code>&lt;type&gt;pom&lt;/type&gt;</code> and <code>&lt;scope&gt;import&lt;/scope&gt;</code>.',
        'Without the starter parent the plugin\'s repackage execution must be declared explicitly.',
      ],
      solution: `<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-dependencies</artifactId>
            <version>4.1.1</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc</artifactId>   <!-- no version -->
    </dependency>
</dependencies>

<build>
    <plugins>
        <plugin>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-maven-plugin</artifactId>
            <version>4.1.1</version>
            <executions>
                <execution><goals><goal>repackage</goal></goals></execution>
            </executions>
        </plugin>
    </plugins>
</build>

<!-- To override a managed library family with the BOM import, put its BOM (for example the
     Jackson BOM) in dependencyManagement before the Spring Boot BOM; the version property
     shortcut (jackson-bom.version) works only with the starter parent. -->`,
    },
    quiz: [
      {
        question: 'Why should Spring-managed dependencies be declared without a version?',
        options: ['Maven refuses to build when a version is given', 'Dependencies without versions download faster', 'Starters forbid version tags on their transitive libraries', 'Spring Boot supplies tested versions that upgrade together'],
        answer: 3,
        explanation: 'Explicit versions drift out of sync on the next Boot upgrade.',
      },
      {
        question: 'Two imported BOMs manage the same library with different versions. Which wins?',
        options: ['The one declared first in dependencyManagement', 'Whichever BOM manages the newer version', 'The BOM declared last overrides the earlier ones', 'Maven stops the build with a conflict error'],
        answer: 0,
        explanation: 'Order matters; check with mvn dependency:tree.',
      },
      {
        question: 'Which command shows where a dependency version comes from in Maven?',
        options: ['mvn clean verify', 'mvn dependency:tree', 'mvn help:effective-settings', 'mvn versions:display-plugin-updates'],
        answer: 1,
        explanation: 'Gradle offers the dependencyInsight task for the same purpose.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does spring-boot-starter-parent provide?',
        answer: `Dependency management through the spring-boot-dependencies BOM, sensible plugin configuration (compiler release, resources filtering, the Spring Boot plugin with repackage), UTF-8 encoding and version properties that can be overridden, such as <code>jackson-bom.version</code>. Projects with their own parent import the BOM and configure the plugin themselves.`,
      },
      {
        question: 'How do you override the version of a library that Spring Boot manages?',
        answer: `With the starter parent, set the corresponding version property, for example <code>&lt;jackson-bom.version&gt;</code>, which updates the whole family consistently. Overriding one artifact's version directly can mix versions within a family. Remove such overrides when upgrading Boot, because Boot's newer versions are usually what you want.`,
      },
    ],
  },

  starters: {
    exercise: {
      runnable: false,
      prompt: `List the starters for a Spring Boot 4 REST API that stores data in PostgreSQL with JPA, validates request bodies, exposes health checks and has web-layer and JPA slice tests.

Expected result: six main starters (or five plus the driver) and the matching test starters, all without versions.`,
      starterCode: `<!-- TODO: main dependencies -->

<!-- TODO: test dependencies -->`,
      hints: [
        'The servlet web starter in Boot 4 is <code>spring-boot-starter-webmvc</code>; the database driver is a separate runtime dependency.',
        'Test slices need their own starters, such as <code>spring-boot-starter-webmvc-test</code> and <code>spring-boot-starter-data-jpa-test</code>.',
      ],
      solution: `<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-validation</artifactId></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-actuator</artifactId></dependency>
<dependency><groupId>org.postgresql</groupId><artifactId>postgresql</artifactId><scope>runtime</scope></dependency>

<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-webmvc-test</artifactId><scope>test</scope></dependency>
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa-test</artifactId><scope>test</scope></dependency>`,
    },
    quiz: [
      {
        question: 'You add spring-boot-starter-security "for later". What happens to your existing endpoints?',
        options: ['Nothing changes until you write a SecurityFilterChain', 'They are switched to HTTPS-only with a generated certificate', 'They now require authentication (401 without credentials)', 'They are removed from the request mappings until secured'],
        answer: 2,
        explanation: 'Security auto-configuration activates as soon as the starter is on the class path.',
      },
      {
        question: 'Why does adding a starter change how the application behaves?',
        options: ['Starters contain ready-made controllers and services', 'They rewrite application.properties with their own defaults', 'They restart the JVM with additional agents attached', 'Their libraries activate matching auto-configurations'],
        answer: 3,
        explanation: 'Auto-configuration conditions check what is on the class path.',
      },
      {
        question: 'Which starter should a Boot 4 project use for a servlet REST API?',
        options: ['spring-boot-starter-webmvc', 'spring-boot-starter-web', 'spring-boot-starter-webflux', 'spring-boot-starter-tomcat only'],
        answer: 0,
        explanation: 'spring-boot-starter-web still works in Boot 4 but is deprecated.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is a Spring Boot starter?',
        answer: `A dependency descriptor that brings in a tested, compatible set of libraries for one concern, such as web, JPA or security, with versions managed by Spring Boot. Its presence on the class path also triggers the matching auto-configuration, so adding <code>spring-boot-starter-data-jpa</code> gives you Hibernate, a DataSource, a transaction manager and repositories.`,
      },
      {
        question: 'How do you find out what a starter actually brings in?',
        answer: `Run <code>mvn dependency:tree</code> (or Gradle's <code>dependencies</code> task) to see the resolved libraries and versions, and start the application with <code>--debug</code> to see which auto-configurations matched because of them.`,
      },
    ],
  },

  'spring-boot-annotations-reference': {
    exercise: {
      runnable: false,
      prompt: `For each requirement, name the annotation and where it goes: (1) bind all <code>shop.*</code> properties to a record, (2) register a third-party <code>Clock</code> object as a bean, (3) cache the result of <code>findProduct(id)</code>, (4) turn every <code>ProductNotFoundException</code> into a 404 in all controllers, (5) replace <code>PaymentGateway</code> with a mock in a Boot 4 test.

Expected result: five correct annotations with their placement.`,
      starterCode: `1. TODO
2. TODO
3. TODO
4. TODO
5. TODO`,
      hints: [
        'Third-party classes cannot be annotated, so they are registered with a method in a configuration class.',
        'Caching needs an enabling annotation once and a caching annotation on the method.',
      ],
      solution: `1. @ConfigurationProperties(prefix = "shop") on the record, registered with
   @ConfigurationPropertiesScan (or @EnableConfigurationProperties) on a configuration class.
2. @Bean on a method returning Clock, inside a @Configuration class.
3. @EnableCaching once on a configuration class, @Cacheable("products") on the public findProduct method.
4. A @RestControllerAdvice class with an @ExceptionHandler(ProductNotFoundException.class) method
   annotated @ResponseStatus(HttpStatus.NOT_FOUND) (or returning a 404 ResponseEntity/ProblemDetail).
5. @MockitoBean on a PaymentGateway field in the test class.`,
    },
    quiz: [
      {
        question: 'Why does @Transactional on a private method have no effect?',
        options: ['Private methods are not allowed to open database connections', 'Spring applies it through a proxy that cannot see private calls', 'The annotation needs an XML declaration to work on private methods', 'It only works on methods declared in an interface'],
        answer: 1,
        explanation: 'The same applies to @Cacheable and @Async.',
      },
      {
        question: 'Which annotation is preferred for injecting dependencies?',
        options: ['@Autowired on private fields', '@Inject on setter methods for each dependency', 'Constructor injection (no annotation needed)', '@Resource on fields, matched by bean name'],
        answer: 2,
        explanation: 'It keeps fields final and classes testable without Spring.',
      },
      {
        question: 'Which test annotation loads only the JPA layer with an embedded database?',
        options: ['@SpringBootTest', '@WebMvcTest', '@JsonTest', '@DataJpaTest'],
        answer: 3,
        explanation: 'Slice tests start only the beans for one layer.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between @Component, @Service, @Repository and @Controller?',
        answer: `All four register a bean through component scanning. @Service and @Controller mainly document the layer; @RestController additionally adds @ResponseBody; @Repository also enables translation of persistence exceptions into Spring's DataAccessException hierarchy. Using the right one makes the role of a class clear and lets aspects target layers.`,
      },
      {
        question: 'Which annotations work through proxies, and what does that imply?',
        answer: `@Transactional, @Cacheable, @Async, @Retryable, @PreAuthorize and @Validated method validation are applied by a proxy around the bean. They only take effect on calls that come through the proxy: public methods called from other beans. A method calling another method of the same object bypasses them.`,
      },
    ],
  },

  'auto-configuration': {
    exercise: {
      runnable: false,
      prompt: `Make every JSON response of a Spring Boot 4 application omit <code>null</code> fields and write dates as ISO strings, without replacing the auto-configured <code>JsonMapper</code>. Then show how you would confirm which Jackson auto-configuration is active.

Expected result: one property (or a customizer) and the debug command.`,
      starterCode: `# TODO: application.properties

// or TODO: a customizer bean

# TODO: how to see the auto-configuration report`,
      hints: [
        'Properties under <code>spring.jackson.*</code> configure the auto-configured mapper.',
        'A customizer bean adjusts Boot\'s mapper without replacing it; <code>--debug</code> prints the condition evaluation report.',
      ],
      solution: `# application.properties
spring.jackson.default-property-inclusion=non_null
# Jackson 3 writes java.time values as ISO-8601 strings by default.

// Equivalent customizer (keeps every other Boot default):
@Bean
JsonMapperBuilderCustomizer omitNulls() {
    return builder -> builder.changeDefaultPropertyInclusion(
            incl -> incl.withValueInclusion(JsonInclude.Include.NON_NULL));
}

# Confirm what auto-configured and why:
java -jar app.jar --debug        # CONDITIONS EVALUATION REPORT: Positive / Negative matches`,
    },
    quiz: [
      {
        question: 'What does @ConditionalOnMissingBean do on an auto-configured bean?',
        options: ['Creates the bean only if you have not defined one', 'Creates a second copy of the bean next to yours', 'Fails startup when another bean of that type exists', 'Makes the bean lazy so it starts on first use'],
        answer: 0,
        explanation: 'That is why defining your own bean overrides the default.',
      },
      {
        question: 'Why is a customizer usually better than replacing an auto-configured bean?',
        options: ['Customizers run faster than bean definitions at startup', 'Replacing the bean drops Boot\'s other defaults and properties', 'Spring Boot refuses to start when an auto-configured bean is replaced', 'Replacing auto-configured beans is not allowed in Boot 4'],
        answer: 1,
        explanation: 'Prefer properties, then customizers, and replace only for full control.',
      },
      {
        question: 'You copy a Boot 3 ObjectMapper @Bean into a Boot 4 app and see no effect. Why?',
        options: ['Jackson is disabled until spring.jackson.enabled=true is set', 'The bean method must be static to override Boot\'s mapper', 'Boot 4 uses Jackson 3\'s JsonMapper, so the ObjectMapper is ignored', 'The bean must be named objectMapper to replace the default'],
        answer: 2,
        explanation: 'Jackson 3 lives in the tools.jackson packages; a com.fasterxml ObjectMapper bean does not replace Boot\'s JsonMapper. Configure Jackson 3 through spring.jackson.* or a JsonMapperBuilderCustomizer.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does Spring Boot auto-configuration work?',
        answer: `@EnableAutoConfiguration loads the auto-configuration classes listed in <code>META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports</code> of the jars on the class path. Each is guarded by conditions such as @ConditionalOnClass, @ConditionalOnProperty and @ConditionalOnMissingBean, so it only contributes beans when its library is present and the application has not defined its own.`,
      },
      {
        question: 'How do you disable a specific auto-configuration?',
        answer: `Exclude it with <code>@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)</code> or the property <code>spring.autoconfigure.exclude</code>. Often it is better to remove the starter that brings the library in, or to define your own bean so the auto-configuration backs off.`,
      },
    ],
  },

  'configuration-properties': {
    exercise: {
      runnable: false,
      prompt: `Bind these settings to an immutable, validated record: <code>app.mail.host</code> (required), <code>app.mail.port</code> (1-65535, default 587), <code>app.mail.timeout</code> (a Duration, default 10 seconds) and <code>app.mail.recipients</code> (a list).

Expected result: a missing host stops startup with a clear binding error; <code>app.mail.timeout=30s</code> becomes <code>Duration.ofSeconds(30)</code>.`,
      starterCode: `# application.yml
app:
  mail:
    host: smtp.webnest.in
    timeout: 30s
    recipients: [ops@webnest.in, dev@webnest.in]

// TODO: record MailProperties with validation and defaults
// TODO: register it`,
      hints: [
        'Annotate the record with <code>@ConfigurationProperties("app.mail")</code> and <code>@Validated</code>; use <code>@DefaultValue</code> on components.',
        'Register records with <code>@ConfigurationPropertiesScan</code> on the application class.',
      ],
      solution: `@ConfigurationProperties("app.mail")
@Validated
public record MailProperties(
        @NotBlank String host,
        @DefaultValue("587") @Min(1) @Max(65535) int port,
        @DefaultValue("10s") Duration timeout,
        List<String> recipients) {
}

@SpringBootApplication
@ConfigurationPropertiesScan
public class ShopApplication { ... }

// app.mail.timeout=30s -> Duration.ofSeconds(30); APP_MAIL_PORT=2525 in the environment overrides the port.`,
    },
    quiz: [
      {
        question: 'Both application.properties and application.yml set the same key in the same location. Which wins?',
        options: ['application.yml', 'Neither; startup fails', 'The one changed last', 'application.properties'],
        answer: 3,
        explanation: 'Avoid defining the same keys in both.',
      },
      {
        question: 'Which environment variable sets app.mail.port?',
        options: ['APP_MAIL_PORT', 'app.mail.port', 'AppMailPort', 'APP-MAIL-PORT'],
        answer: 0,
        explanation: 'Relaxed binding maps upper-case, underscore-separated names to property keys.',
      },
      {
        question: 'Why add spring-boot-configuration-processor?',
        options: ['It validates property values while the application runs', 'It generates metadata for IDE auto-completion and docs', 'It encrypts sensitive properties in application.yml at build time', 'Binding to @ConfigurationProperties fails without it'],
        answer: 1,
        explanation: 'Binding works without it, but users get no IDE help.',
      },
    ],
    interviewQuestions: [
      {
        question: '@Value or @ConfigurationProperties?',
        answer: `@Value suits a single value used in one place. @ConfigurationProperties binds a whole group of related settings into one typed object, supports nested objects, lists, Durations and data sizes, can be validated at startup and is documented through metadata. For anything beyond one or two values it is the better choice.`,
      },
      {
        question: 'How do you make bad configuration fail early?',
        answer: `Annotate the properties class with <code>@Validated</code> and constraints such as @NotBlank, @Min and @Pattern. Binding then fails at startup with a message naming the property and the rule, instead of the application starting and breaking later when the value is first used.`,
      },
    ],
  },

  'application-properties-and-common-settings': {
    exercise: {
      runnable: false,
      prompt: `The same jar must run locally on port 8080 with an H2 database and in production on port 9090 with a PostgreSQL URL and password that must never be committed. Write the properties file and the production launch command.

Expected result: secrets come from the environment, and nothing environment-specific is rebuilt into the jar.`,
      starterCode: `# application.properties (committed)
# TODO

# production launch
# TODO`,
      hints: [
        'Use placeholders with defaults: <code>\${DB_URL:jdbc:h2:mem:shop}</code>.',
        'Environment variables and command-line arguments override the packaged file.',
      ],
      solution: `# application.properties (committed)
spring.application.name=shop
server.port=\${PORT:8080}
spring.datasource.url=\${DB_URL:jdbc:h2:mem:shop}
spring.datasource.username=\${DB_USER:sa}
spring.datasource.password=\${DB_PASSWORD:}

# production launch
export DB_URL=jdbc:postgresql://db.internal:5432/shop
export DB_USER=shop
export DB_PASSWORD=...        # from the secrets manager, never from the repository
java -jar shop.jar --server.port=9090`,
    },
    quiz: [
      {
        question: 'Which source has the highest precedence among these?',
        options: ['application.properties inside the jar', 'An environment variable', 'A command-line argument', 'application.yml outside the jar'],
        answer: 2,
        explanation: 'Command-line arguments override environment variables, which override files.',
      },
      {
        question: 'Why does a YAML file with tab indentation fail to load?',
        options: ['YAML forbids comments', 'Tabs are only allowed in properties files', 'Spring does not support YAML', 'YAML requires spaces for indentation'],
        answer: 3,
        explanation: 'Use two spaces per level.',
      },
      {
        question: 'Why must /actuator/env not be public?',
        options: ['It reveals configuration values, including secrets', 'Calling it slows the application down for every user', 'It restarts the application with the posted values', 'It was removed in Spring Boot 4 and returns errors'],
        answer: 0,
        explanation: 'Expose only health (and info) publicly; secure the rest.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe Spring Boot\'s externalized configuration order.',
        answer: `From highest to lowest the main sources are: command-line arguments, Java system properties, OS environment variables, profile-specific files outside the jar, application files outside the jar, profile-specific files inside the jar, and application files inside the jar. Higher sources override lower ones key by key, which lets one artifact run in every environment.`,
      },
      {
        question: 'How should secrets be supplied to a Spring Boot application?',
        answer: `Through environment variables, mounted files (configtree), or a secrets manager integration such as Vault or a cloud provider's secret store, referenced from properties with placeholders. Secrets never go into committed property files, and endpoints that can reveal configuration are not exposed publicly.`,
      },
    ],
  },

  profiles: {
    exercise: {
      runnable: false,
      prompt: `Provide a fake <code>PaymentGateway</code> for every environment except production, and the real one only in <code>prod</code>. Add a profile group <code>local</code> that activates <code>dev</code> and <code>seed-data</code> together.

Expected result: with <code>local</code>, <code>dev</code>, <code>staging</code> or no profile the fake is used; with <code>prod</code> the real one is; there is always exactly one gateway.`,
      starterCode: `interface PaymentGateway { String pay(BigDecimal amount); }

// TODO: fake implementation
// TODO: real implementation
# TODO: profile group in application.properties`,
      hints: [
        '<code>@Profile("!prod")</code> covers every profile that is not prod, including new ones added later.',
        'Groups are defined with <code>spring.profiles.group.local=dev,seed-data</code>.',
      ],
      solution: `interface PaymentGateway { String pay(BigDecimal amount); }

@Component
@Profile("!prod")
class FakePaymentGateway implements PaymentGateway {
    public String pay(BigDecimal amount) { return "fake-ok:" + amount; }
}

@Component
@Profile("prod")
class RazorpayPaymentGateway implements PaymentGateway {
    public String pay(BigDecimal amount) { /* real API call */ return "razorpay:" + amount; }
}

# application.properties
spring.profiles.group.local=dev,seed-data`,
    },
    quiz: [
      {
        question: 'Why is @Profile("!prod") safer than @Profile("dev") for a fake implementation?',
        options: ['Negated profile expressions are evaluated faster at startup', 'New profiles such as staging still get a gateway', '"dev" is a reserved profile name used by DevTools', 'Both expressions behave the same in every environment'],
        answer: 1,
        explanation: 'With @Profile("dev"), a new profile such as staging would have no gateway at all and fail at startup. With @Profile("dev"), any profile other than dev and prod leaves no bean at all.',
      },
      {
        question: 'spring.profiles.active=dev,prod and both files set app.mode. Which value wins?',
        options: ['dev, because it is listed first', 'Neither: conflicting values stop startup with an error', 'prod, the last active profile', 'The value in the base application.properties'],
        answer: 2,
        explanation: 'Later profiles override earlier ones for conflicting keys.',
      },
      {
        question: 'Where should settings shared by all environments go?',
        options: ['Repeated in every profile file so each file is complete', 'In code, as constants, so they cannot be changed', 'In environment variables only, never in files', 'In application.properties; profile files hold differences'],
        answer: 3,
        explanation: 'Duplicated settings drift apart.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do Spring profiles work with configuration files?',
        answer: `Properties from <code>application-{profile}.properties</code> (or .yml) are loaded in addition to the base file when that profile is active and override its keys. Profiles are activated with <code>spring.profiles.active</code> through any configuration source, and groups activate several at once.`,
      },
      {
        question: 'When should you not use a profile?',
        answer: `For values that simply differ per deployment, such as URLs, ports and credentials: those belong in environment variables or external configuration, so a new environment does not need a new profile file. Profiles are for genuinely different behaviour or beans, such as fakes in development.`,
      },
    ],
  },

  'spring-boot-devtools': {
    exercise: {
      runnable: false,
      prompt: `Add DevTools to a Maven project so it is used only during development and never ends up in other modules or the production jar, and configure it so changes to files under <code>src/main/resources/static</code> reload the browser but do not restart the application.

Expected result: the dependency declaration and the one property needed (static resources are excluded from restarts by default).`,
      starterCode: `<!-- TODO: DevTools dependency -->

# TODO: application.properties`,
      hints: [
        'Mark the dependency <code>optional</code> (Maven) so it is not passed on to modules that depend on this one.',
        'Static and template folders already trigger LiveReload, not a restart; LiveReload itself is on by default.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <scope>runtime</scope>
    <optional>true</optional>
</dependency>

# application.properties
spring.devtools.livereload.enabled=true
# static/** and templates/** are in spring.devtools.restart.exclude by default:
# edits there reload the browser without restarting the application.
# DevTools disables itself when the app runs from a packaged jar.`,
    },
    quiz: [
      {
        question: 'Why is a DevTools restart faster than a cold start?',
        options: ['It reloads only your changing classes in a second class loader', 'It skips compilation and interprets the source files directly', 'It caches HTTP responses between restarts', 'It disables auto-configuration while developing'],
        answer: 0,
        explanation: 'Library classes stay loaded in the base class loader.',
      },
      {
        question: 'DevTools does not restart in IntelliJ after you edit a class. What is usually missing?',
        options: ['A newer JDK version that supports class reloading', 'Automatic build (build project on save)', 'The LiveReload browser plugin for your browser', 'The Actuator starter, which DevTools uses to restart'],
        answer: 1,
        explanation: 'DevTools watches compiled classes, not source files.',
      },
      {
        question: 'Does DevTools slow down a production jar?',
        options: ['Yes, every request is checked for changed classes', 'Only on Linux, where file watching is slower', 'No; it is disabled when running a packaged jar', 'Only inside Docker containers with mounted volumes'],
        answer: 2,
        explanation: 'DevTools switches itself off for a fully packaged application, and the Spring Boot build plugin excludes it from the jar by default. It is a development-only tool.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does Spring Boot DevTools provide?',
        answer: `Automatic restarts when compiled classes change, LiveReload for static files and templates, development-friendly defaults such as disabled template caching, and support for remote restarts. It is meant only for development and switches itself off in packaged applications.`,
      },
      {
        question: 'Why can in-memory data disappear while developing with DevTools?',
        answer: `Each restart creates a new application context. An in-memory H2 database or a local cache is recreated empty unless it is configured to persist (for example a file-based H2 database) or the data is seeded again at startup. The code is not broken; the restart discarded the state.`,
      },
    ],
  },

  'application-startup-runners-and-lifecycle-events': {
    exercise: {
      runnable: false,
      prompt: `At startup the application must (1) check that the <code>STORAGE_DIR</code> folder exists and stop with a clear error if it does not, before anything else, and (2) import seed data after the application is fully ready, without delaying health checks.

Expected result: a missing folder makes startup fail with your message; the import starts only after the app is ready.`,
      starterCode: `// TODO: runner that validates STORAGE_DIR and runs first
// TODO: listener that imports seed data when the application is ready`,
      hints: [
        'Use <code>ApplicationRunner</code> with <code>@Order(1)</code>; throwing an exception fails startup.',
        'Listen for <code>ApplicationReadyEvent</code> and run the slow import asynchronously if it should not block.',
      ],
      solution: `@Component
@Order(1)
class StorageCheck implements ApplicationRunner {
    @Override
    public void run(ApplicationArguments args) {
        String dir = System.getenv("STORAGE_DIR");
        if (dir == null || !Files.isDirectory(Path.of(dir))) {
            throw new IllegalStateException("STORAGE_DIR is missing or not a directory: " + dir);
        }
    }
}

@Component
class SeedImporter {
    @Async                                   // requires @EnableAsync
    @EventListener(ApplicationReadyEvent.class)
    public void importSeedData() {
        // slow import runs after startup, on a task executor thread
    }
}`,
    },
    quiz: [
      {
        question: 'When do CommandLineRunner and ApplicationRunner beans run?',
        options: ['Before the ApplicationContext is created', 'On every incoming HTTP request', 'At shutdown, after the context is closed', 'Once, after the context has started'],
        answer: 3,
        explanation: 'Order several runners with @Order.',
      },
      {
        question: 'A runner throws an exception. What happens?',
        options: ['Startup fails and the application exits', 'The exception is logged and startup continues', 'Spring retries the runner three times before giving up', 'The runner is skipped on the next start'],
        answer: 0,
        explanation: 'Use this to fail fast on bad configuration instead of swallowing the error.',
      },
      {
        question: 'What does spring.lifecycle.timeout-per-shutdown-phase control?',
        options: ['The maximum time the application may take to start', 'How long shutdown waits for active work per phase', 'The timeout of incoming HTTP requests', 'The timeout of database connections from the pool'],
        answer: 1,
        explanation: 'Keep it shorter than the container\'s termination grace period.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Which lifecycle events does a Spring Boot application publish?',
        answer: `Roughly in order: ApplicationStartingEvent, ApplicationEnvironmentPreparedEvent, ApplicationContextInitializedEvent, ApplicationPreparedEvent, then the context's ContextRefreshedEvent, ApplicationStartedEvent, the runners, ApplicationReadyEvent (ready to serve), or ApplicationFailedEvent on failure. Early events fire before beans exist, so their listeners must be registered on SpringApplication, not as @Component beans.`,
      },
      {
        question: 'How does graceful shutdown work in Spring Boot?',
        answer: `On SIGTERM the embedded server stops accepting new requests and lets in-flight requests finish, up to <code>spring.lifecycle.timeout-per-shutdown-phase</code>; then SmartLifecycle beans are stopped in phase order and the context closes, running destroy callbacks. Graceful shutdown is enabled by default since Spring Boot 3.4.`,
      },
    ],
  },

  'multi-module-projects': {
    exercise: {
      runnable: false,
      prompt: `Split a shop application into <code>shop-domain</code> (entities), <code>shop-service</code> (business logic), <code>shop-web</code> (controllers) and <code>shop-app</code> (the runnable application). Write the parent's <code>modules</code> list, say which module gets the Spring Boot Maven plugin, and draw the dependency direction.

Expected result: only <code>shop-app</code> is repackaged; dependencies point inward with no cycles.`,
      starterCode: `<!-- parent pom.xml -->
<packaging>pom</packaging>
<modules>
    <!-- TODO -->
</modules>

Dependency direction: TODO
Spring Boot plugin in: TODO`,
      hints: [
        'Library modules are plain jars that other modules use; the repackage goal would make their classes unusable.',
        'Keep one root package (for example com.webnest.shop) across modules so scanning works without extra configuration.',
      ],
      solution: `<packaging>pom</packaging>
<modules>
    <module>shop-domain</module>
    <module>shop-service</module>
    <module>shop-web</module>
    <module>shop-app</module>
</modules>

Dependency direction: shop-app -> shop-web -> shop-service -> shop-domain   (never backwards)
Spring Boot plugin in: shop-app only (the other three are ordinary jars)
Packages: com.webnest.shop.domain, .service, .web, and ShopApplication in com.webnest.shop
Build one module and what it needs: mvn -pl shop-app -am package`,
    },
    quiz: [
      {
        question: 'Why must library modules not use spring-boot-maven-plugin\'s repackage goal?',
        options: ['Repackaging makes the build noticeably slower', 'It deletes the test classes of the module', 'Repackaging moves classes under BOOT-INF', 'It only works for modules packaged as WARs'],
        answer: 2,
        explanation: 'Classes under BOOT-INF/classes cannot be used as a normal dependency by other modules. Only the application module produces the executable jar.',
      },
      {
        question: 'Entities in another module are not found at startup. What is the usual cause?',
        options: ['Lombok is missing from the entity module', 'There are too many modules for scanning to finish', 'The modules are compiled with different Java versions', 'The modules use different root packages'],
        answer: 3,
        explanation: 'Use a shared root package or @EntityScan and @EnableJpaRepositories.',
      },
      {
        question: 'Which Maven command builds shop-app and the modules it depends on?',
        options: ['mvn -pl shop-app -am package', 'mvn package -DskipTests in the shop-app folder', 'mvn shop-app:package', 'mvn -all package'],
        answer: 0,
        explanation: '-am (also-make) builds the required upstream modules.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When is splitting a Spring Boot application into modules worth it?',
        answer: `When the code base is large enough that enforced boundaries help: modules prevent the web layer from reaching straight into persistence, allow parts to be reused or built independently, and make ownership clear. For a small application the extra build configuration costs more than it saves; packages inside one module are enough at first.`,
      },
      {
        question: 'Where does application configuration belong in a multi-module build?',
        answer: `In the application module that is run and packaged. Library modules should not ship an application.yml, because several modules' files would collide on the class path; they can provide defaults through @ConfigurationProperties or auto-configuration instead.`,
      },
    ],
  },

  'packaging-and-deployment-jar-war-and-external-tomcat': {
    exercise: {
      runnable: false,
      prompt: `Your operations team insists on deploying to an existing Tomcat 11. Convert a Spring Boot 4 project from an executable jar to a WAR that the external Tomcat can start, without bundling a second server.

Expected result: WAR packaging, the Tomcat starter in <code>provided</code> scope, and a <code>SpringBootServletInitializer</code>.`,
      starterCode: `<packaging>jar</packaging>   <!-- TODO -->

<!-- TODO: embedded Tomcat scope -->

@SpringBootApplication
public class ShopApplication {   // TODO: initializer for the external container
    public static void main(String[] args) { SpringApplication.run(ShopApplication.class, args); }
}`,
      hints: [
        'The external container needs an entry point: extend <code>SpringBootServletInitializer</code> and override <code>configure</code>.',
        'Spring Boot 4 needs a Servlet 6.1 container; Tomcat 9 or 10 will not work.',
      ],
      solution: `<packaging>war</packaging>

<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-tomcat</artifactId>
    <scope>provided</scope>          <!-- Tomcat 11 supplies the server -->
</dependency>

@SpringBootApplication
public class ShopApplication extends SpringBootServletInitializer {

    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
        return builder.sources(ShopApplication.class);
    }

    public static void main(String[] args) {          // still runnable with java -jar for development
        SpringApplication.run(ShopApplication.class, args);
    }
}`,
    },
    quiz: [
      {
        question: 'What is the default and recommended packaging for a Spring Boot application?',
        options: ['A WAR deployed to an application server', 'An executable jar with an embedded server', 'An EAR containing every module', 'A ZIP of compiled classes and libraries'],
        answer: 1,
        explanation: 'It runs anywhere a JDK is available and fits containers well.',
      },
      {
        question: 'A Spring Boot WAR is deployed but Spring never starts. What is missing?',
        options: ['A web.xml that registers the DispatcherServlet', 'A JDK instead of a JRE on the server', 'A SpringBootServletInitializer subclass', 'An index.html in src/main/webapp'],
        answer: 2,
        explanation: 'It is the entry point the servlet container calls.',
      },
      {
        question: 'Which Tomcat version can run a Spring Boot 4 WAR?',
        options: ['Tomcat 8.5', 'Tomcat 9', 'Tomcat 10.1', 'Tomcat 11'],
        answer: 3,
        explanation: 'Boot 4 requires Servlet 6.1.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Jar or WAR: how do you decide?',
        answer: `Prefer the executable jar: it carries its own server, is configured at runtime and maps directly to a container image. Choose a WAR only when the organisation requires deployment to a shared, externally managed servlet container; then the server version and configuration are outside the application's control.`,
      },
      {
        question: 'How can a Spring Boot jar start faster in production?',
        answer: `Extract it with <code>java -Djarmode=tools -jar app.jar extract</code> so classes load from a directory, enable a Class Data Sharing archive (or the JVM AOT cache on newer JDKs) created in a training run, and keep the dependency layers stable so container builds cache them. Native images with GraalVM are the more radical option.`,
      },
    ],
  },

  'creating-a-custom-starter': {
    exercise: {
      runnable: false,
      prompt: `Write the auto-configuration for an <code>AuditClient</code> library: create the client only when <code>acme.audit.enabled</code> is not set to false and the application has not defined its own <code>AuditClient</code>, configured from <code>acme.audit.url</code>. Register it so Spring Boot 4 picks it up.

Expected result: an application that defines its own <code>AuditClient</code> bean gets that one; otherwise yours.`,
      starterCode: `public class AuditClient {
    public AuditClient(String url) { ... }
}

// TODO: @ConfigurationProperties record for acme.audit
// TODO: @AutoConfiguration class with conditions
// TODO: the registration file path and content`,
      hints: [
        'Use <code>@ConditionalOnMissingBean</code> on the @Bean method and <code>@ConditionalOnProperty(prefix = "acme.audit", name = "enabled", matchIfMissing = true)</code>.',
        'Auto-configurations are listed in <code>META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports</code>; spring.factories is no longer read for them.',
      ],
      solution: `@ConfigurationProperties("acme.audit")
public record AuditProperties(boolean enabled, String url) {}

@AutoConfiguration
@EnableConfigurationProperties(AuditProperties.class)
@ConditionalOnProperty(prefix = "acme.audit", name = "enabled", havingValue = "true", matchIfMissing = true)
public class AuditAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    AuditClient auditClient(AuditProperties properties) {
        return new AuditClient(properties.url());
    }
}

# src/main/resources/META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
com.acme.audit.autoconfigure.AuditAutoConfiguration

<!-- artifacts: acme-audit-spring-boot-autoconfigure and acme-audit-spring-boot-starter
     (the spring-boot-starter-* prefix is reserved for official starters) -->`,
    },
    quiz: [
      {
        question: 'Where does Spring Boot 3+ look for auto-configuration class names?',
        options: ['META-INF/spring/...AutoConfiguration.imports', 'META-INF/spring.factories under the EnableAutoConfiguration key', 'application.properties of the starter module', 'module-info.java of the starter module'],
        answer: 0,
        explanation: 'The full file name is META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports; spring.factories is no longer used for auto-configuration. spring.factories is no longer read for auto-configuration.',
      },
      {
        question: 'Why must an auto-configuration class not be picked up by component scanning?',
        options: ['It would be loaded twice and fail with duplicate beans', 'Scanning bypasses auto-configuration ordering and conditions', 'Auto-configuration classes are not real classes', 'Component scanning is disabled inside starter jars'],
        answer: 1,
        explanation: 'Keep it in a package the application does not scan and register it only through the imports file.',
      },
      {
        question: 'How should a third-party starter be named?',
        options: ['spring-boot-starter-acme', 'starter-acme-boot', 'acme-spring-boot-starter', 'boot-acme'],
        answer: 2,
        explanation: 'The spring-boot-starter-* prefix is reserved for official Spring Boot starters.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What are the parts of a custom Spring Boot starter?',
        answer: `An autoconfigure module with @AutoConfiguration classes, conditions, @ConfigurationProperties and the AutoConfiguration.imports registration file; and a starter module, usually only a POM, that depends on the autoconfigure module and the library. The configuration processor generates property metadata for IDE completion.`,
      },
      {
        question: 'How do you test an auto-configuration?',
        answer: `With <code>ApplicationContextRunner</code>: configure it with your auto-configuration, run it with different properties and user configurations, and assert on the resulting context, for example that the bean exists, that it backs off when the user defines one, or that it is absent when the property disables it. It is fast because no full application starts.`,
      },
    ],
  },
}
