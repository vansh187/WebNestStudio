// Hand-written practice for the Spring Boot course: "Calling Other Services" and "Data Access and Persistence".
export const practiceSpringBoot3 = {
  restclient: {
    exercise: {
      runnable: false,
      prompt: `Write an <code>ExchangeRateClient</code> for a partner API at <code>GET /rates/{from}/{to}</code> that returns <code>{"from":"USD","to":"INR","rate":84.1}</code>. Return <code>Optional.empty()</code> when the partner answers 404, throw your own <code>RatesUnavailableException</code> for 5xx answers, and give every call a 2-second connect timeout and a 5-second read timeout.

Expected result: <code>find("USD", "INR")</code> returns the rate, <code>find("USD", "XXX")</code> returns an empty Optional, and a partner outage surfaces as <code>RatesUnavailableException</code>, not as a null.`,
      starterCode: `<!-- TODO: dependency -->

public record Rate(String from, String to, BigDecimal rate) {}

@Component
public class ExchangeRateClient {
    // TODO: build a RestClient from the auto-configured builder
    public Optional<Rate> find(String from, String to) {
        // TODO
    }
}

# TODO: timeouts`,
      hints: [
        'In Spring Boot 4 the builder comes from <code>spring-boot-starter-restclient</code>; inject <code>RestClient.Builder</code>, never call <code>RestClient.create()</code>.',
        'Use a URI template (<code>"/rates/{from}/{to}"</code>), <code>onStatus(HttpStatusCode::is5xxServerError, ...)</code>, and catch <code>HttpClientErrorException.NotFound</code>.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-restclient</artifactId>
</dependency>

# application.properties
rates.base-url=https://rates.example.com
spring.http.clients.connect-timeout=2s
spring.http.clients.read-timeout=5s

public class RatesUnavailableException extends RuntimeException {
    public RatesUnavailableException(HttpStatusCode status) { super("Rates API answered " + status); }
}

@Component
public class ExchangeRateClient {
    private final RestClient rest;

    public ExchangeRateClient(RestClient.Builder builder, @Value("\${rates.base-url}") String baseUrl) {
        this.rest = builder.baseUrl(baseUrl).build();          // keeps Boot's JSON mapper and customizers
    }

    public Optional<Rate> find(String from, String to) {
        try {
            Rate rate = rest.get()
                    .uri("/rates/{from}/{to}", from, to)       // values are encoded, never concatenated
                    .retrieve()
                    .onStatus(HttpStatusCode::is5xxServerError, (request, response) -> {
                        throw new RatesUnavailableException(response.getStatusCode());
                    })
                    .body(Rate.class);
            return Optional.ofNullable(rate);
        } catch (HttpClientErrorException.NotFound e) {
            return Optional.empty();                           // "no such pair" is a normal answer
        }
    }
}`,
    },
    quiz: [
      {
        question: 'A Spring Boot 4 app with only spring-boot-starter-webmvc injects RestClient.Builder. What happens?',
        options: ['It works, because RestClient is part of Spring Framework', 'Startup fails: no RestClient.Builder bean', 'A RestTemplate is injected in place of the builder', 'A WebClient.Builder is injected in place of the builder'],
        answer: 1,
        explanation: 'In Spring Boot 4 the builder comes from spring-boot-starter-restclient. Spring Boot 4 split HTTP client auto-configuration into its own starters.',
      },
      {
        question: 'What does retrieve().body(...) do by default when the server answers 503?',
        options: ['Returns null as the body', 'Retries three times, then returns null', 'Throws HttpServerErrorException', 'Returns an empty body with the status kept'],
        answer: 2,
        explanation: '4xx answers throw HttpClientErrorException; onStatus replaces this default for the statuses you choose.',
      },
      {
        question: 'Which exception signals that the remote server could not be reached or a timeout expired?',
        options: ['HttpClientErrorException', 'HttpMessageNotReadableException', 'IllegalStateException', 'ResourceAccessException'],
        answer: 3,
        explanation: 'It wraps the underlying IOException, such as a connect or read timeout.',
      },
    ],
    interviewQuestions: [
      {
        question: 'RestTemplate, RestClient or WebClient: which do you choose?',
        answer: `RestClient for synchronous calls in Spring MVC applications: it has the fluent API of WebClient and blocks like RestTemplate, which also works well with virtual threads. WebClient for reactive applications or when you need streaming and non-blocking composition. RestTemplate remains for existing code but receives no new features, so new code should not start with it.`,
      },
      {
        question: 'Why must every outgoing HTTP call have timeouts?',
        answer: `Without a read timeout a slow partner keeps your request thread waiting indefinitely. Under load those waiting threads exhaust the server's pool, and your whole application stops responding because one dependency is slow. Short connect and read timeouts, combined with a fallback or a clear error, keep failures contained.`,
      },
    ],
  },

  'http-service-clients-with-httpexchange': {
    exercise: {
      runnable: false,
      prompt: `Declare a <code>CatalogClient</code> interface for a catalogue service with three calls: <code>GET /api/products/{id}</code>, <code>GET /api/products?q=...</code> and <code>POST /api/products</code>. Register it in a group named <code>catalog</code> whose base URL and read timeout come from properties, and use it from a service.

Expected result: changing the base URL for another environment needs only a property, and the service calls <code>catalog.get(42)</code> like any other bean.`,
      starterCode: `public record Product(long id, String name, BigDecimal price) {}
public record NewProduct(String name, BigDecimal price) {}

// TODO: the interface
// TODO: register the group
// TODO: properties`,
      hints: [
        'Put the shared path on the interface with <code>@HttpExchange("/api/products")</code>; methods use <code>@GetExchange</code> and <code>@PostExchange</code>.',
        '<code>@ImportHttpServices(group = "catalog", types = CatalogClient.class)</code> on a configuration class; properties are <code>spring.http.serviceclient.catalog.*</code>.',
      ],
      solution: `@HttpExchange("/api/products")
public interface CatalogClient {

    @GetExchange("/{id}")
    Product get(@PathVariable long id);

    @GetExchange
    List<Product> search(@RequestParam("q") String query);

    @PostExchange
    Product create(@RequestBody NewProduct product);
}

@Configuration
@ImportHttpServices(group = "catalog", types = CatalogClient.class)
class HttpClientsConfig {}

# application.properties (no absolute URLs in the interface)
spring.http.serviceclient.catalog.base-url=http://catalog.internal:8080
spring.http.serviceclient.catalog.read-timeout=3s

@Service
class PriceService {
    private final CatalogClient catalog;
    PriceService(CatalogClient catalog) { this.catalog = catalog; }

    BigDecimal priceOf(long id) { return catalog.get(id).price(); }
}`,
    },
    quiz: [
      {
        question: 'A service injects CatalogClient, but the app fails with "No qualifying bean of type CatalogClient". What is missing?',
        options: ['@ImportHttpServices for that interface', '@Component on the interface so it is scanned', 'A class that implements the interface', 'The spring-cloud-openfeign dependency'],
        answer: 0,
        explanation: 'The proxy bean is created only for interfaces registered with @ImportHttpServices.',
      },
      {
        question: 'Why put two services with different timeouts and credentials in separate groups?',
        options: ['Spring requires exactly one group per interface', 'Each group has its own URL, timeouts and configurer', 'Calls are faster when every client has its own group', 'Spring forbids two interfaces in one group'],
        answer: 1,
        explanation: 'Settings for one service therefore never leak into another. Clients of the same remote service can share a group.',
      },
      {
        question: 'How do you add a bearer token header to the payments group only?',
        options: ['Hard-code the header in every interface method', 'Add @RequestHeader("Authorization") to the interface', 'A RestClientHttpServiceGroupConfigurer for that group', 'Set the token as a secret in application.properties'],
        answer: 2,
        explanation: 'The configurer receives each group and can add the header or an interceptor only to payments. The configurer receives each group and its RestClient builder.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What are HTTP interface clients and how do they compare with OpenFeign?',
        answer: `They are Java interfaces annotated with @HttpExchange, @GetExchange and similar, for which Spring generates an implementation backed by RestClient or WebClient. Unlike OpenFeign they are built into Spring Framework, need no extra dependency, support reactive return types, and in Spring Boot 4 are registered and configured per group with @ImportHttpServices and spring.http.serviceclient properties.`,
      },
      {
        question: 'How do you keep remote error codes out of business code when using an interface client?',
        answer: `Configure a status handler on the group's RestClient (through RestClientHttpServiceGroupConfigurer) or wrap the client in a small adapter class that catches HttpClientErrorException and maps statuses to domain results, such as 404 to Optional.empty() and 409 to a DuplicateProductException. Business code then depends only on domain types.`,
      },
    ],
  },

  'spring-data-jpa': {
    exercise: {
      runnable: false,
      prompt: `For a <code>Course</code> entity with <code>title</code>, <code>level</code>, <code>price</code> and <code>published</code>, write a repository with: published courses of a level sorted by price, a cheap check whether a title exists, the three cheapest courses, a JPQL search on the title, and a bulk update that unpublishes every course of a level.

Expected result: no implementation class, and the bulk update runs inside a transaction and returns the number of rows changed.`,
      starterCode: `@Entity
public class Course {
    @Id @GeneratedValue Long id;
    String title;
    String level;
    BigDecimal price;
    boolean published;
}

public interface CourseRepository extends JpaRepository<Course, Long> {
    // TODO
}`,
      hints: [
        'Derived names: <code>findByLevelAndPublishedTrueOrderByPriceAsc</code>, <code>existsByTitle</code>, <code>findTop3ByOrderByPriceAsc</code>.',
        'A bulk update needs <code>@Modifying</code> and <code>@Transactional</code>; <code>clearAutomatically = true</code> stops stale entities being reused.',
      ],
      solution: `public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByLevelAndPublishedTrueOrderByPriceAsc(String level);

    boolean existsByTitle(String title);                     // SELECT ... LIMIT 1, no entities built

    List<Course> findTop3ByOrderByPriceAsc();

    @Query("select c from Course c where lower(c.title) like lower(concat('%', :text, '%'))")
    List<Course> searchByTitle(@Param("text") String text);

    @Transactional
    @Modifying(clearAutomatically = true)
    @Query("update Course c set c.published = false where c.level = :level")
    int unpublishLevel(@Param("level") String level);
}`,
    },
    quiz: [
      {
        question: 'A repository declares findByTitel(String t) but the field is title. When is the mistake reported?',
        options: ['When the method is first called in a request', 'Never; the method just returns an empty list', 'At compile time, by the Spring Data annotation processor', 'At startup: "No property titel found"'],
        answer: 3,
        explanation: 'Derived queries are parsed and validated when the repository bean is created.',
      },
      {
        question: 'An @Modifying update runs without any transaction. What happens?',
        options: ['It fails: TransactionRequiredException', 'It commits automatically after the statement', 'It silently does nothing and returns 0', 'Spring Data runs it as a SELECT instead'],
        answer: 0,
        explanation: 'Spring wraps it in InvalidDataAccessApiUsageException. Annotate the repository method or the calling service method with @Transactional.',
      },
      {
        question: 'Which return type should a lookup by a unique email use?',
        options: ['List&lt;User&gt;, empty when nobody matches', 'Optional&lt;User&gt;', 'User[] with zero or one element', 'Stream&lt;User&gt; closed by the caller'],
        answer: 1,
        explanation: 'Optional forces the caller to handle "not found".',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does Spring Data JPA implement a repository interface you never implemented?',
        answer: `At startup Spring Data scans for repository interfaces and creates a proxy for each. CRUD methods delegate to SimpleJpaRepository, derived query methods are parsed from the method name into JPQL, and @Query methods use the declared query. Calls go through the proxy, which also applies transactions and translates persistence exceptions into Spring's DataAccessException hierarchy.`,
      },
      {
        question: 'Why can a bulk @Modifying update leave stale data in the same transaction?',
        answer: `Bulk JPQL updates go straight to the database and bypass the persistence context. Entities already loaded in that context keep their old values, so code that reads them afterwards sees outdated state. Use clearAutomatically = true (and flushAutomatically = true if there are pending changes), or reload the entities.`,
      },
    ],
  },

  'h2-database-and-a-complete-crud-application': {
    exercise: {
      runnable: false,
      prompt: `Configure an H2 learning project so that: the database has a fixed name you can open in the H2 console, Hibernate creates the tables, <code>data.sql</code> seeds two products after the tables exist, and the console is enabled only in the <code>dev</code> profile. Then add a <code>PATCH /api/products/{id}</code> that changes only the price.

Expected result: <code>/h2-console</code> connects to <code>jdbc:h2:mem:shop</code>, the seed rows are there, and a PATCH with <code>{"price":49}</code> keeps the name unchanged.`,
      starterCode: `# application.properties   TODO
# application-dev.properties   TODO
# data.sql   TODO

@PatchMapping("/{id}")
ResponseEntity<ProductResponse> changePrice(...) { /* TODO */ }`,
      hints: [
        'Without <code>spring.jpa.defer-datasource-initialization=true</code>, data.sql runs before Hibernate creates the tables.',
        'A PATCH request body can be a small record with just the field that changes.',
      ],
      solution: `# application.properties
spring.datasource.url=jdbc:h2:mem:shop
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.defer-datasource-initialization=true

# application-dev.properties
spring.h2.console.enabled=true

-- src/main/resources/data.sql
INSERT INTO product (name, price) VALUES ('Notebook', 59.00);
INSERT INTO product (name, price) VALUES ('Pen', 15.00);

public record PriceChange(@NotNull @PositiveOrZero BigDecimal price) {}

@PatchMapping("/{id}")
@Transactional
ResponseEntity<ProductResponse> changePrice(@PathVariable long id, @Valid @RequestBody PriceChange change) {
    return products.findById(id)
            .map(p -> { p.setPrice(change.price()); return ResponseEntity.ok(ProductResponse.from(p)); })
            .orElse(ResponseEntity.notFound().build());     // dirty checking writes the update on commit
}`,
    },
    quiz: [
      {
        question: 'data.sql fails with "Table PRODUCT not found" while Hibernate creates the schema. What fixes it?',
        options: ['Rename data.sql to schema.sql', 'spring.sql.init.mode=never', 'spring.jpa.defer-datasource-initialization=true', 'Switch from H2 to MySQL for local development'],
        answer: 2,
        explanation: 'Deferring runs the SQL scripts after the EntityManagerFactory has created the tables.',
      },
      {
        question: 'Is a passing test suite on H2 proof that native PostgreSQL queries work?',
        options: ['Yes, H2 runs PostgreSQL SQL unchanged', 'Only when H2 runs in PostgreSQL compatibility mode', 'Only for JPQL queries, which H2 translates', 'No; H2 behaves differently from PostgreSQL'],
        answer: 3,
        explanation: 'Test native queries against PostgreSQL itself, for example with Testcontainers. H2 compatibility modes cover only part of each database\'s behaviour.',
      },
      {
        question: 'What should a successful PUT /api/products/7 that replaces the product return?',
        options: ['200 OK with the updated product (or 204)', '201 Created with a new Location header', '202 Accepted, processed later', '302 redirect to the product page'],
        answer: 0,
        explanation: '201 is for creating a new resource; a replace of an existing one is 200 or 204.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When is H2 a good choice and when not?',
        answer: `H2 is excellent for learning, prototypes and fast unit-level repository tests because it starts in-process with no installation. It is not a production database for multi-instance applications, and it does not prove that database-specific SQL, locking or constraint behaviour of PostgreSQL or MySQL works; integration tests against the real engine do.`,
      },
      {
        question: 'PUT or PATCH for updating one field?',
        answer: `PUT replaces the whole resource, so the client must send every field and missing ones are cleared. PATCH changes only what is sent. For one field a PATCH with a small DTO is clearer; PATCH is not inherently idempotent, although "set price to 49" is.`,
      },
    ],
  },

  'connecting-to-postgresql-and-mysql': {
    exercise: {
      runnable: false,
      prompt: `Write the configuration for a PostgreSQL-backed service with three environments: local development (database started by Docker Compose), tests, and production where the URL, user and password come from environment variables. Production must not let Hibernate change the schema, and the pool must stay small.

Expected result: no password in any committed file, <code>ddl-auto=validate</code> in production, and <code>maximum-pool-size</code> of 10.`,
      starterCode: `<!-- TODO: driver and dev-only Docker Compose support -->

# application.yml       TODO
# application-prod.yml  TODO`,
      hints: [
        'The driver is <code>org.postgresql:postgresql</code> (runtime scope); <code>spring-boot-docker-compose</code> is a development-only dependency that reads <code>compose.yaml</code>.',
        'Reference environment variables with <code>\${DB_URL}</code> placeholders.',
      ],
      solution: `<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-docker-compose</artifactId>
    <optional>true</optional>        <!-- not packaged into the production jar -->
</dependency>

# application.yml (shared)
spring:
  jpa:
    open-in-view: false
  datasource:
    hikari:
      maximum-pool-size: 10

# application-prod.yml
spring:
  datasource:
    url: \${DB_URL}                  # e.g. jdbc:postgresql://db.internal:5432/shop
    username: \${DB_USER}
    password: \${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate            # schema changes come from Flyway/Liquibase migrations`,
    },
    quiz: [
      {
        question: 'Startup fails with "Failed to determine a suitable driver class". What is the usual cause?',
        options: ['The database password is wrong', 'No JDBC driver, or no spring.datasource.url', 'The database server is not running', 'HikariCP is missing from the class path'],
        answer: 1,
        explanation: 'A wrong password fails later, when the pool connects.',
      },
      {
        question: 'Six instances each use maximum-pool-size=100 against a database that allows 200 connections. What happens?',
        options: ['It is faster, because more connections run in parallel', 'Hikari shares one pool across the six instances', 'Demand of 600 connections overwhelms the database', 'Nothing, because idle connections are closed'],
        answer: 2,
        explanation: 'Size pools from the database limit divided by the number of instances, and measure.',
      },
      {
        question: 'Which ddl-auto value suits production with migrations?',
        options: ['create', 'update', 'create-drop', 'validate or none'],
        answer: 3,
        explanation: 'validate fails fast if entities and schema disagree, without changing anything.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does Spring Boot configure when you add a database driver?',
        answer: `With a driver and spring.datasource.url, username and password, Spring Boot creates a HikariCP connection pool DataSource, a JdbcTemplate and JdbcClient, and with spring-boot-starter-data-jpa an EntityManagerFactory with Hibernate, a transaction manager and Spring Data repositories. The Hibernate dialect is detected from the connection.`,
      },
      {
        question: 'Why turn off spring.jpa.open-in-view?',
        answer: `Open-in-view keeps the persistence context and its database connection open until the web response is written, so lazy associations load during JSON serialisation or view rendering. That hides N+1 queries and holds connections longer. With it off, each use case must fetch what it needs inside the service transaction, which makes data access explicit.`,
      },
    ],
  },

  hibernate: {
    exercise: {
      runnable: false,
      prompt: `Map <code>Customer</code> (one) to <code>PurchaseOrder</code> (many) bidirectionally: the order table holds the foreign key, both associations are lazy, removing an order from a customer's list deletes it, and helper methods keep both sides in sync. Name the order entity's table so it does not clash with the SQL keyword <code>ORDER</code>.

Expected result: <code>customer.addOrder(o)</code> plus saving the customer inserts the order with the right <code>customer_id</code>; <code>customer.removeOrder(o)</code> deletes it on commit.`,
      starterCode: `@Entity
public class Customer {
    @Id @GeneratedValue Long id;
    String name;
    // TODO orders + helpers
}

@Entity
public class PurchaseOrder {
    @Id @GeneratedValue Long id;
    BigDecimal total;
    // TODO customer
}`,
      hints: [
        '<code>@ManyToOne(fetch = FetchType.LAZY)</code> owns the foreign key; the list uses <code>mappedBy = "customer"</code>.',
        '<code>cascade = CascadeType.ALL, orphanRemoval = true</code> on the parent side gives the delete-on-remove behaviour.',
      ],
      solution: `@Entity
public class Customer {
    @Id @GeneratedValue Long id;
    String name;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PurchaseOrder> orders = new ArrayList<>();

    public void addOrder(PurchaseOrder order) {
        orders.add(order);
        order.setCustomer(this);          // the owning side writes customer_id
    }

    public void removeOrder(PurchaseOrder order) {
        orders.remove(order);
        order.setCustomer(null);          // orphanRemoval deletes the row on flush
    }
}

@Entity
@Table(name = "purchase_order")       // ORDER is a reserved word
public class PurchaseOrder {
    @Id @GeneratedValue Long id;
    BigDecimal total;

    @ManyToOne(fetch = FetchType.LAZY)    // the default for @ManyToOne is EAGER
    @JoinColumn(name = "customer_id")
    private Customer customer;

    void setCustomer(Customer customer) { this.customer = customer; }
}`,
    },
    quiz: [
      {
        question: 'The @OneToMany side has no mappedBy. What does Hibernate generate?',
        options: ['An extra customer_orders join table', 'Exactly the same schema as with mappedBy', 'An error at startup about a missing owner', 'A foreign key column on the customer table'],
        answer: 0,
        explanation: 'Hibernate also treats the two sides as separate associations. mappedBy tells Hibernate the list is the inverse side of the @ManyToOne.',
      },
      {
        question: 'Code sets only customer.getOrders().add(order) without order.setCustomer(customer). What is stored?',
        options: ['The order with the customer id filled in', 'The order with a null customer_id', 'Nothing: the order is not saved at all', 'Two orders, one for each side of the link'],
        answer: 1,
        explanation: 'Only the owning side (order.customer) is written to the foreign key. Helper methods keep both sides consistent.',
      },
      {
        question: 'What is the default fetch type of @ManyToOne?',
        options: ['LAZY', 'BATCH', 'EAGER', 'It depends on the database'],
        answer: 2,
        explanation: 'To-one associations default to EAGER in JPA; set LAZY explicitly.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What causes LazyInitializationException and how do you avoid it?',
        answer: `It is thrown when a lazy association is first accessed after the persistence context that loaded the entity has closed, typically in a controller or during JSON serialisation. Fix it by loading what the use case needs inside the transactional service method (fetch join, @EntityGraph or a DTO projection) and returning DTOs, not by switching to EAGER or relying on open-in-view.`,
      },
      {
        question: 'cascade = REMOVE versus orphanRemoval = true?',
        answer: `cascade REMOVE deletes the children when the parent entity itself is deleted. orphanRemoval also deletes a child when it is removed from the parent's collection or its reference is set to null, even though the parent remains. Both belong only on true parent-child composition, never on associations to shared entities.`,
      },
    ],
  },

  'entity-relationships-in-depth': {
    exercise: {
      runnable: false,
      prompt: `Students enrol in courses, and each enrolment records <code>enrolledAt</code> and <code>progress</code>. Replace a <code>@ManyToMany</code> between <code>Student</code> and <code>Course</code> with a join entity, and give the join entity a safe <code>equals</code>/<code>hashCode</code>.

Expected result: an <code>enrolment</code> table with its own id, <code>student_id</code>, <code>course_id</code>, <code>enrolled_at</code>, <code>progress</code>, and a unique constraint on the student/course pair.`,
      starterCode: `@Entity class Student { @Id @GeneratedValue Long id; String name; }
@Entity class Course  { @Id @GeneratedValue Long id; String title; }

// TODO: Enrolment entity`,
      hints: [
        'Two <code>@ManyToOne(fetch = LAZY)</code> associations, one to each side.',
        'For equals and hashCode on generated ids: equal only when the id is non-null and the same, and a constant hashCode per class.',
      ],
      solution: `@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = { "student_id", "course_id" }))
public class Enrolment {
    @Id @GeneratedValue Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "student_id")
    Student student;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "course_id")
    Course course;

    Instant enrolledAt = Instant.now();
    int progress;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Enrolment other)) return false;
        return id != null && id.equals(other.id);   // unsaved entities are never equal
    }

    @Override
    public int hashCode() {
        return Enrolment.class.hashCode();          // stable before and after the id is assigned
    }
}`,
    },
    quiz: [
      {
        question: 'Why does a link that carries data (date, progress) need a join entity instead of @ManyToMany?',
        options: ['@ManyToMany was deprecated in JPA 3.2', 'Join entities are always faster to query', 'JPA forbids extra columns on any link table', 'Its join table holds only the two foreign keys'],
        answer: 3,
        explanation: 'As soon as the link has attributes it is an entity of its own.',
      },
      {
        question: 'Why is Lombok @Data dangerous on entities?',
        options: ['Its methods touch associations (lazy loading, recursion)', 'Classes annotated with @Entity and @Data do not compile', 'It removes the @Id annotation during compilation', 'It makes every field public'],
        answer: 0,
        explanation: 'equals, hashCode and toString load lazy associations and recurse forever on bidirectional links (StackOverflowError). Write equals and hashCode deliberately and exclude associations from toString.',
      },
      {
        question: 'Which side should cascade REMOVE never go towards?',
        options: ['From a parent to the children it owns', 'From a child to a shared parent', 'From an aggregate root to its value objects', 'From a user to that user\'s own settings'],
        answer: 1,
        explanation: 'Deleting an order would delete the customer and, through it, other orders.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the owning side of a relationship.',
        answer: `The owning side is the one whose mapping controls the foreign key column; for one-to-many and many-to-one it is the @ManyToOne side. The other side declares mappedBy and is ignored when Hibernate writes the association. Changes made only on the inverse side are therefore never stored, which is why helper methods update both.`,
      },
      {
        question: 'How do you implement equals and hashCode for JPA entities?',
        answer: `Use a business key that never changes (such as an ISBN), or, with generated ids, treat entities as equal only when both have the same non-null id and return a constant hashCode per class. That keeps entities stable inside HashSets across the moment the id is assigned, and never touches lazy associations.`,
      },
    ],
  },

  'custom-queries-and-projections': {
    exercise: {
      runnable: false,
      prompt: `For a course catalogue with optional filters <code>level</code>, <code>maxPrice</code> and <code>text</code>, write: (1) a record projection <code>CourseCard(id, title, price)</code> returned by a derived query, (2) a JPQL constructor query that returns the average price per level as <code>LevelPrice(level, average)</code>, and (3) a search that applies only the filters that are present, using Specifications.

Expected result: the list endpoint selects only three columns, and a search with just <code>maxPrice=500</code> adds just one condition to the WHERE clause.`,
      starterCode: `public record CourseCard(Long id, String title, BigDecimal price) {}
public record LevelPrice(String level, Double average) {}

public interface CourseRepository extends JpaRepository<Course, Long>, JpaSpecificationExecutor<Course> {
    // TODO (1) and (2)
}

class CourseSpecs {
    // TODO (3)
}`,
      hints: [
        'A derived query can return a record: Spring Data selects the constructor parameters by name.',
        'JPQL needs the record\'s fully qualified name: <code>select new com.webnest.catalog.LevelPrice(c.level, avg(c.price)) ...</code>. Combine specifications with <code>Specification.allOf(list)</code>.',
      ],
      solution: `public interface CourseRepository extends JpaRepository<Course, Long>, JpaSpecificationExecutor<Course> {

    List<CourseCard> findByPublishedTrueOrderByTitle();          // (1) selects id, title, price only

    @Query("select new com.webnest.catalog.LevelPrice(c.level, avg(c.price)) from Course c group by c.level")
    List<LevelPrice> averagePriceByLevel();                       // (2)
}

class CourseSpecs {
    static Specification<Course> search(String level, BigDecimal maxPrice, String text) {   // (3)
        List<Specification<Course>> specs = new ArrayList<>();
        if (level != null) {
            specs.add((root, query, cb) -> cb.equal(root.get("level"), level));
        }
        if (maxPrice != null) {
            specs.add((root, query, cb) -> cb.le(root.get("price"), maxPrice));
        }
        if (text != null && !text.isBlank()) {
            specs.add((root, query, cb) -> cb.like(cb.lower(root.get("title")), "%" + text.toLowerCase() + "%"));
        }
        return Specification.allOf(specs);                       // no specs = no WHERE clause
    }
}

// usage: courses.findAll(CourseSpecs.search(null, new BigDecimal("500"), null));`,
    },
    quiz: [
      {
        question: 'A JPQL query is written as "select * from course_table where price < 10". Why does it fail?',
        options: ['JPQL has no WHERE clause', 'Prices must be compared as strings in JPQL', 'JPQL uses entity names and has no select *', 'It must be marked nativeQuery = true to run at all'],
        answer: 2,
        explanation: 'JPQL refers to entities and fields, not tables and columns. Use "select c from Course c where c.price < 10", or nativeQuery = true for SQL.',
      },
      {
        question: 'Why is concatenating a request parameter into a @Query string dangerous?',
        options: ['String concatenation is slow inside annotations', 'JPQL does not support string literals', 'It only breaks the query plan cache', 'It allows query injection'],
        answer: 3,
        explanation: 'Parameters are bound separately from the query text.',
      },
      {
        question: 'What is the main benefit of a record projection on a list endpoint?',
        options: ['Only the needed columns are selected', 'The returned entities become read-only', 'Results are cached in the second-level cache', 'The query runs outside any transaction'],
        answer: 0,
        explanation: 'No managed entities or lazy associations are created either. Projections are the cheapest read path for views.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Which projection types does Spring Data JPA support?',
        answer: `Interface projections (getter methods, implemented by proxies, can be nested), class or record DTO projections (constructor parameters matched by name, or JPQL constructor expressions), and dynamic projections where a Class&lt;T&gt; parameter lets the caller choose the type per call. Closed projections can select only the needed columns.`,
      },
      {
        question: 'When would you use Specifications?',
        answer: `For search endpoints with many optional filters, where writing a derived method per combination is impossible. Each filter becomes a small, reusable Specification built with the Criteria API, and you combine only the ones present with allOf or and. For complex cases Querydsl or jOOQ are alternatives.`,
      },
    ],
  },

  pagination: {
    exercise: {
      runnable: false,
      prompt: `Write <code>GET /api/products</code> that returns pages of <code>ProductDto</code>, sorted by name by default, 20 per page by default, with at most 50 per page, a stable JSON shape, and only <code>name</code> and <code>price</code> allowed as sort fields.

Expected result: <code>?page=0&amp;size=500</code> returns 50 items; <code>?sort=passwordHash</code> returns 400; the JSON has <code>content</code> and a <code>page</code> object.`,
      starterCode: `public record ProductDto(Long id, String name, BigDecimal price) {}

@GetMapping("/api/products")
public /* TODO */ list(/* TODO */) {
    // TODO
}

# TODO properties`,
      hints: [
        '<code>@PageableDefault(size = 20, sort = "name")</code> sets the defaults; <code>spring.data.web.pageable.max-page-size=50</code> caps the size.',
        '<code>spring.data.web.pageable.serialization-mode=via-dto</code> gives the stable <code>{content, page}</code> shape.',
      ],
      solution: `# application.properties
spring.data.web.pageable.max-page-size=50
spring.data.web.pageable.serialization-mode=via-dto

private static final Set<String> SORTABLE = Set.of("name", "price");

@GetMapping("/api/products")
public Page<ProductDto> list(@PageableDefault(size = 20, sort = "name") Pageable pageable) {
    for (Sort.Order order : pageable.getSort()) {
        if (!SORTABLE.contains(order.getProperty())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot sort by " + order.getProperty());
        }
    }
    return products.findAll(pageable)                     // LIMIT/OFFSET run in the database
            .map(p -> new ProductDto(p.getId(), p.getName(), p.getPrice()));
}`,
    },
    quiz: [
      {
        question: 'A client requests ?page=1 expecting the first page. What does it get?',
        options: ['The first page, because page numbers start at 1', 'The second page (pages are zero-based)', 'An error, because page 1 is out of range', 'Every page at once, unpaginated'],
        answer: 1,
        explanation: 'spring.data.web.pageable.one-indexed-parameters=true can change this for the web layer.',
      },
      {
        question: 'An infinite-scroll feed only needs to know whether more items exist. What return type is cheaper than Page?',
        options: ['List, which also returns the total count', 'Stream, which keeps the connection open', 'Slice, which skips the count query', 'Optional, which wraps the first element'],
        answer: 2,
        explanation: 'Page runs an extra COUNT query to compute the totals.',
      },
      {
        question: 'Why paginate in the database rather than calling findAll() and using subList?',
        options: ['subList was deprecated in Java 21', 'The two approaches perform the same', 'Databases cannot sort large result sets', 'findAll loads every row on each request'],
        answer: 3,
        explanation: 'Pageable turns into LIMIT/OFFSET (and ORDER BY) in the SQL.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does pagination work in Spring Data?',
        answer: `A Pageable (page number, size and Sort) is passed to a repository method, which adds ORDER BY and LIMIT/OFFSET to the query and, for a Page result, runs a count query for the totals. In controllers Spring binds Pageable from page, size and sort parameters, with defaults from @PageableDefault and limits from spring.data.web.pageable properties.`,
      },
      {
        question: 'Why does offset pagination get slow on large tables, and what is the alternative?',
        answer: `OFFSET n makes the database produce and skip n rows, so deep pages scan more and more data, and concurrent inserts shift items between pages. Keyset (seek) pagination filters on the last seen sort key, for example where id &gt; :lastId order by id limit 50, which uses an index and stays fast; Spring Data supports it through scrolling with ScrollPosition.keyset().`,
      },
    ],
  },

  'transactions-in-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `<code>OrderService.place(order)</code> saves an order and reduces stock, and must be all-or-nothing, including when it throws the checked <code>PaymentDeclinedException</code>. Every attempt must also be recorded in an audit table, even when the order rolls back.

Expected result: after a declined payment there is no order and no stock change, but there is one audit row.`,
      starterCode: `@Service
public class OrderService {
    public void place(Order order) throws PaymentDeclinedException {
        audit.record("place " + order.id());
        orders.save(order);
        stock.reduce(order.sku(), order.quantity());
        payments.charge(order);        // may throw PaymentDeclinedException (checked)
    }
}

@Service
public class AuditService {
    public void record(String action) { /* TODO */ }
}`,
      hints: [
        'Checked exceptions commit by default; add <code>rollbackFor = PaymentDeclinedException.class</code>.',
        'The audit must run in its own transaction in a <em>separate bean</em>: <code>@Transactional(propagation = Propagation.REQUIRES_NEW)</code>.',
      ],
      solution: `@Service
public class OrderService {
    private final AuditService audit;      // a different bean, so the call goes through its proxy
    // ... other dependencies

    @Transactional(rollbackFor = PaymentDeclinedException.class)
    public void place(Order order) throws PaymentDeclinedException {
        audit.record("place " + order.id());              // commits on its own
        orders.save(order);
        stock.reduce(order.sku(), order.quantity());
        payments.charge(order);                           // throwing rolls back save and reduce
    }
}

@Service
public class AuditService {
    private final AuditRepository entries;
    AuditService(AuditRepository entries) { this.entries = entries; }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String action) {
        entries.save(new AuditEntry(action, Instant.now()));
    }
}`,
    },
    quiz: [
      {
        question: 'A @Transactional method throws a checked exception. What happens by default?',
        options: ['Commit', 'Rollback', 'The exception is swallowed', 'A retry'],
        answer: 0,
        explanation: 'Only RuntimeException and Error roll back unless rollbackFor says otherwise.',
      },
      {
        question: 'A public method calls this.save() on a @Transactional(REQUIRES_NEW) method of the same class. What propagation applies?',
        options: ['REQUIRES_NEW, as declared on the method', 'None: the self-call bypasses the proxy', 'NESTED, using a savepoint in the outer transaction', 'It throws an IllegalTransactionStateException'],
        answer: 1,
        explanation: 'The method runs in the caller\'s transaction. Move the method to another bean or use TransactionTemplate.',
      },
      {
        question: 'A confirmation email should go out only if the order transaction commits. What fits?',
        options: ['Send it at the end of the @Transactional method', 'Send it in a finally block after the save', '@TransactionalEventListener(phase = AFTER_COMMIT)', 'Mark the service method @Async so it runs later'],
        answer: 2,
        explanation: 'The listener runs only after a successful commit.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does @Transactional work, and what are its pitfalls?',
        answer: `Spring wraps the bean in a proxy that starts or joins a transaction before the method and commits or rolls back after it. Pitfalls: self-invocation and non-public methods bypass the proxy; checked exceptions commit by default; catching an exception inside the method lets partial work commit; and long transactions that call remote services hold connections and locks.`,
      },
      {
        question: 'REQUIRED versus REQUIRES_NEW?',
        answer: `REQUIRED, the default, joins the caller's transaction or starts one, so everything commits or rolls back together. REQUIRES_NEW suspends the caller's transaction and runs in an independent one that commits on its own, which suits audit logs that must survive a rollback; it needs a second connection, so use it sparingly.`,
      },
    ],
  },

  'database-migrations-with-flyway-and-liquibase': {
    exercise: {
      runnable: false,
      prompt: `A <code>customer</code> table has a <code>name</code> column that must be split into <code>first_name</code> and <code>last_name</code> without downtime during a rolling deployment. Write the Flyway setup for PostgreSQL in Spring Boot 4 and the migration files for the expand phase and the later contract phase.

