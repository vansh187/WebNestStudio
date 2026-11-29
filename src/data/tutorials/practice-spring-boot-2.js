// Hand-written practice for the Spring Boot course: AOP and "Building REST APIs and Web Apps".
export const practiceSpringBoot2 = {
  'aspect-oriented-programming-aop-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Create a <code>@Audited</code> annotation and an aspect that logs <code>AUDIT &lt;method&gt; by &lt;user&gt;</code> before every method carrying it. Apply it to <code>CourseService.publish(String slug)</code> in a Spring Boot 4 project.

Expected result: calling <code>courseService.publish("spring-boot")</code> from a controller logs one AUDIT line; unannotated methods log nothing.`,
      starterCode: `// TODO: dependency for AOP in Spring Boot 4
// TODO: @Audited annotation (runtime retention, methods)
// TODO: @Aspect @Component with an @annotation(...) pointcut`,
      hints: [
        'The starter is <code>spring-boot-starter-aspectj</code>.',
        'Annotation-based pointcuts (<code>@annotation(com.webnest.audit.Audited)</code>) make the targeted methods explicit.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aspectj</artifactId>
</dependency>

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Audited {}

@Aspect
@Component
public class AuditAspect {
    private static final Logger log = LoggerFactory.getLogger(AuditAspect.class);

    @Before("@annotation(com.webnest.audit.Audited)")
    public void audit(JoinPoint joinPoint) {
        String user = "system";   // e.g. from SecurityContextHolder in a secured app
        log.info("AUDIT {} by {}", joinPoint.getSignature().getName(), user);
    }
}

@Service
public class CourseService {
    @Audited
    public void publish(String slug) { /* ... */ }
}`,
    },
    quiz: [
      {
        question: 'Which starter adds AOP support in Spring Boot 4?',
        options: ['spring-boot-starter-aop', 'spring-aop on its own, without a starter', 'None: AOP is part of spring-boot-starter', 'spring-boot-starter-aspectj'],
        answer: 3,
        explanation: 'spring-boot-starter-aop no longer exists in the Boot 4 BOM.',
      },
      {
        question: 'An @Aspect class has no @Component and is not declared as a bean. What happens?',
        options: ['Spring never registers it as a bean', 'It still works, because @Aspect is a stereotype annotation', 'Startup fails with an "unregistered aspect" error', 'Its advice is applied to every bean in the context'],
        answer: 0,
        explanation: 'Without a bean definition the advice never runs. @Aspect alone does not make a class a Spring bean.',
      },
      {
        question: 'Which call is not advised by Spring AOP?',
        options: ['A controller calling a public method of a service bean', 'A method calling another method of the same bean', 'A @Scheduled job calling a method on another bean', 'A test calling a method on an injected bean'],
        answer: 1,
        explanation: 'Self-invocation does not go through the proxy.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain aspect, advice, pointcut and join point.',
        answer: `An aspect is a class holding a cross-cutting concern. Advice is the code it runs (before, after, around and so on). A pointcut is the expression that selects where the advice applies. A join point is a point in execution where advice can run; in Spring AOP that is always a method execution on a Spring bean.`,
      },
      {
        question: 'Why prefer @annotation pointcuts over broad execution(...) patterns?',
        answer: `An annotation makes it visible in the business code which methods are affected and only matches what you marked. Broad package patterns silently pick up new classes, can match Spring's own infrastructure, slow startup and make behaviour hard to trace.`,
      },
    ],
  },

  'aop-advice-types-before-after-around-after-returning-and-after-throwing': {
    exercise: {
      runnable: false,
      prompt: `Write a <code>@LogExecutionTime</code> annotation and an <code>@Around</code> advice that logs how long annotated methods take, including when they throw, without changing their result or their exception.

Expected result: <code>payments.charge(...)</code> still returns its value or throws its exception, and every call logs <code>charge took N ms</code>.`,
      starterCode: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface LogExecutionTime {}

@Aspect
@Component
public class TimingAspect {
    // TODO: @Around advice bound to the annotation
}`,
      hints: [
        'Bind the annotation as a parameter: <code>@Around("@annotation(timed)")</code> with a <code>LogExecutionTime timed</code> argument.',
        'Return the value of <code>proceed()</code>, and measure in a <code>finally</code> block so exceptions still propagate.',
      ],
      solution: `@Aspect
@Component
public class TimingAspect {
    private static final Logger log = LoggerFactory.getLogger(TimingAspect.class);

    @Around("@annotation(timed)")
    public Object time(ProceedingJoinPoint joinPoint, LogExecutionTime timed) throws Throwable {
        long start = System.nanoTime();
        try {
            return joinPoint.proceed();                         // keep the real result
        } finally {                                             // runs on success and on exception
            long ms = (System.nanoTime() - start) / 1_000_000;
            log.info("{} took {} ms", joinPoint.getSignature().getName(), ms);
        }
    }
}`,
    },
    quiz: [
      {
        question: 'An @Around advice calls proceed() but returns null instead of its result. What do callers get?',
        options: ['The real result, because Spring ignores the advice\'s return value', 'An IllegalStateException about a missing return value', 'null for every advised method', 'The result of the previous call, cached by the proxy'],
        answer: 2,
        explanation: 'Always return the value of proceed() unless you deliberately replace it.',
      },
      {
        question: 'Does @AfterThrowing stop the exception from reaching the caller?',
        options: ['Yes, the exception is swallowed after the advice runs', 'Only for checked exceptions; unchecked ones still propagate', 'Only when the aspect has the highest @Order', 'No; it only observes the exception'],
        answer: 3,
        explanation: 'It is useful for logging or translating exceptions.',
      },
      {
        question: 'Two aspects advise the same method with @Order(1) and @Order(2). Which wraps the other?',
        options: ['@Order(1) is outermost', '@Order(2) is outermost', 'They run in parallel', 'Order is random'],
        answer: 0,
        explanation: 'The lowest value has the highest precedence: it runs first on the way in and last on the way out.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you choose each advice type?',
        answer: `@Before for checks or logging before a call; @AfterReturning to use the result (auditing what was created); @AfterThrowing to log or translate exceptions; @After for cleanup that must always run; @Around only when you need control over the call itself, such as timing, caching, retries or changing arguments. Use the least powerful type that does the job.`,
      },
      {
        question: 'How do you access method arguments and annotations in advice?',
        answer: `Through the JoinPoint (<code>getArgs()</code>, <code>getSignature()</code>), or more cleanly by binding them in the pointcut: <code>args(amount, ..)</code> binds an argument to a typed advice parameter and <code>@annotation(audited)</code> binds the annotation instance, so its attributes can be read without reflection.`,
      },
    ],
  },

  'rest-apis': {
    exercise: {
      runnable: false,
      prompt: `Design and implement <code>/api/books</code> with the correct status codes: list (200), get one (200 or 404), create (201 with a <code>Location</code> header), replace (200 or 404) and delete (204 or 404). Keep the books in memory.

Expected result: <code>POST /api/books</code> returns 201 with <code>Location: /api/books/1</code>; <code>DELETE /api/books/1</code> returns 204 with an empty body; a second delete returns 404.`,
      starterCode: `public record BookRequest(String title, String author) {}
public record Book(long id, String title, String author) {}

@RestController
@RequestMapping("/api/books")
public class BookController {
    // TODO: storage and the five endpoints
}`,
      hints: [
        '<code>ResponseEntity.created(uri).body(book)</code> sets 201 and the Location header; build the URI with <code>ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")</code>.',
        '<code>ResponseEntity.noContent().build()</code> gives 204; <code>ResponseEntity.notFound().build()</code> gives 404.',
      ],
      solution: `@RestController
@RequestMapping("/api/books")
public class BookController {
    private final Map<Long, Book> books = new ConcurrentHashMap<>();
    private final AtomicLong ids = new AtomicLong();

    @GetMapping
    public Collection<Book> list() { return books.values(); }

    @GetMapping("/{id}")
    public ResponseEntity<Book> get(@PathVariable long id) {
        Book book = books.get(id);
        return book == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(book);
    }

    @PostMapping
    public ResponseEntity<Book> create(@RequestBody BookRequest request) {
        Book book = new Book(ids.incrementAndGet(), request.title(), request.author());
        books.put(book.id(), book);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(book.id()).toUri();
        return ResponseEntity.created(location).body(book);          // 201 + Location
    }

    @PutMapping("/{id}")
    public ResponseEntity<Book> replace(@PathVariable long id, @RequestBody BookRequest request) {
        if (!books.containsKey(id)) return ResponseEntity.notFound().build();
        Book book = new Book(id, request.title(), request.author());
        books.put(id, book);
        return ResponseEntity.ok(book);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable long id) {
        return books.remove(id) == null ? ResponseEntity.notFound().build()
                                        : ResponseEntity.noContent().build();   // 204
    }
}`,
    },
    quiz: [
      {
        question: 'GET /api/tasks?done=true matches no tasks. What should the API return?',
        options: ['404 Not Found, because no task matched the filter', '200 OK with an empty list []', '204 No Content with an empty body', '500, because the query returned nothing'],
        answer: 1,
        explanation: 'The collection exists; it is just empty. 404 is for a missing resource.',
      },
      {
        question: 'Which methods are idempotent?',
        options: ['POST and PATCH, because they change state', 'Only GET, because it changes nothing', 'PUT and DELETE (and GET)', 'All HTTP methods are idempotent by definition'],
        answer: 2,
        explanation: 'Repeating them leaves the server in the same state, so clients can safely retry.',
      },
      {
        question: 'What should a successful DELETE usually return?',
        options: ['200 with the deleted object always', '201 Created', '202 Accepted always', '204 No Content'],
        answer: 3,
        explanation: '204 signals success with an empty body.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you design RESTful URLs?',
        answer: `Name resources with plural nouns (<code>/api/orders</code>), identify one with its id (<code>/api/orders/42</code>), nest only for real ownership (<code>/api/customers/7/orders</code>), and let the HTTP method express the action instead of verbs in the path. Filtering, sorting and paging go in query parameters.`,
      },
      {
        question: 'How do you make a POST safe to retry?',
        answer: `Accept an <code>Idempotency-Key</code> header generated by the client, store the key with the result of the first successful request, and when the same key arrives again return the stored result instead of creating a second order. Without it a timeout followed by a retry can create duplicates.`,
      },
    ],
  },

  'request-mapping-and-parameters': {
    exercise: {
      runnable: false,
      prompt: `Write <code>GET /api/courses</code> that accepts optional query parameters <code>level</code>, <code>maxPrice</code> and <code>page</code> (default 0) bound into one record, plus a required <code>X-Client-Id</code> header. Return a text summary of what was received.

Expected result: <code>/api/courses?level=BEGINNER&amp;maxPrice=500</code> with the header returns <code>client=web level=BEGINNER maxPrice=500 page=0</code>; without the header the response is 400.`,
      starterCode: `public record CourseSearch(String level, BigDecimal maxPrice, Integer page) {}

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    // TODO: GET method binding CourseSearch and the header
}`,
      hints: [
        'A record parameter without annotations is bound from query parameters by name.',
        '<code>@RequestHeader("X-Client-Id")</code> is required by default; a missing header gives 400.',
      ],
      solution: `public record CourseSearch(String level, BigDecimal maxPrice, Integer page) {
    public CourseSearch {
        if (page == null) page = 0;                     // default when the parameter is absent
    }
}

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @GetMapping
    public String search(CourseSearch search, @RequestHeader("X-Client-Id") String clientId) {
        return "client=" + clientId + " level=" + search.level()
                + " maxPrice=" + search.maxPrice() + " page=" + search.page();
    }
}`,
    },
    quiz: [
      {
        question: 'A method declares @RequestParam int page with no default, and the request omits page. What happens?',
        options: ['400: a required parameter is missing', 'page is set to 0, the default for an int', 'page is null because the parameter is absent', 'The method is skipped and the next mapping is tried'],
        answer: 0,
        explanation: 'Use defaultValue = "0", required = false with Integer, or Optional.',
      },
      {
        question: 'Does /api/users/ match a mapping for /api/users in Spring Framework 6 and 7?',
        options: ['Yes, a trailing slash is always ignored', 'No; trailing-slash matching is off by default', 'Only for GET requests, not for POST or PUT', 'Only in classes annotated with @RestController'],
        answer: 1,
        explanation: 'Clients must use the exact path, or a redirect/filter must normalise it.',
      },
      {
        question: 'A POST mapping has consumes = "application/json" and the client sends text/plain. Which status is returned?',
        options: ['400', '404', '415', '406'],
        answer: 2,
        explanation: '415 Unsupported Media Type; a produces mismatch with Accept gives 406.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When do you use a path variable and when a query parameter?',
        answer: `A path variable identifies the resource (<code>/orders/42</code>); a query parameter refines a request for a collection: filters, sorting, paging and options (<code>/orders?status=PAID&amp;page=2</code>). Putting ids in query parameters or filters in the path makes URLs harder to cache and reason about.`,
      },
      {
        question: 'Which annotations read different parts of an HTTP request?',
        answer: `<code>@PathVariable</code> for URI template segments, <code>@RequestParam</code> for query and form parameters, <code>@RequestHeader</code> for headers, <code>@CookieValue</code> for cookies, and <code>@RequestBody</code> for the deserialized body. A plain object or record parameter is bound from several query parameters at once.`,
      },
    ],
  },

  dtos: {
    exercise: {
      runnable: false,
      prompt: `A <code>User</code> entity has <code>id</code>, <code>email</code>, <code>passwordHash</code>, <code>role</code> and <code>createdAt</code>. Create request and response DTOs so that clients can create users with an email and a password but never see the hash, and map between them and the entity in the service.

