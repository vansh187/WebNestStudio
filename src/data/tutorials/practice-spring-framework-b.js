// Hand-written practice for the Spring Framework course, lessons 14-26 (see practice-spring-framework.js).
export const practiceSpringFrameworkB = {
  configuration: {
    exercise: {
      runnable: false,
      prompt: `Two beans implement <code>PaymentGateway</code>: <code>razorpayGateway</code> and <code>stripeGateway</code>. Declare both with <code>@Bean</code> methods, make Razorpay the default, and give <code>CheckoutService</code> the Stripe gateway explicitly for international payments.

Expected output: <code>default: razorpay</code> then <code>international: stripe</code>`,
      starterCode: `interface PaymentGateway { String name(); }

@Configuration
class PaymentConfig {
    // TODO: two @Bean methods, Razorpay as the default
}

@Service
class CheckoutService {
    // TODO: constructor taking the default gateway and the Stripe gateway
}`,
      hints: [
        '<code>@Primary</code> on a <code>@Bean</code> method makes that bean the default for its type.',
        'Use <code>@Qualifier("stripeGateway")</code> on the constructor parameter; the bean name of a <code>@Bean</code> method is the method name.',
      ],
      solution: `interface PaymentGateway { String name(); }

@Configuration
class PaymentConfig {
    @Bean
    @Primary
    PaymentGateway razorpayGateway() { return () -> "razorpay"; }

    @Bean
    PaymentGateway stripeGateway() { return () -> "stripe"; }
}

@Service
class CheckoutService {
    CheckoutService(PaymentGateway defaultGateway,
                    @Qualifier("stripeGateway") PaymentGateway international) {
        System.out.println("default: " + defaultGateway.name());        // default: razorpay
        System.out.println("international: " + international.name());   // international: stripe
    }
}`,
    },
    quiz: [
      {
        question: 'Two beans of type PaymentGateway exist, neither is @Primary, and a constructor asks for one without a qualifier. What happens?',
        options: ['The one declared first in the configuration is used', 'Spring injects a list containing both gateways', 'null is injected and the call fails later', 'Startup fails (NoUniqueBeanDefinitionException)'],
        answer: 3,
        explanation: 'Since Spring 6.1 the parameter name only helps if the code is compiled with -parameters; use @Primary or @Qualifier.',
      },
      {
        question: 'Inside a @Configuration class, one @Bean method calls another @Bean method. What does the call return?',
        options: ['The same singleton bean', 'A new object on every call, like plain Java', 'null, because beans are not ready yet', 'A prototype instance of the bean'],
        answer: 0,
        explanation: 'The @Configuration class is proxied, so the call is routed to the container. The CGLIB proxy intercepts the call and returns the existing bean.',
      },
      {
        question: 'When is a @Bean method better than putting @Component on a class?',
        options: ['Never; @Component is always the better choice', 'For classes you cannot annotate yourself', 'For every controller in the application', 'Only in XML-based configuration'],
        answer: 1,
        explanation: 'Third-party classes and objects that need custom construction logic are the typical cases. Your own classes are usually registered with stereotypes and scanning.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between @Primary and @Qualifier?',
        answer: `<code>@Primary</code> marks one bean as the default when several beans match a type, so injection points without further information receive it. <code>@Qualifier</code> is placed at the injection point (or on the bean) to ask for a specific bean by name or qualifier value, and it overrides <code>@Primary</code> there.`,
      },
      {
        question: 'Java configuration or XML configuration?',
        answer: `Java configuration with <code>@Configuration</code> and <code>@Bean</code> is checked by the compiler, can be refactored by the IDE and can contain logic. XML is the older style, still found in legacy applications, where class-name typos only show up when the context starts. New code uses Java configuration and component scanning.`,
      },
    ],
  },

  'bean-lifecycle': {
    exercise: {
      runnable: false,
      prompt: `A <code>CacheWarmer</code> bean must load data after its <code>ProductRepository</code> dependency has been injected, and print a message when the application shuts down. Implement both callbacks with Jakarta annotations and show that they run when the context is closed.

Expected output: <code>warming cache with 3 products</code> then, on close, <code>cache cleared</code>`,
      starterCode: `@Component
class CacheWarmer {
    private final ProductRepository repository;
    CacheWarmer(ProductRepository repository) { this.repository = repository; }

    // TODO: runs after injection: print "warming cache with N products"
    // TODO: runs on shutdown: print "cache cleared"
}

interface ProductRepository { int count(); }`,
      hints: [
        'Use <code>@PostConstruct</code> and <code>@PreDestroy</code> from <code>jakarta.annotation</code> (dependency <code>jakarta.annotation-api</code> in a plain Spring project).',
        'Destroy callbacks run when the context is closed, for example at the end of a try-with-resources block.',
      ],
      solution: `import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;

@Component
class CacheWarmer {
    private final ProductRepository repository;

    CacheWarmer(ProductRepository repository) { this.repository = repository; }

    @PostConstruct
    void warm() {
        System.out.println("warming cache with " + repository.count() + " products");
    }

    @PreDestroy
    void clear() {
        System.out.println("cache cleared");
    }
}

// try (var context = new AnnotationConfigApplicationContext(AppConfig.class)) { ... }
// -> warming cache with 3 products      (at startup)
// -> cache cleared                      (when the context closes)`,
    },
    quiz: [
      {
        question: 'Why put setup code in a @PostConstruct method instead of the constructor?',
        options: ['Constructors are not allowed to print or log', 'It runs before dependencies are injected', 'It runs after all injection is complete', 'It runs again on every method call'],
        answer: 2,
        explanation: 'That includes setter and field injection. With constructor injection the constructor already has its dependencies; with setter or field injection it does not.',
      },
      {
        question: 'Does Spring call @PreDestroy on prototype beans when the context closes?',
        options: ['Yes, always, like singletons', 'Only for lazy prototype beans', 'Only in Spring Boot applications', 'No; prototypes are not tracked'],
        answer: 3,
        explanation: 'The container hands them out and forgets them. The code that requested a prototype is responsible for cleaning it up.',
      },
      {
        question: 'In what order do the callbacks run for a bean that has both @PostConstruct and InitializingBean.afterPropertiesSet()?',
        options: ['@PostConstruct, then afterPropertiesSet', 'afterPropertiesSet first, then @PostConstruct', 'Only one of them runs; the other is ignored', 'In random order between application starts'],
        answer: 0,
        explanation: 'Annotation callbacks run first; on shutdown @PreDestroy runs before DisposableBean.destroy().',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe the Spring bean lifecycle.',
        answer: `The container instantiates the bean, injects its dependencies, calls Aware callbacks, runs BeanPostProcessor before-initialization hooks, calls the initialization callbacks (@PostConstruct, then afterPropertiesSet, then a custom init method), runs after-initialization hooks where proxies such as AOP and @Transactional are created, and the bean is ready. On shutdown it calls @PreDestroy, destroy() and any custom destroy method, for singletons only.`,
      },
      {
        question: 'Which are the three ways to declare initialization and destruction callbacks?',
        answer: `The Jakarta annotations <code>@PostConstruct</code> and <code>@PreDestroy</code>; the Spring interfaces <code>InitializingBean</code> and <code>DisposableBean</code>; and the <code>initMethod</code> and <code>destroyMethod</code> attributes of <code>@Bean</code>, which suit classes you cannot modify. For @Bean methods Spring also infers a public <code>close()</code> or <code>shutdown()</code> method as the destroy method.`,
      },
    ],
  },

  profiles: {
    exercise: {
      runnable: false,
      prompt: `Provide two implementations of <code>MailSender</code>: one that only logs messages, for the <code>dev</code> profile and for runs where no profile is active, and one that sends real e-mail for the <code>prod</code> profile. Show how to activate <code>prod</code> when running the jar.

Expected result: with no profile or <code>dev</code>, the logging sender is used; with <code>prod</code>, the SMTP sender is used; there is never more than one <code>MailSender</code> bean.`,
      starterCode: `interface MailSender { void send(String to, String text); }

// TODO: logging implementation for dev and the default (no profile) case
// TODO: SMTP implementation for prod
// TODO: command that runs the jar with the prod profile`,
      hints: [
        '<code>@Profile</code> accepts expressions such as <code>"dev | default"</code> or <code>"!prod"</code>.',
        'Activate with <code>--spring.profiles.active=prod</code> or the <code>SPRING_PROFILES_ACTIVE</code> environment variable.',
      ],
      solution: `interface MailSender { void send(String to, String text); }

@Component
@Profile("!prod")                 // dev, test, or no profile at all
class LoggingMailSender implements MailSender {
    public void send(String to, String text) {
        System.out.println("[mail to " + to + "] " + text);
    }
}

@Component
@Profile("prod")
class SmtpMailSender implements MailSender {
    public void send(String to, String text) {
        // real SMTP call
    }
}

// java -jar app.jar --spring.profiles.active=prod`,
    },
    quiz: [
      {
        question: 'No profile is active. Which beans are registered?',
        options: ['All beans, whatever their profile', 'Beans without @Profile and "default" ones', 'Only beans annotated with @Profile("dev")', 'None until a profile is chosen'],
        answer: 1,
        explanation: 'The default profile is active only when no other profile is.',
      },
      {
        question: 'How can two profiles be active at once?',
        options: ['It is impossible; only one profile is active', 'Only through XML configuration', 'spring.profiles.active=dev,local', 'By starting the application twice'],
        answer: 2,
        explanation: 'A comma-separated list activates several profiles.',
      },
      {
        question: 'Which @Profile expression means "every profile except prod"?',
        options: ['@Profile("-prod")', '@Profile("not prod")', '@Profile("~prod")', '@Profile("!prod")'],
        answer: 3,
        explanation: 'Profile expressions support ! (not), & (and) and | (or).',
      },
    ],
    interviewQuestions: [
      {
        question: 'What are profiles used for, and what should not be done with them?',
        answer: `Profiles register different beans or load different property files per environment: an in-memory database or a logging mail sender in development, real infrastructure in production. They should not hold secrets in committed files, and code should not branch on the profile name; the differences belong in configuration and in which beans exist.`,
      },
      {
        question: 'How do you make sure an environment always has exactly one implementation of an interface?',
        answer: `Give the implementations complementary conditions, such as <code>@Profile("prod")</code> and <code>@Profile("!prod")</code>, so every combination of active profiles selects exactly one. Two beans active together cause a NoUniqueBeanDefinitionException; none active causes a missing-bean error.`,
      },
    ],
  },

  events: {
    exercise: {
      runnable: false,
      prompt: `When a user registers, the <code>RegistrationService</code> must not call the welcome-mail code or the analytics code directly. Publish a <code>UserRegistered</code> record event and write two independent listeners that react to it.

Expected output: <code>registered asha</code>, <code>welcome mail to asha</code>, <code>analytics: new user asha</code> (the two listener lines may appear in either order).`,
      starterCode: `record UserRegistered(String username) {}

@Service
class RegistrationService {
    // TODO: inject ApplicationEventPublisher and publish UserRegistered after saving
    void register(String username) {
        System.out.println("registered " + username);
    }
}

// TODO: two @Component classes with @EventListener methods`,
      hints: [
        'Any object can be an event since Spring 4.2; a record is ideal.',
        'A listener is a method annotated with <code>@EventListener</code> whose single parameter is the event type.',
      ],
      solution: `record UserRegistered(String username) {}

@Service
class RegistrationService {
    private final ApplicationEventPublisher events;

    RegistrationService(ApplicationEventPublisher events) { this.events = events; }

    void register(String username) {
        System.out.println("registered " + username);
        events.publishEvent(new UserRegistered(username));
    }
}

@Component
class WelcomeMailListener {
    @EventListener
    void on(UserRegistered event) { System.out.println("welcome mail to " + event.username()); }
}

@Component
class AnalyticsListener {
    @EventListener
    void on(UserRegistered event) { System.out.println("analytics: new user " + event.username()); }
}`,
    },
    quiz: [
      {
        question: 'By default, on which thread does an @EventListener run?',
        options: ['The publisher\'s thread, synchronously', 'A new thread for every event', 'The scheduler thread pool', 'The main thread, whatever thread published'],
        answer: 0,
        explanation: 'publishEvent returns only after the listeners have run. Add @Async (with async support enabled) to run a listener on another thread.',
      },
      {
        question: 'A synchronous listener throws an exception. What happens?',
        options: ['It is logged and ignored; publishing continues', 'It propagates to the publishEvent caller', 'Spring retries the listener with back-off', 'The other listeners run first, then it is thrown'],
        answer: 1,
        explanation: 'Synchronous delivery behaves like a method call.',
      },
      {
        question: 'Which annotation runs a listener only after the surrounding transaction commits?',
        options: ['@EventListener(after = true)', '@Async', '@TransactionalEventListener', '@PostCommit'],
        answer: 2,
        explanation: 'Its default phase is AFTER_COMMIT, so it never acts on data that is later rolled back.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why use application events instead of calling the other beans directly?',
        answer: `The publisher does not need to know who reacts. New reactions, such as analytics or notifications, are added as listeners without changing the publishing code, which keeps modules decoupled. For two tightly related beans a direct call is simpler and clearer; events pay off when several independent parts react to the same thing.`,
      },
      {
        question: 'How do you make event handling asynchronous, and what changes?',
        answer: `Enable async support with <code>@EnableAsync</code> and annotate the listener with <code>@Async</code>. The publisher no longer waits, the listener runs on a task executor thread, and its exceptions no longer reach the publisher, so they must be handled or logged in the listener. The listener also runs outside the publisher's transaction.`,
      },
    ],
  },

  'resource-handling': {
    exercise: {
      runnable: false,
      prompt: `A service must read <code>templates/welcome.txt</code>, which is packaged inside the application jar. Inject it with <code>@Value</code> and return its first line. Explain in one sentence why <code>getFile()</code> must not be used here.

Expected result: <code>firstLine()</code> returns the first line of the file both from the IDE and from the packaged jar.`,
      starterCode: `@Service
class WelcomeText {
    // TODO: inject the classpath resource templates/welcome.txt

    String firstLine() throws IOException {
        // TODO: read the first line with an InputStream, closing it afterwards
        return null;
    }
}`,
      hints: [
        'Use <code>@Value("classpath:templates/welcome.txt") Resource</code>.',
        'Inside a jar a resource has no <code>File</code>; <code>getInputStream()</code> works everywhere.',
      ],
      solution: `@Service
class WelcomeText {
    @Value("classpath:templates/welcome.txt")
    private Resource welcome;

    String firstLine() throws IOException {
        try (var reader = new BufferedReader(
                new InputStreamReader(welcome.getInputStream(), StandardCharsets.UTF_8))) {
            return reader.readLine();
        }
    }
}

// getFile() needs a real file on disk; a resource packaged inside a jar is only a jar entry,
// so getFile() throws FileNotFoundException there, while getInputStream() works in both cases.`,
    },
    quiz: [
      {
        question: 'Which Resource implementation does the prefix "classpath:" produce?',
        options: ['FileSystemResource', 'UrlResource', 'ByteArrayResource', 'ClassPathResource'],
        answer: 3,
        explanation: '"file:" gives a file-system resource and "https:" a URL resource.',
      },
      {
        question: 'Which pattern loads every XML file in a config folder from all jars on the class path?',
        options: ['classpath*:config/*.xml', 'classpath:config/*.xml, which searches every jar', 'file:*.xml', 'jar:config/*.xml'],
        answer: 0,
        explanation: 'classpath*: searches every matching location; classpath: stops at the first.',
      },
      {
        question: 'Which object can resolve any location string into a Resource at runtime?',
        options: ['The JVM, through ClassLoader.getResource', 'The ApplicationContext (a ResourceLoader)', 'Only the servlet container', 'A @Bean method that returns a Resource'],
        answer: 1,
        explanation: 'context.getResource("classpath:...") uses the same prefixes as @Value.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does Spring have its own Resource abstraction?',
        answer: `Java reads files, class-path entries and URLs with different APIs. <code>Resource</code> gives one interface (<code>getInputStream()</code>, <code>exists()</code>, <code>getFilename()</code>) for all of them, and the location prefix decides the implementation. Code that reads a template therefore works the same from an IDE, a packaged jar or a URL.`,
      },
      {
        question: 'A file loads in the IDE but fails with FileNotFoundException in the jar. Why?',
        answer: `The code probably uses <code>getFile()</code> or a file-system path. In the IDE resources are plain files under target/classes; in a jar they are entries inside an archive with no file of their own. Reading through <code>getInputStream()</code> works in both cases.`,
      },
    ],
  },

  'spring-mvc': {
    exercise: {
      runnable: false,
      prompt: `Write a <code>@RestController</code> for <code>/api/orders</code> with <code>GET /api/orders/{id}</code> that returns an order as JSON and <code>POST /api/orders</code> that accepts an order in the request body and returns it with status 201. Use an in-memory map for storage.

Expected result: <code>POST {"item":"pen","quantity":2}</code> returns 201 with <code>{"id":1,"item":"pen","quantity":2}</code>, and <code>GET /api/orders/1</code> returns the same JSON with 200.`,
      starterCode: `record Order(Long id, String item, int quantity) {}

// TODO: @RestController with a class-level @RequestMapping("/api/orders")
// TODO: GET /{id} and POST with @RequestBody`,
      hints: [
        '<code>@ResponseStatus(HttpStatus.CREATED)</code> on the POST method sets 201.',
        'Generate ids with an <code>AtomicLong</code> and store orders in a <code>ConcurrentHashMap</code>.',
      ],
      solution: `record Order(Long id, String item, int quantity) {}

@RestController
@RequestMapping("/api/orders")
class OrderController {
    private final Map<Long, Order> orders = new ConcurrentHashMap<>();
    private final AtomicLong ids = new AtomicLong();

    @GetMapping("/{id}")
    Order get(@PathVariable long id) {
        return orders.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Order create(@RequestBody Order request) {
        Order saved = new Order(ids.incrementAndGet(), request.item(), request.quantity());
        orders.put(saved.id(), saved);
        return saved;
    }
}`,
    },
    quiz: [
      {
        question: 'Which component receives every request in Spring MVC and routes it to a handler method?',
        options: ['The ApplicationContext', 'Tomcat', 'DispatcherServlet', 'HandlerAdapter'],
        answer: 2,
        explanation: 'It is the front controller; handler mappings find the method, adapters invoke it.',
      },
      {
        question: 'A POST method has an Order parameter without @RequestBody. Where does Spring look for its values?',
        options: ['In the JSON request body, as with @RequestBody', 'In the request headers', 'Nowhere; the method fails to compile', 'In request parameters (query or form)'],
        answer: 3,
        explanation: 'Without @RequestBody the object is bound from request parameters, so JSON fields are ignored.',
      },
      {
        question: 'Which annotation reads ?page=2 from the URL?',
        options: ['@RequestParam', '@PathVariable', '@RequestBody', '@RequestHeader'],
        answer: 0,
        explanation: '@PathVariable reads a {placeholder} segment of the path.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Walk through what happens when a request reaches a Spring MVC application.',
        answer: `DispatcherServlet receives it, asks the handler mappings which controller method matches the path and HTTP method, runs any interceptors, resolves the method arguments (path variables, parameters, the JSON body through an HttpMessageConverter), invokes the method, and writes the return value: through a message converter for @ResponseBody or REST controllers, or to a view for MVC controllers. Exceptions go to exception resolvers such as @ExceptionHandler methods.`,
      },
      {
        question: 'What is the difference between @Controller and @RestController?',
        answer: `<code>@RestController</code> is <code>@Controller</code> plus <code>@ResponseBody</code> on every method, so return values are serialized into the response body, typically as JSON. With plain <code>@Controller</code> a returned String is a view name for a template engine, unless that method is annotated with <code>@ResponseBody</code>.`,
      },
    ],
  },

  validation: {
    exercise: {
      runnable: false,
      prompt: `Add method validation to a <code>PricingService</code> in a plain Spring application: <code>discount(@DecimalMin("0") @DecimalMax("0.5") BigDecimal rate)</code> must reject rates above 50%. Register the beans needed, and print the violation message when the method is called with <code>0.75</code>.

Expected output: <code>discount.rate: must be less than or equal to 0.5</code> (with <code>-parameters</code>; otherwise <code>discount.arg0</code>).`,
      starterCode: `@Service
// TODO: enable method validation for this class
class PricingService {
    BigDecimal discount(/* TODO constraints */ BigDecimal rate) { return rate; }
}

@Configuration
@ComponentScan
class AppConfig {
    // TODO: the two beans plain Spring needs for method validation
}`,
      hints: [
        'Annotate the class with <code>@Validated</code> and make the method public so the proxy can intercept it.',
        'Declare <code>LocalValidatorFactoryBean</code> and a <code>static</code> <code>MethodValidationPostProcessor</code> bean; catch <code>ConstraintViolationException</code>.',
      ],
      solution: `@Service
@Validated
class PricingService {
    public BigDecimal discount(@DecimalMin("0") @DecimalMax("0.5") BigDecimal rate) {
        return rate;
    }
}

@Configuration
@ComponentScan
class AppConfig {
    @Bean
    LocalValidatorFactoryBean validator() { return new LocalValidatorFactoryBean(); }

    @Bean
    static MethodValidationPostProcessor methodValidation() { return new MethodValidationPostProcessor(); }
}

// try {
//     context.getBean(PricingService.class).discount(new BigDecimal("0.75"));
// } catch (ConstraintViolationException e) {
//     e.getConstraintViolations().forEach(v -> System.out.println(v.getPropertyPath() + ": " + v.getMessage()));
// }
// -> discount.rate: must be less than or equal to 0.5`,
    },
    quiz: [
      {
        question: 'Constraint annotations are on a service method\'s parameters, but invalid calls are not rejected. What is missing?',
        options: ['@Valid on the class', '@Validated on the class', 'A @Bean definition for each constraint', 'Nothing; Spring never validates services'],
        answer: 1,
        explanation: 'A MethodValidationPostProcessor is also needed; Spring Boot registers it for you. Method validation is applied by a proxy that the post-processor creates for @Validated beans.',
      },
      {
        question: 'Which exception does method validation throw when a constraint fails?',
        options: ['MethodArgumentNotValidException, as in controllers', 'IllegalArgumentException', 'ConstraintViolationException', 'BindException with the failed fields'],
        answer: 2,
        explanation: 'MethodArgumentNotValidException is Spring MVC\'s exception for an invalid @Valid @RequestBody.',
      },
      {
        question: 'An Enrollment object is passed to a validated method. What makes its own fields get checked?',
        options: ['@NotNull on the parameter', '@Validated on the record', 'Nothing extra; fields are always checked', '@Valid on the parameter'],
        answer: 3,
        explanation: '@Valid cascades validation into the object; @NotNull alone checks only that the parameter is present.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Where in an application should validation happen?',
        answer: `Shape rules (required, length, range, format) at the boundary where data enters: request bodies, method parameters of services called from many places, message consumers. Rules that need data, such as uniqueness or stock levels, in the service layer. And database constraints (NOT NULL, UNIQUE, foreign keys) as the last line of defence for every code path that writes data.`,
      },
      {
        question: 'What are validation groups for?',
        answer: `They let one class carry different rules for different situations. For example the id must be null when an entity is created but present when it is updated: mark the constraints with <code>groups = OnCreate.class</code> or <code>OnUpdate.class</code> and select the group with <code>@Validated(OnUpdate.class)</code> or <code>validator.validate(object, OnUpdate.class)</code>.`,
      },
    ],
  },

  'exception-handling': {
    exercise: {
      runnable: false,
      prompt: `Controllers throw <code>ProductNotFoundException</code> when a product id does not exist. Write one global handler that turns it into a 404 response with a JSON body <code>{"error":"Product 42 not found"}</code> for every controller.

Expected result: <code>GET /api/products/42</code> returns status 404 and that body, from any controller.`,
      starterCode: `class ProductNotFoundException extends RuntimeException {
    ProductNotFoundException(long id) { super("Product " + id + " not found"); }
}

// TODO: a global handler class for all controllers`,
      hints: [
        '<code>@RestControllerAdvice</code> applies to every controller and writes return values as the response body.',
        'Return <code>ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", ex.getMessage()))</code>.',
      ],
      solution: `class ProductNotFoundException extends RuntimeException {
    ProductNotFoundException(long id) { super("Product " + id + " not found"); }
}

@RestControllerAdvice
class ApiExceptionHandler {

    @ExceptionHandler(ProductNotFoundException.class)
    ResponseEntity<Map<String, String>> notFound(ProductNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", ex.getMessage()));
    }
}`,
    },
    quiz: [
      {
        question: 'An @ExceptionHandler method is declared inside OrderController. Which controllers does it apply to?',
        options: ['Only OrderController', 'All controllers', 'Only controllers in the same package', 'None until registered in XML'],
        answer: 0,
        explanation: 'Move it to a @ControllerAdvice / @RestControllerAdvice class to apply it everywhere.',
      },
      {
        question: 'An exception handler returns a plain object without ResponseEntity or @ResponseStatus. Which status is sent?',
        options: ['500', '200', '400', '404'],
        answer: 1,
        explanation: 'Without an explicit status the response is a normal 200, even though it describes an error.',
      },
      {
        question: 'Both a local @ExceptionHandler in a controller and a global one in @ControllerAdvice match the exception. Which runs?',
        options: ['The global one in @ControllerAdvice', 'Both, local first and then global', 'The local one in the controller', 'Neither; startup fails as ambiguous'],
        answer: 2,
        explanation: 'Handlers in the controller itself take precedence for that controller.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you implement consistent error responses in a Spring REST API?',
        answer: `Throw meaningful exceptions from the service layer and map them in one <code>@RestControllerAdvice</code> class with <code>@ExceptionHandler</code> methods, each returning the right status and a consistent body. Spring's <code>ProblemDetail</code> (RFC 9457) is a good standard format. Keep a fallback for unexpected exceptions that returns 500 without leaking stack traces.`,
      },
      {
        question: 'Why is catching Exception.class in an @ExceptionHandler risky?',
        answer: `It also catches exceptions that should produce other responses or that indicate real bugs, and turns them all into the same reply, which hides problems. Map specific exceptions to specific statuses, and if a catch-all exists, log the full exception and return a generic 500.`,
      },
    ],
  },

  aop: {
    exercise: {
      runnable: false,
      prompt: `Write an <code>@Around</code> aspect that measures how long every public method of the beans in <code>com.webnest.shop.service</code> takes and prints <code>OrderService.placeOrder took 12 ms</code>. Make sure the target method still runs and its return value reaches the caller.

Expected result: one timing line per service call, and the callers get the same results as before.`,
      starterCode: `@Aspect
@Component
class TimingAspect {
    // TODO: @Around advice for com.webnest.shop.service.* public methods
}`,
      hints: [
        'The advice receives a <code>ProceedingJoinPoint</code>; call <code>proceed()</code> and return its result.',
        'In a plain Spring application, add <code>@EnableAspectJAutoProxy</code> to a configuration class (Spring Boot enables it automatically).',
      ],
      solution: `@Aspect
@Component
class TimingAspect {

    @Around("execution(public * com.webnest.shop.service.*.*(..))")
    Object time(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.nanoTime();
        try {
            return joinPoint.proceed();                    // run the real method, keep its result
        } finally {
            long ms = (System.nanoTime() - start) / 1_000_000;
            System.out.println(joinPoint.getSignature().getDeclaringType().getSimpleName()
                    + "." + joinPoint.getSignature().getName() + " took " + ms + " ms");
        }
    }
}`,
    },
    quiz: [
      {
        question: 'What happens if an @Around advice never calls proceed()?',
        options: ['The method runs anyway after the advice', 'Spring throws an exception about the missing call', 'The advice is ignored', 'The target method does not run'],
        answer: 3,
        explanation: 'The caller receives whatever the advice returns. That is how caching or security advice can skip a method, but by accident it silently breaks it.',
      },
      {
        question: 'A method of a bean calls another method of the same bean. Is the advice on the second method applied?',
        options: ['No: the call goes to this, not the proxy', 'Yes, every call to an advised method is intercepted', 'Only for @Around advice', 'Only in Spring Boot applications'],
        answer: 0,
        explanation: 'Spring AOP works with proxies, so only calls from outside the bean are intercepted.',
      },
      {
        question: 'Which advice type runs only when the method throws an exception?',
        options: ['@Before', '@AfterThrowing', '@AfterReturning', '@After'],
        answer: 1,
        explanation: '@After runs in both cases, like finally.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is a cross-cutting concern, and how does AOP handle it?',
        answer: `A concern needed in many places but unrelated to each place's business logic: logging, timing, security checks, transactions, retries. Instead of repeating that code, AOP puts it in one aspect, and a pointcut declares where it applies. Spring weaves it in at runtime by wrapping the matching beans in proxies.`,
      },
      {
        question: 'What are the limitations of Spring\'s proxy-based AOP?',
        answer: `Only Spring beans are advised, only method executions are join points, self-invocation bypasses the proxy, and with class-based (CGLIB) proxies final classes and final or private methods cannot be advised. Full AspectJ weaving at compile or load time removes these limits when they really matter.`,
      },
    ],
  },

  'spring-data-fundamentals': {
    exercise: {
      runnable: false,
      prompt: `Write a Spring Data JPA repository for a <code>Book</code> entity (<code>id</code>, <code>title</code>, <code>author</code>, <code>price</code>) with three queries: books by author, books cheaper than a given price ordered by price, and a JPQL query that counts books by an author.

Expected result: <code>findByAuthor("Asha")</code>, <code>findByPriceLessThanOrderByPriceAsc(new BigDecimal("500"))</code> and <code>countByAuthorJpql("Asha")</code> all work without any implementation class.`,
      starterCode: `@Entity
class Book {
    @Id @GeneratedValue Long id;
    String title;
    String author;
    BigDecimal price;
}

// TODO: interface BookRepository extends JpaRepository<Book, Long> with the three queries`,
      hints: [
        'Derived query names use the entity\'s property names exactly: <code>findByAuthor</code>, <code>findByPriceLessThanOrderByPriceAsc</code>.',
        'For the JPQL query use <code>@Query("select count(b) from Book b where b.author = :author")</code> with <code>@Param("author")</code>.',
      ],
      solution: `public interface BookRepository extends JpaRepository<Book, Long> {

    List<Book> findByAuthor(String author);

    List<Book> findByPriceLessThanOrderByPriceAsc(BigDecimal max);

    @Query("select count(b) from Book b where b.author = :author")
    long countByAuthorJpql(@Param("author") String author);
}`,
    },
    quiz: [
      {
        question: 'A derived query is named findByLastnam but the property is lastName. When is the error reported?',
        options: ['At compile time', 'Only when the method is called for the first time', 'When the application context starts', 'Never; the query returns no rows'],
        answer: 2,
        explanation: 'Spring Data parses method names when it creates the repository and fails startup with "No property lastnam found".',
      },
      {
        question: 'Which repository interface adds pagination and sorting on top of CRUD?',
        options: ['CrudRepository', 'Repository', 'None of them; paging is added with @Query', 'JpaRepository'],
        answer: 3,
        explanation: 'JpaRepository also adds JPA-specific methods such as flush and saveAndFlush.',
      },
      {
        question: 'When should you switch from a derived method name to @Query?',
        options: ['When the name becomes hard to read', 'Never; derived names can express anything', 'Always, because @Query is faster', 'Only for INSERT statements'],
        answer: 0,
        explanation: 'Also when the query needs joins or other constructs the naming convention cannot express. Derived names suit simple conditions; explicit JPQL is clearer for anything complex.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does Spring Data create a repository implementation from an interface?',
        answer: `At startup it finds interfaces that extend a Spring Data repository type and creates a proxy for each. Inherited methods such as save and findById are delegated to a generic implementation (SimpleJpaRepository for JPA); query methods are parsed from their names or read from @Query and turned into JPQL. You write only the interface.`,
      },
      {
        question: 'What is the difference between save and saveAndFlush?',
        answer: `<code>save</code> makes the entity managed and leaves the SQL to the next flush, normally at commit, so several changes can be sent together. <code>saveAndFlush</code> forces the SQL immediately, which is only needed when something must see the change in the database before commit, such as a native query or a constraint check. Using it everywhere adds needless round trips.`,
      },
    ],
  },

  transactions: {
    exercise: {
      runnable: false,
      prompt: `<code>TransferService.transfer</code> debits one account and credits another. Make it transactional so that if the credit fails with the checked exception <code>LimitExceededException</code>, the debit is rolled back too.

Expected result: after a failed transfer both balances are unchanged.`,
      starterCode: `class LimitExceededException extends Exception {
    LimitExceededException(String message) { super(message); }
}

@Service
class TransferService {
    private final AccountRepository accounts;
    TransferService(AccountRepository accounts) { this.accounts = accounts; }

    // TODO: make this one atomic unit, including for the checked exception
    public void transfer(long from, long to, BigDecimal amount) throws LimitExceededException {
        accounts.debit(from, amount);
        accounts.credit(to, amount);   // may throw LimitExceededException
    }
}`,
      hints: [
        'By default only unchecked exceptions (RuntimeException and Error) cause a rollback.',
        'Use <code>@Transactional(rollbackFor = LimitExceededException.class)</code>, and call the method from another bean so the proxy applies.',
      ],
      solution: `@Service
class TransferService {
    private final AccountRepository accounts;
    TransferService(AccountRepository accounts) { this.accounts = accounts; }

    @Transactional(rollbackFor = LimitExceededException.class)
    public void transfer(long from, long to, BigDecimal amount) throws LimitExceededException {
        accounts.debit(from, amount);
        accounts.credit(to, amount);   // if this throws, the debit is rolled back as well
    }
}

// Call transfer() from a controller or another service, not from another method of
// TransferService: a self-call bypasses the transactional proxy.`,
    },
    quiz: [
      {
        question: 'A @Transactional method throws a checked exception. What happens by default?',
        options: ['The transaction rolls back', 'The transaction commits', 'Spring retries the method', 'The application stops'],
        answer: 1,
        explanation: 'Only RuntimeException and Error trigger rollback unless rollbackFor says otherwise.',
      },
      {
        question: 'What does Propagation.REQUIRES_NEW do when a transaction is already active?',
        options: ['Joins the active transaction', 'Throws an exception', 'Suspends it and starts a new one', 'Ignores transactions completely'],
        answer: 2,
        explanation: 'The new transaction commits or rolls back on its own. Useful for audit logs that must survive a rollback, but it can leave partial results.',
      },
      {
        question: 'placeOrder() calls this.saveAudit(), which is annotated @Transactional(REQUIRES_NEW). Does a new transaction start?',
        options: ['Yes, REQUIRES_NEW always starts a new transaction', 'Only in Spring Boot applications', 'Only for public methods', 'No: the self-call bypasses the proxy'],
        answer: 3,
        explanation: 'The annotation on saveAudit() is ignored for that call. Move saveAudit() to another bean to get its own transaction.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does @Transactional work internally?',
        answer: `Spring wraps the bean in a proxy. When a transactional method is called through the proxy, a transaction interceptor asks the PlatformTransactionManager to begin or join a transaction according to the propagation setting, binds it to the current thread, calls the method, and then commits, or rolls back if the method threw a rollback-triggering exception.`,
      },
      {
        question: 'What does readOnly = true do?',
        answer: `It tells the transaction manager and the persistence provider that the method will not write. Hibernate can then skip dirty checking and flushing, and some drivers or databases route the work to a read replica or optimise it. It is a hint for performance and intent, not a guarantee that writes are blocked everywhere.`,
      },
    ],
  },

  testing: {
    exercise: {
      runnable: false,
      prompt: `<code>InvoiceService</code> calls a <code>TaxClient</code> that contacts an external system. Write a Spring Boot 4 integration test that loads the context, replaces <code>TaxClient</code> with a mock returning 18% for India, and checks that a 1000.00 invoice totals 1180.00.

Expected result: the test passes without any network call.`,
      starterCode: `interface TaxClient { BigDecimal rateFor(String country); }

@Service
class InvoiceService {
    private final TaxClient tax;
    InvoiceService(TaxClient tax) { this.tax = tax; }

    BigDecimal total(BigDecimal net, String country) {
        return net.add(net.multiply(tax.rateFor(country)));
    }
}

// TODO: @SpringBootTest test class with the TaxClient mocked`,
      hints: [
        'Spring Boot 4 uses <code>@MockitoBean</code> from <code>org.springframework.test.context.bean.override.mockito</code>; <code>@MockBean</code> no longer exists.',
        'Compare BigDecimals with <code>compareTo</code> or with the same scale: <code>new BigDecimal("1180.00")</code>.',
      ],
      solution: `import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@SpringBootTest
class InvoiceServiceTest {

    @Autowired
    private InvoiceService invoices;

    @MockitoBean
    private TaxClient tax;

    @Test
    void addsIndianTax() {
        when(tax.rateFor("IN")).thenReturn(new BigDecimal("0.18"));
        assertEquals(0, new BigDecimal("1180.00").compareTo(invoices.total(new BigDecimal("1000.00"), "IN")));
    }
}`,
    },
    quiz: [
      {
        question: 'Which annotation replaces a bean with a Mockito mock in a Spring Boot 4 test?',
        options: ['@MockitoBean', '@MockBean', '@Mock', '@InjectMocks'],
        answer: 0,
        explanation: '@MockBean was deprecated in Boot 3.4 and removed in Boot 4; @Mock is plain Mockito without Spring.',
      },
      {
        question: 'A test only checks a controller\'s request mapping and JSON. Which annotation keeps it fast?',
        options: ['@SpringBootTest', '@WebMvcTest', '@DataJpaTest', '@TestConfiguration'],
        answer: 1,
        explanation: 'Slice tests load only the web layer; the service is replaced with @MockitoBean.',
      },
      {
        question: 'A stub is set up in one test method. Does it affect the next test method?',
        options: ['Yes, mocks keep their stubs between tests', 'Only if the tests are in the same class', 'No: mocks are reset after each test', 'Only with @DirtiesContext on the class'],
        answer: 2,
        explanation: '@MockitoBean mocks are reset by default. The reset mode defaults to AFTER, so each test starts with a clean mock.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you decide between a unit test, a slice test and @SpringBootTest?',
        answer: `Business logic with dependencies you can construct yourself gets a plain JUnit and Mockito unit test: fastest and most focused. One layer with Spring infrastructure (MVC mapping, JPA queries) gets a slice test such as @WebMvcTest or @DataJpaTest. A few end-to-end checks of the real wiring get @SpringBootTest. A good suite has many of the first, some of the second and few of the third.`,
      },
      {
        question: 'Why does Spring cache application contexts between test classes, and what breaks the cache?',
        answer: `Starting a context is expensive, so the TestContext framework reuses one for every test class with the same configuration. Different @MockitoBean sets, profiles, properties or @DirtiesContext create a new context, which slows the suite. Keeping test configurations consistent lets many classes share one context.`,
      },
    ],
  },

  'spring-reactive-programming-overview': {
    exercise: {
      runnable: false,
      prompt: `Using Project Reactor (no Spring needed), build a pipeline from the scores <code>72, 95, 88, 40, 99</code> that keeps scores of 80 or more and collects them into a list. Print a line after building the pipeline and before subscribing, to show that nothing runs until you subscribe.

Expected output: <code>pipeline built</code>, then <code>high scores: [95, 88, 99]</code>`,
      starterCode: `import reactor.core.publisher.Flux;

public class LazyDemo {
    public static void main(String[] args) {
        // TODO: build Flux -> filter >= 80 -> collectList()
        System.out.println("pipeline built");
        // TODO: subscribe and print "high scores: " + list
    }
}`,
      hints: [
        'Nothing is printed by the pipeline until <code>subscribe()</code> is called, because publishers are lazy.',
        '<code>collectList()</code> turns a <code>Flux&lt;Integer&gt;</code> into a <code>Mono&lt;List&lt;Integer&gt;&gt;</code>.',
      ],
      solution: `import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import java.util.List;

public class LazyDemo {
    public static void main(String[] args) {
        Mono<List<Integer>> high = Flux.just(72, 95, 88, 40, 99)
                .filter(score -> score >= 80)
                .collectList();

        System.out.println("pipeline built");            // nothing has run yet
        high.subscribe(list -> System.out.println("high scores: " + list));   // high scores: [95, 88, 99]
    }
}`,
    },
    quiz: [
      {
        question: 'What is the difference between Mono and Flux?',
        options: ['Mono is blocking, Flux is non-blocking', 'Flux is only used for database results', 'There is no difference between them', 'Mono: 0 or 1 value; Flux: 0 to many'],
        answer: 3,
        explanation: 'Both are lazy publishers from Project Reactor.',
      },
      {
        question: 'Why is calling block() inside a WebFlux handler harmful?',
        options: ['It parks one of the few event-loop threads', 'The compiler does not allow it in handlers', 'It makes responses smaller', 'It only disables backpressure'],
        answer: 0,
        explanation: 'Every connection served by that thread stalls. WebFlux relies on never blocking its event-loop threads.',
      },
      {
        question: 'A CRUD service uses JDBC and serves moderate traffic. What is usually the simpler choice?',
        options: ['WebFlux with the blocking JDBC driver', 'Spring MVC, optionally with virtual threads', 'Rewriting the whole service in Reactor', 'Running an MVC and a WebFlux server side by side'],
        answer: 1,
        explanation: 'Reactive pays off only when the whole stack is non-blocking and concurrency is high.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When is reactive programming worth its complexity?',
        answer: `For high-concurrency, I/O-bound work where a few threads must serve many slow connections: streaming, server-sent events, WebSockets, gateways and fan-out to many services, provided every layer, including the database driver, is non-blocking. For typical JDBC-backed CRUD applications Spring MVC is simpler to write, debug and test, and virtual threads cover most of the scalability need.`,
      },
      {
        question: 'What is backpressure?',
        answer: `The ability of a subscriber to tell its publisher how many items it can handle (<code>request(n)</code>), so a fast producer cannot overwhelm a slow consumer. Reactor operators such as <code>limitRate</code>, <code>onBackpressureBuffer</code> and <code>onBackpressureDrop</code> decide what happens when a source cannot slow down.`,
      },
    ],
  },
}
