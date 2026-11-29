// Hand-written practice for the Spring Boot course: messaging and async, reactive, and testing (checked on Spring Boot 4.1.1).
export const practiceSpringBoot6 = {
  'async-processing-with-async': {
    exercise: {
      runnable: false,
      prompt: `A dashboard needs a student's profile and their courses, each from a lookup that takes about 500 ms. Run both lookups in parallel with <code>@Async</code>, combine the results, and make the request's MDC value <code>requestId</code> visible in the async threads' logs.

Expected result: the dashboard loads in about 500 ms instead of 1000 ms, and log lines written inside the lookups carry the same <code>requestId</code>.`,
      starterCode: `@Service
class SlowLookups {
    String profile(long id) { /* 500 ms */ }
    List<String> courses(long id) { /* 500 ms */ }
}

@Service
class DashboardService {
    Dashboard load(long id) {
        // TODO: run both in parallel and combine
    }
}

// TODO: enable async and propagate MDC`,
      hints: [
        'Return <code>CompletableFuture&lt;T&gt;</code> from the <code>@Async</code> methods and join both with <code>CompletableFuture.allOf(...)</code>.',
        'A <code>TaskDecorator</code> bean is applied by Spring Boot to its <code>applicationTaskExecutor</code>; copy the MDC map in it.',
      ],
      solution: `@Configuration
@EnableAsync
class AsyncConfig {
    @Bean
    TaskDecorator mdcTaskDecorator() {
        return runnable -> {
            Map<String, String> context = MDC.getCopyOfContextMap();   // captured on the calling thread
            return () -> {
                if (context != null) MDC.setContextMap(context);
                try { runnable.run(); } finally { MDC.clear(); }      // never leak into the next task
            };
        };
    }
}

@Service
class SlowLookups {
    @Async
    public CompletableFuture<String> profile(long id) {
        return CompletableFuture.completedFuture(loadProfile(id));
    }

    @Async
    public CompletableFuture<List<String>> courses(long id) {
        return CompletableFuture.completedFuture(loadCourses(id));
    }
}

@Service
class DashboardService {
    private final SlowLookups lookups;                          // another bean: calls go through the proxy
    DashboardService(SlowLookups lookups) { this.lookups = lookups; }

    Dashboard load(long id) {
        CompletableFuture<String> profile = lookups.profile(id);       // both start immediately
        CompletableFuture<List<String>> courses = lookups.courses(id);
        CompletableFuture.allOf(profile, courses).join();
        return new Dashboard(profile.join(), courses.join());
    }
}`,
    },
    quiz: [
      {
        question: 'Without @EnableAsync, what does an @Async method do?',
        options: ['Throws an exception saying async support is off', 'Runs synchronously on the caller\'s thread', 'Runs on a new thread anyway', 'Is never called at all'],
        answer: 1,
        explanation: 'The annotation is only processed when async support is enabled.',
      },
      {
        question: 'An app with a WebSocket message broker also uses @Async. Which executor runs the @Async methods in Spring Boot 4.1?',
        options: ['applicationTaskExecutor, as in any Boot app', 'The broker\'s clientInboundChannelExecutor', 'SimpleAsyncTaskExecutor', 'The caller\'s thread, because async is disabled'],
        answer: 2,
        explanation: 'Boot does not create applicationTaskExecutor when other Executor beans exist. Declare your own ThreadPoolTaskExecutor named taskExecutor when the context has other executors.',
      },
      {
        question: 'Why is @Async a poor fit for sending invoices that must never be lost?',
        options: ['@Async methods are too slow for email', '@Async methods cannot send email', 'The caller blocks until the email is sent', 'Queued tasks are lost on a restart or crash'],
        answer: 3,
        explanation: 'They live only in memory. Use a durable message broker or an outbox table for work that must survive restarts.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does @Async work?',
        answer: `With @EnableAsync, Spring wraps beans that have @Async methods in a proxy. A call through the proxy submits the method body to a TaskExecutor (Spring Boot's applicationTaskExecutor by default) and returns immediately: void methods return nothing, and methods returning CompletableFuture let the caller wait for or compose the result. Self-calls bypass the proxy and run synchronously.`,
      },
      {
        question: 'How do you handle exceptions from @Async methods?',
        answer: `For methods returning CompletableFuture the exception completes the future exceptionally, so the caller handles it with join/get or exceptionally/handle. For void methods there is no caller to receive it, so configure an AsyncUncaughtExceptionHandler (through AsyncConfigurer) that logs and alerts; otherwise failures disappear into the logs.`,
      },
    ],
  },

  'scheduling-tasks-with-scheduled': {
    exercise: {
      runnable: false,
      prompt: `Write a job that deletes expired password-reset tokens every night at 02:30 India time. The schedule must come from configuration so it can be changed or switched off per environment without a code change.

Expected result: the next run after 23:00 on 29 November is 02:30 on 30 November IST, and setting the property to <code>-</code> disables the job.`,
      starterCode: `@Component
class TokenCleanupJob {
    private final ResetTokenRepository tokens;
    TokenCleanupJob(ResetTokenRepository tokens) { this.tokens = tokens; }

    // TODO
    void removeExpiredTokens() { ... }
}`,
      hints: [
        'Spring cron expressions have six fields, starting with seconds: <code>0 30 2 * * *</code>.',
        'Use a placeholder with a default, <code>${cleanup.cron:0 30 2 * * *}</code>, plus <code>zone = "Asia/Kolkata"</code>; the value <code>-</code> disables a cron trigger.',
      ],
      solution: `@Configuration
@EnableScheduling
class SchedulingConfig {}

@Component
class TokenCleanupJob {
    private final ResetTokenRepository tokens;
    private final Clock clock;
    TokenCleanupJob(ResetTokenRepository tokens, Clock clock) { this.tokens = tokens; this.clock = clock; }

    @Scheduled(cron = "\${cleanup.cron:0 30 2 * * *}", zone = "Asia/Kolkata")
    void removeExpiredTokens() {
        tokens.deleteExpiredBefore(Instant.now(clock));      // logic stays testable without waiting
    }
}

# application-test.properties: never run during tests
cleanup.cron=-`,
    },
    quiz: [
      {
        question: 'What does Spring do with the Unix-style cron "30 2 * * *"?',
        options: ['Fails: a cron needs 6 fields', 'Runs at 02:30 every night, as in Unix cron', 'Runs every 30 seconds', 'Ignores the job without a warning'],
        answer: 0,
        explanation: 'The message is "Cron expression must consist of 6 fields (found 5 ...)". Spring expressions start with a seconds field.',
      },
      {
        question: 'Three instances of the app run the same @Scheduled job. How often does it run each night?',
        options: ['Once, because Spring coordinates instances', 'Three times, once per instance', 'It alternates between instances each night', 'Never, because the jobs block each other'],
        answer: 1,
        explanation: 'Use a distributed lock such as ShedLock to run it once. Scheduling is per JVM.',
      },
      {
        question: 'fixedDelay = 60000 versus fixedRate = 60000: what is the difference?',
        options: ['There is no difference between them', 'fixedRate is measured in seconds, not milliseconds', 'fixedDelay waits after a run ends; fixedRate does not', 'fixedDelay starts runs in parallel'],
        answer: 2,
        explanation: 'fixedDelay waits 60 s after the previous run ends; fixedRate starts every 60 s regardless of run time. fixedDelay suits polling where runs must not overlap.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you run scheduled jobs safely in a multi-instance deployment?',
        answer: `Use a distributed lock so only one instance runs each execution (ShedLock with a database or Redis table is common), make the job idempotent in case a run is repeated, keep it short or split it into batches, and record its outcome. Alternatives are a dedicated scheduler service or a platform scheduler such as a Kubernetes CronJob.`,
      },
      {
        question: 'Why should a scheduled method contain little logic?',
        answer: `The annotated method is hard to test because its trigger is time. Put the work in a service method that takes its inputs (and a Clock) explicitly and call it from the scheduled method. Tests then call the service directly, and the schedule itself is configuration.`,
      },
    ],
  },

  'spring-application-events': {
    exercise: {
      runnable: false,
      prompt: `When an order is placed, send a confirmation email, but only if the order really commits. Publish an <code>OrderPlaced</code> event from <code>OrderService.place(...)</code> and handle it in a separate component.

Expected result: a successful order produces one email; an order whose transaction rolls back (payment failure) produces none.`,
      starterCode: `public record OrderPlaced(long orderId, String email) {}

@Service
class OrderService {
    @Transactional
    public long place(String email, boolean paymentFails) {
        // save the order, publish the event, maybe fail
    }
}

@Component
class ConfirmationMailer {
    // TODO
}`,
      hints: [
        'Inject <code>ApplicationEventPublisher</code> and call <code>publishEvent(new OrderPlaced(...))</code>.',
        'A plain <code>@EventListener</code> runs immediately inside the transaction; <code>@TransactionalEventListener(phase = AFTER_COMMIT)</code> waits for the commit.',
      ],
      solution: `@Service
class OrderService {
    private final OrderRepository orders;
    private final ApplicationEventPublisher events;
    OrderService(OrderRepository orders, ApplicationEventPublisher events) { this.orders = orders; this.events = events; }

    @Transactional
    public long place(String email, boolean paymentFails) {
        Order order = orders.save(new Order(email));
        events.publishEvent(new OrderPlaced(order.getId(), email));   // ids and values, not the entity
        if (paymentFails) {
            throw new IllegalStateException("payment failed");        // rollback: the listener never runs
        }
        return order.getId();
    }
}

@Component
class ConfirmationMailer {
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    void onOrderPlaced(OrderPlaced event) {
        mail.sendConfirmation(event.email(), event.orderId());
    }
}`,
    },
    quiz: [
      {
        question: 'An event with a @TransactionalEventListener is published outside any transaction. What happens?',
        options: ['The listener runs immediately instead', 'An IllegalStateException is thrown', 'It waits for the next transaction', 'The listener is skipped'],
        answer: 3,
        explanation: 'Set fallbackExecution = true to run it anyway. There is no commit to wait for.',
      },
      {
        question: 'By default, on which thread does an @EventListener run?',
        options: ['The publisher\'s thread, synchronously', 'A background thread from the task executor', 'The scheduler thread', 'A new virtual thread per event'],
        answer: 0,
        explanation: 'Add @Async to the listener for background execution.',
      },
      {
        question: 'Why publish ids and values rather than JPA entities in events?',
        options: ['Entities cannot be published as events', 'Listeners may read lazy data too late', 'Ids are faster to serialise than entities', 'Spring forbids entity classes as events'],
        answer: 1,
        explanation: 'Async or after-commit listeners can touch lazy associations after the session has closed. Small immutable records are safe in every listener.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When do you use application events?',
        answer: `To decouple a main operation from its side effects inside one application: the order module publishes OrderPlaced, and mail, analytics or loyalty listeners react without OrderService knowing them. They are in-memory and synchronous by default, so for guaranteed delivery or other services use Spring Modulith's event publication registry or a message broker.`,
      },
      {
        question: 'Why is sending email from a plain @EventListener inside a transaction risky?',
        answer: `The listener runs before the transaction commits. If the transaction later rolls back, the customer has already received an email for an order that does not exist. @TransactionalEventListener with AFTER_COMMIT runs only after a successful commit; combined with @Async it also keeps slow mail servers out of the request.`,
      },
    ],
  },

  'apache-kafka-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Publish <code>OrderPlaced</code> events to the topic <code>orders</code> as JSON, keyed by order id, with full acknowledgement. Consume them in the <code>email-service</code> group so that a failing record is retried twice with a one-second pause and then moved to a dead-letter topic, and a redelivered event never sends a second email.

Expected result: events for the same order keep their order; a poison record ends up in <code>orders-dlt</code> after three attempts; duplicates are ignored.`,
      starterCode: `# TODO: application.yml for producer and consumer

@Service
class OrderEvents {
    // TODO: publish with KafkaTemplate
}

@Component
class EmailListener {
    // TODO: idempotent @KafkaListener
}

// TODO: error handler`,
      hints: [
        'Spring Boot 4 uses <code>spring-boot-starter-kafka</code> and the Jackson 3 based <code>JacksonJsonSerializer</code> / <code>JacksonJsonDeserializer</code>.',
        'A <code>DefaultErrorHandler</code> bean with <code>new DeadLetterPublishingRecoverer(template)</code> and <code>new FixedBackOff(1000L, 2)</code> is picked up by Boot\'s listener container factory; the default dead-letter topic is <code>&lt;topic&gt;-dlt</code>.',
      ],
      solution: `# application.yml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.springframework.kafka.support.serializer.JacksonJsonSerializer
      acks: all
      properties:
        enable.idempotence: true
    consumer:
      group-id: email-service
      auto-offset-reset: earliest
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.springframework.kafka.support.serializer.ErrorHandlingDeserializer
      properties:
        spring.deserializer.value.delegate.class: org.springframework.kafka.support.serializer.JacksonJsonDeserializer
        spring.json.trusted.packages: com.webnest.orders

@Service
class OrderEvents {
    private final KafkaTemplate<String, OrderPlaced> kafka;
    OrderEvents(KafkaTemplate<String, OrderPlaced> kafka) { this.kafka = kafka; }

    void publish(OrderPlaced event) {
        kafka.send("orders", event.orderId(), event);   // same key -> same partition -> ordered
    }
}

@Configuration
class KafkaErrorConfig {
    @Bean
    DefaultErrorHandler errorHandler(KafkaTemplate<Object, Object> template) {
        return new DefaultErrorHandler(new DeadLetterPublishingRecoverer(template),   // -> orders-dlt
                                       new FixedBackOff(1000L, 2));                     // 1 try + 2 retries
    }
}

@Component
class EmailListener {
    private final ProcessedEvents processed;    // table with a unique event id column
    private final Mailer mailer;
    EmailListener(ProcessedEvents processed, Mailer mailer) { this.processed = processed; this.mailer = mailer; }

    @KafkaListener(topics = "orders")
    @Transactional
    void on(OrderPlaced event) {
        if (!processed.markIfNew(event.eventId())) {
            return;                              // redelivered: already handled
        }
        mailer.sendConfirmation(event);
    }
}`,
    },
    quiz: [
      {
        question: 'Why give every event for an order the same key?',
        options: ['Kafka rejects records without a key', 'Keys enable compression of the batch', 'Same key, same partition: order is kept', 'Keyed records are consumed faster'],
        answer: 2,
        explanation: 'Ordering is only guaranteed within a partition.',
      },
      {
        question: 'A consumer crashes after sending an email but before committing the offset. What happens on restart?',
        options: ['The record is skipped', 'Kafka deletes the record', 'The broker moves it to the DLT', 'It is delivered again'],
        answer: 3,
        explanation: 'The consumer must therefore be idempotent. At-least-once delivery means duplicates are possible.',
      },
      {
        question: 'In Spring Boot 4, which JSON serializer belongs in the producer configuration?',
        options: ['JacksonJsonSerializer (Jackson 3)', 'JsonSerializer (Jackson 2)', 'StringSerializer with manual JSON', 'Kafka\'s built-in JavaSerializer'],
        answer: 0,
        explanation: 'Spring Boot 4 uses Jackson 3; the matching Kafka classes are JacksonJsonSerializer and JacksonJsonDeserializer.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain topics, partitions and consumer groups.',
        answer: `A topic is a named, durable log of records, split into partitions for parallelism; each record in a partition has an offset, and order is guaranteed only within a partition. Consumers in the same group share the partitions, so each record is processed once per group, while different groups (email, analytics) each receive every record and track their own offsets.`,
      },
      {
        question: 'How do you update the database and publish to Kafka consistently?',
        answer: `Use the transactional outbox pattern: in the same database transaction as the business change, insert the event into an outbox table; a separate relay (a scheduled poller or change data capture such as Debezium) publishes outbox rows to Kafka and marks them sent. Consumers stay idempotent because the relay can publish a row more than once.`,
      },
    ],
  },

  'rabbitmq-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Process <code>OrderCreated</code> messages from a durable queue <code>orders.created</code> as JSON. A message that fails three times must go to a dead-letter queue <code>orders.created.dead</code> instead of being requeued forever.

