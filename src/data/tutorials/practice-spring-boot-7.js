// Hand-written practice for the Spring Boot course: production readiness, observability and deployment (checked on Spring Boot 4.1.1).
export const practiceSpringBoot7 = {
  actuator: {
    exercise: {
      runnable: false,
      prompt: `Add Actuator to the course API: expose only <code>health</code>, <code>info</code> and <code>prometheus</code>, report a custom <code>paymentGateway</code> health component with a detail, and keep every other endpoint unreachable over HTTP.

Expected result: <code>/actuator/health</code> lists <code>paymentGateway</code>; when the gateway is down the overall status becomes DOWN with HTTP 503; <code>/actuator/env</code> returns 404.`,
      starterCode: `# TODO: exposure

@Component("paymentGateway")
class PaymentGatewayHealth /* TODO */ {
}`,
      hints: [
        'In Spring Boot 4 the health API lives in <code>org.springframework.boot.health.contributor</code> (<code>HealthIndicator</code>, <code>Health</code>).',
        'The bean name becomes the component name; keep the check fast and give it a short timeout.',
      ],
      solution: `# application.properties
management.endpoints.web.exposure.include=health,info,prometheus
management.endpoint.health.show-details=when-authorized

import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;

@Component("paymentGateway")
class PaymentGatewayHealth implements HealthIndicator {
    private final PaymentClient client;
    PaymentGatewayHealth(PaymentClient client) { this.client = client; }

    @Override
    public Health health() {
        try {
            long ms = client.ping(Duration.ofMillis(500));          // short timeout: probes call this often
            return Health.up().withDetail("latencyMs", ms).build();
        } catch (Exception e) {
            return Health.down().withDetail("error", e.getMessage()).build();   // overall status -> 503
        }
    }
}`,
    },
    quiz: [
      {
        question: 'After adding spring-boot-starter-actuator, which endpoint is exposed over HTTP by default?',
        options: ['All of them', 'Only health', 'health and info', 'health, info and metrics'],
        answer: 1,
        explanation: 'Add others to management.endpoints.web.exposure.include explicitly.',
      },
      {
        question: 'Why must management.endpoints.web.exposure.include=* never be public in production?',
        options: ['Exposing everything slows every request down', 'It switches the health endpoint off', 'It exposes env, beans and heapdump', 'It stops Prometheus from scraping metrics'],
        answer: 2,
        explanation: 'Those endpoints reveal configuration and memory contents. Expose only what you need, on an internal port or behind authentication.',
      },
      {
        question: 'A custom HealthIndicator returns DOWN. What does /actuator/health return?',
        options: ['200 with DOWN in the body', '500 Internal Server Error', '404, because the endpoint is hidden', '503 with status DOWN'],
        answer: 3,
        explanation: 'Load balancers then take the instance out of rotation.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is Spring Boot Actuator for?',
        answer: `It adds production endpoints for operating an application: health (with indicators for the database, disk, brokers and your own checks), info, metrics and Prometheus scraping through Micrometer, loggers to change levels at runtime, and diagnostic endpoints such as env, beans, mappings and threaddump. They must be exposed selectively and secured.`,
      },
      {
        question: 'How do you secure Actuator?',
        answer: `Expose only the endpoints you need, move them to a separate management port that is reachable only from the internal network (management.server.port), protect sensitive endpoints with Spring Security roles, show health details only when authorized, and never expose env or heapdump to the internet.`,
      },
    ],
  },

  'health-checks-readiness-and-liveness-probes': {
    exercise: {
      runnable: false,
      prompt: `Configure probes for Kubernetes: liveness must depend only on the application's internal state, while readiness must also include the payment gateway check. During a cache warm-up the application must refuse traffic and then accept it again.

Expected result: when the payment gateway is down, <code>/actuator/health/liveness</code> stays 200 while <code>/actuator/health/readiness</code> returns 503; during warm-up readiness reports OUT_OF_SERVICE.`,
      starterCode: `# TODO: readiness group

@Component
class CacheWarmup {
    // TODO: refuse traffic while warming, accept afterwards
}`,
      hints: [
        'Probe groups are enabled by default in Spring Boot 4; add components to a group with <code>management.endpoint.health.group.readiness.include</code>.',
        '<code>AvailabilityChangeEvent.publish(context, ReadinessState.REFUSING_TRAFFIC)</code> and later <code>ACCEPTING_TRAFFIC</code>.',
      ],
      solution: `# application.properties
management.endpoint.health.group.readiness.include=readinessState,paymentGateway
# liveness keeps only livenessState: a broken dependency must not restart the pod

@Component
class CacheWarmup {
    private final ApplicationContext context;
    private final CourseCache cache;
    CacheWarmup(ApplicationContext context, CourseCache cache) { this.context = context; this.cache = cache; }

    @EventListener(ApplicationReadyEvent.class)
    void warm() {
        AvailabilityChangeEvent.publish(context, ReadinessState.REFUSING_TRAFFIC);   // readiness -> 503
        cache.loadAll();
        AvailabilityChangeEvent.publish(context, ReadinessState.ACCEPTING_TRAFFIC);
    }
}`,
    },
    quiz: [
      {
        question: 'Why must the database not be part of the liveness probe?',
        options: ['An outage would restart every pod', 'Database checks are too slow for probes', 'Liveness ignores health components', 'The check leaks the database password'],
        answer: 0,
        explanation: 'Restarting pods cannot fix the database and only adds load. Dependencies belong in readiness: stop sending traffic, do not restart.',
      },
      {
        question: 'What does Kubernetes do when the readiness probe fails?',
        options: ['Restarts the container with a fresh copy of the image', 'Stops sending it traffic until ready', 'Deletes the deployment', 'Nothing until liveness also fails'],
        answer: 1,
        explanation: 'The pod is removed from the Service endpoints. Liveness failures restart; readiness failures only stop traffic.',
      },
      {
        question: 'Which URLs should Kubernetes probes call?',
        options: ['/actuator/health for both probes, with show-details', 'The root path /', '/actuator/health/liveness and /readiness', '/actuator/info'],
        answer: 2,
        explanation: 'The groups contain different checks for different decisions.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Liveness versus readiness?',
        answer: `Liveness answers "is this process broken beyond repair?" and a failure makes the platform restart it, so it should reflect only internal state such as a deadlock. Readiness answers "can this instance serve requests right now?" and a failure takes it out of load balancing temporarily, for example during start-up, warm-up, shutdown or while a required dependency is unavailable.`,
      },
      {
        question: 'How does Spring Boot support graceful rolling updates?',
        answer: `On shutdown it marks readiness as refusing traffic, stops accepting new requests and lets in-flight ones finish within spring.lifecycle.timeout-per-shutdown-phase (graceful shutdown is the default). Combined with a readiness probe, a short preStop delay and a termination grace period longer than that timeout, the platform drains each pod before stopping it.`,
      },
    ],
  },

  logging: {
    exercise: {
      runnable: false,
      prompt: `Fix the logging in this service method and configure levels: the application's own packages at INFO, SQL at DEBUG only in the <code>dev</code> profile, and a customer id on every log line of the request.

<code>System.out.println("Placing order " + order + " for " + customerId); ... catch (Exception e) { log.error("failed: " + e); }</code>

Expected result: parameterized messages, the stack trace preserved, the customer id in the output, and the MDC cleaned up.`,
      starterCode: `void place(Order order, String customerId) {
    System.out.println("Placing order " + order + " for " + customerId);
    try {
        orders.save(order);
    } catch (Exception e) {
        log.error("failed: " + e);
        throw e;
    }
}`,
      hints: [
        'Use <code>log.info("Placing order {}", order.id())</code>, and pass the exception as the last argument: <code>log.error("...", id, e)</code>.',
        'Put the customer id in the MDC and remove it in a <code>finally</code> block; the built-in <code>sql</code> logging group covers Hibernate SQL.',
      ],
      solution: `private static final Logger log = LoggerFactory.getLogger(OrderService.class);

void place(Order order, String customerId) {
    MDC.put("customerId", customerId);
    try {
        log.info("Placing order {}", order.id());
        orders.save(order);
    } catch (Exception e) {
        log.error("Saving order {} failed", order.id(), e);   // exception last: full stack trace
        throw e;
    } finally {
        MDC.remove("customerId");                               // threads are reused
    }
}

# application.properties
logging.level.root=INFO
logging.level.com.webnest=INFO

# application-dev.properties
logging.level.sql=DEBUG`,
    },
    quiz: [
      {
        question: 'Why use log.debug("Order {}", order) instead of log.debug("Order " + order)?',
        options: ['The output is formatted more nicely in the console', 'SLF4J does not allow concatenation', 'Placeholders encrypt the logged value', 'The message is built only if DEBUG is on'],
        answer: 3,
        explanation: 'Placeholders defer formatting until the level check passes.',
      },
      {
        question: 'log.error("failed: " + e) — what is lost?',
        options: ['The stack trace', 'Nothing, the exception is fully logged', 'The timestamp of the log line', 'The log level'],
        answer: 0,
        explanation: 'Only the exception\'s toString() is logged; pass the exception as the last argument instead. Pass the exception as the last argument.',
      },
      {
        question: 'Where should a containerised Spring Boot app write its logs?',
        options: ['A rotating file inside the container', 'Standard output', 'A table in the application database', 'A network share mounted into the pod'],
        answer: 1,
        explanation: 'The platform\'s log collector picks it up from there. Files inside the container disappear with it.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How is logging set up in Spring Boot?',
        answer: `Code logs through the SLF4J facade, and Logback is the default implementation, configured by Spring Boot with a console pattern and INFO as the root level. logging.level.&lt;package&gt; changes levels, logging.group defines groups (web and sql are built in), logging.file.name adds a rolling file, logging.structured.format produces JSON, and /actuator/loggers changes levels at runtime.`,
      },
      {
        question: 'What should never be logged?',
        answer: `Passwords, tokens, session ids, API keys, card numbers and other secrets or sensitive personal data, and usually not full request or response bodies. Logs are copied to many systems, kept for long periods and read by many people. Log identifiers and outcomes instead, and mask fields when some context is necessary.`,
      },
    ],
  },

  'structured-logging': {
    exercise: {
      runnable: false,
      prompt: `Switch the console output to JSON in the ECS format and log "Order placed" with the order id as a searchable field and the customer id from the MDC. With tracing enabled, the trace id should appear too.

Expected result: one JSON line containing <code>"message":"Order placed"</code>, <code>"orderId":"WN-1001"</code>, <code>"customerId":"c-77"</code> and a <code>traceId</code>.`,
      starterCode: `# TODO: structured format

void orderPlaced(String orderId, String customerId) {
    // TODO
}`,
      hints: [
        '<code>logging.structured.format.console=ecs</code> needs no extra dependency.',
        'SLF4J\'s fluent API adds fields: <code>log.atInfo().addKeyValue("orderId", orderId).log("Order placed")</code>.',
      ],
      solution: `# application.properties
logging.structured.format.console=ecs
spring.application.name=orders

void orderPlaced(String orderId, String customerId) {
    MDC.put("customerId", customerId);
    try {
        log.atInfo()
           .addKeyValue("orderId", orderId)                 // becomes a JSON field
           .log("Order placed");
    } finally {
        MDC.remove("customerId");
    }
}

// Output (one line, shortened):
// {"@timestamp":"...","log":{"level":"INFO","logger":"x.Api"},"service":{"name":"orders",...},
//  "message":"Order placed","traceId":"2d62ef0f...","spanId":"413dd04c...",
//  "customerId":"c-77","orderId":"WN-1001","ecs":{"version":"8.11"}}`,
    },
    quiz: [
      {
        question: 'Which formats does logging.structured.format.console support out of the box?',
        options: ['json only', 'xml, csv and plain text with a JSON header', 'ecs, gelf and logstash', 'yaml and toml'],
        answer: 2,
        explanation: 'Custom formats can be added by implementing a formatter.',
      },
      {
        question: 'Why is structured logging better than building JSON strings by hand?',
        options: ['Hand-built JSON lines are always shorter', 'Logback requires structured output', 'It removes the need for log levels', 'Escaping and fields are handled for you'],
        answer: 3,
        explanation: 'MDC values and key-value pairs also become fields automatically. Hand-built JSON breaks on quotes and newlines in values.',
      },
      {
        question: 'An exception is logged in the repository, the service and the controller. What is the problem?',
        options: ['One failure gives three stack traces', 'None; more logging is always better for debugging', 'Only the last log line is kept', 'Logging at every layer is required'],
        answer: 0,
        explanation: 'The logs become noisy and misleading. Log an exception once, where it is handled.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why use structured (JSON) logs in production?',
        answer: `Log platforms such as Elasticsearch, Loki or Cloud Logging can index fields, so you can filter by level, service, trace id, customer id or order id and build dashboards and alerts, instead of grepping free text. Correlation with traces becomes a click, and multi-line stack traces stay inside one event.`,
      },
      {
        question: 'How do trace ids get into log lines?',
        answer: `With Micrometer Tracing or OpenTelemetry enabled, the current trace and span ids are placed in the logging context for each request, propagated across services by traceparent headers. Structured formats add them as fields automatically, and the default text pattern can show them with logging.pattern.correlation.`,
      },
    ],
  },

  'metrics-with-micrometer-and-prometheus': {
    exercise: {
      runnable: false,
      prompt: `Publish two business metrics: a counter of placed orders tagged by sales channel (web, app), and a timer for checkout duration that reports the 95th percentile. Expose them for Prometheus.

Expected result: <code>/actuator/prometheus</code> contains <code>webnest_orders_placed_total{channel="web"}</code> and <code>webnest_checkout_duration_seconds{quantile="0.95"}</code>.`,
      starterCode: `<!-- TODO: dependency -->
# TODO: exposure

@Service
class OrderMetrics {
    // TODO: register meters once and use them
}`,
      hints: [
        'Add <code>micrometer-registry-prometheus</code> and expose the <code>prometheus</code> endpoint.',
        'Register meters in the constructor; dots in names become underscores, and counters get a <code>_total</code> suffix.',
      ],
      solution: `<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>

# application.properties
management.endpoints.web.exposure.include=health,prometheus

@Service
class OrderMetrics {
    private final MeterRegistry registry;
    private final Timer checkout;

    OrderMetrics(MeterRegistry registry) {
        this.registry = registry;
        this.checkout = Timer.builder("webnest.checkout.duration")
                .publishPercentiles(0.95)
                .register(registry);
    }

    void orderPlaced(String channel, Duration checkoutTime) {   // channel: "web" or "app" only
        registry.counter("webnest.orders.placed", "channel", channel).increment();
        checkout.record(checkoutTime);
    }
}`,
    },
    quiz: [
      {
        question: 'Why must tag values be bounded (for example channel=web|app) and not user ids?',
        options: ['Tag values must be shorter than 16 characters', 'Each value creates a new time series', 'Prometheus rejects numeric tag values', 'It is only a style convention'],
        answer: 1,
        explanation: 'Unbounded values explode memory and storage. This is called a cardinality explosion.',
      },
      {
        question: 'Why look at p95/p99 rather than average latency?',
        options: ['Averages are calculated wrongly', 'Percentiles are cheaper to store', 'Averages hide the slow requests', 'Prometheus cannot compute averages'],
        answer: 2,
        explanation: 'A noticeable share of users experiences the slow tail. A fine average can hide a terrible tail.',
      },
      {
        question: 'How does Prometheus get metrics from a Spring Boot app?',
        options: ['The app pushes them to Prometheus', 'Prometheus reads them from the database', 'Prometheus parses them out of the logs', 'It scrapes /actuator/prometheus'],
        answer: 3,
        explanation: 'OTLP export is the push-based alternative.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is Micrometer?',
        answer: `A vendor-neutral metrics facade for JVM applications, like SLF4J for metrics. Code records Counters, Timers, Gauges and DistributionSummaries against a MeterRegistry, and registries for Prometheus, OTLP, Datadog and others export them. Spring Boot auto-configures it and instruments HTTP requests, JVM, connection pools, caches, executors and more.`,
      },
      {
        question: 'Which metrics would you alert on for a REST service?',
        answer: `The RED signals per endpoint: request rate, error rate (5xx share) and duration percentiles, plus saturation signals such as connection pool usage, thread or event-loop saturation, JVM memory and GC pauses, and business indicators such as orders per minute dropping to zero. Alerts should point to user impact, not every fluctuation.`,
      },
    ],
  },

  'distributed-tracing-with-opentelemetry': {
    exercise: {
      runnable: false,
      prompt: `Trace requests across the <code>orders</code> and <code>payments</code> services with OpenTelemetry in Spring Boot 4: export traces to an OTLP collector at <code>http://otel-collector:4318</code>, sample 10% of requests in production and all of them in development, and make sure calls from orders to payments carry the trace.

Expected result: one trace shows the incoming order request and the outgoing payment call; logs of both services contain the same trace id.`,
      starterCode: `<!-- TODO: dependency -->
# TODO: properties

@Service
class PaymentCaller {
    private final RestClient rest;
    PaymentCaller(/* TODO */) { ... }
}`,
      hints: [
        'Spring Boot 4: <code>spring-boot-starter-opentelemetry</code> and <code>management.opentelemetry.tracing.export.otlp.endpoint</code>.',
        'Build clients from the injected <code>RestClient.Builder</code>; static <code>RestClient.create()</code> skips the instrumentation that adds the traceparent header.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-opentelemetry</artifactId>
</dependency>

# application.properties
spring.application.name=orders
management.opentelemetry.tracing.export.otlp.endpoint=http://otel-collector:4318/v1/traces
management.tracing.sampling.probability=0.1           # 10% in production (the default)

# application-dev.properties
management.tracing.sampling.probability=1.0

# Note: the starter also exports metrics over OTLP by default
# (management.otlp.metrics.export.url); point it at the collector or disable it.

@Service
class PaymentCaller {
    private final RestClient rest;
    PaymentCaller(RestClient.Builder builder) {               // instrumented builder: propagates traceparent
        this.rest = builder.baseUrl("http://payments").build();
    }
}`,
    },
    quiz: [
      {
        question: 'What is the relationship between a trace and a span?',
        options: ['A trace is the journey; spans are its steps', 'They are two names for exactly the same thing', 'A span contains several traces', 'Spans are only recorded for database calls in the request'],
        answer: 0,
        explanation: 'Spans are timed operations linked by parent ids. Every span carries the trace id.',
      },
      {
        question: 'How does the trace context travel from one service to the next over HTTP?',
        options: ['In the JSON request body', 'In the W3C traceparent header', 'In a cookie set by the first service', 'It does not travel between services'],
        answer: 1,
        explanation: 'Instrumented clients add the header. The receiving service continues the same trace.',
      },
      {
        question: 'Why not sample 100% of production traffic?',
        options: ['It is illegal under most data protection laws', 'It breaks the correlation of trace ids in the logs', 'It multiplies backend cost for little insight', 'Sampling cannot be configured in Boot 4'],
        answer: 2,
        explanation: 'Sample a share, and keep 100% in development.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do metrics, logs and traces complement each other?',
        answer: `Metrics tell you that something is wrong (error rate or latency rising) cheaply and over time. Traces show where in a request's path across services the time or error occurs. Logs give the detailed context of individual events. Shared identifiers, such as the trace id in log lines and exemplars on metrics, let you move between them during an investigation.`,
      },
      {
        question: 'What should never go into span attributes?',
        answer: `Personal data, credentials, tokens and request or response bodies. Traces are stored and shared widely across teams and tools. Use identifiers and low-sensitivity attributes (endpoint, status, tenant id where appropriate) and rely on sampling and retention policies.`,
      },
    ],
  },

  'resilience-retries-rate-limits-and-circuit-breakers': {
    exercise: {
      runnable: false,
      prompt: `With the resilience support built into Spring Framework 7, retry a rates lookup up to three times with exponential back-off when the partner answers with a temporary error, never retry invalid input, and allow at most two concurrent report generations.

Expected result: two temporary failures followed by success return the rates after three calls; an <code>IllegalArgumentException</code> fails after one call; six concurrent report requests never run more than two at a time.`,
      starterCode: `@Service
class PartnerClient {
    String fetchRates() { ... }              // may throw TemporaryPartnerException
    String validate(String input) { ... }    // may throw IllegalArgumentException
    void generateReport() { ... }            // heavy
}`,
      hints: [
        'Enable with <code>@EnableResilientMethods</code>; <code>@Retryable(includes = ..., maxRetries = 3, delay = 100, multiplier = 2)</code>.',
        '<code>@ConcurrencyLimit(2)</code> is a bulkhead for a method.',
      ],
      solution: `@Configuration
@EnableResilientMethods
class ResilienceConfig {}

@Service
class PartnerClient {

    @Retryable(includes = TemporaryPartnerException.class,   // only transient failures
               maxRetries = 3, delay = 100, multiplier = 2)    // waits 100, 200, 400 ms
    public String fetchRates() {
        return partner.rates();
    }

    @Retryable(includes = TemporaryPartnerException.class, maxRetries = 3)
    public String validate(String input) {
        return partner.validate(input);                        // IllegalArgumentException is not retried
    }

    @ConcurrencyLimit(2)                                       // at most two at once; others wait
    public void generateReport() {
        reports.build();
    }
}`,
    },
    quiz: [
      {
        question: 'Why is retrying a payment request dangerous without an idempotency key?',
        options: ['Retries make every payment slower', 'Payment requests never fail', 'HTTPS blocks repeated requests', 'A timed-out success charges twice'],
        answer: 3,
        explanation: 'The first request may have succeeded before the timeout. Only retry idempotent operations, or make them idempotent.',
      },
      {
        question: 'The client, the service and the gateway each retry three times. What happens during an outage?',
        options: ['Up to 64 calls per user request', 'The service recovers faster because it gets more traffic', 'Nothing changes', 'The requests are cached'],
        answer: 0,
        explanation: '4 x 4 x 4 calls hit the failing service, making the outage worse. Retry at one layer, with jitter.',
      },
      {
        question: 'What does a circuit breaker do when it is open?',
        options: ['Retries the call faster, with shorter back-off', 'Fails calls at once without calling', 'Queues the calls until the service recovers', 'Restarts the failing service'],
        answer: 1,
        explanation: 'After a wait it lets a few calls through to test recovery. It protects both the caller and the struggling dependency.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Which resilience patterns do you combine for a remote call?',
        answer: `A timeout so calls never hang; retries with exponential back-off and jitter only for transient errors of idempotent operations; a circuit breaker that opens after repeated failures and fails fast; a bulkhead or concurrency limit so one slow dependency cannot exhaust all threads; rate limiting to respect the partner's limits; and an honest fallback, such as cached data marked as stale.`,
      },
      {
        question: 'What changed for resilience in Spring Framework 7?',
        answer: `Core Spring now ships @Retryable (with includes, maxRetries, delay, multiplier, jitter) and @ConcurrencyLimit, enabled with @EnableResilientMethods, plus a programmatic RetryTemplate, so simple retries and bulkheads need no extra library. Circuit breakers and rate limiters still come from Resilience4j, typically through Spring Cloud Circuit Breaker.`,
      },
    ],
  },

  'virtual-threads-in-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `A Spring MVC service spends most of its time waiting for a slow partner API and the database. Enable virtual threads on Java 21+, and protect the partner (which allows 20 concurrent calls) and the database (pool of 20) from the much higher concurrency that virtual threads allow.

Expected result: throughput rises for I/O-bound requests, the partner never sees more than 20 concurrent calls, and requests wait for a database connection instead of failing.`,
      starterCode: `# TODO: enable virtual threads

@Service
class PartnerGateway {
    String quote(String sku) { return rest.get().uri("/quotes/{sku}", sku).retrieve().body(String.class); }
}`,
      hints: [
        '<code>spring.threads.virtual.enabled=true</code> switches Tomcat, <code>@Async</code>, scheduling and listeners to virtual threads.',
        'Limit what is scarce, not the threads: <code>@ConcurrencyLimit(20)</code> on the partner call, and a sized Hikari pool with a connection timeout.',
      ],
      solution: `# application.properties (Java 21 or newer; Java 24+ avoids synchronized pinning)
spring.threads.virtual.enabled=true
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.connection-timeout=5s

@Configuration
@EnableResilientMethods
class ResilienceConfig {}

@Service
class PartnerGateway {
    @ConcurrencyLimit(20)                     // the partner's contract, not a thread pool size
    String quote(String sku) {
        return rest.get().uri("/quotes/{sku}", sku).retrieve().body(String.class);
    }
}`,
    },
    quiz: [
      {
        question: 'Do virtual threads make CPU-bound work faster?',
        options: ['Yes, much faster, because more threads run at once', 'Only on Java 25', 'No; they help I/O-bound work', 'Only inside WebFlux'],
        answer: 2,
        explanation: 'They help when threads mostly wait, not when they compute. CPU-bound work is limited by the number of cores.',
      },
      {
        question: 'Why should virtual threads not be pooled in a fixed-size executor?',
        options: ['Pooling virtual threads is not allowed', 'Pools of virtual threads leak memory', 'Pooled virtual threads break logging', 'A fixed pool reintroduces the limit'],
        answer: 3,
        explanation: 'They are cheap to create; limit scarce resources instead. Create one per task and protect downstream resources.',
      },
      {
        question: 'After enabling virtual threads, the database is overwhelmed. What is missing?',
        options: ['Bounded pools and concurrency limits', 'More platform threads in the Tomcat pool', 'A switch from Spring MVC to WebFlux', 'A bigger heap'],
        answer: 0,
        explanation: 'Limit concurrency towards scarce resources such as the database. Unlimited threads mean unlimited concurrent demand.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What are virtual threads?',
        answer: `Lightweight threads managed by the JVM (Project Loom, final in Java 21). Many virtual threads run on a few carrier platform threads; when a virtual thread blocks on I/O it is unmounted, freeing the carrier. You keep simple blocking code while handling very high numbers of concurrent requests.`,
      },
      {
        question: 'Virtual threads or WebFlux?',
        answer: `For typical request/response services with blocking libraries (JDBC, JPA, RestClient), virtual threads give most of the scalability of reactive programming with familiar code, stack traces and debugging. WebFlux remains useful for streaming, backpressure and fully reactive stacks. Neither removes the need to limit load on databases and partners.`,
      },
    ],
  },

  'production-configuration': {
    exercise: {
      runnable: false,
      prompt: `The payments client needs <code>payments.api-key</code> and <code>payments.base-url</code>. In production they come from files mounted by the platform under <code>/run/secrets</code>; in CI they come from environment variables. The application must refuse to start if either value is missing.

Expected result: with the files mounted the values are bound; with <code>PAYMENTS_APIKEY</code> and <code>PAYMENTS_BASEURL</code> set they are bound too; with neither, start-up fails with a binding error naming the property.`,
      starterCode: `// TODO: typed, validated properties

# TODO: application.properties`,
      hints: [
        'Use a <code>@ConfigurationProperties("payments")</code> record with <code>@Validated</code> and <code>@NotBlank</code> fields; never give secrets a default.',
        '<code>spring.config.import=optional:configtree:/run/secrets/</code> turns <code>/run/secrets/payments/api-key</code> into <code>payments.api-key</code>.',
      ],
      solution: `@ConfigurationProperties("payments")
@Validated
public record PaymentsProperties(@NotBlank String apiKey, @NotBlank String baseUrl) {}

@SpringBootApplication
@ConfigurationPropertiesScan
public class ShopApplication { ... }

# application.properties
spring.config.import=optional:configtree:/run/secrets/

# Production: files mounted by the platform
#   /run/secrets/payments/api-key
#   /run/secrets/payments/base-url
# CI: environment variables, bound by relaxed binding (no placeholder lines needed)
#   PAYMENTS_APIKEY=...   PAYMENTS_BASEURL=https://pay.example
# Neither: APPLICATION FAILED TO START - "Binding to target ... payments failed"`,
    },
    quiz: [
      {
        question: 'Which source wins: a command-line argument --server.port=9000 or SERVER_PORT=8081 in the environment?',
        options: ['The environment variable SERVER_PORT', 'The command-line argument', 'The value in application.properties', 'Whichever source is read last'],
        answer: 1,
        explanation: 'Command-line arguments have higher precedence than environment variables.',
      },
      {
        question: 'Why is ${DB_PASSWORD:changeme} dangerous?',
        options: ['The placeholder syntax is invalid in properties files', 'It writes the password to the log', 'A forgotten variable runs with a known password', 'It disables the connection pool when the variable is unset'],
        answer: 2,
        explanation: 'Production would start silently with "changeme". Required secrets should have no default and be validated at start-up.',
      },
      {
        question: 'Which environment variable binds to spring.datasource.url?',
        options: ['spring.datasource.url', 'DATASOURCE-URL', 'SpringDatasourceUrl', 'SPRING_DATASOURCE_URL'],
        answer: 3,
        explanation: 'Relaxed binding: upper case, dots and dashes become underscores (dashes are removed).',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you manage configuration across environments?',
        answer: `Keep shared defaults in application.properties, environment differences in profile files or the platform's configuration (environment variables, ConfigMaps), and secrets in a secret manager or mounted files. Bind them to typed @ConfigurationProperties with validation so misconfiguration fails fast at start-up, and test the production profile before deploying.`,
      },
      {
        question: 'What do you change from development defaults for production?',
        answer: `Pool sizes and timeouts for databases and HTTP clients, log levels (own packages at INFO, frameworks at WARN), Actuator exposure (health, info, metrics only, on an internal port), error details hidden from responses, forwarded headers behind proxies, ddl-auto=validate with migrations, and confirmation that graceful shutdown timing fits the platform.`,
      },
    ],
  },

  'docker-deployment-concepts': {
    exercise: {
      runnable: false,
      prompt: `Write a production Dockerfile for a Spring Boot 4 application on Java 21: build with Maven in one stage, run on a JRE in the next, split the jar into layers so code changes do not re-ship dependencies, run as a non-root user, size the heap from the container limit, and make sure SIGTERM reaches the JVM.

Expected result: a two-stage Dockerfile whose final image contains only the JRE and the extracted application layers.`,
      starterCode: `# TODO: build stage
# TODO: runtime stage`,
      hints: [
        'Use a <code>maven:3.9-eclipse-temurin-21</code> (or the project\'s <code>./mvnw</code>) for building; <code>java -Djarmode=tools -jar app.jar extract --layers --launcher</code> splits the jar.',
        'Copy the layers in the order dependencies, spring-boot-loader, snapshot-dependencies, application, and use the exec form of ENTRYPOINT with <code>org.springframework.boot.loader.launch.JarLauncher</code>.',
      ],
      solution: `# ---- build stage
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml .
# cached until pom.xml changes
RUN mvn -q dependency:go-offline
COPY src src
RUN mvn -q -DskipTests package \\
 && java -Djarmode=tools -jar target/*.jar extract --layers --launcher --destination extracted

# ---- runtime stage
FROM eclipse-temurin:21-jre
RUN useradd --system --uid 1001 spring
USER spring
WORKDIR /app
COPY --from=build /workspace/extracted/dependencies/ ./
COPY --from=build /workspace/extracted/spring-boot-loader/ ./
COPY --from=build /workspace/extracted/snapshot-dependencies/ ./
# the application layer is the only one that changes on most builds
COPY --from=build /workspace/extracted/application/ ./
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75"
EXPOSE 8080
# exec form: the JVM is PID 1 and receives SIGTERM directly
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]`,
    },
    quiz: [
      {
        question: 'Why use the exec form ENTRYPOINT ["java", ...] instead of ENTRYPOINT java -jar app.jar?',
        options: ['The shell form does not forward SIGTERM', 'The exec form is shorter to write and easier to read', 'The shell form makes builds slower', 'Docker requires the exec form for Java images'],
        answer: 0,
        explanation: 'The JVM runs under /bin/sh, so graceful shutdown never runs. The JVM must receive the stop signal directly.',
      },
      {
        question: 'Why split the jar into layers?',
        options: ['To make the jar file itself noticeably smaller', 'Unchanged dependency layers stay cached', 'Layered jars start faster', 'Java 21 requires layered jars'],
        answer: 1,
        explanation: 'A code change then ships only a small application layer. One fat-jar layer re-uploads every dependency on each build.',
      },
      {
        question: 'Why build in a Maven/JDK stage and run on a JRE image?',
        options: ['A JRE runs the same code faster than a JDK', 'Maven cannot run in production', 'A smaller image without build tools', 'JDK base images are not allowed in registries'],
        answer: 2,
        explanation: 'Leaving out the compiler and build tools also reduces the attack surface. Multi-stage builds keep build tools out of the runtime image.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you containerise a Spring Boot application well?',
        answer: `Use a multi-stage build or Buildpacks; run on a small JRE base image as a non-root user; split the jar into layers for caching; size memory with MaxRAMPercentage instead of a fixed -Xmx equal to the limit; use the exec form of ENTRYPOINT so SIGTERM triggers graceful shutdown; inject configuration and secrets at run time; tag images by version or commit; and rebuild regularly for security patches.`,
      },
      {
        question: 'Why should configuration not be baked into the image?',
        answer: `The same image should move unchanged from test to staging to production, so what you tested is what you run. Environment-specific values and secrets therefore come from environment variables, mounted files or a secret manager at run time; secrets baked into an image leak to everyone who can pull it.`,
      },
    ],
  },

  'building-container-images-with-buildpacks': {
    exercise: {
      runnable: false,
      prompt: `Build an OCI image of the application without a Dockerfile using Cloud Native Buildpacks: name it <code>registry.webnest.example/orders</code> tagged with the project version, use Java 21, and set the JVM's active processor count for the build. Then show the command that builds a GraalVM native image instead.

Expected result: a plugin configuration plus two commands; the image runs as a non-root user with a container-aware memory calculator.`,
      starterCode: `<plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
    <!-- TODO -->
</plugin>`,
      hints: [
        'Configure <code>&lt;image&gt;&lt;name&gt;...&lt;/name&gt;&lt;env&gt;...&lt;/env&gt;&lt;/image&gt;</code>; <code>BP_JVM_VERSION</code> selects the Java version.',
        'Build with <code>./mvnw spring-boot:build-image</code>; add <code>-Pnative</code> for a native image (requires the GraalVM native build tools plugin).',
      ],
      solution: `<plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
    <configuration>
        <image>
            <name>registry.webnest.example/orders:\${project.version}</name>
            <env>
                <BP_JVM_VERSION>21</BP_JVM_VERSION>
                <BPE_DELIM_JAVA_TOOL_OPTIONS xml:space="preserve"> </BPE_DELIM_JAVA_TOOL_OPTIONS>
                <BPE_APPEND_JAVA_TOOL_OPTIONS>-XX:ActiveProcessorCount=2</BPE_APPEND_JAVA_TOOL_OPTIONS>
            </env>
        </image>
    </configuration>
</plugin>

# JVM image (needs a running Docker-compatible daemon)
./mvnw spring-boot:build-image

# GraalVM native image
./mvnw -Pnative spring-boot:build-image`,
    },
    quiz: [
      {
        question: 'What does spring-boot:build-image need on the build machine?',
        options: ['A local GraalVM installation', 'A Kubernetes cluster', 'Nothing beyond Maven and a JDK', 'A Docker-compatible daemon'],
        answer: 3,
        explanation: 'The buildpacks run inside containers.',
      },
      {
        question: 'What do Paketo buildpacks add compared with copying a jar into a base image?',
        options: ['A maintained JRE, layers and non-root user', 'Nothing beyond what a plain base image already has', 'A database for the application', 'The source code of the application'],
        answer: 0,
        explanation: 'They also add a memory calculator for container limits. Rebuilding regularly picks up patched base layers.',
      },
      {
        question: 'Why avoid tagging images only as latest?',
        options: ['Pulling latest is slower', 'You cannot tell which version runs', 'Registries reject the latest tag', 'The latest tag breaks layer caching'],
        answer: 1,
        explanation: 'Rollbacks also become unreliable. Tag with the version or commit SHA.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Dockerfile or Buildpacks?',
        answer: `Buildpacks produce secure, consistent images with no Dockerfile to maintain: a patched JRE, layering, memory calculation and non-root users come for free, and base layers can be rebased for security fixes. A Dockerfile gives full control for unusual needs (extra OS packages, custom layouts). Many teams use Buildpacks by default and Dockerfiles for exceptions.`,
      },
      {
        question: 'How do you keep container images secure over time?',
        answer: `Use minimal, maintained base images, scan images in CI for known vulnerabilities, rebuild regularly (not only when code changes) so OS and JRE patches are included, run as non-root with a read-only file system where possible, keep secrets out of images, and pin images by version or digest in deployments.`,
      },
    ],
  },

  'spring-boot-3-and-graalvm-native-images': {
    exercise: {
      runnable: false,
      prompt: `A class is loaded by name at run time (<code>Class.forName(config.reportClass())</code>) and its JSON is read by reflection, so it works on the JVM but fails in a native image. Register the hints Spring AOT needs, and show how to build and run the native executable and how to keep fast local development.

Expected result: a <code>RuntimeHintsRegistrar</code> registered with <code>@ImportRuntimeHints</code>, and the build commands.`,
      starterCode: `public class MonthlyReport { ... }            // created by reflection

@Configuration
class ReportConfig {
    // TODO: hints
}`,
      hints: [
        'Implement <code>RuntimeHintsRegistrar</code> and call <code>hints.reflection().registerType(MonthlyReport.class, MemberCategory.values())</code>.',
        'Native compilation: <code>./mvnw -Pnative native:compile</code> (GraalVM installed) or <code>./mvnw -Pnative spring-boot:build-image</code>. Develop on the JVM.',
      ],
      solution: `@Configuration
@ImportRuntimeHints(ReportConfig.ReportHints.class)
class ReportConfig {

    static class ReportHints implements RuntimeHintsRegistrar {
        @Override
        public void registerHints(RuntimeHints hints, ClassLoader classLoader) {
            hints.reflection().registerType(MonthlyReport.class, MemberCategory.values());
        }
    }
}

// For types only serialised to JSON, @RegisterReflectionForBinding(MonthlyReport.class) is enough.

# Build a native executable with a local GraalVM
./mvnw -Pnative native:compile
./target/orders                       # starts in a fraction of a second

# Or build a native container image
./mvnw -Pnative spring-boot:build-image

# Everyday development stays on the JVM
./mvnw spring-boot:run`,
    },
    quiz: [
      {
        question: 'What is the main benefit of a GraalVM native image?',
        options: ['Higher peak throughput in every case', 'Smaller source code', 'Faster start-up and less memory', 'Tests are no longer needed'],
        answer: 2,
        explanation: 'Peak throughput can be lower than a warmed-up JIT.',
      },
      {
        question: 'Why can reflection-heavy libraries fail in a native image?',
        options: ['Java removed reflection in version 21 for native code', 'GraalVM has no JSON support', 'They only run on Java 8', 'Only classes known at build time exist'],
        answer: 3,
        explanation: 'The closed-world compilation includes only registered classes and members unless hints add them. Spring AOT generates many hints; your own dynamic code may need more.',
      },
      {
        question: 'A native executable is built on Linux. Can it run on Windows?',
        options: ['No; native executables are platform-specific', 'Yes', 'Only inside the JVM', 'Only with Docker Desktop on Windows natively'],
        answer: 0,
        explanation: 'Build per target platform, typically inside a Linux container image.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does Spring Boot support native images?',
        answer: `At build time Spring AOT evaluates the application context and generates source code for bean definitions plus reflection, proxy, resource and serialisation hints. The GraalVM native-image tool then compiles the application with those hints into a standalone executable. Additional hints for your own dynamic code come from RuntimeHintsRegistrar or annotations such as @RegisterReflectionForBinding.`,
      },
      {
        question: 'When would you choose a native image, and when not?',
        answer: `Native images suit serverless functions, scale-to-zero services, CLIs and many small instances where start-up time and memory dominate cost. Long-running, throughput-heavy services often do better on the JVM with JIT optimisation, faster builds and easier debugging. Library compatibility and build time also weigh in.`,
      },
    ],
  },

  'deploying-to-kubernetes': {
    exercise: {
      runnable: false,
      prompt: `Write a Kubernetes Deployment for the <code>orders</code> image with three replicas: 1 GiB memory limit with a heap that leaves room for non-heap memory, a startup probe for slow start-ups, liveness and readiness probes on Spring Boot's health groups, configuration from a ConfigMap and the database password from a Secret, and zero-downtime rolling updates.

Expected result: probes use <code>/actuator/health/liveness</code> and <code>/actuator/health/readiness</code>, and the termination grace period is longer than Spring's 30-second shutdown phase.`,
      starterCode: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  # TODO`,
      hints: [
        'Spring Boot enables the probe groups by default; set <code>-XX:MaxRAMPercentage=75</code> through <code>JAVA_TOOL_OPTIONS</code>.',
        'A <code>preStop</code> sleep gives load balancers time to stop routing before shutdown begins; <code>terminationGracePeriodSeconds</code> must cover it plus the shutdown phase.',
      ],
      solution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 3
  selector:
    matchLabels: { app: orders }
  template:
    metadata:
      labels: { app: orders }
    spec:
      terminationGracePeriodSeconds: 45          # > preStop (10 s) + shutdown phase (30 s)
      containers:
        - name: orders
          image: registry.webnest.example/orders:1.4.2
          ports:
            - containerPort: 8080
          env:
            - name: JAVA_TOOL_OPTIONS
              value: "-XX:MaxRAMPercentage=75"
            - name: SPRING_DATASOURCE_PASSWORD
              valueFrom:
                secretKeyRef: { name: orders-db, key: password }
          envFrom:
            - configMapRef: { name: orders-config }
          resources:
            requests: { cpu: "500m", memory: "1Gi" }
            limits: { memory: "1Gi" }
          startupProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            failureThreshold: 30
            periodSeconds: 2                     # up to 60 s to start
          livenessProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            periodSeconds: 10
          readinessProbe:
            httpGet: { path: /actuator/health/readiness, port: 8080 }
            periodSeconds: 5
          lifecycle:
            preStop:
              exec: { command: ["sh", "-c", "sleep 10"] }`,
    },
    quiz: [
      {
        question: 'A slow-starting app keeps being killed during start-up by its liveness probe. What fixes it?',
        options: ['Remove the liveness probe', 'Add a startupProbe', 'Increase the number of replicas', 'Use a bigger container image'],
        answer: 1,
        explanation: 'Liveness and readiness only start after the startup probe succeeds. The startup probe gives the app time without weakening liveness later.',
      },
      {
        question: 'The memory limit is 1 GiB and -Xmx1g is set. What is likely?',
        options: ['Optimal use of the memory', 'Faster garbage collection, because the heap is large', 'The container is OOMKilled', 'Nothing noticeable'],
        answer: 2,
        explanation: 'Metaspace, thread stacks and buffers need memory beyond the heap. Leave headroom; MaxRAMPercentage=75 is a common choice.',
      },
      {
        question: 'Where should the database password come from?',
        options: ['A ConfigMap mounted as an environment variable', 'The image', 'An annotation', 'A Secret, never plain in Git'],
        answer: 3,
        explanation: 'Ideally synced from a secret manager. ConfigMaps are for non-sensitive configuration.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you achieve zero-downtime rolling updates for Spring Boot on Kubernetes?',
        answer: `Use a readiness probe on /actuator/health/readiness so new pods get traffic only when ready; a rolling update strategy with surge capacity; graceful shutdown (the default) with a preStop delay so endpoints are removed before the app stops accepting requests; and terminationGracePeriodSeconds longer than the preStop delay plus spring.lifecycle.timeout-per-shutdown-phase.`,
      },
      {
        question: 'What changes when an application runs as several replicas?',
        answer: `Local state is no longer shared: in-memory caches can disagree, sessions must be stateless or stored centrally, scheduled jobs need distributed locks, WebSocket brokers need a relay, connection pools multiply against the database limit, and uploads must go to shared storage. Design for any instance to handle any request.`,
      },
    ],
  },

  'ci-cd-with-github-actions': {
    exercise: {
      runnable: false,
      prompt: `Write a GitHub Actions workflow for a Spring Boot 4 project on Java 21: on every push and pull request, build and run all tests (including Testcontainers integration tests) with a cached Maven repository; on pushes to <code>main</code>, also build an image tagged with the commit SHA and push it to GitHub Container Registry, then deploy to staging.

Expected result: one workflow file with a test job and a dependent publish job that runs only on <code>main</code>; credentials come from the built-in token and secrets.`,
      starterCode: `name: ci
on:
  # TODO
jobs:
  # TODO`,
      hints: [
        '<code>actions/setup-java</code> with <code>cache: maven</code> caches dependencies; GitHub-hosted Ubuntu runners have Docker, so Testcontainers works.',
        'Use <code>needs: test</code> and <code>if: github.ref == \'refs/heads/main\'</code>; tag with <code>${{ github.sha }}</code>.',
      ],
      solution: `name: ci
on:
  push:
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '21'
          cache: maven
      - run: ./mvnw -B verify                 # unit, slice and Testcontainers tests

  publish:
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: '21', cache: maven }
      - name: Log in to GHCR
        run: echo "\${{ secrets.GITHUB_TOKEN }}" | docker login ghcr.io -u \${{ github.actor }} --password-stdin
      - name: Build and push image
        run: |
          ./mvnw -B -DskipTests spring-boot:build-image \\
            -Dspring-boot.build-image.imageName=ghcr.io/\${{ github.repository }}:\${{ github.sha }}
          docker push ghcr.io/\${{ github.repository }}:\${{ github.sha }}
      - name: Deploy to staging
        run: ./deploy.sh staging \${{ github.sha }}
        env:
          DEPLOY_TOKEN: \${{ secrets.STAGING_DEPLOY_TOKEN }}`,
    },
    quiz: [
      {
        question: 'Why tag images with the commit SHA?',
        options: ['You know exactly which code runs', 'A SHA is shorter than a semantic version number', 'Registries require SHA tags', 'SHA tags make pulls faster'],
        answer: 0,
        explanation: 'You can also roll back to a specific build. latest says nothing about what is deployed.',
      },
      {
        question: 'Where should deployment credentials live?',
        options: ['In the workflow YAML itself', 'In GitHub encrypted secrets', 'In the repository README', 'In application.properties'],
        answer: 1,
        explanation: 'Reference them as ${{ secrets.NAME }}, or use OIDC federation. Secrets are masked in logs and not visible in the repository.',
      },
      {
        question: 'Can Testcontainers integration tests run on GitHub-hosted Ubuntu runners?',
        options: ['No', 'Only with a paid plan that includes Docker support', 'Yes; Docker is available', 'Only for H2'],
        answer: 2,
        explanation: 'There is no reason to skip them in CI.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What belongs in a CI pipeline for a Spring Boot service?',
        answer: `Compile and run unit, slice and integration tests on every change; static checks and dependency vulnerability scanning; building a versioned artifact or image tagged with the commit; publishing to a registry; automatic deployment to a staging environment with smoke tests; and a protected, approved promotion of the same image to production. Keep it fast with caching and parallel jobs.`,
      },
      {
        question: 'Why deploy the same image to staging and production?',
        answer: `Rebuilding for each environment can produce a different artifact (different dependency resolution, base image or build machine), so what was tested would not be what runs. Promote one immutable image by its tag or digest and vary only configuration, which keeps releases reproducible and rollbacks simple.`,
      },
    ],
  },
}