Expected result: <code>POST /api/users</code> accepts <code>{"email":..,"password":..}</code> and returns <code>{"id":..,"email":..,"role":..}</code>.`,
      starterCode: `@Entity
public class User {
    @Id @GeneratedValue Long id;
    String email;
    String passwordHash;
    String role;
    Instant createdAt;
}

// TODO: CreateUserRequest and UserResponse records
// TODO: mapping in the service`,
      hints: [
        'Records make concise, immutable DTOs.',
        'Hash the password in the service with a PasswordEncoder; the response record simply has no password field.',
      ],
      solution: `public record CreateUserRequest(@Email @NotBlank String email, @Size(min = 8) String password) {}
public record UserResponse(Long id, String email, String role) {
    static UserResponse from(User user) {
        return new UserResponse(user.id, user.email, user.role);
    }
}

@Service
public class UserService {
    private final UserRepository users;
    private final PasswordEncoder encoder;

    public UserService(UserRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    public UserResponse create(CreateUserRequest request) {
        User user = new User();
        user.email = request.email();
        user.passwordHash = encoder.encode(request.password());
        user.role = "STUDENT";
        user.createdAt = Instant.now();
        return UserResponse.from(users.save(user));     // the hash never leaves the service
    }
}`,
    },
    quiz: [
      {
        question: 'Why not return JPA entities directly from a controller?',
        options: ['Jackson cannot serialize classes annotated with @Entity', 'Returning entities is slower than returning records', 'Spring MVC rejects entity return types at startup', 'They leak internal fields and couple the API to the schema'],
        answer: 3,
        explanation: 'They can also trigger lazy-loading errors during serialisation. DTOs define the API contract independently of the database model.',
      },
      {
        question: 'Why separate request and response DTOs?',
        options: ['Each side exposes exactly the fields it should', 'More classes make the code base easier to navigate', 'Jackson requires separate classes for reading and writing', 'Separate classes serialize faster than a shared one'],
        answer: 0,
        explanation: 'For example, no id on create and no password on output. One shared class forces awkward rules such as "ignore id when creating".',
      },
      {
        question: 'Which Java feature is a natural fit for DTOs?',
        options: ['Abstract classes', 'Records', 'Enums', 'Interfaces with default methods'],
        answer: 1,
        explanation: 'Records are immutable and need no getters, setters or equals boilerplate.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is a DTO and why use one in a REST API?',
        answer: `A Data Transfer Object is a simple object that carries exactly the data of an API request or response. It decouples the public contract from entities and the database, so the schema can change without breaking clients, sensitive fields are never exposed by accident, and validation rules can differ per operation.`,
      },
      {
        question: 'Where should mapping between entities and DTOs happen?',
        answer: `Usually in the service layer or in small dedicated mapper methods or classes, so controllers stay thin and entities never leave the transaction where lazy associations can still load. In large projects a mapping library such as MapStruct generates the code; in small ones static factory methods on the DTO are enough.`,
      },
    ],
  },

  'json-with-jackson-3': {
    exercise: {
      runnable: false,
      prompt: `Shape the JSON for a <code>CourseResponse</code> record: write <code>courseName</code> as <code>course_name</code>, omit <code>discount</code> when it is null, format <code>startDate</code> as <code>dd-MM-yyyy</code>, and never write <code>internalNotes</code>.

Expected result: <code>{"course_name":"Spring Boot","price":1999,"startDate":"01-12-2026"}</code> when discount is null.`,
      starterCode: `public record CourseResponse(
        String courseName,
        int price,
        Integer discount,
        LocalDate startDate,
        String internalNotes) {
}`,
      hints: [
        'Annotations stay in <code>com.fasterxml.jackson.annotation</code> in Jackson 3: <code>@JsonProperty</code>, <code>@JsonInclude</code>, <code>@JsonFormat</code>, <code>@JsonIgnore</code>.',
        'Put the annotations on the record components.',
      ],
      solution: `import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

public record CourseResponse(
        @JsonProperty("course_name") String courseName,
        int price,
        @JsonInclude(JsonInclude.Include.NON_NULL) Integer discount,
        @JsonFormat(pattern = "dd-MM-yyyy") LocalDate startDate,
        @JsonIgnore String internalNotes) {
}`,
    },
    quiz: [
      {
        question: 'In which package are Jackson 3\'s core classes such as JsonMapper?',
        options: ['com.fasterxml.jackson.databind', 'org.springframework.json', 'tools.jackson.databind', 'jakarta.json'],
        answer: 2,
        explanation: 'The annotations remain in com.fasterxml.jackson.annotation.',
      },
      {
        question: 'Which bean customises the mapper Spring Boot 4 auto-configures?',
        options: ['Jackson2ObjectMapperBuilderCustomizer', 'ObjectMapperFactory', 'WebMvcConfigurer', 'JsonMapperBuilderCustomizer'],
        answer: 3,
        explanation: 'A Jackson 2 customizer has no effect on the Jackson 3 JsonMapper.',
      },
      {
        question: 'Are Jackson 3 exceptions checked or unchecked?',
        options: ['Unchecked (JacksonException is a RuntimeException)', 'Checked: every call still declares IOException', 'Both, depending on whether reading or writing', 'Jackson 3 reports problems with null instead of exceptions'],
        answer: 0,
        explanation: 'Calls such as writeValueAsString no longer require try/catch.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What changed for application code when moving to Jackson 3 in Spring Boot 4?',
        answer: `The core packages moved from com.fasterxml.jackson to tools.jackson, the main type is the immutable, builder-created JsonMapper, exceptions became unchecked, some defaults changed (for example dates are written as ISO strings), and Boot's customizer and property keys changed (JsonMapperBuilderCustomizer, spring.jackson.json.*). Annotations kept their old package, so DTOs usually compile unchanged.`,
      },
      {
        question: 'How do you configure JSON globally in Spring Boot?',
        answer: `First with <code>spring.jackson.*</code> properties (naming strategy, inclusion, features), then with a JsonMapperBuilderCustomizer bean for anything properties cannot express. Replacing the JsonMapper bean entirely drops Boot's defaults and is a last resort; per-class rules belong in annotations on DTOs.`,
      },
    ],
  },

  validation: {
    exercise: {
      runnable: false,
      prompt: `Validate a course-enrolment request: <code>email</code> must be a valid email, <code>courseSlug</code> must not be blank, and <code>seats</code> must be 1 to 5. Return every failed field in one 400 response, and also validate the query parameter <code>limit</code> (1-100) of <code>GET /api/enrolments</code>.

Expected result: one handler formats body-validation failures and another formats parameter-validation failures, both as ProblemDetail.`,
      starterCode: `public record EnrolRequest(String email, String courseSlug, int seats) {}   // TODO constraints

@RestController
@RequestMapping("/api/enrolments")
class EnrolmentController {
    @PostMapping String enrol(EnrolRequest request) { return "ok"; }       // TODO trigger validation
    @GetMapping String list(int limit) { return "ok"; }                    // TODO constrain limit
}

// TODO: @RestControllerAdvice with two handlers`,
      hints: [
        'Body failures throw MethodArgumentNotValidException; parameter failures throw HandlerMethodValidationException (Spring 6.1+).',
        'Add <code>spring-boot-starter-validation</code>, put <code>@Valid</code> before <code>@RequestBody</code>, and constraints directly on the @RequestParam.',
      ],
      solution: `public record EnrolRequest(@Email @NotBlank String email,
                           @NotBlank String courseSlug,
                           @Min(1) @Max(5) int seats) {}

@RestController
@RequestMapping("/api/enrolments")
class EnrolmentController {
    @PostMapping
    String enrol(@Valid @RequestBody EnrolRequest request) { return "ok"; }

    @GetMapping
    String list(@RequestParam @Min(1) @Max(100) int limit) { return "ok"; }
}

@RestControllerAdvice
class ValidationErrors {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ProblemDetail body(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Some fields are invalid");
        pd.setProperty("errors", errors);
        return pd;
    }

    @ExceptionHandler(HandlerMethodValidationException.class)
    ProblemDetail params(HandlerMethodValidationException ex) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getParameterValidationResults().forEach(r -> r.getResolvableErrors().forEach(e ->
                errors.put(r.getMethodParameter().getParameterName(), e.getDefaultMessage())));
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Some parameters are invalid");
        pd.setProperty("errors", errors);
        return pd;
    }
}`,
    },
    quiz: [
      {
        question: 'A @RequestParam @Max(100) int limit receives 500. Which exception is thrown?',
        options: ['MethodArgumentNotValidException', 'HandlerMethodValidationException', 'ConstraintViolationException always', 'No exception'],
        answer: 1,
        explanation: 'Since Spring 6.1 parameter constraints use built-in method validation in MVC.',
      },
      {
        question: 'A list field is annotated @NotEmpty but its elements are not @Valid. What is checked?',
        options: ['The fields of every element in the list', 'Nothing at all, because elements are not @Valid', 'Only that the list has at least one element', 'The fields of the first element only'],
        answer: 2,
        explanation: 'Use List<@Valid OrderLine> to validate each element.',
      },
      {
        question: 'Constraint annotations compile but have no runtime effect. What is likely missing?',
        options: ['Lombok, which generates the validation code', 'A database connection to run the checks against', 'The Actuator starter, which enables validation', 'spring-boot-starter-validation'],
        answer: 3,
        explanation: 'Without a Bean Validation provider nothing evaluates the constraints.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does request validation work in Spring Boot?',
        answer: `With spring-boot-starter-validation on the class path, Hibernate Validator is the provider. <code>@Valid</code> on a @RequestBody parameter validates the deserialized object before the method runs and throws MethodArgumentNotValidException on failure; constraints placed directly on parameters are checked by method validation and raise HandlerMethodValidationException. A @RestControllerAdvice turns both into a consistent 400 response.`,
      },
      {
        question: 'Is controller validation enough to protect the data?',
        answer: `No. It checks request shape. Rules that need data (uniqueness, stock) belong in the service layer, and database constraints remain the last line of defence because batch jobs, scripts and other services can write without passing through your controller.`,
      },
    ],
  },

  'exception-handling': {
    exercise: {
      runnable: false,
      prompt: `Write a global handler that returns RFC 9457 ProblemDetail bodies: 404 for <code>CourseNotFoundException</code>, 409 for <code>DuplicateEnrolmentException</code>, and a safe 500 for anything unexpected, while keeping Spring MVC's own 400/404/405 responses intact.

Expected result: unknown URLs still return 404 and bad parameters 400, not 500; unexpected errors log the stack trace but show only a generic message.`,
      starterCode: `class CourseNotFoundException extends RuntimeException { ... }
class DuplicateEnrolmentException extends RuntimeException { ... }

// TODO: @RestControllerAdvice handling the three cases safely`,
      hints: [
        'Extend <code>ResponseEntityExceptionHandler</code> so Spring MVC exceptions keep their proper statuses.',
        'In the catch-all, log the exception and return a generic detail.',
      ],
      solution: `@RestControllerAdvice
class ApiErrors extends ResponseEntityExceptionHandler {   // keeps MVC's 400/404/405/415 handling
    private static final Logger log = LoggerFactory.getLogger(ApiErrors.class);

    @ExceptionHandler(CourseNotFoundException.class)
    ProblemDetail notFound(CourseNotFoundException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(DuplicateEnrolmentException.class)
    ProblemDetail conflict(DuplicateEnrolmentException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
    }

    @ExceptionHandler(Exception.class)
    ProblemDetail unexpected(Exception ex) {
        log.error("Unexpected error", ex);                    // full details stay in the server log
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR,
                "An unexpected error occurred");             // nothing internal reaches the client
    }
}`,
    },
    quiz: [
      {
        question: 'A plain @ExceptionHandler(Exception.class) is added without extending ResponseEntityExceptionHandler. What can go wrong?',
        options: ['Unknown URLs and bad parameters can become 500', 'Nothing: Spring always handles its own exceptions first', 'Bean Validation stops running for request bodies', 'The application fails to start with an ambiguous handler'],
        answer: 0,
        explanation: 'Without ResponseEntityExceptionHandler, Spring MVC exceptions that should be 404 or 400 reach the catch-all and become 500. ResponseEntityExceptionHandler maps those exceptions to their correct statuses first.',
      },
      {
        question: 'What is ProblemDetail?',
        options: ['A logging format for exceptions written by Logback', 'Spring\'s RFC 9457 error body', 'A validation annotation for error messages', 'A Jackson module that serializes exceptions'],
        answer: 1,
        explanation: 'It carries type, title, status, detail and instance, and accepts extra properties. Extra fields can be added with setProperty.',
      },
      {
        question: 'Which status fits "this email is already enrolled in the course"?',
        options: ['400 Bad Request', '404 Not Found', '409 Conflict', '422 Unprocessable Content with field errors'],
        answer: 2,
        explanation: 'The request is valid but conflicts with the current state.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you design error handling for a Spring Boot REST API?',
        answer: `Throw specific exceptions from the service layer, handle them centrally in a @RestControllerAdvice that extends ResponseEntityExceptionHandler, map each to the right status, and return a consistent ProblemDetail body. Keep a catch-all that logs the full exception and returns a generic 500 without internal details.`,
      },
      {
        question: 'Why must stack traces and SQL messages never reach the client?',
        answer: `They reveal implementation details (classes, libraries, table names, sometimes data) that help attackers and confuse users. The client needs a status, a short message and perhaps an error code or trace id; the details belong in the server log, correlated by that id.`,
      },
    ],
  },

  'file-upload-and-download': {
    exercise: {
      runnable: false,
      prompt: `Accept a profile picture upload at <code>POST /api/users/{id}/avatar</code>: allow only PNG and JPEG up to 2 MB, store it under a server-generated name (never the client's file name), and return the new key. Configure the size limit.

Expected result: <code>../../etc/passwd.png</code> as a file name cannot escape the storage folder, a 3 MB file is rejected, and a GIF is rejected.`,
      starterCode: `# TODO: multipart limits

@PostMapping("/api/users/{id}/avatar")
public String upload(@PathVariable long id, /* TODO */ MultipartFile file) throws IOException {
    // TODO: validate and store
}`,
      hints: [
        'Set <code>spring.servlet.multipart.max-file-size=2MB</code>.',
        'Generate the key with <code>UUID.randomUUID()</code> and an extension derived from the checked content type.',
      ],
      solution: `# application.properties
spring.servlet.multipart.max-file-size=2MB
spring.servlet.multipart.max-request-size=2MB

private static final Map<String, String> ALLOWED = Map.of("image/png", ".png", "image/jpeg", ".jpg");
private final Path storage = Path.of("/var/webnest/avatars");

@PostMapping("/api/users/{id}/avatar")
public String upload(@PathVariable long id, @RequestParam("file") MultipartFile file) throws IOException {
    String extension = ALLOWED.get(file.getContentType());
    if (extension == null) {
        throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "PNG or JPEG only");
    }
    // Also check the magic bytes (or decode the image) before trusting the declared type.
    String key = UUID.randomUUID() + extension;              // never the client-supplied name
    file.transferTo(storage.resolve(key));
    return key;
}`,
    },
    quiz: [
      {
        question: 'Why must uploaded files not be saved under the client-supplied file name?',
        options: ['File names longer than 100 characters are rejected', 'Spring renames uploaded files automatically anyway', 'Writing files with their original names is slower', 'Names such as ../../config enable path traversal'],
        answer: 3,
        explanation: 'A crafted name can escape the folder or overwrite other files. Generate your own keys and keep the original name only as metadata.',
      },
      {
        question: 'Where should uploads be stored in a multi-instance deployment?',
        options: ['In object storage, with metadata in the database', 'On each instance\'s local disk, under /tmp', 'In src/main/resources/static so they are served', 'In the HTTP session of the user who uploaded them'],
        answer: 0,
        explanation: 'The next request may reach a different instance.',
      },
      {
        question: 'Which Content-Disposition makes a browser download a file instead of showing it?',
        options: ['inline', 'attachment', 'download="file.pdf"', 'form-data; name="file"'],
        answer: 1,
        explanation: 'inline asks the browser to display it, for example a PDF preview.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you handle file uploads securely?',
        answer: `Limit sizes, allow-list types and verify the content rather than trusting the extension or Content-Type, store files under generated keys outside publicly served folders (ideally in object storage), scan when required, keep metadata and ownership in the database, and check authorisation on every download.`,
      },
      {
        question: 'How do you send a very large generated export without loading it into memory?',
        answer: `Return a <code>StreamingResponseBody</code> (or write to the response output stream) and produce the content row by row, for example by streaming a database query, so memory use stays constant regardless of the file size. Set Content-Disposition and the content type before writing.`,
      },
    ],
  },

  'api-versioning': {
    exercise: {
      runnable: false,
      prompt: `Version <code>GET /api/orders/{id}</code> with an <code>X-API-Version</code> header in Spring Boot 4: version 1.0 returns the old <code>OrderV1</code>, version 2.0 returns <code>OrderV2</code>, and requests without the header get version 1.0. The unchanged <code>GET /api/orders</code> list should serve every version with one method.

Expected result: the configuration plus three handler methods, no copied controller.`,
      starterCode: `# TODO: header strategy and default

@RestController
@RequestMapping("/api/orders")
class OrderController {
    // TODO: versioned get-by-id methods
    // TODO: one list method for all versions
}`,
      hints: [
        'Configure with <code>spring.mvc.apiversion.use.header</code> and <code>spring.mvc.apiversion.default</code>.',
        'A baseline version such as <code>version = "1.0+"</code> matches that version and every later one.',
      ],
      solution: `# application.yml
spring:
  mvc:
    apiversion:
      use:
        header: X-API-Version
      default: 1.0

@RestController
@RequestMapping("/api/orders")
class OrderController {

    @GetMapping(path = "/{id}", version = "1.0")
    OrderV1 getV1(@PathVariable long id) { return orders.findV1(id); }

    @GetMapping(path = "/{id}", version = "2.0")
    OrderV2 getV2(@PathVariable long id) { return orders.findV2(id); }

    @GetMapping(version = "1.0+")          // unchanged endpoint: one method for 1.0, 2.0 and later
    List<OrderSummary> list() { return orders.summaries(); }
}`,
    },
    quiz: [
      {
        question: 'When should you introduce a new API version?',
        options: ['For every new field added to a response', 'With every release, to keep versions aligned', 'Only for breaking changes', 'Never: clients should always use the latest API'],
        answer: 2,
        explanation: 'Breaking changes include removing or renaming fields. Additive changes stay backward compatible within the same version.',
      },
      {
        question: 'What does version = "1.1+" mean on a mapping?',
        options: ['Only version 1.1', 'Any version above 1.0, including 1.0.5', 'Every version up to and including 1.1', 'Version 1.1 and every later version'],
        answer: 3,
        explanation: 'Baseline versions avoid copying unchanged endpoints for each new version.',
      },
      {
        question: 'Which headers tell clients an old version is going away?',
        options: ['Deprecation and Sunset', 'Cache-Control and Expires', 'Retry-After', 'Location and Link'],
        answer: 0,
        explanation: 'Announce, monitor usage, then remove.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Compare API versioning strategies.',
        answer: `A path segment (/v2/orders) is visible and easy to route and cache. A header (X-API-Version) keeps URLs stable and suits internal clients. A media type parameter follows HTTP content negotiation but is harder to use. A query parameter is simple but mixes versions with filters. Pick one per organisation and apply it consistently.`,
      },
      {
        question: 'How do you keep the code manageable across versions?',
        answer: `Version only at the API edge: separate DTOs and handler methods per version that map to one domain model and service layer. Use baseline versions for unchanged endpoints, and retire old versions after a deprecation period backed by usage metrics.`,
      },
    ],
  },

  'filters-and-interceptors': {
    exercise: {
      runnable: false,
      prompt: `Write a filter that reads an <code>X-Correlation-Id</code> header (or generates one), puts it in the logging MDC under <code>correlationId</code>, echoes it in the response header, and always cleans up.

Expected result: every log line of a request shows the same correlation id, the response carries it, and the next request on the same thread does not inherit it.`,
      starterCode: `@Component
public class CorrelationIdFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        // TODO
    }
}`,
      hints: [
        '<code>MDC.put("correlationId", id)</code> before the chain and <code>MDC.remove("correlationId")</code> in a finally block.',
        'Threads are reused by the server, so state left in MDC leaks into unrelated requests.',
      ],
      solution: `@Component
public class CorrelationIdFilter extends OncePerRequestFilter {
    private static final String HEADER = "X-Correlation-Id";

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        String id = Optional.ofNullable(request.getHeader(HEADER))
                .filter(v -> !v.isBlank())
                .orElse(UUID.randomUUID().toString());
        MDC.put("correlationId", id);
        response.setHeader(HEADER, id);
        try {
            chain.doFilter(request, response);
        } finally {
            MDC.remove("correlationId");        // never leak into the next request on this thread
        }
    }
}`,
    },
    quiz: [
      {
        question: 'Which can see the controller method selected for a request?',
        options: ['A servlet filter', 'A HandlerInterceptor', 'Both, through the same request attribute', 'Neither, only the controller itself'],
        answer: 1,
        explanation: 'Interceptors run inside Spring MVC after handler mapping; filters run before DispatcherServlet.',
      },
      {
        question: 'A plain jakarta.servlet.Filter annotated @Component is also added to the Spring Security chain with addFilterBefore. What happens?',
        options: ['It runs once, because Spring removes the duplicate', 'It never runs, because the two registrations cancel out', 'It runs twice per request', 'Startup fails with a duplicate filter registration'],
        answer: 2,
        explanation: 'Register it in one place, or disable the automatic registration with a FilterRegistrationBean. OncePerRequestFilter guards against this by marking the request.',
      },
      {
        question: 'A filter reads the request body and the controller then receives an empty body. Why?',
        options: ['Filters are not allowed to read request bodies', 'The body was too large and was truncated', 'Jackson was not configured for the filter', 'The input stream can be read only once'],
        answer: 3,
        explanation: 'Wrap the request before reading it in a filter.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Filter or interceptor: how do you choose?',
        answer: `Use a filter for concerns that apply to every request regardless of Spring MVC, such as correlation ids, compression, CORS and security (Spring Security is a filter chain). Use an interceptor when you need Spring MVC context, such as the handler method and its annotations, or the model before rendering.`,
      },
      {
        question: 'Why must thread-bound state be cleaned up in a finally block?',
        answer: `Servlet containers serve requests from a thread pool. Values left in a ThreadLocal or the logging MDC stay on the thread after the response and appear in the next, unrelated request handled by it, producing wrong logs or even leaking user data. Clearing in finally runs even when the request fails.`,
      },
    ],
  },

  'content-negotiation-json-and-xml': {
    exercise: {
      runnable: false,
      prompt: `Make <code>GET /api/courses/{id}</code> return JSON by default and XML when the client sends <code>Accept: application/xml</code>, using the same DTO. Name the dependency for Spring Boot 4 and show the two curl calls.

Expected result: the first call returns <code>{"id":1,...}</code>, the second <code>&lt;CourseResponse&gt;&lt;id&gt;1&lt;/id&gt;...</code>.`,
      starterCode: `<!-- TODO: XML dependency for Spring Boot 4 -->

# TODO: two curl calls`,
      hints: [
        'Spring Boot 4 uses Jackson 3, so the XML module is <code>tools.jackson.dataformat:jackson-dataformat-xml</code>.',
        'No controller change is needed: Spring MVC picks the converter from the Accept header.',
      ],
      solution: `<dependency>
    <groupId>tools.jackson.dataformat</groupId>
    <artifactId>jackson-dataformat-xml</artifactId>      <!-- version managed by Spring Boot -->
</dependency>

curl localhost:8080/api/courses/1
# {"id":1,"title":"Spring Boot"}

curl -H "Accept: application/xml" localhost:8080/api/courses/1
# <CourseResponse><id>1</id><title>Spring Boot</title></CourseResponse>

# Note: a browser sends Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8,
# so opening the URL in a browser shows XML once this module is on the class path.`,
    },
    quiz: [
      {
        question: 'Which header does Spring MVC use to choose the response format?',
        options: ['Accept', 'Content-Type', 'User-Agent', 'Host'],
        answer: 0,
        explanation: 'Content-Type describes the request body and selects the converter for reading it.',
      },
      {
        question: 'Why does adding com.fasterxml.jackson.dataformat:jackson-dataformat-xml not help in Spring Boot 4?',
        options: ['XML is no longer supported by Spring MVC', 'It is the Jackson 2 module', 'It needs Java 21 to load', 'It must be added in test scope only'],
        answer: 1,
        explanation: 'Spring Boot 4 uses Jackson 3, so the module is tools.jackson.dataformat:jackson-dataformat-xml. Use tools.jackson.dataformat:jackson-dataformat-xml.',
      },
      {
        question: 'An endpoint declares produces = "application/xml" and a client sends Accept: application/json. What does it get?',
        options: ['JSON anyway, because JSON is the default format', '415 Unsupported Media Type', '406 Not Acceptable', '200 with an XML body'],
        answer: 2,
        explanation: 'Restricting produces can break existing JSON clients.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does content negotiation work in Spring MVC?',
        answer: `For responses, Spring compares the client's Accept header (or another configured strategy such as a format query parameter) with the media types the handler can produce and the available HttpMessageConverters, then picks the best match. For request bodies it uses the Content-Type header to choose the converter that reads them.`,
      },
      {
        question: 'Why are path extensions such as /users.xml no longer used for content negotiation?',
        answer: `They were disabled by default because they caused ambiguous mappings and security issues (for example reflected file download attacks). Headers are the standard mechanism; for clients that cannot set headers a query parameter strategy can be enabled explicitly.`,
      },
    ],
  },

  'filtering-api-responses-static-and-dynamic': {
    exercise: {
      runnable: false,
      prompt: `A <code>Student</code> needs two JSON shapes: a public summary (<code>id</code>, <code>name</code>) for <code>GET /api/students</code> and a full view (adding <code>email</code> and <code>phone</code>) for <code>GET /api/admin/students/{id}</code>. Implement it with response DTOs, the recommended default.

Expected result: the list never contains email or phone, even if new fields are added to the entity later.`,
      starterCode: `@Entity
class Student { Long id; String name; String email; String phone; String passwordHash; }

// TODO: two response records and their use in the two endpoints`,
      hints: [
        'With DTOs, a field appears only if you add it to the record; nothing leaks by default.',
        '@JsonView is an alternative when many endpoints share one class, but forgetting a view includes fields by default.',
      ],
      solution: `public record StudentSummary(Long id, String name) {
    static StudentSummary from(Student s) { return new StudentSummary(s.id, s.name); }
}

public record StudentDetail(Long id, String name, String email, String phone) {
    static StudentDetail from(Student s) { return new StudentDetail(s.id, s.name, s.email, s.phone); }
}

@GetMapping("/api/students")
List<StudentSummary> list() {
    return students.findAll().stream().map(StudentSummary::from).toList();
}

@GetMapping("/api/admin/students/{id}")
StudentDetail detail(@PathVariable long id) {
    return StudentDetail.from(students.findById(id).orElseThrow());
}`,
    },
    quiz: [
      {
        question: 'Why is relying on @JsonIgnore on entities risky for hiding sensitive data?',
        options: ['@JsonIgnore has no effect on entity classes', 'Every @JsonIgnore slows Jackson down noticeably', 'It also hides the field from the database', 'One forgotten annotation on a new field leaks data'],
        answer: 3,
        explanation: 'DTOs include only what you explicitly add.',
      },
      {
        question: 'With @JsonView, what happens by default to a field that has no view annotation?',
        options: ['It is included', 'It is excluded from every view', 'Serialization fails with a missing-view error', 'It is written as null'],
        answer: 0,
        explanation: 'This default is a common source of accidental leaks.',
      },
      {
        question: 'Clients can choose fields with ?fields=... What must the server do?',
        options: ['Accept any field name the client sends', 'Check requested fields against an allow-list', 'Return all fields and let the client ignore extras', 'Read the field list through reflection on the entity'],
        answer: 1,
        explanation: 'Otherwise clients can request internal or sensitive fields.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Compare static filtering, @JsonView and DTOs.',
        answer: `Static annotations (@JsonIgnore, WRITE_ONLY) hide fields everywhere and suit secrets that are never returned. @JsonView selects field sets per endpoint from one class, convenient but easy to get wrong. Separate response DTOs are the clearest and safest: each endpoint returns exactly the fields of its record, and changes to entities cannot leak by accident.`,
      },
      {
        question: 'Why should filtering also happen in the query, not only in the response?',
        answer: `If the endpoint returns only two fields but loads entire entities with their associations, the database and memory still pay for data that is thrown away. Projections or DTO queries load just the needed columns.`,
      },
    ],
  },

  'internationalization-i18n': {
    exercise: {
      runnable: false,
      prompt: `Return a greeting in the language of the <code>Accept-Language</code> header: English by default, Hindi for <code>hi</code>, using a placeholder for the name. Store both translations in UTF-8 message files.

Expected result: <code>Accept-Language: hi</code> with name Asha returns <code>नमस्ते, Asha!</code>; no header returns <code>Hello, Asha!</code>.`,
      starterCode: `# messages.properties          TODO
# messages_hi.properties       TODO

@RestController
class GreetingController {
    // TODO: inject MessageSource and resolve "greeting" for the request locale
}`,
      hints: [
        'Use <code>{0}</code> in the message and pass the name as an argument; never concatenate translated fragments.',
        '<code>LocaleContextHolder.getLocale()</code> returns the locale resolved from Accept-Language by default.',
      ],
      solution: `# src/main/resources/messages.properties
greeting=Hello, {0}!
# src/main/resources/messages_hi.properties   (saved as UTF-8)
greeting=नमस्ते, {0}!

# application.properties
spring.messages.basename=messages
spring.messages.fallback-to-system-locale=false

@RestController
class GreetingController {
    private final MessageSource messages;
    GreetingController(MessageSource messages) { this.messages = messages; }

    @GetMapping("/api/greeting")
    String greet(@RequestParam String name) {
        return messages.getMessage("greeting", new Object[] { name }, LocaleContextHolder.getLocale());
    }
}`,
    },
    quiz: [
      {
        question: 'Which locale resolver does Spring Boot use by default for REST APIs?',
        options: ['CookieLocaleResolver', 'SessionLocaleResolver', 'AcceptHeaderLocaleResolver', 'FixedLocaleResolver set to the server language'],
        answer: 2,
        explanation: 'Web pages often switch to a cookie or session resolver with a LocaleChangeInterceptor.',
      },
      {
        question: 'Why use placeholders ({0}) instead of concatenating translated fragments?',
        options: ['Placeholders are resolved faster than concatenation', 'MessageSource rejects messages without placeholders', 'Placeholders use less memory per message', 'Word order differs between languages'],
        answer: 3,
        explanation: 'Each language places the value where its grammar needs it.',
      },
      {
        question: 'Why set spring.messages.fallback-to-system-locale=false?',
        options: ['To fall back to messages.properties', 'To switch internationalization off', 'To speed up startup', 'Because UTF-8 bundles require it'],
        answer: 0,
        explanation: 'A missing translation then uses the default bundle, not the language of the server\'s operating system. Otherwise behaviour changes depending on the machine\'s locale.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you internationalise a Spring Boot application?',
        answer: `Put user-facing text in message bundles (messages.properties plus messages_xx.properties, UTF-8), resolve the user's locale (Accept-Language for APIs, a cookie or session for web pages), and look messages up through MessageSource in code, #{...} in Thymeleaf and {key} in validation messages. Format numbers, currency and dates with locale-aware formatters.`,
      },
      {
        question: 'How are validation messages translated?',
        answer: `Use a key in the constraint, such as <code>@NotBlank(message = "{user.name.required}")</code>, and define it in the message bundles. Spring Boot's validator uses the application's MessageSource, so the error text follows the request locale.`,
      },
    ],
  },

  'spring-hateoas': {
    exercise: {
      runnable: false,
      prompt: `Return an order as HAL with a <code>self</code> link, a link to its customer, and a <code>cancel</code> link only while the order status is <code>NEW</code>. Use an assembler and build links from controller methods, not strings.

Expected result: a NEW order's <code>_links</code> contain self, customer and cancel; a SHIPPED order's contain only self and customer.`,
      starterCode: `// dependency: spring-boot-starter-hateoas
@Component
class OrderModelAssembler implements RepresentationModelAssembler<Order, EntityModel<Order>> {
    @Override
    public EntityModel<Order> toModel(Order order) {
        // TODO
    }
}`,
      hints: [
        'Use <code>linkTo(methodOn(OrderController.class).get(order.id())).withSelfRel()</code>.',
        'Add the cancel link conditionally with <code>model.addIf(condition, () -&gt; link)</code> or an if statement.',
      ],
      solution: `@Component
class OrderModelAssembler implements RepresentationModelAssembler<Order, EntityModel<Order>> {

    @Override
    public EntityModel<Order> toModel(Order order) {
        EntityModel<Order> model = EntityModel.of(order,
                linkTo(methodOn(OrderController.class).get(order.id())).withSelfRel(),
                linkTo(methodOn(CustomerController.class).get(order.customerId())).withRel("customer"));

        if (order.status() == OrderStatus.NEW) {               // state-dependent action
            model.add(linkTo(methodOn(OrderController.class).cancel(order.id())).withRel("cancel"));
        }
        return model;
    }
}`,
    },
    quiz: [
      {
        question: 'Why build links with linkTo(methodOn(...)) instead of strings?',
        options: ['HAL requires links to be generated by Spring', 'Links follow the controller mappings', 'Spring HATEOAS rejects links written as strings', 'Generated links are cached and therefore faster'],
        answer: 1,
        explanation: 'When a path changes, every generated link changes with it. Refactoring the mapping updates every link.',
      },
      {
        question: 'Which keys does a HAL response use?',
        options: ['links and data', 'href and rel only', '_links and _embedded', 'meta and items'],
        answer: 2,
        explanation: 'HAL is Spring HATEOAS\'s default media type.',
      },
      {
        question: 'Behind a reverse proxy, links contain the internal host name. What is missing?',
        options: ['A HAL plugin', 'A separate controller for links', 'HTTPS configured on the application itself', 'Forwarded-header support'],
        answer: 3,
        explanation: 'Links are built from the request, so the proxy\'s X-Forwarded headers must be honoured.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is HATEOAS?',
        answer: `Hypermedia as the Engine of Application State: responses include links to related resources and to the actions currently allowed, so clients navigate and decide what they can do from the response instead of hard-coding URLs and business rules. It is level 3 of the Richardson Maturity Model.`,
      },
      {
        question: 'When is HATEOAS worth adopting?',
        answer: `For public or long-lived APIs whose clients you do not control and that will evolve, where discoverability and server-controlled state transitions reduce coupling. For small internal APIs with known clients that ignore links, it adds payload and complexity without much benefit.`,
      },
    ],
  },

  openapi: {
    exercise: {
      runnable: false,
      prompt: `Document <code>GET /api/courses/{id}</code> with springdoc 3 on Spring Boot 4: a summary, a 200 response with the course schema, a 404 with no body, and a description of the path parameter. Then disable the documentation in the <code>prod</code> profile.

Expected result: Swagger UI shows the summary, the parameter description, and a 404 without a schema; in prod <code>/v3/api-docs</code> returns 404.`,
      starterCode: `@GetMapping("/{id}")
public ResponseEntity<CourseResponse> get(@PathVariable Long id) { ... }   // TODO annotations

# TODO: application-prod.properties`,
      hints: [
        'Use <code>@Operation(summary = ...)</code>, <code>@ApiResponse</code> and <code>@Parameter(description = ...)</code>.',
        'Without <code>content = @Content</code> springdoc copies the method\'s return type onto the 404 response.',
      ],
      solution: `@Operation(summary = "Get a course by id")
@ApiResponses({
    @ApiResponse(responseCode = "200", description = "Course found"),
    @ApiResponse(responseCode = "404", description = "No course with this id", content = @Content)
})
@GetMapping("/{id}")
public ResponseEntity<CourseResponse> get(
        @Parameter(description = "Id of the course") @PathVariable Long id) { ... }

# application-prod.properties
springdoc.api-docs.enabled=false
springdoc.swagger-ui.enabled=false`,
    },
    quiz: [
      {
        question: 'Which springdoc line works with Spring Boot 4?',
        options: ['springdoc 3.x', 'springdoc 1.x', 'springdoc 2.x', 'springfox 3'],
        answer: 0,
        explanation: 'The 2.x line targets Boot 3; springfox is unmaintained.',
      },
      {
        question: 'Does @SecurityRequirement protect an endpoint?',
        options: ['Yes, requests without a token are rejected', 'No; it only documents the requirement', 'Only for requests sent from Swagger UI', 'Only when the API uses JWT tokens'],
        answer: 1,
        explanation: 'Spring Security enforces access; the annotation only tells readers of the docs that a token is needed. Documentation and enforcement are separate.',
      },
      {
        question: 'Where does springdoc get the "maxLength: 80" for a field?',
        options: ['From a YAML file you write next to the controller', 'From the column length in the database schema', 'From the @Size(max = 80) annotation', 'From Jackson\'s @JsonProperty annotation'],
        answer: 2,
        explanation: 'Validation rules and documentation stay in sync because they are the same annotations.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you document a Spring Boot REST API?',
        answer: `Add springdoc-openapi-starter-webmvc-ui; it generates an OpenAPI 3.1 document at /v3/api-docs from controllers, DTOs and validation annotations, and serves Swagger UI at /swagger-ui.html. Enrich it with @Tag, @Operation, @ApiResponse, @Parameter and @Schema, set the API info with @OpenAPIDefinition, and declare security schemes for protected operations.`,
      },
      {
        question: 'What do you do with API docs in production?',
        answer: `For internal APIs, disable them with springdoc.api-docs.enabled=false and springdoc.swagger-ui.enabled=false in the production profile. If they must stay available, protect /v3/api-docs/** and /swagger-ui/** with Spring Security, because they reveal the full API surface.`,
      },
    ],
  },

  'server-side-rendering-with-thymeleaf': {
    exercise: {
      runnable: false,
      prompt: `Build a "new course" form with Thymeleaf: the controller shows the form, validates the submitted <code>CourseForm</code>, re-displays the form with error messages if invalid, and on success redirects to the list with a flash message (Post/Redirect/Get).

Expected result: an empty title shows the error next to the field; a valid submit redirects to <code>/courses</code> showing "Course created" once.`,
      starterCode: `public record CourseForm(@NotBlank String title, @Min(0) int price) {}

@Controller
@RequestMapping("/courses")
class CourseController {
    // TODO: GET /courses/new and POST /courses
}

<!-- templates/courses/new.html: TODO form with th:object, th:field, th:errors -->`,
      hints: [
        '<code>BindingResult</code> must come immediately after the <code>@Valid</code> parameter.',
        'Use <code>RedirectAttributes.addFlashAttribute</code> and return <code>"redirect:/courses"</code>.',
      ],
      solution: `@Controller
@RequestMapping("/courses")
class CourseController {

    @GetMapping("/new")
    String form(Model model) {
        model.addAttribute("course", new CourseForm("", 0));
        return "courses/new";
    }

    @PostMapping
    String create(@Valid @ModelAttribute("course") CourseForm course, BindingResult result,
                  RedirectAttributes redirect) {
        if (result.hasErrors()) {
            return "courses/new";                              // show the form with errors
        }
        courses.save(course);
        redirect.addFlashAttribute("message", "Course created");
        return "redirect:/courses";                            // Post/Redirect/Get
    }
}

<!-- templates/courses/new.html -->
<form th:action="@{/courses}" th:object="\${course}" method="post">
  <input th:field="*{title}">
  <p th:if="\${#fields.hasErrors('title')}" th:errors="*{title}"></p>
  <input type="number" th:field="*{price}">
  <button>Save</button>
</form>`,
    },
    quiz: [
      {
        question: 'A page controller is annotated @RestController and returns "courses/list". What does the browser show?',
        options: ['The rendered template', 'A 404', 'A redirect', 'The text courses/list'],
        answer: 3,
        explanation: 'Page controllers must use @Controller so the return value is a view name.',
      },
      {
        question: 'Why is th:utext dangerous with user input?',
        options: ['It writes unescaped HTML (XSS)', 'It is slower than th:text', 'It was deprecated in Thymeleaf 3.1', 'It does not support UTF-8 characters'],
        answer: 0,
        explanation: 'th:text escapes output; use it for anything users can influence.',
      },
      {
        question: 'Why redirect after a successful form POST?',
        options: ['To free the memory used by the form object', 'So a refresh does not resubmit the form', 'Because Thymeleaf cannot render after a POST', 'So search engines index the result page'],
        answer: 1,
        explanation: 'Flash attributes carry a message across the redirect.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do Spring MVC and Thymeleaf work together?',
        answer: `A @Controller method fills the Model and returns a view name; Spring Boot's Thymeleaf auto-configuration resolves it to src/main/resources/templates/{name}.html, evaluates the expressions against the model and writes the HTML. Forms bind to objects with th:object and th:field, and validation errors are shown with th:errors.`,
      },
      {
        question: 'How does a Thymeleaf form get CSRF protection with Spring Security?',
        answer: `When Spring Security is active, Thymeleaf forms built with th:action automatically include the hidden CSRF token field, and Spring Security checks it on the POST. Hand-written forms without th:action must add the token themselves.`,
      },
    ],
  },

  'rest-api-best-practices-and-the-richardson-maturity-model': {
    exercise: {
      runnable: false,
      prompt: `Redesign this level-0 API to Richardson level 2: <code>POST /api?action=getOrder&amp;id=7</code>, <code>POST /api?action=createOrder</code>, <code>POST /api?action=cancelOrder&amp;id=7</code>, <code>POST /api?action=listOrders&amp;status=PAID</code>. Give each operation's method, URL and success status.

Expected result: nouns in URLs, HTTP methods for actions, and precise status codes.`,
      starterCode: `getOrder     -> TODO
createOrder  -> TODO
cancelOrder  -> TODO
listOrders   -> TODO`,
      hints: [
        'Cancelling is a state change of the order: a PATCH of its status, or a POST to a cancellation sub-resource.',
        'Creation returns 201 with a Location header; lists filter with query parameters and are paginated.',
      ],
      solution: `getOrder     -> GET    /api/orders/7                        200 (404 if missing)
createOrder  -> POST   /api/orders                          201 + Location: /api/orders/{id}
cancelOrder  -> POST   /api/orders/7/cancellation           200 or 204 (409 if already shipped)
                (or PATCH /api/orders/7 with {"status":"CANCELLED"})
listOrders   -> GET    /api/orders?status=PAID&page=0&size=20   200 with a page (empty list, not 404)`,
    },
    quiz: [
      {
        question: 'What characterises Richardson level 2?',
        options: ['A single endpoint that receives every operation', 'Hypermedia links that describe the allowed actions', 'Resources, HTTP methods and status codes', 'A GraphQL schema describing every resource'],
        answer: 2,
        explanation: 'Level 3 adds hypermedia (HATEOAS).',
      },
      {
        question: 'How should an API report a validation error?',
        options: ['200 with {"success":false} in the body', '500 Internal Server Error', '302 redirect back to the form', '400 with a structured body'],
        answer: 3,
        explanation: 'Clients, caches and monitoring rely on status codes.',
      },
      {
        question: 'What does an ETag enable?',
        options: ['Conditional requests (304 and If-Match)', 'Authentication of the client', 'Compression of the response body', 'Rate limiting per client'],
        answer: 0,
        explanation: 'Unchanged data returns 304 Not Modified, and If-Match gives optimistic concurrency for updates. It saves bandwidth and prevents lost updates.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What makes a REST API well designed?',
        answer: `Resource-oriented URLs with nouns, HTTP methods with their proper semantics, precise status codes, consistent error bodies (ProblemDetail), DTOs instead of entities, pagination for collections, idempotency for retried writes, caching headers where useful, authentication and authorisation, OpenAPI documentation, and backward-compatible evolution with versioning only for breaking changes.`,
      },
      {
        question: 'Explain the Richardson Maturity Model.',
        answer: `It grades how much of HTTP an API uses. Level 0 sends every call to one endpoint (RPC over HTTP). Level 1 introduces separate resources. Level 2 uses HTTP methods and status codes properly. Level 3 adds hypermedia links so clients discover actions from responses. Most good APIs are level 2; level 3 pays off for public, evolving APIs.`,
      },
    ],
  },
}