Expected result: the queues survive a broker restart, other languages can read the messages, and a poison message ends in the dead-letter queue after three attempts.`,
      starterCode: `@Configuration
class RabbitConfig {
    // TODO: queue with dead-letter settings, DLX, DLQ, binding, JSON converter
}

# TODO: listener retry properties

@Component
class OrderCreatedListener {
    // TODO
}`,
      hints: [
        '<code>QueueBuilder.durable("orders.created").deadLetterExchange("orders.dlx").deadLetterRoutingKey("orders.created.dead")</code> sets the dead-letter arguments.',
        'Spring AMQP 4 uses the Jackson 3 based <code>JacksonJsonMessageConverter</code>; Boot applies a MessageConverter bean to RabbitTemplate and listeners.',
      ],
      solution: `@Configuration
class RabbitConfig {
    @Bean
    Queue ordersQueue() {
        return QueueBuilder.durable("orders.created")
                .deadLetterExchange("orders.dlx")
                .deadLetterRoutingKey("orders.created.dead")
                .build();
    }

    @Bean DirectExchange deadLetterExchange() { return new DirectExchange("orders.dlx"); }
    @Bean Queue deadLetterQueue() { return QueueBuilder.durable("orders.created.dead").build(); }

    @Bean
    Binding deadLetterBinding() {
        return BindingBuilder.bind(deadLetterQueue()).to(deadLetterExchange()).with("orders.created.dead");
    }

