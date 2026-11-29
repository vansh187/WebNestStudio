// Hand-written practice for the Spring Boot course: microservices, advanced topics and projects (checked on Spring Boot 4.1.1, Spring Cloud 2025.1.2).
export const practiceSpringBoot8 = {
  'microservices-architecture-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `WebNest is a single application with catalogue, enrolment, payments, certificates and notifications. A team proposes splitting it into ten services. Decide which parts, if any, should become separate services now, and justify each decision with team, scaling, data and consistency arguments. Then describe how "a student pays for a course and is enrolled" works across your boundaries.

Expected result: a short architecture decision with service boundaries, data ownership and the communication style for each interaction.`,
      starterCode: `Modules: catalogue, enrolment, payments, certificates, notifications
Team: 6 developers, one deployment pipeline
Load: catalogue reads are 50x everything else

Decision:
TODO`,
      hints: [
        'Start from a modular monolith unless a part has a clear reason to be independent: separate team, very different scaling or a technology need.',
        'Each service owns its data; use events for side effects (certificates, notifications) and synchronous calls only where an immediate answer is required.',
      ],
      solution: `Decision: keep a modular monolith (Spring Modulith) and extract at most one service.

- catalogue: candidate for extraction later. It has 50x the read load and could scale
  separately, but caching plus read replicas solve that today. Keep as a module.
- payments: keep as a module behind an interface. It integrates with a payment provider,
  and splitting it would turn every enrolment into a distributed transaction.
- enrolment, certificates, notifications: modules that react to events.

Flow "pay and enrol" (inside one deployable, one database, separate schemas per module):
1. payments confirms the charge and publishes PaymentSucceeded (event publication registry).
2. enrolment listens (@ApplicationModuleListener), creates the enrolment, publishes StudentEnrolled.
3. certificates and notifications react to StudentEnrolled asynchronously.

Why not ten services: six developers and one pipeline cannot operate ten deployables,
shared data would couple them anyway, and a call chain across services would make
enrolment slow and fragile. Revisit when a team or scaling need appears; module
events can then be externalised to Kafka with little code change.`,
    },
    quiz: [
      {
        question: 'Why should each microservice own its database?',
        options: ['Separate databases cost less than one large shared database', 'Queries run faster when each service has its own database', 'Spring Cloud refuses to start when two services share one', 'A shared schema couples the services'],
        answer: 3,
        explanation: 'One team\'s change breaks the others, and they can no longer deploy independently. Other services get data through APIs or events.',
      },
      {
        question: 'Service A calls B, which calls C, which calls D, synchronously. What is the risk?',
        options: ['Latency adds up; one slow service stalls all', 'None, as long as every service has enough instances', 'The chain produces too many log lines to read', 'Synchronous chains only work when Kafka is added'],
        answer: 0,
        explanation: 'One slow or failing service stalls the whole chain. Prefer events for work that does not need an immediate answer.',
      },
      {
        question: 'Which Spring Cloud release train fits Spring Boot 4.1?',
        options: ['2023.0, the last train with Java 17 support', '2025.1, from 2025.1.2', '2024.0, built for Spring Boot 3.4 and 3.5', 'Any train, because Spring Cloud is version-independent'],
        answer: 1,
        explanation: 'The first 2025.1 releases accept only Boot 4.0.x and refuse to start on 4.1. Spring Cloud checks the Boot version at start-up and refuses incompatible combinations.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you choose microservices over a monolith?',
        answer: `When independent teams need to deploy independently, when parts have very different scaling, availability or technology needs, and when the organisation can afford the operational cost: CI/CD per service, observability, distributed data management and on-call. Without those needs, a well-structured modular monolith is simpler, faster to develop and easier to keep consistent.`,
      },
      {
        question: 'How do you find good service boundaries?',
        answer: `Align them with business capabilities and bounded contexts (catalogue, ordering, billing) rather than technical layers. A good boundary keeps related data and rules together, so most changes touch one service, and communication between services is coarse-grained. If two services always change and deploy together, the boundary is probably wrong.`,
      },
    ],
  },

  'centralized-configuration-with-spring-cloud-config': {
    exercise: {
      runnable: false,
      prompt: `Set up a Config Server backed by a Git repository, and connect the <code>orders</code> service to it so it refuses to start when the server is unreachable. Shared settings go in one file for all services, service settings in their own file, and the database password stays out of Git.

Expected result: <code>orders</code> with profile <code>prod</code> receives <code>application.yml</code>, <code>orders.yml</code> and <code>orders-prod.yml</code> from the server; with the server down, start-up fails instead of using defaults.`,
      starterCode: `// config-server: TODO
// orders application.properties: TODO
// Git repository layout: TODO`,
      hints: [
        'Server: <code>spring-cloud-config-server</code>, <code>@EnableConfigServer</code> and <code>spring.cloud.config.server.git.uri</code>.',
        'Client: <code>spring-cloud-starter-config</code> and <code>spring.config.import=configserver:...</code>; without the <code>optional:</code> prefix the import is required.',
      ],
      solution: `// Config Server application
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApplication { ... }

# config-server application.properties
server.port=8888
spring.cloud.config.server.git.uri=https://git.webnest.example/platform/config.git
# protect the server: Spring Security with basic auth or mTLS

# Git repository layout
application.yml          # shared by all services (logging, management settings)
orders.yml               # orders defaults
orders-prod.yml          # orders in production (no secrets)

# orders application.properties
spring.application.name=orders
spring.config.import=configserver:http://config-server:8888   # required: no optional: prefix
spring.cloud.config.fail-fast=true
# the database password comes from the platform: SPRING_DATASOURCE_PASSWORD (Secret / Vault)`,
    },
    quiz: [
      {
        question: 'How does a client tell the Config Server which files it needs?',
        options: ['By the IP address it connects from', 'By the port of the Config Server it uses', 'Application name, profiles and label', 'It downloads every file in the repository'],
        answer: 2,
        explanation: 'The label is optional and usually a Git branch. orders + prod resolves application.yml, orders.yml and orders-prod.yml.',
      },
      {
        question: 'What does @RefreshScope do?',
        options: ['Restarts the whole application with the new values', 'Encrypts the properties of the bean in memory', 'Disables caching for every method of the bean', 'Recreates the bean with new configuration'],
        answer: 3,
        explanation: 'It happens after /actuator/refresh or a Spring Cloud Bus event. Only refresh values that are safe to change at runtime.',
      },
      {
        question: 'On Kubernetes, what often replaces a Config Server?',
        options: ['ConfigMaps and Secrets', 'Nothing: Kubernetes needs a Config Server too', 'Eureka, which also stores configuration', 'Redis, used as a shared property store'],
        answer: 0,
        explanation: 'They are mounted as files or environment variables. Spring Boot reads them with configtree or environment binding.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What problem does Spring Cloud Config solve?',
        answer: `It centralises configuration for many services and environments in a versioned store (usually Git), so changes are reviewed, audited and rolled back like code, shared settings live in one place, and services fetch their configuration at start-up (and optionally refresh it) instead of each image carrying its own copy.`,
      },
      {
        question: 'How do you handle secrets with a Config Server?',
        answer: `Do not store them in plain text in the repository. Either encrypt values ({cipher}...) with a key held only by the server, use the Vault backend, or keep secrets entirely in the platform's secret store and inject them as environment variables or files. Also secure the Config Server itself, since it can reveal every service's configuration.`,
      },
    ],
  },

  'service-discovery-with-eureka-and-load-balancing': {
    exercise: {
      runnable: false,
      prompt: `The <code>orders</code> service calls <code>payment-service</code>, which runs as several instances registered in Eureka. Create a RestClient that resolves the logical name and spreads calls across instances, and register <code>orders</code> itself. Then explain what you would use instead on Kubernetes.

Expected result: <code>http://payment-service/payments/ping</code> reaches a live instance; a client built without load balancing cannot resolve that name.`,
      starterCode: `<!-- TODO: dependency -->
# TODO: properties

@Configuration
class ClientsConfig {
    // TODO: load-balanced builder
}`,
      hints: [
        'Add <code>spring-cloud-starter-netflix-eureka-client</code>; the service registers under <code>spring.application.name</code>.',
        'Mark a <code>RestClient.Builder</code> bean with <code>@LoadBalanced</code>; Spring Cloud LoadBalancer uses round-robin by default.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>

# application.properties
spring.application.name=orders
eureka.client.service-url.defaultZone=http://eureka-1:8761/eureka/,http://eureka-2:8761/eureka/

@Configuration
class ClientsConfig {
    @Bean
    @LoadBalanced
    RestClient.Builder loadBalancedRestClientBuilder() {
        return RestClient.builder();
    }

    @Bean
    RestClient paymentClient(@LoadBalanced RestClient.Builder builder) {
        return builder.baseUrl("http://payment-service").build();   // logical name, resolved per call
    }
}

// On Kubernetes: no Eureka. Call the Service DNS name (http://payment-service:8080);
// kube-proxy load-balances across ready pods.`,
    },
    quiz: [
      {
        question: 'A plain RestClient calls http://payment-service/... What happens?',
        options: ['It is load-balanced, because Eureka is on the class path', 'The call fails: the name does not resolve', 'It calls Eureka first and then the instance', 'It retries until an instance with that name appears'],
        answer: 1,
        explanation: 'payment-service is a logical name, not a host the network resolves. Only an @LoadBalanced builder resolves names through the discovery client.',
      },
      {
        question: 'Why run at least two Eureka servers in production?',
        options: ['Two servers answer lookups twice as fast', 'Eureka refuses to start with only one peer', 'One server is a single point of failure', 'Each server can only store a few services'],
        answer: 2,
        explanation: 'Registration and discovery stop when it fails. Clients cache the registry, but new instances could not register.',
      },
      {
        question: 'An instance crashes. Is it removed from Eureka immediately?',
        options: ['Yes, Eureka removes it as soon as it stops', 'Only on Kubernetes, where pods are watched', 'Only when Spring Cloud Bus broadcasts the crash', 'No; it is evicted after missed heartbeats'],
        answer: 3,
        explanation: 'Callers still need retries and circuit breakers. Discovery is eventually consistent.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does client-side load balancing work in Spring Cloud?',
        answer: `Services register with a registry such as Eureka and send heartbeats. A client with an @LoadBalanced RestClient or WebClient builder intercepts each request, asks Spring Cloud LoadBalancer for an instance of the logical service name (from the cached registry), applies the strategy (round-robin by default) and rewrites the URL to that instance's host and port.`,
      },
      {
        question: 'Eureka or Kubernetes Services?',
        answer: `On Kubernetes, Services plus DNS already provide discovery and load balancing across ready pods, integrated with readiness probes, so Eureka adds a redundant system to operate. Eureka remains useful on VMs or mixed environments without a platform registry. Spring Cloud Kubernetes can expose Kubernetes services through the same DiscoveryClient API if needed.`,
      },
    ],
  },

  'api-gateway-with-spring-cloud-gateway': {
    exercise: {
      runnable: false,
      prompt: `Put a Spring Cloud Gateway (Server WebMVC variant) in front of the services: requests to <code>/api/courses/**</code> go to the course service with the <code>/api</code> prefix removed, and every forwarded request carries an <code>X-Gateway: webnest</code> header. Use the property format of Spring Cloud 2025.1.

Expected result: <code>GET /api/courses/42</code> at the gateway reaches <code>GET /courses/42</code> on the course service, which sees the extra header.`,
      starterCode: `<!-- TODO: dependency -->

# application.yml: TODO routes`,
      hints: [
        'The starter is <code>spring-cloud-starter-gateway-server-webmvc</code>; routes live under <code>spring.cloud.gateway.server.webmvc.routes</code>.',
        'Use the <code>Path</code> predicate and the <code>StripPrefix</code> and <code>AddRequestHeader</code> filters; with discovery the URI can be <code>lb://course-service</code>.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-gateway-server-webmvc</artifactId>
</dependency>

# application.yml
spring:
  cloud:
    gateway:
      server:
        webmvc:
          routes:
            - id: courses
              uri: http://course-service:8080      # or lb://course-service with discovery
              predicates:
                - Path=/api/courses/**
              filters:
                - StripPrefix=1                      # /api/courses/42 -> /courses/42
                - AddRequestHeader=X-Gateway, webnest`,
    },
    quiz: [
      {
        question: 'Routes configured under spring.cloud.gateway.routes are ignored in Spring Cloud 2025.1. Why?',
        options: ['The prefix now includes server.webflux or server.webmvc', 'Routes can only be defined in Java code', 'The gateway is disabled until a property enables it', 'YAML configuration is no longer supported for routes'],
        answer: 0,
        explanation: 'Use spring.cloud.gateway.server.webflux.routes or spring.cloud.gateway.server.webmvc.routes. Use the prefix that matches the gateway variant you run.',
      },
      {
        question: 'Should services trust every request because the gateway already validated the JWT?',
        options: ['Yes, the gateway already checked the token', 'No; services should validate tokens too', 'Only GET requests need checking again', 'Only on Kubernetes, where the network is shared'],
        answer: 1,
        explanation: 'Otherwise internal traffic or a misrouted request bypasses security. Defence in depth: the gateway is one layer, not the only one.',
      },
      {
        question: 'What belongs in an API gateway?',
        options: ['Business rules for orders and payments', 'Direct access to each service\'s database', 'Sending confirmation emails to customers', 'Edge concerns such as routing and auth'],
        answer: 2,
        explanation: 'Also rate limiting, CORS and request headers. Business logic in the gateway turns it into a new monolith.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does an API gateway do in a microservice system?',
        answer: `It is the single entry point for clients: it routes requests to services by path, host or headers, and applies edge concerns such as token validation, rate limiting, CORS, request and response header changes, retries for idempotent calls, circuit breaking and canary routing. Clients see one stable API while services evolve behind it.`,
      },
      {
        question: 'WebFlux or WebMVC gateway?',
        answer: `The WebFlux variant runs on Netty and suits very high connection counts and streaming; it has the most mature filter set, including Redis-backed RequestRateLimiter. The WebMVC variant runs on the servlet stack, works well with virtual threads, and is familiar to Spring MVC teams. Both use predicates and filters; configuration lives under spring.cloud.gateway.server.webflux or .webmvc.`,
      },
    ],
  },

  'event-driven-microservices-with-spring-cloud-stream': {
    exercise: {
      runnable: false,
      prompt: `In the notification service, turn each <code>OrderPlaced</code> event from the destination <code>orders</code> into an <code>EmailRequested</code> event on <code>email-requests</code>, using a plain Java function bound by configuration. Instances of the service must share the work, and a unit test must run without a broker.

Expected result: sending <code>{"orderId":"WN-1","email":"asha@example.com"}</code> to <code>orders</code> produces <code>{"to":"asha@example.com","subject":"Order WN-1 confirmed"}</code> on <code>email-requests</code>.`,
      starterCode: `record OrderPlaced(String orderId, String email) {}
record EmailRequested(String to, String subject) {}

@Configuration
class StreamConfig {
    // TODO: function bean
}

# TODO: bindings`,
      hints: [
        'A <code>Function&lt;OrderPlaced, EmailRequested&gt;</code> bean named <code>orderEmails</code> gets the bindings <code>orderEmails-in-0</code> and <code>orderEmails-out-0</code>.',
        'Set a consumer <code>group</code> so instances share messages; test with <code>TestChannelBinderConfiguration</code>, <code>InputDestination</code> and <code>OutputDestination</code>.',
      ],
      solution: `@Configuration
class StreamConfig {
    @Bean
    Function<OrderPlaced, EmailRequested> orderEmails() {
        return event -> new EmailRequested(event.email(), "Order " + event.orderId() + " confirmed");
    }
}

# application.properties (binder: spring-cloud-stream-binder-kafka or -rabbit)
spring.cloud.function.definition=orderEmails
spring.cloud.stream.bindings.orderEmails-in-0.destination=orders
spring.cloud.stream.bindings.orderEmails-in-0.group=email-service
spring.cloud.stream.bindings.orderEmails-out-0.destination=email-requests

@SpringBootTest
@Import(TestChannelBinderConfiguration.class)          // no broker needed
class OrderEmailsTest {
    @Autowired InputDestination input;
    @Autowired OutputDestination output;

    @Test
    void mapsOrderToEmailRequest() {
        input.send(MessageBuilder.withPayload("""
                {"orderId":"WN-1","email":"asha@example.com"}""".getBytes()).build(), "orders");
        assertThat(new String(output.receive(2000, "email-requests").getPayload()))
                .isEqualTo("""
                        {"to":"asha@example.com","subject":"Order WN-1 confirmed"}""");
    }
}`,
    },
    quiz: [
      {
        question: 'Several function beans exist and none is bound to a destination. What is missing?',
        options: ['@EnableBinding on the application class', 'A running message broker for the binder', '@StreamListener on each function method', 'spring.cloud.function.definition'],
        answer: 3,
        explanation: '@EnableBinding and @StreamListener belong to the removed annotation model.',
      },
      {
        question: 'Three instances run without a consumer group. What happens to each message?',
        options: ['Every instance processes it', 'Exactly one instance processes it', 'No instance processes it until a group is set', 'It is moved to the dead-letter destination'],
        answer: 0,
        explanation: 'The work is done three times. A group makes instances compete for messages.',
      },
      {
        question: 'How do you send an event from a REST controller with Spring Cloud Stream?',
        options: ['Only with KafkaTemplate, outside the binder', 'StreamBridge.send(binding, payload)', 'A Supplier bean that is polled every second', 'It is impossible from imperative code'],
        answer: 1,
        explanation: 'StreamBridge publishes from imperative code.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does Spring Cloud Stream add over using Kafka or RabbitMQ directly?',
        answer: `A broker-independent programming model: business logic is a plain Supplier, Function or Consumer bean, and binders connect it to Kafka, RabbitMQ or others through configuration (destinations, groups, partitioning, retries, DLQs, content types). The same code can move between brokers, and tests can use the in-memory test binder.`,
      },
      {
        question: 'What must event consumers in microservices handle?',
        answer: `Redelivery (be idempotent, for example by storing processed event ids), out-of-order arrival across keys (use partition keys for ordering per entity), poison messages (retries with back-off, then a dead-letter destination), schema evolution (additive, versioned events), and the gap between a database commit and publishing (transactional outbox).`,
      },
    ],
  },

  'distributed-transactions-and-the-saga-pattern': {
    exercise: {
      runnable: false,
      prompt: `Design an orchestrated saga for "book a live workshop seat": reserve a seat (workshop service), charge the card (payment service), then send the joining email (notification service). For each step give the local transaction, the event or command, and the compensation; decide the order of steps; and explain how each service avoids double processing.

Expected result: a step table, the failure path when payment is declined, and the idempotency approach.`,
      starterCode: `Steps: reserve seat, charge card, send email
TODO: table (step | local transaction | compensation)
TODO: failure path
TODO: idempotency`,
      hints: [
        'Irreversible actions (sending the email) go last, after everything that can still fail.',
        'Each participant records a saga or request id with its local change, and each "update + publish" uses a transactional outbox.',
      ],
      solution: `Order: reserve seat -> charge card -> send email (irreversible, therefore last)

| Step            | Local transaction                         | Compensation                   |
|-----------------|-------------------------------------------|--------------------------------|
| 1 reserve seat  | workshop: seat status = HELD (sagaId)     | release seat (status = FREE)   |
| 2 charge card   | payments: charge with idempotency key     | refund the charge              |
| 3 send email    | notifications: email sent (sagaId)        | none needed: it runs last      |

Orchestrator (booking service) keeps the saga state: STARTED -> SEAT_HELD -> PAID -> DONE.

Failure path (card declined):
  payments replies PaymentDeclined -> orchestrator sends ReleaseSeat -> workshop frees the
  seat -> saga state = CANCELLED -> the user sees "payment declined, seat released".

Idempotency and reliability:
  - every command and event carries sagaId; each service stores processed ids and ignores repeats
  - payments passes sagaId as the provider's idempotency key, so a retried charge is not doubled
  - each service writes its change and the outgoing event in one transaction (outbox), and a
    relay publishes the outbox, so no event is lost when the broker is down`,
    },
    quiz: [
      {
        question: 'Does @Transactional span calls to other services?',
        options: ['Yes, Spring propagates it over HTTP', 'Only with JTA configured over HTTP calls', 'No; it covers only the local database', 'Only when the services communicate through Kafka'],
        answer: 2,
        explanation: 'Cross-service consistency needs sagas and compensations.',
      },
      {
        question: 'Choreography versus orchestration?',
        options: ['They are two names for the same approach', 'Orchestration works without any events or commands', 'Choreography only works with a shared database', 'Events between services versus a coordinator'],
        answer: 3,
        explanation: 'In choreography services react to each other\'s events; in orchestration a coordinator tells each service what to do. Orchestration makes long flows easier to follow and change.',
      },
      {
        question: 'Why put irreversible steps last in a saga?',
        options: ['Earlier steps can be undone; they cannot', 'Irreversible steps are the slowest ones', 'They need more memory than other steps', 'Kafka delivers the last step first'],
        answer: 0,
        explanation: 'If a later step fails, earlier steps can be compensated, but an email already sent cannot be unsent. Order steps so failures happen before the point of no return.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the saga pattern?',
        answer: `A way to keep data consistent across services without a distributed transaction: a business process is split into a sequence of local transactions, each publishing an event or replying to a coordinator. If a step fails, compensating transactions undo the effects of the completed steps. The result is eventual consistency, so the design must define intermediate states and how users see them.`,
      },
      {
        question: 'Why is the transactional outbox needed?',
        answer: `A service must change its database and publish an event atomically. Writing to the database and then calling the broker can lose the event if the broker call fails or the process crashes in between; publishing first can announce a change that then rolls back. Writing the event to an outbox table in the same transaction and relaying it afterwards guarantees at-least-once publication.`,
      },
    ],
  },

  'modular-monoliths-with-spring-modulith': {
    exercise: {
      runnable: false,
      prompt: `A shop application has packages <code>com.webnest.shop.orders</code> and <code>com.webnest.shop.inventory</code>, and <code>OrderService</code> uses <code>inventory.internal.StockTable</code> directly. Write a test that enforces module boundaries, show the violation it reports, and fix the design so orders uses only inventory's public API.

Expected result: the test fails with "Module 'orders' depends on non-exposed type ...StockTable within module 'inventory'!" before the fix and passes after it.`,
      starterCode: `package com.webnest.shop.orders;

import com.webnest.shop.inventory.internal.StockTable;

public class OrderService {
    private final StockTable stock = new StockTable();
    public boolean place(String sku) { return stock.take(sku); }
}

// TODO: ModularityTest
// TODO: fix`,
      hints: [
        'Spring Modulith treats each direct sub-package of the application\'s main package as a module; its top-level package is the API and sub-packages such as <code>internal</code> are hidden.',
        '<code>ApplicationModules.of(ShopApplication.class).verify()</code> fails on violations.',
      ],
      solution: `class ModularityTest {
    @Test
    void modulesRespectBoundaries() {
        ApplicationModules.of(ShopApplication.class).verify();
    }
}
// Before the fix:
// Violations: - Module 'orders' depends on non-exposed type
//   com.webnest.shop.inventory.internal.StockTable within module 'inventory'!

// Fix: inventory exposes an API class in its top-level package
package com.webnest.shop.inventory;

@Service
public class InventoryApi {
    private final StockTable stock;                      // internal detail stays hidden
    InventoryApi(StockTable stock) { this.stock = stock; }
    public boolean reserve(String sku) { return stock.take(sku); }
}

package com.webnest.shop.orders;

@Service
public class OrderService {
    private final InventoryApi inventory;
    public OrderService(InventoryApi inventory) { this.inventory = inventory; }
    public boolean place(String sku) { return inventory.reserve(sku); }
}`,
    },
    quiz: [
      {
        question: 'An application is organised as controllers/, services/, repositories/. What does Spring Modulith see?',
        options: ['Three business modules named after the folders', 'Technical layers, not business modules', 'Nothing, because Modulith needs annotations', 'One module for every class in the project'],
        answer: 1,
        explanation: 'The module boundaries then do not reflect the domain. Organise by business capability: orders/, inventory/, billing/.',
      },
      {
        question: 'Why use @ApplicationModuleListener with the event publication registry for side effects between modules?',
        options: ['Module listeners run faster than plain ones', 'It avoids Spring\'s event infrastructure', 'Stored events are re-delivered on failure', 'It only works without a transaction'],
        answer: 2,
        explanation: 'The event is stored with the transaction and delivered again if the listener fails or the app crashes. Plain @EventListener events are lost on a crash.',
      },
      {
        question: 'What does @Externalized on a module event do?',
        options: ['Hides the event from other modules', 'Encrypts the event payload', 'Makes the listener synchronous', 'Publishes it to a broker such as Kafka'],
        answer: 3,
        explanation: 'The publication registry acts as a built-in outbox. A path towards extracting a module into a service later.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is a modular monolith and why choose it?',
        answer: `One deployable application divided into business modules with explicit public APIs, hidden internals and preferably event-based communication. It keeps the simplicity of one deployment, one database transaction and easy refactoring, while preventing the "big ball of mud" that makes monoliths hard to change. Spring Modulith verifies the boundaries in tests and supports reliable module events.`,
      },
      {
        question: 'How do you test a single module in Spring Modulith?',
        answer: `@ApplicationModuleTest bootstraps only that module (optionally with its direct dependencies), so tests stay fast and reveal hidden coupling. Scenario support lets you publish or wait for events, and Documenter generates module diagrams and canvases from the verified model as living architecture documentation.`,
      },
    ],
  },

  'batch-processing-with-spring-batch': {
    exercise: {
      runnable: false,
      prompt: `Import <code>courses.csv</code> (columns <code>slug,title,price</code>, one header line) into the <code>course</code> table with Spring Batch 6: process in chunks of 100, drop rows without a title, skip up to five malformed lines or bad prices instead of failing, keep job history in the database, and never run the job automatically at start-up.

Expected result: for a file with one malformed line, one row without a title and one non-numeric price among six data lines, the step reads 5, filters 1, skips 2 and writes 3, and the job completes.`,
      starterCode: `record CourseCsv(String slug, String title, String price) {}
record CourseRow(String slug, String title, BigDecimal price) {}

@Configuration
class ImportJobConfig {
    // TODO: reader, processor, writer, step, job
}`,
      hints: [
        'Spring Batch 6: <code>new StepBuilder(name, jobRepository).&lt;I, O&gt;chunk(100).transactionManager(tx)</code>; readers live in <code>org.springframework.batch.infrastructure.item</code>.',
        'A processor returning <code>null</code> filters the item; <code>faultTolerant().skip(...).skipLimit(5)</code> skips bad items. Set <code>spring.batch.job.enabled=false</code> and launch with <code>JobOperator</code>.',
      ],
      solution: `@Configuration
class ImportJobConfig {

    @Bean
    FlatFileItemReader<CourseCsv> courseReader() {
        return new FlatFileItemReaderBuilder<CourseCsv>()
                .name("courseReader")
                .resource(new ClassPathResource("courses.csv"))
                .linesToSkip(1)
                .delimited().names("slug", "title", "price")
                .targetType(CourseCsv.class)
                .build();
    }

    @Bean
    ItemProcessor<CourseCsv, CourseRow> courseProcessor() {
        return csv -> csv.title().isBlank() ? null                       // filtered, not an error
                : new CourseRow(csv.slug().trim(), csv.title().trim(), new BigDecimal(csv.price().trim()));
    }

    @Bean
    JdbcBatchItemWriter<CourseRow> courseWriter(DataSource dataSource) {
        return new JdbcBatchItemWriterBuilder<CourseRow>()
                .dataSource(dataSource)
                .sql("insert into course (slug, title, price) values (:slug, :title, :price)")
                .beanMapped()
                .build();
    }

    @Bean
    Step importCourses(JobRepository jobRepository, PlatformTransactionManager tx,
                       FlatFileItemReader<CourseCsv> reader, ItemProcessor<CourseCsv, CourseRow> processor,
                       JdbcBatchItemWriter<CourseRow> writer) {
        return new StepBuilder("importCourses", jobRepository)
                .<CourseCsv, CourseRow>chunk(100)
                .transactionManager(tx)
                .reader(reader).processor(processor).writer(writer)
                .faultTolerant()
                .skip(FlatFileParseException.class)
                .skip(NumberFormatException.class)
                .skipLimit(5)
                .build();
    }

    @Bean
    Job courseImportJob(JobRepository jobRepository, Step importCourses) {
        return new JobBuilder("courseImportJob", jobRepository).start(importCourses).build();
    }
}

# application.properties (dependency: spring-boot-starter-batch-jdbc)
spring.batch.job.enabled=false

// launching, e.g. from an admin endpoint
jobOperator.start(courseImportJob, new JobParametersBuilder()
        .addString("file", "courses.csv")
        .addLocalDateTime("requestedAt", LocalDateTime.now())   // new parameters = new job instance
        .toJobParameters());`,
    },
    quiz: [
      {
        question: 'A job is started again with exactly the same identifying parameters after it completed. What happens?',
        options: ['JobInstanceAlreadyCompleteException', 'It runs again from the first step', 'It is skipped silently with no log line', 'The job history is deleted and it reruns'],
        answer: 0,
        explanation: 'Add a parameter such as a timestamp or file name to create a new instance.',
      },
      {
        question: 'What happens to an item when the ItemProcessor returns null?',
        options: ['An error stops the step', 'It is filtered out and not written', 'It is written as a null row', 'The whole chunk rolls back'],
        answer: 1,
        explanation: 'It is counted as filtered. Filtering is for valid-but-unwanted items; skipping is for errors.',
      },
      {
        question: 'Why use a JDBC job repository (spring-boot-starter-batch-jdbc) for long jobs?',
        options: ['The JDBC repository runs jobs faster', 'CSV readers only work with a JDBC repository', 'History persists, so failed jobs restart', 'It disables transactions for long steps'],
        answer: 2,
        explanation: 'A failed job can be restarted from where it stopped. An in-memory repository loses that state on restart.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain chunk-oriented processing.',
        answer: `A chunk step reads items one by one, processes each, collects them into a chunk of N items, and writes the chunk in one transaction, then commits and records progress in the job repository. Memory stays bounded regardless of input size, failures roll back only the current chunk, and restarts resume after the last committed chunk. Skip and retry policies handle bad items.`,
      },
      {
        question: 'How do you scale a Spring Batch job?',
        answer: `Tune the chunk size and use efficient readers and writers first. Then use a multi-threaded step (thread-safe readers), parallel independent steps (split flows), partitioning (a manager step splits the data into ranges processed by worker steps, locally or remotely) or remote chunking. Measure each change, since the database is often the real bottleneck.`,
      },
    ],
  },

  'graphql-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Expose courses and their lessons over GraphQL: <code>courses(first: Int = 10)</code> returns courses, and each course has a <code>lessons</code> field. Load the lessons of all returned courses in a single call to avoid N+1, and test it with <code>@GraphQlTest</code>.

Expected result: the query <code>{ courses(first: 2) { title lessons { title } } }</code> returns both courses with their lessons, and the lessons loader runs once, not once per course.`,
      starterCode: `# src/main/resources/graphql/schema.graphqls
TODO

@Controller
class CourseGraphController {
    // TODO
}`,
      hints: [
        'Map the query with <code>@QueryMapping</code> and the field with <code>@BatchMapping</code>, which receives the list of parent courses.',
        'In Spring Boot 4 the test slice comes from <code>spring-boot-starter-graphql-test</code>; use <code>GraphQlTester</code>.',
      ],
      solution: `# schema.graphqls
type Query {
    courses(first: Int = 10): [Course!]!
}
type Course {
    id: ID!
    title: String!
    lessons: [Lesson!]!
}
type Lesson {
    id: ID!
    title: String!
}

@Controller
class CourseGraphController {
    @QueryMapping
    List<Course> courses(@Argument int first) {
        return courseRepository.findTop(first);
    }

    @BatchMapping                                           // one call for all parent courses
    Map<Course, List<Lesson>> lessons(List<Course> courses) {
        return lessonRepository.findByCourses(courses);     // e.g. WHERE course_id IN (...)
    }
}

@GraphQlTest(CourseGraphController.class)
class CourseGraphControllerTest {
    @Autowired GraphQlTester graphQl;
    @MockitoBean CourseRepository courseRepository;
    @MockitoBean LessonRepository lessonRepository;

    @Test
    void returnsCoursesWithLessons() {
        // given(...) stubs omitted
        graphQl.document("{ courses(first: 2) { title lessons { title } } }")
               .execute()
               .path("courses[*].title").entityList(String.class).containsExactly("Spring Boot", "SQL");
    }
}`,
    },
    quiz: [
      {
        question: 'Why does @SchemaMapping for lessons on a list of courses cause N+1 calls?',
        options: ['It does not; @SchemaMapping batches automatically', 'GraphQL does not allow list fields', 'The schema is reloaded for every course', 'It runs once per course'],
        answer: 3,
        explanation: '@BatchMapping is invoked once with all courses instead. @BatchMapping uses a DataLoader under the hood.',
      },
      {
        question: 'A GraphQL API has a single /graphql endpoint. How do you protect individual fields?',
        options: ['Method security on the resolvers', 'URL rules, one per field path', 'CORS rules on the /graphql endpoint', 'It is not possible with one endpoint'],
        answer: 0,
        explanation: 'For example @PreAuthorize on the controller or service methods that resolve the fields. URL rules only see one path.',
      },
      {
        question: 'Why limit query depth and complexity?',
        options: ['Only to save bandwidth on mobile clients', 'Huge queries could overload the server', 'The GraphQL specification requires limits', 'Limits make responses easier to cache'],
        answer: 1,
        explanation: 'Clients could otherwise send deeply nested or huge queries. Also paginate lists instead of returning everything.',
      },
    ],
    interviewQuestions: [
      {
        question: 'GraphQL or REST?',
        answer: `GraphQL suits clients with varied data needs (several front ends, mobile apps) because each query asks for exactly the fields it needs from a typed schema, in one round trip. REST is simpler to cache at the HTTP level, easier to secure per URL and well understood by tooling. Many systems use REST for public and simple APIs and GraphQL as a backend-for-frontend.`,
      },
      {
        question: 'How does Spring for GraphQL map a schema to Java?',
        answer: `schema.graphqls files under src/main/resources/graphql define the types. @Controller methods annotated with @QueryMapping, @MutationMapping and @SubscriptionMapping resolve the root fields, @SchemaMapping resolves fields of a type, and @BatchMapping resolves a field for many parents at once. Arguments bind with @Argument, and the context gives access to authentication.`,
      },
    ],
  },

  'grpc-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Define a <code>CatalogService</code> gRPC contract with <code>GetCourse(GetCourseRequest) returns (Course)</code>, implement the server with Spring Boot 4.1's gRPC support, and call it from another service with a configured channel and a two-second deadline. Return <code>NOT_FOUND</code> for unknown ids.

Expected result: the client receives the course for a known id and a <code>StatusRuntimeException</code> with status NOT_FOUND for an unknown one; a stuck server cannot block the client longer than two seconds.`,
      starterCode: `// catalog.proto: TODO

@GrpcService
class CatalogGrpcService /* TODO */ {
}

# client properties: TODO`,
      hints: [
        'Spring Boot 4.1 provides <code>spring-boot-starter-grpc-server</code> and <code>-client</code>; stubs are generated from the .proto file by the protobuf Maven plugin.',
        'Clients configure <code>spring.grpc.client.channel.&lt;name&gt;.target</code> and create stubs from <code>GrpcChannelFactory</code>; set deadlines with <code>withDeadlineAfter</code>.',
      ],
      solution: `// src/main/proto/catalog.proto
syntax = "proto3";
option java_multiple_files = true;
option java_package = "com.webnest.catalog.grpc";

service CatalogService {
  rpc GetCourse (GetCourseRequest) returns (Course);
}
message GetCourseRequest { string id = 1; }
message Course {
  string id = 1;
  string title = 2;
  int32 price = 3;          // never renumber or reuse field numbers
}

// server
@GrpcService
class CatalogGrpcService extends CatalogServiceGrpc.CatalogServiceImplBase {
    @Override
    public void getCourse(GetCourseRequest request, StreamObserver<Course> response) {
        courses.find(request.getId()).ifPresentOrElse(
            c -> { response.onNext(Course.newBuilder().setId(c.id()).setTitle(c.title()).setPrice(c.price()).build());
                   response.onCompleted(); },
            () -> response.onError(Status.NOT_FOUND.withDescription("No course " + request.getId()).asRuntimeException()));
    }
}

# client application.properties
spring.grpc.client.channel.catalog.target=static://catalog-service:9090

// client
@Bean
CatalogServiceGrpc.CatalogServiceBlockingStub catalogStub(GrpcChannelFactory channels) {
    return CatalogServiceGrpc.newBlockingStub(channels.createChannel("catalog"));
}

Course course = catalogStub.withDeadlineAfter(2, TimeUnit.SECONDS)
        .getCourse(GetCourseRequest.newBuilder().setId("spring-boot").build());`,
    },
    quiz: [
      {
        question: 'Why must protobuf field numbers never be reused or renumbered?',
        options: ['Protobuf sorts fields by their numbers', 'Sequential numbers are easier to read', 'The number identifies the field on the wire', 'gRPC rejects gaps in field numbers'],
        answer: 2,
        explanation: 'Changing it makes old and new versions misread each other\'s data. Add new fields with new numbers; mark removed ones as reserved.',
      },
      {
        question: 'Why always set a deadline on gRPC calls?',
        options: ['gRPC rejects calls without a deadline', 'Deadlines enable message compression', 'Deadlines are needed to use streaming', 'A stuck server could block the client'],
        answer: 3,
        explanation: 'Without a deadline the client may wait indefinitely. Deadlines also propagate to downstream calls.',
      },
      {
        question: 'Can a browser call a gRPC service directly?',
        options: ['Not directly; use gRPC-Web or a gateway', 'Yes, every modern browser speaks gRPC', 'Only through a WebSocket connection', 'Only over HTTP/1.0 with a polyfill'],
        answer: 0,
        explanation: 'gRPC-Web needs a proxy; a REST/JSON gateway is the other option. Keep REST for browser and public APIs.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you use gRPC instead of REST?',
        answer: `For internal service-to-service calls that benefit from a strict contract, generated type-safe clients in many languages, compact binary messages over HTTP/2, and streaming in either direction, for example high-volume or low-latency internal APIs. REST with JSON remains the better fit for public APIs, browsers and simple integrations.`,
      },
      {
        question: 'How do errors work in gRPC?',
        answer: `A call completes with a Status code (OK, NOT_FOUND, INVALID_ARGUMENT, PERMISSION_DENIED, UNAVAILABLE, DEADLINE_EXCEEDED and others) plus a description and optional metadata. Servers should map domain errors to specific codes instead of UNKNOWN, and clients decide on retries by code: UNAVAILABLE may be retried, INVALID_ARGUMENT never.`,
      },
    ],
  },

  'capstone-project-building-a-production-ready-course-platform-api': {
    exercise: {
      runnable: false,
      language: 'Text',
      prompt: `Plan milestone 2 of the LearnHub capstone: "students enrol in a course and track lesson progress". For the milestone list the module it belongs to, the Flyway migration, the endpoints with their security rules, the domain event, and the tests you will write before calling it done.

Expected result: a checklist precise enough that another developer could implement and review the milestone.`,
      starterCode: `Milestone 2: enrolment and progress

Module: TODO
Migration: TODO
Endpoints + security: TODO
Events: TODO
Tests: TODO`,
      hints: [
        'Students may only see and change their own enrolments: take the student id from the authenticated principal, never from the URL or body.',
        'Publish an event when a course is completed so certificates are issued after commit, in another module.',
      ],
      solution: `Milestone 2: enrolment and progress

Module: com.learnhub.enrolment (public API: EnrolmentService, events; internals in .internal)

Migration: V2__enrolment.sql
  enrolment(id, student_id, course_id, enrolled_at, completed_at, UNIQUE(student_id, course_id))
  lesson_progress(enrolment_id, lesson_id, completed_at, PRIMARY KEY(enrolment_id, lesson_id))

Endpoints (JWT resource server; student id = authentication name):
  POST /api/enrolments {courseId}                  STUDENT   201, 409 if already enrolled
  GET  /api/enrolments/me                          STUDENT   only own enrolments
  PUT  /api/enrolments/{id}/lessons/{lessonId}     STUDENT   ownership checked in the service
  GET  /api/admin/courses/{id}/enrolments          ADMIN     paginated

Events:
  CourseCompleted(enrolmentId, studentId, courseId), published when the last lesson is done;
  certificates module listens with @ApplicationModuleListener (after commit, retried).

Tests:
  unit: progress calculation, completion detection
  @WebMvcTest: 201/400/401/403/409 cases, JSON shape
  @DataJpaTest + Testcontainers PostgreSQL: unique constraint, "my enrolments" query
  @ApplicationModuleTest: CourseCompleted is published once
  security: student B cannot update student A's progress (403 or 404)`,
    },
    quiz: [
      {
        question: 'An endpoint updates progress for /api/enrolments/{id} without checking whose enrolment it is. What is the vulnerability?',
        options: ['CSRF, because the request changes state', 'IDOR', 'XSS through the progress value', 'None, because the user is logged in'],
        answer: 1,
        explanation: 'Any student can change any other student\'s progress by changing the id. Check ownership in the service layer for every object access.',
      },
      {
        question: 'Why add tests and migrations in every milestone instead of at the end?',
        options: ['Writing them later is faster overall', 'Flyway requires a migration per milestone', 'Every milestone ends deployable', 'Tests are optional for portfolio projects'],
        answer: 2,
        explanation: 'Bugs are also found while the code is fresh. Retrofitting tests and schema history is much harder.',
      },
      {
        question: 'How should certificates be created when a course is completed?',
        options: ['Synchronously inside the same HTTP request', 'By a nightly SQL script that scans enrolments', 'In the browser, when the last lesson closes', 'From an after-commit event, with retries'],
        answer: 3,
        explanation: 'The certificates module handles the event. This keeps modules decoupled and the request fast.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Walk through the architecture of a project you built with Spring Boot.',
        answer: `Describe the problem and users first, then the structure: modules or services and why, the data model and migrations, the API and its security (authentication, ownership checks), how side effects run (events after commit), how it is tested at each level, how it is deployed (images, CI/CD, configuration and secrets) and observed (health, metrics, logs, traces). Close with one trade-off you made and one thing you would change.`,
      },
      {
        question: 'Which production-readiness items would you show in a portfolio project?',
        answer: `Versioned migrations, validated configuration with secrets outside the code, security with ownership checks and tests for forbidden cases, consistent error responses, pagination, health probes, metrics and structured logs, integration tests with Testcontainers, a CI pipeline that builds and tests every change, and a container image ready to deploy.`,
      },
    ],
  },

  'spring-boot-interview-questions-and-answers': {
    exercise: {
      runnable: false,
      prompt: `Each statement below comes from an outdated tutorial. Rewrite it so it is correct for Spring Boot 4.1 and Spring Security 7, in one sentence each:

1. "Extend WebSecurityConfigurerAdapter to configure security."
2. "Use @MockBean to replace a bean in a test."
3. "Import javax.persistence.Entity."
4. "Add spring-boot-starter-aop for aspects."
5. "Calling a @Transactional method from the same class starts a new transaction."

Expected result: five corrected statements.`,
      starterCode: `1. TODO
2. TODO
3. TODO
4. TODO
5. TODO`,
      hints: [
        'Several of these APIs were removed, not just deprecated.',
        'Statement 5 is about how proxies work, not about versions.',
      ],
      solution: `1. Declare one or more SecurityFilterChain beans built from HttpSecurity;
   WebSecurityConfigurerAdapter was removed in Spring Security 6.
2. Use @MockitoBean (and @MockitoSpyBean); @MockBean and @SpyBean were removed in Spring Boot 4.
3. Import jakarta.persistence.Entity; Spring Boot 3 and later use Jakarta EE namespaces.
4. Add spring-boot-starter-aspectj; spring-boot-starter-aop no longer exists in Spring Boot 4.
5. A self-call bypasses the proxy, so the annotation on the called method has no effect:
   the code runs in the caller's transaction (or none); move the method to another bean
   or use TransactionTemplate.`,
    },
    quiz: [
      {
        question: 'What does @SpringBootApplication combine?',
        options: ['@SpringBootConfiguration, @EnableAutoConfiguration, @ComponentScan', '@Controller, @Service and @Repository', '@Bean and @Configuration only', '@EnableWebMvc, @EnableJpaRepositories and @EnableCaching'],
        answer: 0,
        explanation: 'Component scanning starts from the annotated class\'s package.',
      },
      {
        question: 'How does auto-configuration decide what to configure?',
        options: ['It configures every library it knows about', 'Conditions on the class path and beans', 'It reads a central XML file of defaults', 'It picks configurations in random order'],
        answer: 1,
        explanation: 'For example @ConditionalOnClass, @ConditionalOnMissingBean and property conditions. Your own beans make the matching auto-configuration back off.',
      },
      {
        question: 'Which annotations stop working on self-invocation for the same reason?',
        options: ['Only @Transactional, because of its transaction manager', 'Only @Async, because it changes threads', 'All proxy-based ones, such as @Cacheable', 'None of them; self-calls are intercepted too'],
        answer: 2,
        explanation: '@Transactional, @Cacheable, @Async and @PreAuthorize all rely on proxies. The call must go through the Spring proxy.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How would you explain Spring Boot auto-configuration in an interview?',
        answer: `Starters bring libraries onto the class path. At start-up Spring Boot loads the auto-configuration classes listed in AutoConfiguration.imports and evaluates their conditions: is a class present, is a bean missing, is a property set. Matching ones register sensible default beans, such as a DataSource, JsonMapper or SecurityFilterChain, which your own beans or properties override. The conditions evaluation report (--debug or the Actuator conditions endpoint) shows why each one did or did not apply.`,
      },
      {
        question: 'How do you prepare for a Spring Boot interview beyond definitions?',
        answer: `Be able to explain trade-offs and failure modes (proxies, transactions, N+1, caching consistency, security ownership checks), know what is current in Spring Boot 4 and Spring Security 7, and prepare two or three concrete stories from your own projects: a bug you diagnosed, a design decision you made and why, and how you tested and deployed it.`,
      },
    ],
  },
}