Expected result: during every rolling deployment the old and new application versions can run side by side; the old column is dropped only when no running version uses it.`,
      starterCode: `<!-- TODO: dependencies -->

-- db/migration/V1__create_customer.sql (already applied)
CREATE TABLE customer (id BIGSERIAL PRIMARY KEY, name VARCHAR(200) NOT NULL);

-- TODO: V2 (expand)
-- TODO: V3 (contract, next release)`,
      hints: [
        'Spring Boot 4 needs <code>spring-boot-starter-flyway</code>, plus <code>flyway-database-postgresql</code> for PostgreSQL.',
        'Never edit V1; add new versioned files. A later release stops writing <code>name</code>, so the column must accept NULL before that release ships.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-flyway</artifactId>
</dependency>
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-database-postgresql</artifactId>
</dependency>

# application.properties
spring.jpa.hibernate.ddl-auto=validate

-- db/migration/V2__add_split_name_columns.sql   (release N: expand)
ALTER TABLE customer ADD COLUMN first_name VARCHAR(100);
ALTER TABLE customer ADD COLUMN last_name  VARCHAR(100);
UPDATE customer
   SET first_name = split_part(name, ' ', 1),
       last_name  = NULLIF(substr(name, length(split_part(name, ' ', 1)) + 2), '');
ALTER TABLE customer ALTER COLUMN name DROP NOT NULL;
-- release N code writes name AND first_name/last_name, and reads the new columns
-- release N+1 code stops using name (old N instances can still write it meanwhile)

-- db/migration/V3__drop_name_column.sql         (release N+2: contract)
ALTER TABLE customer DROP COLUMN name;          -- no running version uses it any more`,
    },
    quiz: [
      {
        question: 'Someone edits V1__create_customer.sql after it ran in staging. What happens on the next deploy there?',
        options: ['The edited SQL is applied on top of the old version', 'Flyway runs V1 again with the new content', 'Nothing, because V1 is already recorded as applied', 'Validation fails with a checksum mismatch'],
        answer: 3,
        explanation: 'Applied migrations are immutable; add a new version instead.',
      },
      {
        question: 'Flyway jars are on the class path in a Spring Boot 4 app, but no migrations run. What is likely missing?',
        options: ['spring-boot-starter-flyway', '@EnableFlyway on the application class', 'A database that Flyway can connect to', 'The V prefix on migration file names'],
        answer: 0,
        explanation: 'Spring Boot 4 moved the Flyway auto-configuration into its starter. Boot 4 moved technology auto-configuration into dedicated starters.',
      },
      {
        question: 'Why not keep ddl-auto=update together with Flyway?',
        options: ['Startup becomes slower with both enabled', 'Both would change the schema', 'Flyway refuses to start when ddl-auto is set', 'update deletes rows that do not match entities'],
        answer: 1,
        explanation: 'The migrations would then no longer describe the real database. Use validate so Hibernate only checks the schema the migrations built.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do Flyway migrations work in Spring Boot?',
        answer: `Versioned SQL files (V1__..., V2__...) live in db/migration. At startup, before JPA initialises, Flyway compares them with its flyway_schema_history table, applies the pending ones in order inside transactions where the database allows it, and records their checksums. Every environment therefore reaches the same schema through the same scripts from source control.`,
      },
      {
        question: 'What is the expand and contract pattern?',
        answer: `A way to make breaking schema changes without downtime. Expand: add the new structure in a backward-compatible way and migrate data while old and new code both work. Switch the code to the new structure. Contract: in a later release, after no running version uses the old structure, remove it.`,
      },
    ],
  },

  'solving-the-n-1-problem': {
    exercise: {
      runnable: false,
      prompt: `<code>GET /api/customers</code> loads 50 customers and then their orders one customer at a time (51 queries). Fix it twice: with an <code>@EntityGraph</code> for a full list, and with batch fetching for a paginated list (where a collection fetch join cannot be used). Add a test that fails if the query count grows again.

Expected result: the full list needs one query; a page of 20 needs the page query, the count query and one batched query for all 20 customers' orders.`,
      starterCode: `public interface CustomerRepository extends JpaRepository<Customer, Long> {
    // TODO: list with orders in one query
}

# TODO: batch fetching

@Test
void listUsesConstantQueries() { /* TODO */ }`,
      hints: [
        '<code>@EntityGraph(attributePaths = "orders")</code> on a derived method such as <code>findAllBy()</code>.',
        '<code>spring.jpa.properties.hibernate.default_batch_fetch_size=50</code>; count queries with <code>Statistics.getPrepareStatementCount()</code> after enabling <code>hibernate.generate_statistics</code>.',
      ],
      solution: `public interface CustomerRepository extends JpaRepository<Customer, Long> {

    @EntityGraph(attributePaths = "orders")          // one query with a LEFT JOIN
    List<Customer> findAllBy();
}

# application.properties
spring.jpa.properties.hibernate.default_batch_fetch_size=50   # lazy collections load in batches
spring.jpa.properties.hibernate.generate_statistics=true      # tests only

@DataJpaTest
class CustomerQueriesTest {
    @Autowired CustomerRepository customers;
    @Autowired EntityManagerFactory emf;

    @Test
    void listUsesConstantQueries() {
        Statistics stats = emf.unwrap(SessionFactory.class).getStatistics();
        stats.clear();
        customers.findAllBy().forEach(c -> c.getOrders().size());
        assertThat(stats.getPrepareStatementCount()).isEqualTo(1);
    }
}`,
    },
    quiz: [
      {
        question: 'Why does changing the association to FetchType.EAGER not fix N+1?',
        options: ['EAGER is ignored for @OneToMany associations', 'EAGER was deprecated in Hibernate 7', 'Lists still load orders one query per customer', 'It does fix it, at the cost of more memory'],
        answer: 2,
        explanation: 'EAGER controls when data loads, not how; list queries still issue a query per customer, now in every use case. EAGER controls when data loads, not how; JPQL queries still issue secondary selects.',
      },
      {
        question: 'A collection fetch join is combined with Pageable. What does Hibernate do?',
        options: ['It applies LIMIT and OFFSET in SQL as usual', 'It silently drops the fetch join', 'It runs one query per page of parents', 'It paginates in memory after loading all rows'],
        answer: 3,
        explanation: 'Hibernate logs a warning, or fails if configured to. Use batch fetching or a two-step query (ids first, then fetch) for paginated lists.',
      },
      {
        question: 'What makes N+1 easy to miss during development?',
        options: ['With a few rows the extra queries are invisible', 'It only happens in production code paths', 'SQL logs hide repeated statements by default', 'H2 merges the queries automatically'],
        answer: 0,
        explanation: 'Log SQL or count statements in tests.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the N+1 select problem?',
        answer: `One query loads N parent rows, then accessing a lazy association on each parent triggers one more query per parent, giving N+1 round trips. It grows with the data, so a page that is fast with 10 rows becomes slow with 1,000. It often hides in loops, mappers and JSON serialisation of entities.`,
      },
      {
        question: 'Compare the fixes for N+1.',
        answer: `A fetch join or @EntityGraph loads the association in the same query, ideal for single results and unpaged lists. Batch fetching (default_batch_fetch_size or @BatchSize) loads lazy associations for many parents with a few batched queries (IN or = ANY lists) and works with pagination. A DTO projection selects exactly the columns a read-only view needs and is usually the fastest.`,
      },
    ],
  },

  'auditing-optimistic-locking-and-soft-deletes': {
    exercise: {
      runnable: false,
      prompt: `Two admins edit the same course in two browser tabs. Add optimistic locking so the second save is rejected with HTTP 409 instead of silently overwriting the first, and make sure the version travels to the client and back.

Expected result: tab A saves version 0 (now 1); tab B then sends version 0 and receives 409 Conflict with a message to reload.`,
      starterCode: `@Entity
public class Course {
    @Id @GeneratedValue Long id;
    String title;
    // TODO version
}

public record CourseForm(String title, long version) {}

@PutMapping("/api/courses/{id}")
CourseResponse update(@PathVariable long id, @RequestBody CourseForm form) { /* TODO */ }

// TODO: map the conflict to 409`,
      hints: [
        'Add <code>@Version Long version</code>; Hibernate adds <code>where version = ?</code> to every update.',
        'Compare the client\'s version with the loaded entity, and handle <code>ObjectOptimisticLockingFailureException</code> for races between the check and the commit.',
      ],
      solution: `@Entity
public class Course {
    @Id @GeneratedValue Long id;
    String title;
    @Version Long version;
}

public record CourseResponse(Long id, String title, Long version) {}   // the client keeps the version

@PutMapping("/api/courses/{id}")
@Transactional
CourseResponse update(@PathVariable long id, @RequestBody CourseForm form) {
    Course course = courses.findById(id).orElseThrow();
    if (!course.version.equals(form.version())) {
        throw new ObjectOptimisticLockingFailureException(Course.class, id);   // stale form
    }
    course.title = form.title();
    return new CourseResponse(course.id, course.title, course.version);
}

@ExceptionHandler(ObjectOptimisticLockingFailureException.class)
ProblemDetail conflict() {
    return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
            "Someone else changed this course. Reload and apply your change again.");
}`,
    },
    quiz: [
      {
        question: 'Audit fields annotated @CreatedDate stay null. What is usually missing?',
        options: ['A database trigger that fills the columns', '@EnableJpaAuditing and the auditing entity listener', 'A @Version field on the entity', 'spring-boot-starter-security on the class path'],
        answer: 1,
        explanation: 'Add @EntityListeners(AuditingEntityListener.class) to the entity or its base class. @CreatedBy also needs an AuditorAware bean.',
      },
      {
        question: 'What does Hibernate do when an update with a @Version finds zero rows with the expected version?',
        options: ['Retries the update with the new version', 'Inserts a new row with the next version', 'Throws an optimistic locking exception', 'Ignores the update and returns normally'],
        answer: 2,
        explanation: 'In Spring it surfaces as ObjectOptimisticLockingFailureException. Map it to 409 and let the user decide.',
      },
      {
        question: 'Does a soft delete satisfy a user\'s legal request to erase their personal data?',
        options: ['Yes, a deleted flag counts as erasure', 'Only after the 30-day retention period', 'Only when Envers history is enabled', 'No; the data is still stored'],
        answer: 3,
        explanation: 'Envers history tables also keep copies that must be handled.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Optimistic or pessimistic locking?',
        answer: `Optimistic locking (@Version) assumes conflicts are rare: no locks are held, and a conflicting update fails at commit so the user can retry. It suits web editing. Pessimistic locking (PESSIMISTIC_WRITE, SELECT ... FOR UPDATE) blocks other writers while a short transaction runs; it suits high-contention updates such as decrementing limited stock, but long-held locks cause waiting and deadlocks.`,
      },
      {
        question: 'How do you implement soft deletes in a Spring Boot application?',
        answer: `With Hibernate 6.4+ annotate the entity with @SoftDelete: deletes become updates of a deleted flag and queries filter deleted rows automatically. Add an index if the table is large, provide an explicit purge for legal deletion, and remember that unique constraints still see the soft-deleted rows.`,
      },
    ],
  },

  'jdbcclient-and-spring-data-jdbc': {
    exercise: {
      runnable: false,
      prompt: `With <code>JdbcClient</code>, write a <code>CourseDao</code> that inserts a course and returns its generated id, finds one by id as an <code>Optional</code>, and lists courses up to a maximum price mapped to a record.

Expected result: <code>insert("SQL Basics", 299)</code> returns the new id, <code>findById(999)</code> returns an empty Optional instead of throwing, and no value is concatenated into SQL.`,
      starterCode: `public record Course(Long id, String title, BigDecimal price) {}

@Repository
public class CourseDao {
    private final JdbcClient jdbc;
    public CourseDao(JdbcClient jdbc) { this.jdbc = jdbc; }

    // TODO insert, findById, cheaperThan
}`,
      hints: [
        'Named parameters: <code>.sql("... where id = :id").param("id", id)</code>.',
        '<code>.query(Course.class).optional()</code> handles zero rows; <code>update(keyHolder)</code> captures generated keys.',
      ],
      solution: `@Repository
public class CourseDao {
    private final JdbcClient jdbc;
    public CourseDao(JdbcClient jdbc) { this.jdbc = jdbc; }

    public long insert(String title, BigDecimal price) {
        KeyHolder keys = new GeneratedKeyHolder();
        jdbc.sql("insert into course (title, price) values (:title, :price)")
            .param("title", title)
            .param("price", price)
            .update(keys);
        return keys.getKey().longValue();
    }

    public Optional<Course> findById(long id) {
        return jdbc.sql("select id, title, price from course where id = :id")
                   .param("id", id)
                   .query(Course.class)          // columns mapped to record components by name
                   .optional();                  // .single() would throw for zero rows
    }

    public List<Course> cheaperThan(BigDecimal max) {
        return jdbc.sql("select id, title, price from course where price <= :max order by price")
                   .param("max", max)
                   .query(Course.class)
                   .list();
    }
}`,
    },
    quiz: [
      {
        question: 'What does .single() do when the query returns no rows?',
        options: ['Throws EmptyResultDataAccessException', 'Returns null', 'Returns a record with every field null', 'Returns Optional.empty()'],
        answer: 0,
        explanation: 'Use .optional() when zero rows is a valid result.',
      },
      {
        question: 'In Spring Data JDBC you change a loaded aggregate\'s field and the transaction ends. Is the change saved?',
        options: ['Yes, dirty checking writes it at commit', 'No; you must call save()', 'Only fields annotated with @Version are saved', 'Only inside tests annotated @DataJdbcTest'],
        answer: 1,
        explanation: 'Spring Data JDBC has no persistence context. There is also no lazy loading: an aggregate is loaded completely.',
      },
      {
        question: 'How does one Spring Data JDBC aggregate refer to another?',
        options: ['With an object reference loaded lazily', 'With @ManyToOne, as in JPA', 'With an id, such as AggregateReference', 'It cannot refer to another aggregate'],
        answer: 2,
        explanation: 'Aggregates are loaded and saved as units, so references across them are ids.',
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you choose JdbcClient or Spring Data JDBC over JPA?',
        answer: `JdbcClient when you want to write the SQL yourself, for reports, bulk work or database-specific features, with simple mapping. Spring Data JDBC for simple aggregates where you want repositories without the persistence context, lazy loading and dirty checking of JPA, so every SQL statement is predictable. JPA for rich domain models with many associations and complex write logic.`,
      },
      {
        question: 'Why always use bind parameters with JDBC?',
        answer: `Bind parameters keep values separate from SQL text, which prevents SQL injection, handles quoting and types correctly, and lets the database reuse the prepared statement plan. Concatenating user input into SQL is one of the most common and dangerous security bugs.`,
      },
    ],
  },

  'spring-data-mongodb': {
    exercise: {
      runnable: false,
      prompt: `Articles are documents with <code>title</code>, <code>tags</code>, an embedded <code>author</code> and a <code>views</code> counter. Write a repository query for articles with a tag (newest first, paged), an atomic method that increments <code>views</code> without loading the document, and an aggregation that counts articles per tag.

Expected result: two concurrent view increments both count, and the tag report returns <code>[{tag: "spring", count: 12}, ...]</code>.`,
      starterCode: `@Document("articles")
public class Article {
    @Id String id;
    String title;
    List<String> tags;
    Author author;          // embedded
    long views;
    Instant publishedAt;
}
public record Author(String name, String profileUrl) {}
public record TagCount(String tag, long count) {}

// TODO repository, increment, aggregation`,
      hints: [
        'A derived method on an array field matches any element: <code>findByTags(String tag, Pageable pageable)</code>.',
        'Use <code>MongoTemplate.updateFirst</code> with <code>new Update().inc("views", 1)</code>; aggregate with <code>unwind</code>, <code>group</code> and <code>sort</code>.',
      ],
      solution: `public interface ArticleRepository extends MongoRepository<Article, String> {
    Page<Article> findByTagsOrderByPublishedAtDesc(String tag, Pageable pageable);
}

@Service
public class ArticleStats {
    private final MongoTemplate mongo;
    public ArticleStats(MongoTemplate mongo) { this.mongo = mongo; }

    public void countView(String id) {
        mongo.updateFirst(Query.query(Criteria.where("_id").is(id)),
                          new Update().inc("views", 1),          // atomic on the server: no lost updates
                          Article.class);
    }

    public List<TagCount> countPerTag() {
        Aggregation pipeline = Aggregation.newAggregation(
                Aggregation.unwind("tags"),
                Aggregation.group("tags").count().as("count"),
                Aggregation.project("count").and("_id").as("tag"),
                Aggregation.sort(Sort.Direction.DESC, "count"));
        return mongo.aggregate(pipeline, "articles", TagCount.class).getMappedResults();
    }
}`,
    },
    quiz: [
      {
        question: 'Why is load-modify-save a problem for a view counter?',
        options: ['It is only too slow for busy pages', 'MongoDB forbids saving a loaded document', 'save() deletes fields that were not loaded', 'Concurrent requests overwrite each other\'s increment'],
        answer: 3,
        explanation: 'Server-side update operators such as $inc are atomic per document.',
      },
      {
        question: 'Which data is a good candidate for embedding in a document?',
        options: ['Bounded data read with the parent', 'An unbounded list of every page view', 'Data shared by many documents and updated often', 'Large binary files such as videos'],
        answer: 0,
        explanation: 'An order\'s lines are a typical example. Unbounded arrays eventually hit the 16 MB document limit.',
      },
      {
        question: 'How should money be stored in MongoDB from Java?',
        options: ['double', 'BigDecimal (stored as Decimal128)', 'float', 'String, always formatted with two decimals'],
        answer: 1,
        explanation: 'Binary floating point cannot represent most decimal amounts exactly.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you design a MongoDB schema differently from a relational one?',
        answer: `Model around the application's access patterns: embed data that is read and written together and bounded, reference by id data that is shared or grows without limit, and accept some duplication for fast reads. Avoid copying a table-per-collection design that needs many application-side joins.`,
      },
      {
        question: 'MongoRepository or MongoTemplate?',
        answer: `MongoRepository for standard CRUD, derived queries and paging with little code. MongoTemplate for dynamic queries, atomic partial updates with update operators, bulk operations and aggregation pipelines. Most applications use both: repositories for the common cases and the template where precise control is needed.`,
      },
    ],
  },
}