    @Bean
    MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();      // JSON instead of Java serialization
    }
}

# application.properties
spring.rabbitmq.listener.simple.retry.enabled=true
spring.rabbitmq.listener.simple.retry.max-attempts=3
spring.rabbitmq.listener.simple.retry.initial-interval=1s
spring.rabbitmq.listener.simple.default-requeue-rejected=false   # after retries: dead-letter, not requeue

@Component
class OrderCreatedListener {
    @RabbitListener(queues = "orders.created")
    void on(OrderCreated message) {
        fulfilment.start(message.orderId());          // idempotent: redelivery is possible
    }
}`,
    },
    quiz: [
      {
        question: 'A listener always throws and requeue is on. What happens without a dead-letter setup?',
        options: ['The message is dropped after three failures', 'It is redelivered endlessly', 'RabbitMQ deletes the queue', 'It is forwarded to Kafka'],
        answer: 1,
        explanation: 'This blocks the queue and burns CPU. Limit retries and route failures to a dead-letter queue.',
      },
      {
        question: 'Which exchange type routes by wildcard patterns such as order.*.created?',
        options: ['direct', 'fanout', 'topic', 'headers'],
        answer: 2,
        explanation: 'fanout broadcasts to all bound queues; direct matches exact keys.',
      },
      {
        question: 'Why is RabbitMQ not a long-term event store?',
        options: ['It is too slow for event workloads', 'It cannot persist messages to disk', 'It only supports text messages', 'Acknowledged messages are removed'],
        answer: 3,
        explanation: 'They cannot be replayed later. Kafka keeps records for a retention period and lets consumers replay them.',
      },
    ],
    interviewQuestions: [
      {
        question: 'RabbitMQ or Kafka?',
        answer: `RabbitMQ is a message broker for work distribution and flexible routing: exchanges, per-message acknowledgement, priorities, delayed and request/reply patterns, with messages removed once consumed. Kafka is a distributed log for high-throughput event streams that are kept and can be replayed by many independent consumer groups. Use RabbitMQ for task queues, Kafka for event streaming and integration.`,
      },
      {
        question: 'How does dead-lettering work in RabbitMQ?',
        answer: `A queue is declared with x-dead-letter-exchange (and optionally a routing key). When a message is rejected without requeue, expires or exceeds a length limit, the broker republishes it to that exchange, which routes it to a dead-letter queue. Spring's listener retry exhausts its attempts and then rejects the message, so it lands there for inspection or reprocessing.`,
      },
    ],
  },

  'sending-email': {
    exercise: {
      runnable: false,
      prompt: `Send a welcome email after registration with an HTML body and a plain-text alternative, escape the user's name in the HTML, and send it without slowing down or failing the registration request when the mail server is slow.

Expected result: the message is <code>multipart</code> with <code>text/plain</code> and <code>text/html</code> parts, a name such as <code>Asha &lt;script&gt;</code> appears escaped, and sign-up returns immediately.`,
      starterCode: `@Service
class WelcomeMail {
    private final JavaMailSender mailSender;
    WelcomeMail(JavaMailSender mailSender) { this.mailSender = mailSender; }

    void send(String email, String name) {
        // TODO
    }
}`,
      hints: [
        '<code>new MimeMessageHelper(message, true, "UTF-8")</code> creates a multipart message; <code>setText(plain, html)</code> adds both parts.',
        'Trigger the email from an <code>@Async</code> <code>@TransactionalEventListener</code> so it runs after commit and off the request thread.',
      ],
      solution: `@Service
class WelcomeMail {
    private final JavaMailSender mailSender;
    WelcomeMail(JavaMailSender mailSender) { this.mailSender = mailSender; }

    void send(String email, String name) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");   // multipart
        helper.setTo(email);
        helper.setFrom("WebNest <no-reply@webnest.example>");
        helper.setSubject("Welcome to WebNest");
        helper.setText("Hi " + name + ", your account is ready.",                    // plain-text part
                       "<p>Hi <b>" + HtmlUtils.htmlEscape(name) + "</b>, your account is ready.</p>");
        mailSender.send(message);
    }
}

@Component
class WelcomeMailListener {
    @Async
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    void on(UserRegistered event) throws MessagingException {
        welcomeMail.send(event.email(), event.name());   // off the request thread, only after commit
    }
}

# application.properties (local development with Mailpit)
spring.mail.host=localhost
spring.mail.port=1025`,
    },
    quiz: [
      {
        question: 'Why send registration emails asynchronously?',
        options: ['A slow mail server would slow sign-up', 'Emails are too large to send inline', 'SMTP needs a new thread for every message', 'JavaMailSender only works asynchronously'],
        answer: 0,
        explanation: 'An unavailable SMTP server could even make sign-up fail. Retry failed sends separately.',
      },
      {
        question: 'What is Mailpit used for in development?',
        options: ['Sending real email faster during development', 'Catching all mail in a local inbox', 'Encrypting mail before it leaves the app', 'Filtering spam from incoming mail'],
        answer: 1,
        explanation: 'No real customer is emailed by accident. Point spring.mail.host and port at it.',
      },
      {
        question: 'What improves deliverability of transactional email?',
        options: ['HTML only, without a text part', 'Large images in every message', 'SPF, DKIM, DMARC and a text part', 'Sending from a free mail account'],
        answer: 2,
        explanation: 'Receivers use these to verify that you may send for the domain.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you send email in Spring Boot?',
        answer: `Add spring-boot-starter-mail and configure spring.mail.host, port, username and password (from the environment). Spring Boot then provides a JavaMailSender. Use SimpleMailMessage for plain text, and MimeMessageHelper for HTML, attachments and inline images; render HTML with a template engine such as Thymeleaf.`,
      },
      {
        question: 'How do you make sure a confirmation email matches what really happened?',
        answer: `Send it only after the business transaction commits, for example from a @TransactionalEventListener with AFTER_COMMIT, or reliably through an outbox table processed by a worker. Make the sender idempotent (record which messages were sent) so retries after failures do not send duplicates.`,
      },
    ],
  },

  'websockets-and-stomp': {
    exercise: {
      runnable: false,
      prompt: `Build course chat rooms with STOMP over WebSocket: clients connect to <code>/ws</code>, send to <code>/app/rooms/{room}</code> and subscribe to <code>/topic/rooms/{room}</code>. Each message shows the authenticated sender, and user text is escaped. Only the front end at <code>https://app.webnest.example</code> may connect.

Expected result: a message sent to <code>/app/rooms/spring</code> reaches every subscriber of <code>/topic/rooms/spring</code> with the sender's name and harmless text.`,
      starterCode: `@Configuration
@EnableWebSocketMessageBroker
class WsConfig implements WebSocketMessageBrokerConfigurer {
    // TODO
}

record ChatMessage(String author, String text) {}

@Controller
class ChatController {
    // TODO
}`,
      hints: [
        'Register the endpoint with <code>setAllowedOrigins(...)</code>, set <code>/app</code> as application prefix and enable a broker for <code>/topic</code>.',
        '<code>@MessageMapping("/rooms/{room}")</code> with <code>@SendTo("/topic/rooms/{room}")</code> and <code>@DestinationVariable</code>; take the sender from the <code>Principal</code>.',
      ],
      solution: `@Configuration
@EnableWebSocketMessageBroker
class WsConfig implements WebSocketMessageBrokerConfigurer {
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws").setAllowedOrigins("https://app.webnest.example");
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.setApplicationDestinationPrefixes("/app");   // client -> @MessageMapping
        registry.enableSimpleBroker("/topic");                 // broker -> subscribers
    }
}

@Controller
class ChatController {
    @MessageMapping("/rooms/{room}")
    @SendTo("/topic/rooms/{room}")
    ChatMessage send(@DestinationVariable String room, ChatMessage incoming, Principal user) {
        return new ChatMessage(user.getName(),                       // never trust a client-sent author
                               HtmlUtils.htmlEscape(incoming.text()));
    }
}`,
    },
    quiz: [
      {
        question: 'The server only needs to push price updates to browsers. What is simpler than WebSockets?',
        options: ['Long polling only', 'gRPC streaming', 'Sending updates by email', 'Server-Sent Events'],
        answer: 3,
        explanation: 'SSE is one-way, works over plain HTTP and reconnects automatically.',
      },
      {
        question: 'The app runs on three instances with the simple broker. What goes wrong?',
        options: ['Each instance has its own broker', 'Nothing, the instances share sessions', 'STOMP stops working above one instance', 'Every message is delivered three times'],
        answer: 0,
        explanation: 'Users connected to another instance miss messages. Use a broker relay such as RabbitMQ\'s STOMP plugin to share messages.',
      },
      {
        question: 'Why escape chat text before broadcasting it?',
        options: ['To compress the message', 'It prevents stored XSS', 'STOMP rejects unescaped text', 'To translate the message'],
        answer: 1,
        explanation: 'Unescaped HTML or script would run in every connected browser. Escape on output, or let the client render text safely.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does STOMP add to WebSocket?',
        answer: `WebSocket is a raw two-way connection. STOMP is a simple messaging protocol on top of it with frames for CONNECT, SEND, SUBSCRIBE and MESSAGE and named destinations, so Spring can route client messages to @MessageMapping methods and broadcast to subscribers through a broker, much like an MVC model for messages.`,
      },
      {
        question: 'How do you secure STOMP over WebSocket?',
        answer: `Authenticate the HTTP handshake with Spring Security (session or token), restrict allowed origins, and authorize individual messages and subscriptions with @EnableWebSocketSecurity and message matchers, for example only members may subscribe to a room. Validate and escape message content, and limit message sizes and rates.`,
      },
    ],
  },

  'reactive-programming-with-project-reactor': {
    exercise: {
      runnable: false,
      prompt: `A partner call fails with a temporary error twice and then succeeds. Wrap it so that it is retried up to three times with exponential back-off starting at one second, is cut off after 30 seconds overall, and falls back to a cached value if it still fails. Test it with <code>StepVerifier</code> in virtual time so the test does not actually wait.

Expected result: the test passes instantly and sees <code>"ok after 3"</code>.`,
      starterCode: `Mono<String> partnerCall();   // fails twice, then emits a value

Mono<String> resilient() {
    // TODO
}

@Test
void retriesWithoutRealWaiting() {
    // TODO: StepVerifier.withVirtualTime(...)
}`,
      hints: [
        '<code>retryWhen(Retry.backoff(3, Duration.ofSeconds(1)))</code>, then <code>timeout(Duration.ofSeconds(30))</code> and <code>onErrorReturn("cached")</code>.',
        'Create the publisher inside the <code>withVirtualTime</code> supplier and advance time with <code>thenAwait(...)</code>.',
      ],
      solution: `@Test
void retriesWithoutRealWaiting() {
    StepVerifier.withVirtualTime(() -> {
            int[] attempts = {0};
            Mono<String> partnerCall = Mono.defer(() -> ++attempts[0] < 3
                    ? Mono.error(new IllegalStateException("503"))
                    : Mono.just("ok after " + attempts[0]));
            return partnerCall
                    .retryWhen(Retry.backoff(3, Duration.ofSeconds(1)))
                    .timeout(Duration.ofSeconds(30))
                    .onErrorReturn("cached");
        })
        .expectSubscription()
        .thenAwait(Duration.ofSeconds(10))        // virtual: no real waiting
        .expectNext("ok after 3")
        .verifyComplete();
}`,
    },
    quiz: [
      {
        question: 'What is the type of Mono.just(7).map(id -> loadUser(id)) when loadUser returns Mono&lt;User&gt;?',
        options: ['Mono&lt;User&gt;', 'Flux&lt;User&gt;', 'Mono&lt;Mono&lt;User&gt;&gt;', 'User, unwrapped by map'],
        answer: 2,
        explanation: 'That nested type is why flatMap is needed. flatMap subscribes to the inner publisher and flattens it.',
      },
      {
        question: 'A method builds a Mono that saves an order but never returns or subscribes to it. What happens?',
        options: ['The order is saved immediately', 'The order is saved twice', 'An error is thrown at build time', 'Nothing: publishers are lazy'],
        answer: 3,
        explanation: 'Return the publisher so the framework subscribes to it.',
      },
      {
        question: 'Where should a blocking JDBC call run inside a reactive pipeline, if it cannot be avoided?',
        options: ['Schedulers.boundedElastic()', 'On the Netty event loop', 'In a static initializer block', 'In a finally block'],
        answer: 0,
        explanation: 'Use subscribeOn so the blocking call leaves the event loop. Blocking the event loop stalls every request on that thread.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Mono versus Flux?',
        answer: `Both are Reactive Streams publishers from Project Reactor. A Mono emits at most one value (or an error, or completes empty), like an asynchronous Optional or CompletableFuture. A Flux emits zero to many values over time, like an asynchronous stream. Both are lazy and support backpressure, and operators such as map, flatMap, zip and retryWhen compose them.`,
      },
      {
        question: 'When is reactive programming worth it?',
        answer: `When an application handles many concurrent, mostly waiting connections (streaming, gateways, high fan-out of remote calls) and the whole stack is non-blocking. For ordinary CRUD services, Spring MVC with virtual threads gives similar scalability with simpler code, easier debugging and blocking libraries such as JPA.`,
      },
    ],
  },

  'spring-webflux': {
    exercise: {
      runnable: false,
      prompt: `Stream live prices to browsers with WebFlux as Server-Sent Events: <code>GET /api/prices</code> emits a <code>Price</code> every 200 ms and completes after three. Write a <code>@WebFluxTest</code> that checks the content type and the three values.

Expected result: the test receives prices 100, 101 and 102 and then completion.`,
      starterCode: `public record Price(String symbol, BigDecimal value) {}

@RestController
class PriceController {
    // TODO
}

@WebFluxTest(PriceController.class)
class PriceControllerTest {
    // TODO
}`,
      hints: [
        'Return <code>Flux&lt;Price&gt;</code> with <code>produces = MediaType.TEXT_EVENT_STREAM_VALUE</code>.',
        'In Spring Boot 4, <code>@WebFluxTest</code> comes from <code>spring-boot-starter-webflux-test</code>; read the body with <code>returnResult(Price.class).getResponseBody()</code> and check it with StepVerifier.',
      ],
      solution: `@RestController
class PriceController {
    @GetMapping(path = "/api/prices", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    Flux<Price> prices() {
        return Flux.interval(Duration.ofMillis(200))
                .map(i -> new Price("WNST", BigDecimal.valueOf(100 + i)))
                .take(3);
    }
}

@WebFluxTest(PriceController.class)
class PriceControllerTest {
    @Autowired WebTestClient client;

    @Test
    void streamsThreePrices() {
        Flux<Price> body = client.get().uri("/api/prices")
                .accept(MediaType.TEXT_EVENT_STREAM)
                .exchange()
                .expectStatus().isOk()
                .expectHeader().contentTypeCompatibleWith(MediaType.TEXT_EVENT_STREAM)
                .returnResult(Price.class)
                .getResponseBody();

        StepVerifier.create(body)
                .expectNextMatches(p -> p.value().intValue() == 100)
                .expectNextMatches(p -> p.value().intValue() == 101)
                .expectNextMatches(p -> p.value().intValue() == 102)
                .verifyComplete();
    }
}`,
    },
    quiz: [
      {
        question: 'Both spring-boot-starter-webmvc and spring-boot-starter-webflux are on the class path. Which stack runs?',
        options: ['WebFlux', 'Spring MVC', 'Both', 'Startup fails'],
        answer: 1,
        explanation: 'Set spring.main.web-application-type=reactive to force WebFlux, or remove the MVC starter.',
      },
      {
        question: 'Why is a JPA repository a problem inside a WebFlux handler?',
        options: ['JPA is not supported in Boot 4', 'JPA repositories cannot return lists', 'Its calls block the event loop', 'JPA in WebFlux requires Kotlin'],
        answer: 2,
        explanation: 'Use R2DBC or another reactive driver end to end.',
      },
      {
        question: 'Where do you read the current user in WebFlux?',
        options: ['SecurityContextHolder', 'A static field', 'The session map', 'ReactiveSecurityContextHolder'],
        answer: 3,
        explanation: 'An injected Principal or Authentication parameter works too. The context travels with the reactive pipeline, not with a thread.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does WebFlux differ from Spring MVC?',
        answer: `Spring MVC uses a thread per request (or a virtual thread) on the Servlet API. WebFlux is non-blocking: a few event-loop threads on Reactor Netty handle many connections, and handlers return Mono and Flux that the framework subscribes to. It supports annotated controllers and functional RouterFunctions, and needs non-blocking libraries throughout to pay off.`,
      },
      {
        question: 'How do you test WebFlux endpoints?',
        answer: `Use @WebFluxTest for a controller slice with WebTestClient and mock collaborators with @MockitoBean, or @SpringBootTest with a WebTestClient for full integration. Streamed bodies are verified with StepVerifier, which subscribes and checks each emitted element, errors and completion.`,
      },
    ],
  },

  webclient: {
    exercise: {
      runnable: false,
      prompt: `Build a student dashboard from two calls to a profile service, <code>/users/{id}</code> and <code>/users/{id}/courses</code>, made in parallel with WebClient. Each call has a 2-second timeout, and the course call is retried with back-off only for 5xx errors, never for 4xx.

Expected result: both calls run concurrently; a 503 is retried and then succeeds; a 400 fails at once after a single call.`,
      starterCode: `record Profile(long id, String name) {}
record CourseRef(String slug) {}
record Dashboard(Profile profile, List<CourseRef> courses) {}

Mono<Dashboard> dashboard(long id) {
    // TODO
}`,
      hints: [
        'Combine with <code>Mono.zip(profile, courses, Dashboard::new)</code>; read lists with <code>bodyToFlux(CourseRef.class).collectList()</code>.',
        'Filter the retry: <code>Retry.backoff(3, Duration.ofMillis(200)).filter(ex -&gt; ex instanceof WebClientResponseException w &amp;&amp; w.getStatusCode().is5xxServerError())</code>.',
      ],
      solution: `private static final Retry SERVER_ERRORS_ONLY = Retry.backoff(3, Duration.ofMillis(200))
        .filter(ex -> ex instanceof WebClientResponseException w && w.getStatusCode().is5xxServerError());

Mono<Dashboard> dashboard(long id) {
    Mono<Profile> profile = web.get().uri("/users/{id}", id)
            .retrieve()
            .bodyToMono(Profile.class)
            .timeout(Duration.ofSeconds(2));

    Mono<List<CourseRef>> courses = web.get().uri("/users/{id}/courses", id)
            .retrieve()
            .bodyToFlux(CourseRef.class)
            .collectList()
            .timeout(Duration.ofSeconds(2))
            .retryWhen(SERVER_ERRORS_ONLY);                 // 400s fail immediately

    return Mono.zip(profile, courses, Dashboard::new);      // both requests in flight at once
}

// web is built once from the injected builder:
// this.web = builder.baseUrl("http://profile-service").build();`,
    },
    quiz: [
      {
        question: 'A method builds a WebClient request but neither returns nor subscribes to it. Is the HTTP call made?',
        options: ['No: nothing happens until subscription', 'Yes, as soon as retrieve() is called', 'Only for GET requests', 'Only the first time the method runs'],
        answer: 0,
        explanation: 'Return the Mono from the controller, or subscribe deliberately.',
      },
      {
        question: 'Why not retry every error?',
        options: ['Each retry is slow', '4xx fails again; POSTs may repeat', 'WebClient forbids retrying', 'Retries only cost memory'],
        answer: 1,
        explanation: '4xx errors will fail again, and retrying non-idempotent POSTs can duplicate actions. Retry transient failures only, with back-off.',
      },
      {
        question: 'Which starter gives a Spring MVC application in Spring Boot 4 an auto-configured WebClient.Builder?',
        options: ['spring-boot-starter-webmvc', 'spring-boot-starter-reactor', 'spring-boot-starter-webclient', 'spring-boot-starter-reactor-netty'],
        answer: 2,
        explanation: 'In a blocking MVC app, RestClient is usually the simpler choice.',
      },
    ],
    interviewQuestions: [
      {
        question: 'WebClient or RestClient?',
        answer: `WebClient is non-blocking and returns Mono/Flux: the right choice in WebFlux applications, for streaming responses such as SSE, and for fan-out of many concurrent calls composed with zip. RestClient is synchronous with a similar fluent API and fits Spring MVC applications, especially with virtual threads. Calling block() on WebClient everywhere in an MVC app gains nothing over RestClient.`,
      },
      {
        question: 'How do you make outgoing reactive calls resilient?',
        answer: `Set connect and response timeouts plus a per-call timeout operator, retry only transient errors with exponential back-off and jitter (retryWhen with a filter), provide fallbacks with onErrorResume where a degraded answer is acceptable, and add a circuit breaker for dependencies that fail often, so you stop calling them while they recover.`,
      },
    ],
  },

  'r2dbc-reactive-database-access': {
    exercise: {
      runnable: false,
      prompt: `In a reactive order service, load an order together with its lines (R2DBC has no relationship mapping), and place an order with several lines in one reactive transaction so that a failure after saving the lines rolls everything back. Configure R2DBC and Flyway for PostgreSQL.

Expected result: <code>load(1)</code> returns <code>OrderView[order=..., lines=[...]]</code>; after a failed placement neither the order nor its lines exist.`,
      starterCode: `@Table("orders") record Order(@Id Long id, String customer) {}
@Table("order_line") record OrderLine(@Id Long id, Long orderId, String sku, int quantity) {}
record OrderView(Order order, List<OrderLine> lines) {}

// TODO repositories, load, placeWithLines, configuration`,
      hints: [
        'Load the order and its lines separately and combine them: <code>orders.findById(id).zipWith(lines.findByOrderId(id).collectList(), OrderView::new)</code>.',
        '<code>@Transactional</code> works on methods returning Mono/Flux; Flyway still connects over JDBC, so it needs its own <code>spring.flyway.url</code>.',
      ],
      solution: `interface OrderRepository extends R2dbcRepository<Order, Long> {}
interface OrderLineRepository extends R2dbcRepository<OrderLine, Long> {
    Flux<OrderLine> findByOrderIdOrderBySku(Long orderId);
}

@Service
class OrderQueries {
    // constructor omitted

    Mono<OrderView> load(long id) {
        return orders.findById(id)
                .zipWith(lines.findByOrderIdOrderBySku(id).collectList(), OrderView::new);
    }

    @Transactional
    public Mono<Order> placeWithLines(String customer, List<String> skus, boolean paymentFails) {
        return orders.save(new Order(null, customer))
                .flatMap(order -> Flux.fromIterable(skus)
                        .concatMap(sku -> lines.save(new OrderLine(null, order.id(), sku, 1)))
                        .then(Mono.just(order)))
                .flatMap(order -> paymentFails
                        ? Mono.error(new IllegalStateException("payment failed"))   // rolls back order and lines
                        : Mono.just(order));
    }
}

# application.yml
spring:
  r2dbc:
    url: r2dbc:postgresql://localhost:5432/shop
    username: shop
    password: \${DB_PASSWORD}
  flyway:
    url: jdbc:postgresql://localhost:5432/shop     # Flyway uses JDBC
    user: shop
    password: \${DB_PASSWORD}`,
    },
    quiz: [
      {
        question: 'Does R2DBC support @OneToMany and lazy loading like JPA?',
        options: ['Yes, with the same annotations as JPA', 'Only together with Hibernate Reactive', 'Only for the H2 driver', 'No; related data is loaded explicitly'],
        answer: 3,
        explanation: 'Use separate queries or DatabaseClient joins. Spring Data R2DBC maps single tables to objects.',
      },
      {
        question: 'Why does a WebFlux + R2DBC application still need a JDBC URL for Flyway?',
        options: ['Flyway migrates over JDBC', 'It does not need one', 'R2DBC drivers are built on JDBC', 'For connection pooling'],
        answer: 0,
        explanation: 'Configure spring.flyway.url, user and password, plus the JDBC driver.',
      },
      {
        question: 'Which URL belongs in spring.r2dbc.url?',
        options: ['jdbc:postgresql://localhost/shop', 'r2dbc:postgresql://localhost/shop', 'postgres://localhost:5432/shop', 'http://localhost:5432/shop'],
        answer: 1,
        explanation: 'jdbc: URLs belong to spring.datasource.url and spring.flyway.url.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you use R2DBC instead of JPA?',
        answer: `In a reactive (WebFlux) application where the database calls must not block, so the whole request pipeline stays non-blocking. You give up JPA features such as relationship mapping, lazy loading and dirty checking. For a classic MVC application, JPA or JDBC with virtual threads is usually simpler.`,
      },
      {
        question: 'How do transactions work with reactive code?',
        answer: `The R2dbcTransactionManager binds the transaction to the reactive pipeline's context instead of a thread. @Transactional on a method returning Mono or Flux begins the transaction on subscription and commits when the publisher completes, or rolls back when it errors. TransactionalOperator offers the same programmatically.`,
      },
    ],
  },

  testing: {
    exercise: {
      runnable: false,
      prompt: `Choose the cheapest test type that still proves each statement, and name the Spring Boot 4 annotation and test starter: (1) the discount calculation rounds correctly; (2) <code>POST /api/courses</code> returns 400 for an empty title; (3) the custom query <code>findByLevelAndPublishedTrueOrderByPriceAsc</code> returns the right rows in order; (4) a course created over HTTP can be read back from PostgreSQL.

Expected result: four answers, each with the test type, annotation and dependency.`,
      starterCode: `(1) TODO
(2) TODO
(3) TODO
(4) TODO`,
      hints: [
        'Plain logic needs no Spring context at all.',
        'Spring Boot 4 splits slice support into per-technology test starters such as <code>spring-boot-starter-webmvc-test</code> and <code>spring-boot-starter-data-jpa-test</code>.',
      ],
      solution: `(1) Unit test: plain JUnit Jupiter (JUnit 6) + AssertJ, new PriceCalculator(...), no annotation.
    Dependency: spring-boot-starter-test.
(2) Web slice: @WebMvcTest(CourseController.class) with MockMvcTester,
    the service replaced by @MockitoBean.
    Dependency: spring-boot-starter-webmvc-test.
(3) Data slice: @DataJpaTest with TestEntityManager (persist, flush, clear, then query),
    ideally against PostgreSQL via Testcontainers.
    Dependency: spring-boot-starter-data-jpa-test.
(4) Integration test: @SpringBootTest(webEnvironment = RANDOM_PORT) + @AutoConfigureRestTestClient,
    PostgreSQL from Testcontainers with @ServiceConnection.
    Dependencies: spring-boot-starter-restclient-test, spring-boot-testcontainers.`,
    },
    quiz: [
      {
        question: 'Why not use @SpringBootTest for every test?',
        options: ['It is deprecated in Boot 4', 'It cannot be combined with Mockito', 'It starts the whole application', 'It needs Docker to run'],
        answer: 2,
        explanation: 'A large suite becomes slow, and failures are harder to locate. Use unit tests and slices for most cases, and a few full integration tests.',
      },
      {
        question: 'A @WebMvcTest fails to start because CourseService is missing. What is the fix?',
        options: ['Switch the test to @SpringBootTest', 'Add @ComponentScan to the test class', 'Remove the dependency from the controller', 'Declare @MockitoBean CourseService'],
        answer: 3,
        explanation: 'Slices load only web components; collaborators must be mocked.',
      },
      {
        question: 'What does @DataJpaTest do by default after each test?',
        options: ['Rolls back the transaction', 'Commits the transaction', 'Drops and recreates the database', 'Nothing'],
        answer: 0,
        explanation: 'Each test starts from a clean state.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe a good test strategy for a Spring Boot service.',
        answer: `Many fast unit tests for business logic, slice tests for each layer's framework integration (@WebMvcTest for HTTP mapping, validation, error handling and security; @DataJpaTest for queries and mappings), and a smaller set of @SpringBootTest integration tests with real infrastructure from Testcontainers for the critical flows. Keep tests independent and deterministic.`,
      },
      {
        question: 'How does Spring keep integration tests fast?',
        answer: `The TestContext framework caches application contexts and reuses them across test classes with the same configuration. Avoiding needless differences between test classes (different @MockitoBean sets, properties, profiles) and avoiding @DirtiesContext keeps the number of contexts, and container start-ups, low.`,
      },
    ],
  },

  'unit-testing-with-junit-and-mockito': {
    exercise: {
      runnable: false,
      prompt: `<code>SubscriptionPricing.yearlyPrice(base)</code> gives 10% off in December. Make it testable without relying on today's date, and write a test that fixes the date to 5 December 2026 and checks that 2999 becomes 2699.10.

Expected result: the test passes on any day of the year, in any time zone, and compares the BigDecimal by value.`,
      starterCode: `class SubscriptionPricing {
    BigDecimal yearlyPrice(BigDecimal base) {
        boolean december = LocalDate.now().getMonth() == Month.DECEMBER;
        return december ? base.multiply(new BigDecimal("0.90")).setScale(2, RoundingMode.HALF_UP) : base;
    }
}`,
      hints: [
        'Inject a <code>java.time.Clock</code> and call <code>LocalDate.now(clock)</code>; in production, provide a <code>Clock.systemDefaultZone()</code> bean.',
        '<code>isEqualByComparingTo("2699.1")</code> ignores scale; <code>isEqualTo</code> compares 2699.10 and 2699.1 as different.',
      ],
      solution: `class SubscriptionPricing {
    private final Clock clock;
    SubscriptionPricing(Clock clock) { this.clock = clock; }

    BigDecimal yearlyPrice(BigDecimal base) {
        boolean december = LocalDate.now(clock).getMonth() == Month.DECEMBER;
        return december ? base.multiply(new BigDecimal("0.90")).setScale(2, RoundingMode.HALF_UP) : base;
    }
}

class SubscriptionPricingTest {
    @Test
    void givesTenPercentOffInDecember() {
        // Arrange
        Clock december = Clock.fixed(Instant.parse("2026-12-05T10:00:00Z"), ZoneOffset.UTC);
        SubscriptionPricing pricing = new SubscriptionPricing(december);

        // Act
        BigDecimal price = pricing.yearlyPrice(new BigDecimal("2999"));

        // Assert
        assertThat(price).isEqualByComparingTo("2699.1");      // value 2699.10, scale ignored
    }
}`,
    },
    quiz: [
      {
        question: 'assertThat(new BigDecimal("2699.10")).isEqualTo(new BigDecimal("2699.1")) — result?',
        options: ['Passes', 'Fails: equals compares the scale', 'Throws an ArithmeticException', 'Depends on the default locale'],
        answer: 1,
        explanation: 'Use isEqualByComparingTo for numeric equality.',
      },
      {
        question: 'Why does constructor injection make unit testing easier?',
        options: ['Constructor injection runs faster', 'Mockito only works with constructors', 'Tests can call new without Spring', 'It hides the dependencies of a class'],
        answer: 2,
        explanation: 'Pass test doubles to the constructor; no container is needed. Field injection forces reflection or a Spring context.',
      },
      {
        question: 'When should a test verify() a mock interaction?',
        options: ['Always, once for every call', 'Never, only results matter', 'Only for void methods', 'When the interaction is the behaviour'],
        answer: 3,
        explanation: 'For example sending an email or publishing an event. Over-verifying ties tests to implementation details.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Mock or stub: what is the difference, and how much should you mock?',
        answer: `A stub returns prepared answers (when(...).thenReturn(...)) so the code under test can run; a mock is additionally checked for how it was called (verify). Mock only collaborators at the boundary of the unit, such as repositories, clients and clocks, and prefer real value objects. Too many mocks make tests mirror the implementation and break on every refactor.`,
      },
      {
        question: 'How do you make tests deterministic?',
        answer: `Inject sources of non-determinism: Clock for time, a random generator or id supplier, and configuration values; avoid shared mutable state between tests; do not depend on test order, network or the machine's time zone and locale; and use fixed test data. A flaky test is worse than none because people learn to ignore failures.`,
      },
    ],
  },

  'web-layer-tests-with-webmvctest': {
    exercise: {
      runnable: false,
      prompt: `Test <code>CourseController</code> with <code>@WebMvcTest</code> and <code>MockMvcTester</code>: <code>GET /api/courses/1</code> returns 200 with the title in JSON, an unknown id returns 404, and <code>POST /api/courses</code> with an empty title and a negative price returns 400.

Expected result: three fast tests that go through Spring MVC binding, validation and status mapping, with the service mocked.`,
      starterCode: `@WebMvcTest(CourseController.class)
class CourseControllerTest {
    // TODO: inject MockMvcTester, mock CourseService, three tests
}`,
      hints: [
        'Spring Boot 4: <code>spring-boot-starter-webmvc-test</code> and <code>@MockitoBean</code>; <code>MockMvcTester</code> is auto-configured alongside MockMvc.',
        'Use <code>assertThat(mvc.get().uri(...)).hasStatusOk().bodyJson().extractingPath("$.title").isEqualTo(...)</code>.',
      ],
      solution: `@WebMvcTest(CourseController.class)
class CourseControllerTest {
    @Autowired MockMvcTester mvc;
    @MockitoBean CourseService courses;

    @Test
    void returnsCourse() {
        given(courses.find(1L)).willReturn(Optional.of(new CourseDto(1L, "Spring Boot", new BigDecimal("1999"))));

        assertThat(mvc.get().uri("/api/courses/1"))
            .hasStatusOk()
            .bodyJson().extractingPath("$.title").isEqualTo("Spring Boot");
    }

    @Test
    void unknownCourseIs404() {
        given(courses.find(9L)).willReturn(Optional.empty());
        assertThat(mvc.get().uri("/api/courses/9")).hasStatus(HttpStatus.NOT_FOUND);
    }

    @Test
    void rejectsInvalidCourse() {
        assertThat(mvc.post().uri("/api/courses")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {"title":"","price":-1}"""))
            .hasStatus(HttpStatus.BAD_REQUEST);       // validation runs; the service is never called
    }
}`,
    },
    quiz: [
      {
        question: 'Which beans does @WebMvcTest load?',
        options: ['Web components only', 'All beans of the application', 'Only the controller class itself', 'Only the repositories'],
        answer: 0,
        explanation: 'Controllers, advice, converters and filters, but not services or repositories. Collaborators come from @MockitoBean.',
      },
      {
        question: 'Why not call the controller method directly in a unit test instead?',
        options: ['Direct calls are slower than MockMvc', 'It skips mapping, binding and validation', 'Controllers cannot be created with new', 'A direct call needs a running server'],
        answer: 1,
        explanation: 'Exception handling is skipped too, and those are what a web test checks. Direct calls test plain Java, not the HTTP contract.',
      },
      {
        question: 'Your app uses Spring Security and a @WebMvcTest returns 401 unexpectedly. Why?',
        options: ['The test itself is written wrongly', 'MockMvc ignores security by design', 'The security chain is part of the slice', 'The request JSON is invalid'],
        answer: 2,
        explanation: 'Requests need a user, for example @WithMockUser. Test security deliberately rather than turning it off.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What should web layer tests cover?',
        answer: `The HTTP contract of each endpoint: URL and method mapping, request binding and validation (400 responses with useful bodies), status codes for success and errors (201, 404, 409), JSON field names and shapes that clients depend on, content negotiation, and security rules. Business logic belongs in unit tests of the service.`,
      },
      {
        question: 'MockMvc or MockMvcTester?',
        answer: `Both drive Spring MVC without a server. MockMvcTester, added in Spring Framework 6.2, wraps MockMvc in fluent AssertJ assertions (hasStatusOk, bodyJson().extractingPath(...)), so tests read naturally and need no static imports of result matchers. Existing MockMvc tests keep working; new tests can use either.`,
      },
    ],
  },

  'data-layer-tests-with-datajpatest': {
    exercise: {
      runnable: false,
      prompt: `Test the custom query <code>findByLevelAndPublishedTrueOrderByPriceAsc("BEGINNER")</code> with <code>@DataJpaTest</code>. Insert four courses (two published beginner courses, one unpublished beginner course, one advanced course) and make sure the assertion reads from the database, not from Hibernate's first-level cache.

Expected result: exactly <code>["SQL Basics", "Spring Boot Basics"]</code>, cheapest first.`,
      starterCode: `@DataJpaTest
class CourseRepositoryTest {
    // TODO
}`,
      hints: [
        'Spring Boot 4: <code>spring-boot-starter-data-jpa-test</code>; <code>TestEntityManager</code> is auto-configured.',
        'Call <code>em.flush()</code> and <code>em.clear()</code> after persisting so the query really hits the database.',
      ],
      solution: `@DataJpaTest
class CourseRepositoryTest {
    @Autowired TestEntityManager em;
    @Autowired CourseRepository courses;

    @Test
    void findsPublishedCoursesOfALevelByPrice() {
        em.persist(new Course("Spring Boot Basics", "BEGINNER", new BigDecimal("999"), true));
        em.persist(new Course("SQL Basics", "BEGINNER", new BigDecimal("299"), true));
        em.persist(new Course("Draft", "BEGINNER", new BigDecimal("99"), false));
        em.persist(new Course("Spring Security", "ADVANCED", new BigDecimal("1999"), true));
        em.flush();      // write the inserts
        em.clear();      // forget cached entities

        assertThat(courses.findByLevelAndPublishedTrueOrderByPriceAsc("BEGINNER"))
            .extracting(Course::getTitle)
            .containsExactly("SQL Basics", "Spring Boot Basics");
    }
}`,
    },
    quiz: [
      {
        question: 'A test saves an entity and reads it back by id without flush and clear. What does it prove?',
        options: ['That the mapping works', 'That the query is fast', 'That the constraints hold', 'Little: no SQL may have run'],
        answer: 3,
        explanation: 'The entity may come straight from the persistence context. Flush and clear force real SQL in both directions.',
      },
      {
        question: 'Production runs PostgreSQL. What is the weakness of @DataJpaTest with the default embedded database?',
        options: ['The real engine is not tested', 'None: H2 matches PostgreSQL', 'Embedded tests cannot roll back', 'Embedded tests are too slow'],
        answer: 0,
        explanation: 'Native queries, constraints and dialect behaviour differ. Use @AutoConfigureTestDatabase(replace = NONE) with a Testcontainers PostgreSQL.',
      },
      {
        question: 'Which tests add the most value in a repository test class?',
        options: ['save() and findById() from JpaRepository', 'Your custom queries and mappings', 'The getters and setters of entities', 'The internals of Spring Data'],
        answer: 1,
        explanation: 'Inherited CRUD methods are already tested by Spring Data.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does @DataJpaTest configure?',
        answer: `Only the JPA layer: entities, Spring Data repositories, the EntityManager, a DataSource (an embedded database unless told otherwise), TestEntityManager and SQL logging, with each test in a transaction that rolls back at the end. Web, service and other beans are not loaded, so the tests start quickly and focus on persistence.`,
      },
      {
        question: 'How do you test repositories against the real database efficiently?',
        answer: `Start a PostgreSQL Testcontainer once and share it, for example as a static container or a @TestConfiguration bean with @ServiceConnection imported by the tests, so Spring wires the connection automatically and the context cache reuses it. Apply the real migrations (Flyway) so tests run against the production schema.`,
      },
    ],
  },

  'integration-tests-with-testcontainers': {
    exercise: {
      runnable: false,
      prompt: `Write an end-to-end test that starts the whole application on a random port against PostgreSQL in a container, creates a course with <code>POST /api/courses</code>, follows the <code>Location</code> header and reads the course back. Share the container configuration so other integration tests reuse it.

Expected result: 201 with a Location header, then 200 with the same title, and no hard-coded ports or JDBC URLs.`,
      starterCode: `// TODO: shared container configuration

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class CourseApiIT {
    // TODO
}`,
      hints: [
        'Spring Boot 4: <code>@AutoConfigureRestTestClient</code> from <code>spring-boot-starter-restclient-test</code> gives you a <code>RestTestClient</code> bound to the random port.',
        'A <code>@TestConfiguration(proxyBeanMethods = false)</code> with a <code>@Bean @ServiceConnection PostgreSQLContainer</code> supplies the connection details.',
      ],
      solution: `@TestConfiguration(proxyBeanMethods = false)
class PostgresTestConfig {
    @Bean
    @ServiceConnection                                   // Boot reads URL, user and password from the container
    PostgreSQLContainer postgres() {
        return new PostgreSQLContainer("postgres:17");
    }
}

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
@Import(PostgresTestConfig.class)
class CourseApiIT {
    @Autowired RestTestClient client;

    @Test
    void createsAndReadsACourse() {
        URI location = client.post().uri("/api/courses")
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("title", "Spring Boot", "price", 1999))
                .exchange()
                .expectStatus().isCreated()
                .returnResult(String.class)
                .getResponseHeaders().getLocation();

        client.get().uri(location)
                .exchange()
                .expectStatus().isOk()
                .expectBody().jsonPath("$.title").isEqualTo("Spring Boot");
    }
}`,
    },
    quiz: [
      {
        question: 'What does @ServiceConnection do?',
        options: ['Starts Docker on the machine', 'Opens a database console', 'Reads connection details from the container', 'Disables database migrations'],
        answer: 2,
        explanation: 'URL, credentials and ports come from the container bean. No @DynamicPropertySource or hard-coded ports are needed.',
      },
      {
        question: 'Why avoid @DirtiesContext in integration tests?',
        options: ['It is deprecated in Spring 7', 'It deletes the test data', 'It disables transactions in the test', 'It throws away the cached context'],
        answer: 3,
        explanation: 'Later tests then restart the application and its containers. Clean up data instead, or use unique test data.',
      },
      {
        question: 'In Spring Boot 4, a @SpringBootTest injects RestTestClient but no bean exists. What is missing?',
        options: ['@AutoConfigureRestTestClient', 'Nothing; it is always available', 'A server started by hand', '@WebMvcTest on the class'],
        answer: 0,
        explanation: 'It also needs spring-boot-starter-restclient-test. Boot 4 requires the explicit auto-configure annotation.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why use Testcontainers instead of an in-memory database?',
        answer: `Testcontainers runs the real engine (PostgreSQL, Kafka, Redis) in Docker, so tests exercise the same SQL dialect, constraints, types, migrations and drivers as production. In-memory substitutes such as H2 differ in subtle ways and can hide bugs that only appear after deployment.`,
      },
      {
        question: 'How do you keep a Testcontainers suite fast?',
        answer: `Share containers across test classes (static fields or an imported @TestConfiguration with @ServiceConnection), keep test configurations identical so Spring's context cache reuses contexts, avoid @DirtiesContext, consider reusable containers locally, and keep most tests as unit and slice tests, with only the key flows as full integration tests.`,
      },
    ],
  },
}
