// Hand-written practice for the Spring Boot course: "Caching and Redis" and "Spring Security".
export const practiceSpringBoot4 = {
  'caching-with-spring-cache': {
    exercise: {
      runnable: false,
      prompt: `<code>CourseService.findBySlug(slug)</code> takes 300 ms because it calls a slow catalogue. Cache it with Caffeine (at most 500 entries, 10 minutes after write), update the cache when a course is saved, evict it when a course is deleted, and make concurrent first requests for the same slug call the catalogue only once.

Expected result: the second call for the same slug returns instantly; after <code>save</code> the next read returns the new title without hitting the catalogue.`,
      starterCode: `@Service
public class CourseService {
    public CourseDto findBySlug(String slug) { return catalog.load(slug); }   // slow
    public CourseDto save(CourseDto course) { return catalog.store(course); }
    public void delete(String slug) { catalog.remove(slug); }
}

# TODO: cache configuration`,
      hints: [
        'Add <code>spring-boot-starter-cache</code> and <code>com.github.ben-manes.caffeine:caffeine</code>, put <code>@EnableCaching</code> on a configuration class, and set <code>spring.cache.caffeine.spec</code>.',
        '<code>@CachePut(key = "#result.slug()")</code> stores the saved value; <code>sync = true</code> on <code>@Cacheable</code> lets one thread load while the others wait.',
      ],
      solution: `# application.properties
spring.cache.cache-names=courses
spring.cache.caffeine.spec=maximumSize=500,expireAfterWrite=10m

@Configuration
@EnableCaching
class CacheConfig {}

@Service
public class CourseService {

    @Cacheable(cacheNames = "courses", key = "#slug", sync = true)
    public CourseDto findBySlug(String slug) {
        return catalog.load(slug);                        // runs only on a cache miss
    }

    @CachePut(cacheNames = "courses", key = "#result.slug()")
    public CourseDto save(CourseDto course) {
        return catalog.store(course);                     // the returned value replaces the entry
    }

    @CacheEvict(cacheNames = "courses", key = "#slug")
    public void delete(String slug) {
        catalog.remove(slug);
    }
}

public record CourseDto(String slug, String title) {}    // immutable, so callers cannot change cached values`,
    },
    quiz: [
      {
        question: 'A @Cacheable method is called from another method of the same class. What happens?',
        options: ['The cache is used, as with any other caller', 'Startup fails with a self-invocation error', 'The cache is bypassed', 'The cache is cleared before the call'],
        answer: 2,
        explanation: 'The call does not go through the proxy, so the caching advice never runs. Call cached methods from another bean.',
      },
      {
        question: 'With spring-boot-starter-cache and no cache library, what cache does Spring Boot use?',
        options: ['Caffeine, which Spring Boot bundles', 'Redis on localhost:6379', 'No cache: @Cacheable is ignored', 'A ConcurrentHashMap with no limits'],
        answer: 3,
        explanation: 'It has no expiry and no size limit. Fine for demos; add Caffeine or Redis for real limits and expiry.',
      },
      {
        question: 'An app runs on four instances, each with a local Caffeine cache. A course is updated on instance 1. What do the others serve?',
        options: ['Possibly the old value until expiry', 'The new value, because Caffeine syncs instances', 'An error until their caches are cleared', 'Nothing until the next restart'],
        answer: 0,
        explanation: 'Use short TTLs, or a shared cache such as Redis, when consistency matters.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain @Cacheable, @CachePut and @CacheEvict.',
        answer: `@Cacheable checks the cache first and runs the method only on a miss, storing the result. @CachePut always runs the method and writes its result to the cache, which keeps entries current after updates. @CacheEvict removes entries (one key or allEntries = true), typically after deletes. Keys are SpEL expressions over the arguments or the result, and condition/unless decide when caching applies.`,
      },
      {
        question: 'What can go wrong with caching, and how do you guard against it?',
        answer: `Stale data (no eviction or TTL), memory exhaustion (no size limit), cache stampedes when many requests miss at once (use sync = true or request coalescing), shared mutable objects changed by one caller, and inconsistent local caches across instances. Define expiry and size per cache, prefer immutable values, and monitor hit rates through Actuator metrics.`,
      },
    ],
  },

  'redis-with-spring-boot': {
    exercise: {
      runnable: false,
      prompt: `Implement a fixed-window rate limiter with <code>StringRedisTemplate</code>: each user may call <code>POST /api/ai/ask</code> at most 20 times per minute, shared across all instances. Keys must expire on their own and carry an application prefix.

Expected result: the 21st request within the same minute returns 429; a minute later the counter starts again; Redis holds no keys without a TTL.`,
      starterCode: `@Component
public class RateLimiter {
    private final StringRedisTemplate redis;
    public RateLimiter(StringRedisTemplate redis) { this.redis = redis; }

    public boolean allow(String userId) {
        // TODO
    }
}`,
      hints: [
        'Build the key from the user and the current minute, such as <code>webnest:rate:ask:42:29417893</code>.',
        '<code>opsForValue().increment(key)</code> is atomic; set the expiry when the counter is first created.',
      ],
      solution: `@Component
public class RateLimiter {
    private static final int LIMIT = 20;
    private final StringRedisTemplate redis;

    public RateLimiter(StringRedisTemplate redis) { this.redis = redis; }

    public boolean allow(String userId) {
        long minute = Instant.now().getEpochSecond() / 60;
        String key = "webnest:rate:ask:" + userId + ":" + minute;
        Long count = redis.opsForValue().increment(key);       // INCR is atomic across instances
        if (count != null && count == 1) {
            redis.expire(key, Duration.ofSeconds(90));         // the window cleans itself up
        }
        return count != null && count <= LIMIT;
    }
}

// in the controller
if (!rateLimiter.allow(user.id())) {
    throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Try again in a minute");
}`,
    },
    quiz: [
      {
        question: 'Why is KEYS webnest:* dangerous in production?',
        options: ['It deletes every key that matches the pattern', 'It blocks Redis while scanning every key', 'Redis 7 no longer supports the KEYS command', 'It returns only the first 10 matching keys'],
        answer: 1,
        explanation: 'One blocking command over all keys stalls every other client. Use SCAN, which iterates in small steps.',
      },
      {
        question: 'Values written with RedisTemplate\'s default serializer look like \\xac\\xed\\x00\\x05... Why?',
        options: ['Redis compresses values above 1 KB', 'The connection to Redis is encrypted', 'The default is JDK serialization', 'The values were corrupted in transit'],
        answer: 2,
        explanation: 'Use StringRedisTemplate or a JSON serializer for readable values. JDK serialization is unreadable and breaks when classes change.',
      },
      {
        question: 'What makes the INCR-based counter safe with several application instances?',
        options: ['Spring locks the key with a distributed lock', 'Each instance keeps its own separate counter', 'It is not safe; increments are lost under load', 'Redis runs each command atomically'],
        answer: 3,
        explanation: 'Read-then-write in Java would lose updates; let Redis do the arithmetic.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What do you use Redis for in a Spring Boot system?',
        answer: `As a shared cache (spring.cache.type=redis with TTLs), for HTTP sessions shared between instances (Spring Session), rate limiting and counters with atomic INCR, leaderboards with sorted sets, short-lived tokens with expiry, distributed locks with an expiry, and lightweight pub/sub. It is not a replacement for the system-of-record database unless persistence and replication are configured deliberately.`,
      },
      {
        question: 'How do you avoid filling Redis memory?',
        answer: `Give every cache-like key a TTL, use clear key prefixes per application and purpose, configure maxmemory with an eviction policy suitable for caches, avoid unbounded lists and sets, and monitor memory and key counts. Never rely on someone remembering to delete keys manually.`,
      },
    ],
  },

  'security-concepts': {
    exercise: {
      runnable: false,
      prompt: `Secure a course API with HTTP Basic and two in-memory users: <code>asha</code> (role STUDENT) and <code>vikram</code> (roles STUDENT and ADMIN). <code>GET /api/courses/**</code> is public, <code>/api/admin/**</code> needs ADMIN, everything else needs a signed-in user. Use hashed passwords.

Expected result: anonymous <code>GET /api/courses</code> → 200; anonymous <code>GET /api/enrolments</code> → 401; asha on <code>/api/admin/stats</code> → 403; vikram → 200.`,
      starterCode: `@Configuration
public class SecurityConfig {
    // TODO: SecurityFilterChain
    // TODO: PasswordEncoder and UserDetailsService
}`,
      hints: [
        'Rules are checked top to bottom: put the specific matchers before <code>anyRequest()</code>.',
        'Use <code>hasRole("ADMIN")</code>, not <code>hasRole("ROLE_ADMIN")</code>, and add <code>httpBasic(Customizer.withDefaults())</code> so users can sign in.',
      ],
      solution: `@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET, "/api/courses/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())               // last: the catch-all
            .httpBasic(Customizer.withDefaults())             // a way to sign in
            .csrf(csrf -> csrf.disable());                    // stateless API with Authorization headers only
        return http.build();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    UserDetailsService users(PasswordEncoder encoder) {
        return new InMemoryUserDetailsManager(
            User.withUsername("asha").password(encoder.encode("asha-pass")).roles("STUDENT").build(),
            User.withUsername("vikram").password(encoder.encode("vikram-pass")).roles("STUDENT", "ADMIN").build());
    }
}`,
    },
    quiz: [
      {
        question: 'A signed-in student calls an admin-only URL. Which status is correct?',
        options: ['403 Forbidden', '401 Unauthorized', '404 Not Found', '400 Bad Request'],
        answer: 0,
        explanation: '401 means "not authenticated"; 403 means "authenticated but not allowed".',
      },
      {
        question: 'Rules list requestMatchers("/api/**").authenticated() before requestMatchers("/api/admin/**").hasRole("ADMIN"). What happens to /api/admin/stats?',
        options: ['Only admins can access it', 'Any signed-in user, because the first match wins', 'Nobody can access it until the order is fixed', 'Startup always fails with an ordering error'],
        answer: 1,
        explanation: 'Order matchers from most specific to most general.',
      },
      {
        question: 'roles("ADMIN") creates which authority?',
        options: ['ADMIN', 'ADMIN_ROLE', 'ROLE_ADMIN', 'SCOPE_ADMIN'],
        answer: 2,
        explanation: 'hasRole("ADMIN") checks for ROLE_ADMIN; hasAuthority checks the exact string.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Authentication versus authorization?',
        answer: `Authentication establishes who the caller is, for example by checking a password, a session cookie or a signed token. Authorization decides what that authenticated caller may do, using roles, authorities, ownership or other rules. Spring Security performs authentication in filters early in the chain and authorization in AuthorizationFilter and method security.`,
      },
      {
        question: 'Why must passwords be hashed and not encrypted?',
        answer: `Encryption is reversible: whoever has the key can recover every password. A slow, salted password hash such as bcrypt or Argon2 can only be checked, not reversed, and the salt makes every hash unique, so a database leak does not directly reveal passwords and precomputed tables do not work.`,
      },
    ],
  },

  'jwt-concepts': {
    exercise: {
      runnable: false,
      prompt: `Decode this JWT payload by hand (it is Base64URL): <code>eyJzdWIiOiI0MiIsInJvbGUiOiJTVFVERU5UIiwiZXhwIjoxOTAwMDAwMDAwfQ</code>. Then answer: (1) what does it contain, (2) could an attacker change <code>role</code> to ADMIN and use the token, and (3) what should a server check before trusting it?

Expected result: three short answers that show you understand signing, encoding and validation.`,
      starterCode: `// Decode with any Base64URL decoder, for example:
// new String(Base64.getUrlDecoder().decode("eyJzdWIi..."), StandardCharsets.UTF_8)

(1) TODO
(2) TODO
(3) TODO`,
      hints: [
        'Encoding is not encryption: anyone can read the payload.',
        'Changing the payload changes what the signature must be, and only the key holder can produce a valid signature.',
      ],
      solution: `(1) {"sub":"42","role":"STUDENT","exp":1900000000}
    user 42, role STUDENT, expiry 1900000000 (a Unix timestamp in March 2030).
    Anyone holding the token can read this, so it must never contain secrets.

(2) They can edit the payload, but the signature (third part) was computed over the
    original header and payload with the server's key. A modified payload no longer
    matches the signature, so a server that verifies signatures rejects it.

(3) Verify the signature with the expected key and algorithm (never accept "none"),
    check exp (and nbf), check the issuer (iss) and the audience (aud), and only then
    map claims to authorities. Spring Security's JwtDecoder does these checks.`,
    },
    quiz: [
      {
        question: 'Is the payload of a standard signed JWT confidential?',
        options: ['Yes, the payload is encrypted with the key', 'Only the sub claim is hidden from readers', 'Only when the token is sent over HTTPS', 'No, it is only Base64URL-encoded'],
        answer: 3,
        explanation: 'Encrypted tokens (JWE) exist but are a different format.',
      },
      {
        question: 'Why keep access tokens short-lived?',
        options: ['A stolen token stays valid until it expires', 'Short tokens use less bandwidth on each request', 'Browsers delete tokens older than one hour', 'The signature weakens as the token ages'],
        answer: 0,
        explanation: 'Plain JWTs cannot be revoked centrally. Use short access tokens with refresh tokens for longer sessions.',
      },
      {
        question: 'What does the signature of a JWT protect against?',
        options: ['Anyone reading the header and payload', 'Undetected changes to the token', 'The token being stolen and replayed', 'Use of the token after it expires'],
        answer: 1,
        explanation: 'Any change to the header or payload invalidates the signature. It proves integrity and origin, not secrecy.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does stateless JWT authentication work?',
        answer: `After the user authenticates, the server (or an identity provider) issues a signed token with claims such as subject, scopes and expiry. The client sends it in the Authorization: Bearer header on every request, and the API verifies the signature and claims without looking up a session. Any instance can validate the token, which simplifies scaling.`,
      },
      {
        question: 'Where should a browser application keep a JWT?',
        answer: `localStorage is readable by any script on the page, so an XSS bug can steal the token. An HttpOnly, Secure, SameSite cookie cannot be read by scripts, but is sent automatically, which brings back the need for CSRF protection. Many teams use a backend-for-frontend that keeps tokens on the server and gives the browser a session cookie.`,
      },
    ],
  },

  'spring-security-architecture-and-the-filter-chain': {
    exercise: {
      runnable: false,
      prompt: `One application serves a stateless JSON API under <code>/api/**</code> (HTTP Basic, no sessions, no CSRF) and server-rendered pages for everything else (form login, CSRF on). Configure two <code>SecurityFilterChain</code> beans, and add a <code>GET /api/me</code> endpoint that returns the current user's name and authorities.

Expected result: <code>/api/me</code> without credentials returns 401 (not a redirect to the login page); <code>/account</code> redirects anonymous users to <code>/login</code>.`,
      starterCode: `@Configuration
public class SecurityConfig {
    // TODO: API chain
    // TODO: browser chain
}

@RestController
class MeController {
    // TODO: GET /api/me
}`,
      hints: [
        'The API chain needs <code>securityMatcher("/api/**")</code> and a lower <code>@Order</code> value so it is checked first.',
        'Read the user with <code>@AuthenticationPrincipal UserDetails user</code> or an <code>Authentication</code> parameter.',
        'A 401 is sent as an error, and Spring Boot renders it by forwarding to <code>/error</code>. If <code>/error</code> falls into the browser chain and requires login, the client sees a redirect instead of 401, so permit <code>/error</code>.',
      ],
      solution: `@Configuration
public class SecurityConfig {

    @Bean
    @Order(1)
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        http.securityMatcher("/api/**")                       // only API requests use this chain
            .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .csrf(csrf -> csrf.disable());
        return http.build();
    }

    @Bean
    @Order(2)
    SecurityFilterChain web(HttpSecurity http) throws Exception {
        http.authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/login", "/css/**", "/error").permitAll()   // let error responses through
                .anyRequest().authenticated())
            .formLogin(Customizer.withDefaults());            // CSRF stays on for the pages
        return http.build();
    }
}

@RestController
class MeController {
    @GetMapping("/api/me")
    Map<String, Object> me(Authentication authentication) {
        return Map.of("name", authentication.getName(),
                      "authorities", authentication.getAuthorities().stream()
                              .map(GrantedAuthority::getAuthority).toList());
    }
}`,
    },
    quiz: [
      {
        question: 'Two SecurityFilterChain beans exist, and neither has securityMatcher. What happens?',
        options: ['Both chains apply to every request', 'The two chains are merged into one', 'Startup fails: the second could never run', 'The last chain declared wins'],
        answer: 2,
        explanation: 'The first chain would match every request, so Spring Security rejects the setup (UnreachableFilterChainException). Only the last chain in order may match everything.',
      },
      {
        question: 'Where does the authenticated user live during a request?',
        options: ['In a static field of the security configuration', 'In a header of the HTTP response', 'In the users table, updated per request', 'In the SecurityContext (thread-bound)'],
        answer: 3,
        explanation: 'SecurityContextHolder keeps it per thread by default. That is why it is not automatically visible in new threads.',
      },
      {
        question: 'Which filter applies the authorizeHttpRequests rules?',
        options: ['AuthorizationFilter, near the end', 'UsernamePasswordAuthenticationFilter, at the start', 'CsrfFilter, before authentication runs', 'DelegatingFilterProxy, in the servlet container'],
        answer: 0,
        explanation: 'Authentication filters run earlier so the user is known when the rules are checked.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe how a request passes through Spring Security.',
        answer: `The servlet container calls DelegatingFilterProxy, which hands the request to the FilterChainProxy bean. FilterChainProxy picks the first SecurityFilterChain whose matcher fits and runs its ordered filters: headers, CSRF, authentication filters that populate the SecurityContext, exception translation, and finally AuthorizationFilter, which applies the access rules. Only then does the request reach DispatcherServlet and your controller.`,
      },
      {
        question: 'How do you find out why Spring Security rejected a request?',
        answer: `Enable logging.level.org.springframework.security=TRACE in development: it logs which chain matched, every filter invoked, the authentication result and the authorization decision. Also check whether the 403 comes from the CSRF filter (common on POST requests) rather than from an access rule.`,
      },
    ],
  },

  'authentication-with-users-and-roles': {
    exercise: {
      runnable: false,
      prompt: `Load users from the database with Spring Data JPA: a <code>AppUser</code> entity with <code>email</code>, <code>passwordHash</code>, <code>enabled</code> and a set of role names. Write the <code>UserDetailsService</code>, and a registration method that rejects duplicate emails and always assigns the STUDENT role on the server.

Expected result: login works with email and password; a request body containing <code>"roles":["ADMIN"]</code> cannot create an administrator.`,
      starterCode: `@Entity
public class AppUser {
    @Id @GeneratedValue Long id;
    @Column(unique = true) String email;
    String passwordHash;
    boolean enabled = true;
    @ElementCollection(fetch = FetchType.EAGER) Set<String> roles = new HashSet<>();
}

public record RegisterRequest(String email, String password) {}

// TODO: UserDetailsService bean
// TODO: RegistrationService.register(RegisterRequest)`,
      hints: [
        'Map the entity to <code>User.withUsername(...).password(...).roles(...).disabled(!enabled).build()</code>; throw <code>UsernameNotFoundException</code> when absent.',
        'The registration DTO has no roles field at all, so the client cannot send one.',
      ],
      solution: `public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByEmail(String email);
    boolean existsByEmail(String email);
}

@Bean
UserDetailsService userDetailsService(AppUserRepository users) {
    return email -> users.findByEmail(email.toLowerCase())
            .map(u -> User.withUsername(u.email)
                    .password(u.passwordHash)                 // already hashed
                    .roles(u.roles.toArray(String[]::new))
                    .disabled(!u.enabled)
                    .build())
            .orElseThrow(() -> new UsernameNotFoundException("Bad credentials"));
}

@Service
class RegistrationService {
    private final AppUserRepository users;
    private final PasswordEncoder encoder;
    RegistrationService(AppUserRepository users, PasswordEncoder encoder) { this.users = users; this.encoder = encoder; }

    @Transactional
    public void register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (users.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Could not register with this email");
        }
        AppUser user = new AppUser();
        user.email = email;
        user.passwordHash = encoder.encode(request.password());
        user.roles.add("STUDENT");                            // decided by the server, never by the client
        users.save(user);
    }
}`,
    },
    quiz: [
      {
        question: 'Who calls passwordEncoder.matches() during a normal login?',
        options: ['Your login controller', 'DaoAuthenticationProvider', 'The database, through a stored procedure', 'The browser, before sending the form'],
        answer: 1,
        explanation: 'It loads the user from UserDetailsService and then checks the password. Your code only loads the user; never encode the login password and compare strings.',
      },
      {
        question: 'Why return the same error for "unknown email" and "wrong password"?',
        options: ['One message is simpler to translate', 'Spring Security requires a single message', 'Different messages reveal which emails exist', 'A shared message makes the login faster'],
        answer: 2,
        explanation: 'This is called account enumeration.',
      },
      {
        question: 'Two UserDetailsService beans are defined. What does Spring Boot do?',
        options: ['Uses both, checking each in turn', 'Uses the one whose name comes first alphabetically', 'The project fails to compile', 'It skips the auto-configured provider'],
        answer: 3,
        explanation: 'Spring Boot cannot choose one, so it does not auto-configure the authentication provider. Keep one, or wire an AuthenticationManager explicitly.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How does username/password authentication work internally?',
        answer: `A filter (form login, HTTP Basic or your own endpoint) creates an unauthenticated UsernamePasswordAuthenticationToken and passes it to the AuthenticationManager. DaoAuthenticationProvider loads the user with UserDetailsService, checks the password with PasswordEncoder.matches and the account flags, and returns an authenticated token with the user's authorities, which is stored in the SecurityContext.`,
      },
      {
        question: 'Roles versus authorities?',
        answer: `Both are GrantedAuthority strings. A role is a convention: an authority with the ROLE_ prefix, checked with hasRole("ADMIN"). Plain authorities such as course:publish express fine-grained permissions and are checked with hasAuthority. Many systems assign roles to users and map roles to permission authorities.`,
      },
    ],
  },

  'password-encoding': {
    exercise: {
      runnable: false,
      prompt: `Write a small program that encodes the same password twice with <code>PasswordEncoderFactories.createDelegatingPasswordEncoder()</code>, prints both hashes, checks the password against each, and shows that comparing the hashes with <code>equals</code> would wrongly report a mismatch.

Expected result: two different hashes that both start with <code>{bcrypt}</code>, <code>matches</code> true for both, <code>equals</code> false.`,
      starterCode: `public class PasswordDemo {
    public static void main(String[] args) {
        PasswordEncoder encoder = /* TODO */;
        // TODO
    }
}`,
      hints: [
        'Each bcrypt hash includes a random salt, so the same password gives different hashes.',
        'The <code>{bcrypt}</code> prefix tells the delegating encoder which algorithm to use when matching.',
      ],
      solution: `public class PasswordDemo {
    public static void main(String[] args) {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();

        String first = encoder.encode("correct horse battery staple");
        String second = encoder.encode("correct horse battery staple");

        System.out.println(first);                 // {bcrypt}$2a$10$... (random salt)
        System.out.println(second);                // {bcrypt}$2a$10$... (different)
        System.out.println(encoder.matches("correct horse battery staple", first));   // true
        System.out.println(encoder.matches("correct horse battery staple", second));  // true
        System.out.println(first.equals(second));  // false: never compare hashes directly
    }
}`,
    },
    quiz: [
      {
        question: 'Why is SHA-256 a poor choice for storing passwords?',
        options: ['It is fast, so guessing is fast', 'SHA-256 was broken and has collisions', 'Its hashes are too long for a varchar column', 'It needs a secret key that must be stored'],
        answer: 0,
        explanation: 'Attackers can try billions of guesses per second against fast hashes. Password hashes must be deliberately slow and salted: bcrypt, scrypt, Argon2 or PBKDF2.',
      },
      {
        question: 'What does the {bcrypt} prefix enable?',
        options: ['Faster logins, because the algorithm is known', 'Changing the algorithm later', 'Encryption of the hash with a server key', 'Shorter hashes in the database'],
        answer: 1,
        explanation: 'Old hashes keep working while new ones use the new default. DelegatingPasswordEncoder picks the matching encoder by the prefix.',
      },
      {
        question: 'A team sets bcrypt strength to 16. What is the risk?',
        options: ['Hashes become easier to crack', 'Hashes become too long to store', 'Logins take seconds of CPU each', 'There is no risk: higher is always better'],
        answer: 2,
        explanation: 'That makes the login endpoint easy to overload. Each strength step doubles the work; tune for roughly a few hundred milliseconds or less on your servers.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you migrate users from an old hash algorithm without forcing password resets?',
        answer: `Use DelegatingPasswordEncoder so old hashes (with their {id} prefix) still verify, make the new algorithm the default for encoding, and implement UserDetailsPasswordService. On each successful login Spring Security checks upgradeEncoding and calls updatePassword with a hash in the new format, so accounts migrate as users sign in.`,
      },
      {
        question: 'What is a salt and why is it needed?',
        answer: `A salt is random data generated per password and stored with the hash. It makes identical passwords produce different hashes and makes precomputed lookup tables useless, so attackers must attack each hash separately. Modern password encoders generate and embed the salt automatically.`,
      },
    ],
  },

  'authorization-rules-and-method-security': {
    exercise: {
      runnable: false,
      prompt: `Students may read only their own orders; support staff (role SUPPORT) may read any order. Enforce this in the service layer with method security and a dedicated authorization bean, so every caller of <code>OrderService.find(id)</code> is protected, not just one controller.

Expected result: student 7 reading order 100 (owned by 7) succeeds; student 8 reading it gets 403; a SUPPORT user reads it.`,
      starterCode: `@Service
public class OrderService {
    public OrderDto find(long orderId) { return orders.findDto(orderId); }   // TODO protect
}

@Component("orderAuthz")
public class OrderAuthorization {
    // TODO: canRead(orderId, authentication)
}`,
      hints: [
        'Enable it with <code>@EnableMethodSecurity</code> on a configuration class.',
        'Reference the bean from SpEL: <code>@PreAuthorize("hasRole(\'SUPPORT\') or @orderAuthz.canRead(#orderId, authentication)")</code>.',
      ],
      solution: `@Configuration
@EnableMethodSecurity
class MethodSecurityConfig {}

@Service
public class OrderService {
    @PreAuthorize("hasRole('SUPPORT') or @orderAuthz.canRead(#orderId, authentication)")
    public OrderDto find(long orderId) {
        return orders.findDto(orderId);
    }
}

@Component("orderAuthz")
public class OrderAuthorization {
    private final OrderRepository orders;
    public OrderAuthorization(OrderRepository orders) { this.orders = orders; }

    public boolean canRead(long orderId, Authentication authentication) {
        return orders.findOwnerUsername(orderId)
                .map(owner -> owner.equals(authentication.getName()))
                .orElse(false);                      // unknown orders are simply not readable
    }
}`,
    },
    quiz: [
      {
        question: '@PreAuthorize annotations exist but are never enforced. What is missing?',
        options: ['@EnableWebSecurity on the configuration class', 'A RoleHierarchy bean for the roles', 'The spring-aop dependency on the class path', '@EnableMethodSecurity'],
        answer: 3,
        explanation: 'Without it the annotations are silently ignored.',
      },
      {
        question: 'An endpoint checks that the user is logged in and returns /api/orders/{id} for any id. Which vulnerability is this?',
        options: ['IDOR: insecure direct object reference', 'CSRF: cross-site request forgery', 'XSS: cross-site scripting in the response', 'SQL injection through the id parameter'],
        answer: 0,
        explanation: 'Every access to a specific object must check ownership or permission.',
      },
      {
        question: 'Why put the ownership rule in the service rather than only in the controller?',
        options: ['Controllers cannot use Spring Security', 'Every caller of the method is protected', 'Service-level checks run faster', 'Spring Security requires it for @PreAuthorize'],
        answer: 1,
        explanation: 'Other endpoints, jobs and future code that call the same method are covered too. Protect the operation, not just one route to it.',
      },
    ],
    interviewQuestions: [
      {
        question: 'URL rules or method security?',
        answer: `Use URL rules (authorizeHttpRequests) for coarse access: public pages, authenticated areas, admin paths. Use method security (@PreAuthorize, @PostAuthorize) for business rules close to the operation, especially ownership checks that need the method's arguments or result. Most applications combine both, so a forgotten URL rule does not expose a sensitive operation.`,
      },
      {
        question: 'When should a protected resource return 404 instead of 403?',
        answer: `When revealing that the resource exists would leak information, for example another customer's order id. Returning 404 for "exists but not yours" makes ids impossible to probe. Inside an organisation where users know resources exist, 403 is clearer. Choose one policy and apply it consistently.`,
      },
    ],
  },

  'jwt-authentication-with-oauth2-resource-server': {
    exercise: {
      runnable: false,
      prompt: `Your API trusts access tokens from your company's identity provider at <code>https://login.webnest.example/realms/main</code>. Accept only tokens issued for the audience <code>courses-api</code>, turn the token's <code>roles</code> claim into <code>ROLE_</code> authorities, and require role ADMIN for <code>POST /api/courses</code>.

Expected result: a token for another audience gets 401; a valid token with <code>"roles":["ADMIN"]</code> can create courses; one with <code>"roles":["STUDENT"]</code> gets 403.`,
      starterCode: `<!-- TODO: starter -->

# TODO: application.yml

@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    // TODO
}`,
      hints: [
        'Spring Boot 4 starter: <code>spring-boot-starter-security-oauth2-resource-server</code>.',
        'Boot properties cover all three needs: <code>issuer-uri</code>, <code>audiences</code>, and <code>authorities-claim-name</code> with <code>authority-prefix</code>.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
</dependency>

# application.yml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://login.webnest.example/realms/main   # keys, iss and exp are checked
          audiences: courses-api                                  # tokens for other APIs are rejected
          authorities-claim-name: roles
          authority-prefix: ROLE_

@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(auth -> auth
            .requestMatchers(HttpMethod.POST, "/api/courses").hasRole("ADMIN")
            .anyRequest().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .csrf(csrf -> csrf.disable());          // tokens travel in the Authorization header, not cookies
    return http.build();
}`,
    },
    quiz: [
      {
        question: 'Without any customisation, which authorities does a token with "scope": "courses.read" produce?',
        options: ['ROLE_courses.read', 'courses.read with no prefix', 'SCOPE_courses.read', 'None until a converter is configured'],
        answer: 2,
        explanation: 'Use hasAuthority("SCOPE_courses.read"), or change the claim name and prefix.',
      },
      {
        question: 'Why check the audience claim?',
        options: ['It is optional decoration with no security value', 'It is how the decoder checks expiry', 'It identifies the user\'s email address', 'So tokens for other APIs are rejected'],
        answer: 3,
        explanation: 'Without it, a valid token issued for a different API could be replayed against yours. Signature and issuer alone only prove the token came from your provider.',
      },
      {
        question: 'Why prefer oauth2ResourceServer().jwt() over a hand-written JWT filter?',
        options: ['It validates every part of the token correctly', 'It is shorter, and that is the only difference', 'Custom JWT filters are forbidden in Security 7', 'It encrypts tokens before they reach the controller'],
        answer: 0,
        explanation: 'Signature, algorithm, expiry and issuer are checked, and it integrates with exception handling and authorities. Hand-written filters often miss a check.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does a resource server do with each request?',
        answer: `BearerTokenAuthenticationFilter extracts the token from the Authorization header, the JwtDecoder verifies the signature using keys from the issuer's JWK set and validates exp, nbf, iss and configured audiences, and a JwtAuthenticationConverter turns claims into authorities. The resulting JwtAuthenticationToken goes into the SecurityContext for the usual authorization rules. No session is created.`,
      },
      {
        question: 'How do you handle logout and revocation with JWT access tokens?',
        answer: `Self-contained tokens cannot be withdrawn, so keep access tokens short-lived (minutes), issue longer-lived refresh tokens that the authorization server can revoke and rotate on each use, and on logout revoke the refresh token. For immediate revocation needs, use opaque tokens with introspection or a deny-list checked by the API.`,
      },
    ],
  },

  'oauth2-login-with-google-and-github': {
    exercise: {
      runnable: false,
      prompt: `Add "Sign in with GitHub" to a Spring Boot 4 web application: configure the registration with the secret from the environment, show a custom login page with the link, and greet the user on <code>/dashboard</code> with their GitHub login name. State the callback URL to register at GitHub for local development.

Expected result: clicking the link goes to GitHub, then back to the app, and <code>/dashboard</code> shows "Hello, octocat".`,
      starterCode: `<!-- TODO: starter -->
# TODO: properties

@Bean
SecurityFilterChain web(HttpSecurity http) throws Exception { /* TODO */ }

@GetMapping("/dashboard")
String dashboard(/* TODO */ Model model) { ... }`,
      hints: [
        'Spring Boot 4 starter: <code>spring-boot-starter-security-oauth2-client</code>. The login link is <code>/oauth2/authorization/github</code>.',
        'GitHub is plain OAuth2, so the principal is an <code>OAuth2User</code>; its <code>login</code> attribute is the user name.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-client</artifactId>
</dependency>

# application.properties (values from environment variables)
spring.security.oauth2.client.registration.github.client-id=\${GITHUB_CLIENT_ID}
spring.security.oauth2.client.registration.github.client-secret=\${GITHUB_CLIENT_SECRET}

# Register this callback at GitHub (it must match exactly):
#   http://localhost:8080/login/oauth2/code/github

@Bean
SecurityFilterChain web(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/", "/login", "/css/**").permitAll()
            .anyRequest().authenticated())
        .oauth2Login(oauth -> oauth.loginPage("/login"));     // login.html links to /oauth2/authorization/github
    return http.build();
}

@GetMapping("/dashboard")
String dashboard(@AuthenticationPrincipal OAuth2User user, Model model) {
    model.addAttribute("name", user.getAttribute("login"));
    return "dashboard";
}`,
    },
    quiz: [
      {
        question: 'GitHub shows "redirect_uri_mismatch". What is the usual cause?',
        options: ['A wrong client secret in the properties', 'The registered callback does not match exactly', 'A scope that GitHub does not recognise', 'An access token that has already expired'],
        answer: 1,
        explanation: 'It must equal /login/oauth2/code/github on your scheme, host and port. Scheme, host, port and path must all match.',
      },
      {
        question: 'Why not identify social-login users by email alone?',
        options: ['Email addresses are too long for an id column', 'Providers send emails in encrypted form', 'Emails can be missing or change', 'Lookups by email are slower than by id'],
        answer: 2,
        explanation: 'Use the provider name plus the provider\'s stable user id. Store the provider and subject id with your local user.',
      },
      {
        question: 'What does Google provide that plain OAuth2 providers such as GitHub do not?',
        options: ['Access tokens for calling its APIs', 'Refresh tokens for long sessions', 'Login over HTTPS', 'An OpenID Connect ID token'],
        answer: 3,
        explanation: 'OIDC adds an authentication layer on top of OAuth2 authorization.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Walk through the authorization code flow used by oauth2Login.',
        answer: `The user clicks /oauth2/authorization/{id}; Spring redirects the browser to the provider with client id, scopes, a state value and PKCE parameters. The user signs in and consents, and the provider redirects back to /login/oauth2/code/{id} with a code. Spring checks state, exchanges the code (plus client secret and PKCE verifier) for tokens server-side, loads user info, and creates an authenticated session.`,
      },
      {
        question: 'How do you give social-login users your own application roles?',
        answer: `Provide a custom OAuth2UserService (or OidcUserService for OIDC providers) that delegates to the default to load the provider user, finds or creates the local account by provider and provider user id, and returns a principal whose authorities come from your database. Never grant roles based on data the provider lets users edit.`,
      },
    ],
  },

  'spring-authorization-server': {
    exercise: {
      runnable: false,
      prompt: `Run an authorization server with Spring Boot 4 that issues tokens to one backend service, <code>orders-service</code>, using the client credentials grant and the scope <code>orders.read</code>. Declare the client in configuration with a hashed secret and show the token request.

Expected result: <code>POST /oauth2/token</code> with the client's credentials returns a JSON body with <code>access_token</code>, <code>token_type: Bearer</code>, <code>expires_in</code> and <code>scope: orders.read</code>.`,
      starterCode: `<!-- TODO: starter -->

# TODO: client registration properties

# TODO: curl token request`,
      hints: [
        'Spring Boot 4 starter: <code>spring-boot-starter-security-oauth2-authorization-server</code>; clients live under <code>spring.security.oauth2.authorizationserver.client.&lt;name&gt;.registration.*</code>.',
        'Store the secret as a <code>{bcrypt}</code> hash; the service sends the plain secret with HTTP Basic.',
      ],
      solution: `<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security-oauth2-authorization-server</artifactId>
</dependency>

# application.properties
spring.security.oauth2.authorizationserver.client.orders.registration.client-id=orders-service
spring.security.oauth2.authorizationserver.client.orders.registration.client-secret={bcrypt}\${ORDERS_SECRET_HASH}
spring.security.oauth2.authorizationserver.client.orders.registration.client-authentication-methods=client_secret_basic
spring.security.oauth2.authorizationserver.client.orders.registration.authorization-grant-types=client_credentials
spring.security.oauth2.authorizationserver.client.orders.registration.scopes=orders.read

# The orders service asks for a token
curl -u orders-service:<plain-secret> \\
     -d grant_type=client_credentials -d scope=orders.read \\
     http://localhost:9000/oauth2/token
# {"access_token":"eyJ...","scope":"orders.read","token_type":"Bearer","expires_in":299}`,
    },
    quiz: [
      {
        question: 'Which grant type should a backend job use to call another API on its own behalf?',
        options: ['client_credentials', 'authorization_code', 'password', 'implicit'],
        answer: 0,
        explanation: 'No user is involved, so the client authenticates as itself.',
      },
      {
        question: 'The server generates a new RSA key pair at every startup. What happens after a deploy?',
        options: ['Nothing; tokens are re-signed automatically', 'Previously issued tokens fail verification', 'Tokens are issued without signatures', 'Registered clients are deleted'],
        answer: 1,
        explanation: 'Their signing key no longer exists. Load stable keys from a keystore or secret manager, and rotate them deliberately.',
      },
      {
        question: 'Which grant is removed in Spring Security 7 and should not be used for users?',
        options: ['authorization_code', 'refresh_token', 'password', 'client_credentials'],
        answer: 2,
        explanation: 'Use authorization_code with PKCE for users.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What roles exist in an OAuth2 system?',
        answer: `The resource owner (usually the user), the client application that wants access, the authorization server that authenticates the user or client and issues tokens, and the resource server (your API) that accepts and validates tokens. Spring Authorization Server implements the authorization server role; Spring Security's resource server support implements the API side.`,
      },
      {
        question: 'What must be persisted for an authorization server in production?',
        answer: `Registered clients, issued authorizations (codes, refresh tokens) and user consents, typically with the JDBC implementations of RegisteredClientRepository, OAuth2AuthorizationService and OAuth2AuthorizationConsentService, plus stable signing keys. In-memory stores lose everything on restart and cannot be shared by several instances.`,
      },
    ],
  },

  'csrf-and-cors-in-spring-security': {
    exercise: {
      runnable: false,
      prompt: `A React app at <code>https://app.webnest.example</code> calls a Spring Boot API at <code>https://api.webnest.example</code> using session cookies. Configure CORS for that one origin with credentials, and keep CSRF protection working with the SPA's <code>XSRF-TOKEN</code> cookie and <code>X-XSRF-TOKEN</code> header.

Expected result: preflight <code>OPTIONS</code> requests from the app succeed; a POST without the header is rejected with 403; requests from other origins cannot read responses.`,
      starterCode: `@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    // TODO
}

@Bean
CorsConfigurationSource corsConfigurationSource() {
    // TODO
}`,
      hints: [
        'Spring Security offers <code>csrf.spa()</code> for this exact setup.',
        'With credentials you must list exact origins; <code>"*"</code> is rejected by browsers.',
      ],
      solution: `@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    http.cors(Customizer.withDefaults())                 // uses the CorsConfigurationSource bean
        .csrf(csrf -> csrf.spa())                        // XSRF-TOKEN cookie + X-XSRF-TOKEN header
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/error").permitAll()       // so 401/403 bodies are rendered, not hidden
            .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults());
    return http.build();
}

@Bean
CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://app.webnest.example"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
    config.setAllowedHeaders(List.of("Content-Type", "X-XSRF-TOKEN"));
    config.setAllowCredentials(true);                    // cookies are sent cross-origin
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);
    return source;
}`,
    },
    quiz: [
      {
        question: 'An API authenticates only with an Authorization: Bearer header set by JavaScript. Does it need CSRF protection?',
        options: ['Yes, every API needs CSRF protection', 'Only for GET requests', 'Only when the API uses HTTPS', 'No; that header is never sent automatically'],
        answer: 3,
        explanation: 'A forged cross-site request therefore carries no credentials. If the token were stored in a cookie, CSRF protection would be needed again.',
      },
      {
        question: 'Does CORS protect an API from unwanted callers?',
        options: ['No; only browsers enforce it', 'Yes, it blocks every unknown caller', 'Only for POST requests', 'Only for requests sent with credentials'],
        answer: 0,
        explanation: 'CORS tells browsers which origins may read responses; curl and servers ignore it. Authentication and authorization must still be enforced.',
      },
      {
        question: 'CORS is set only with @CrossOrigin on controllers, and preflights fail with 401. Why?',
        options: ['@CrossOrigin was deprecated in Spring 7', 'Security rejects the preflight before MVC', 'The browser is too old for CORS preflights', 'The allowed origin is spelled wrongly'],
        answer: 1,
        explanation: 'Enable http.cors() so CorsFilter answers preflights inside the security chain. http.cors() lets CorsFilter answer preflights inside the security chain.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain a CSRF attack.',
        answer: `A malicious site makes the victim's browser send a request to your application, for example by auto-submitting a form. The browser attaches the victim's session cookie automatically, so the request is authenticated and performs an action the user never intended. CSRF tokens defeat this because the attacker's page cannot read the token that must accompany each state-changing request.`,
      },
      {
        question: 'What is a CORS preflight?',
        answer: `For cross-origin requests that are not "simple" (for example JSON bodies, custom headers or methods such as PUT), the browser first sends an OPTIONS request with Origin and Access-Control-Request-* headers. The server answers with the allowed origin, methods and headers; only if they match does the browser send the real request and expose the response to the page.`,
      },
    ],
  },

  'passkeys-and-one-time-token-login': {
    exercise: {
      runnable: false,
      prompt: `Add magic-link login: users enter their email on <code>/ott/generate</code>, receive a link by email, and are signed in when they open it. Implement the handler that sends the link and always shows the same confirmation page, whether or not the email has an account.

Expected result: the email contains <code>https://webnest.example/login/ott?token=...</code>; the page after submitting says "If an account exists, a link is on its way" for every address.`,
      starterCode: `@Bean
SecurityFilterChain web(HttpSecurity http) throws Exception {
    // TODO: enable one-time token login
}

@Component
class MagicLinkSender implements OneTimeTokenGenerationSuccessHandler {
    // TODO
}`,
      hints: [
        '<code>http.oneTimeTokenLogin(Customizer.withDefaults())</code> adds the generate and login endpoints.',
        'The handler receives the <code>OneTimeToken</code>; build the link from its <code>getTokenValue()</code>, send it, then redirect to a fixed page.',
      ],
      solution: `@Bean
SecurityFilterChain web(HttpSecurity http) throws Exception {
    http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/ott/sent").permitAll()
            .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults())             // keep a fallback login method
        .oneTimeTokenLogin(Customizer.withDefaults());
    return http.build();
}

@Component
class MagicLinkSender implements OneTimeTokenGenerationSuccessHandler {
    private final MailService mail;
    private final UserDirectory users;
    MagicLinkSender(MailService mail, UserDirectory users) { this.mail = mail; this.users = users; }

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, OneTimeToken token)
            throws IOException {
        String link = "https://webnest.example/login/ott?token=" + token.getTokenValue();
        users.findEmail(token.getUsername())
             .ifPresent(email -> mail.send(email, "Your sign-in link", link));
        response.sendRedirect("/ott/sent");               // same page for every address
    }
}`,
    },
    quiz: [
      {
        question: 'Why are passkeys resistant to phishing?',
        options: ['They are very long generated passwords', 'They expire every day and are renewed', 'The key stays on the device, bound to the domain', 'They are delivered by SMS to the phone'],
        answer: 2,
        explanation: 'The private key never leaves the device, and the credential only works for the rpId it was created for. A fake site on another domain cannot use the credential.',
      },
      {
        question: 'Passkey registration fails on http://192.168.1.20:8080. Why?',
        options: ['Spring Security blocks private IP addresses', 'Port 8080 is not allowed for WebAuthn', 'WebAuthn does not support IPv4 addresses', 'WebAuthn needs HTTPS (or localhost)'],
        answer: 3,
        explanation: 'Use HTTPS, or test on localhost.',
      },
      {
        question: 'Where should one-time tokens and passkey credentials be stored in production?',
        options: ['In persistent shared stores (JDBC)', 'In the default in-memory stores', 'In cookies on the user\'s device', 'Inside the user\'s JWT access token'],
        answer: 0,
        explanation: 'In-memory stores lose data on restart and do not work across instances.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do passkeys work?',
        answer: `At registration the user's device creates a key pair for your site's domain and sends the public key to the server. At login the server sends a random challenge, the device signs it with the private key after a local check such as a fingerprint or PIN, and the server verifies the signature. No shared secret is stored on the server, so a database leak reveals nothing reusable.`,
      },
      {
        question: 'What do you plan before introducing passwordless login?',
        answer: `A transition period with the old login available, account recovery for lost devices (other passkeys, verified email, support process), clear registration prompts, protection against account enumeration on email-based flows, rate limits on token requests, short token lifetimes, and persistent storage for credentials and tokens.`,
      },
    ],
  },

  'testing-secured-endpoints': {
    exercise: {
      runnable: false,
      prompt: `Write web-layer tests for <code>CourseAdminController</code> (<code>POST /api/admin/courses</code>, ADMIN only), importing the real security configuration. Cover anonymous (401), a student (403), an admin (201), and a POST without a CSRF token in a configuration where CSRF is on.

Expected result: four tests; the CSRF test shows that a 403 can come from the CSRF filter rather than from the role rule.`,
      starterCode: `@WebMvcTest(CourseAdminController.class)
@Import(SecurityConfig.class)
class CourseAdminControllerTest {
    @Autowired MockMvc mvc;
    // TODO: mock the service the controller uses
    // TODO: four tests
}`,
      hints: [
        'Spring Boot 4 needs <code>spring-boot-starter-webmvc-test</code> and <code>spring-boot-starter-security-test</code> (which includes spring-security-test and applies your security to the slice); mock collaborators with <code>@MockitoBean</code>.',
        'Use <code>@WithMockUser(roles = "ADMIN")</code> (no ROLE_ prefix) and <code>.with(csrf())</code> on POST requests.',
      ],
      solution: `@WebMvcTest(CourseAdminController.class)
@Import(SecurityConfig.class)
class CourseAdminControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean CourseService courses;

    private static final String BODY = """
            {"title":"Spring Boot","price":1999}""";

    @Test
    void anonymousIsUnauthorized() throws Exception {
        mvc.perform(post("/api/admin/courses").with(csrf()).contentType(APPLICATION_JSON).content(BODY))
           .andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(roles = "STUDENT")
    void studentIsForbidden() throws Exception {
        mvc.perform(post("/api/admin/courses").with(csrf()).contentType(APPLICATION_JSON).content(BODY))
           .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void adminCanCreate() throws Exception {
        mvc.perform(post("/api/admin/courses").with(csrf()).contentType(APPLICATION_JSON).content(BODY))
           .andExpect(status().isCreated());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void missingCsrfTokenIsRejectedEvenForAdmins() throws Exception {
        mvc.perform(post("/api/admin/courses").contentType(APPLICATION_JSON).content(BODY))
           .andExpect(status().isForbidden());                  // from CsrfFilter, not the role rule
    }
}`,
    },
    quiz: [
      {
        question: 'What authorities does @WithMockUser(roles = "ROLE_ADMIN") create?',
        options: ['ROLE_ADMIN', 'It fails: roles must not start with ROLE_', 'ADMIN without any prefix', 'ROLE_ROLE_ADMIN, silently'],
        answer: 1,
        explanation: 'Use roles = "ADMIN" or authorities = "ROLE_ADMIN". The roles attribute adds the prefix itself and rejects values that already have it.',
      },
      {
        question: 'A @WebMvcTest does not import SecurityConfig. Which security rules apply?',
        options: ['Yours, found by component scanning', 'None; the slice disables security', 'Spring Boot\'s default security', 'Only the CSRF filter is applied'],
        answer: 2,
        explanation: 'Everything is authenticated with a generated user, so the test does not check your rules. Import the real configuration into slice tests.',
      },
      {
        question: 'Which annotation replaces @MockBean in Spring Boot 4 tests?',
        options: ['@Mock', '@SpyBean', '@TestBean only', '@MockitoBean'],
        answer: 3,
        explanation: '@MockBean and @SpyBean were removed; use @MockitoBean and @MockitoSpyBean.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What should security tests cover for each protected area?',
        answer: `At least three cases: anonymous (expect 401 or a redirect to login), an authenticated user without permission (403), and an allowed user (success). Add ownership cases (another user's resource), CSRF behaviour for cookie-based apps, and token edge cases such as missing scopes for resource servers. Testing only the admin happy path proves nothing about protection.`,
      },
      {
        question: 'How do you test @PreAuthorize rules without HTTP?',
        answer: `Load the service with method security enabled (for example @SpringBootTest or a small configuration with @EnableMethodSecurity), set the user with @WithMockUser or @WithUserDetails, call the service method directly, and assert the result or an AccessDeniedException with assertThatThrownBy. This tests the rule where it is enforced, independent of controllers.`,
      },
    ],
  },

  'security-hardening-checklist': {
    exercise: {
      runnable: false,
      prompt: `Review this production configuration and list every problem, then write a corrected version:

<code>server.error.include-stacktrace=always</code>, <code>management.endpoints.web.exposure.include=*</code>, <code>spring.datasource.password=Sup3rSecret!</code>, <code>logging.level.org.springframework.security=TRACE</code>, and an app behind a TLS-terminating load balancer with no forwarded-headers setting.

Expected result: five problems named with their risk, and a configuration without them.`,
      starterCode: `server.error.include-stacktrace=always
management.endpoints.web.exposure.include=*
spring.datasource.password=Sup3rSecret!
logging.level.org.springframework.security=TRACE
# (behind a load balancer that terminates HTTPS)`,
      hints: [
        'Think about what an attacker learns from errors, Actuator and logs, and where secrets come from.',
        'Behind a proxy the app sees plain HTTP unless it honours <code>X-Forwarded-*</code> headers.',
      ],
      solution: `# Problems:
# 1. Stack traces in error responses reveal classes, libraries and sometimes data.
# 2. Exposing every Actuator endpoint publishes env, heapdump, beans and more.
# 3. A committed password leaks with the repository and cannot be rotated per environment.
# 4. TRACE security logging floods logs and records request details.
# 5. Without forwarded headers, redirects and OAuth2 callback URLs are built with http://.

# Corrected application-prod.properties
server.error.include-stacktrace=never
server.error.include-message=never
management.endpoints.web.exposure.include=health,info,prometheus
management.server.port=9090                     # reachable only from the internal network
spring.datasource.password=\${DB_PASSWORD}       # injected from a secret manager
logging.level.org.springframework.security=WARN
server.forward-headers-strategy=framework`,
    },
    quiz: [
      {
        question: 'Why should /actuator/heapdump never be public?',
        options: ['It contains secrets and personal data', 'Creating a dump slows the application', 'Calling it restarts the application', 'It was deprecated in Spring Boot 4'],
        answer: 0,
        explanation: 'A heap dump holds memory contents: tokens, passwords, personal data. Expose only what you need, on an internal port, behind authentication.',
      },
      {
        question: 'What does HSTS do?',
        options: ['It encrypts cookies set by the application', 'Browsers use only HTTPS for the site', 'It blocks inline scripts on every page', 'It rate-limits requests per client'],
        answer: 1,
        explanation: 'For the configured period, which prevents downgrade to HTTP. Spring Security sends the header on HTTPS responses by default.',
      },
      {
        question: 'Which endpoints most need rate limiting?',
        options: ['Static images and CSS files', 'Health check endpoints', 'Login, registration, reset and token', 'None, if the app is behind a firewall'],
        answer: 2,
        explanation: 'They are the targets of credential stuffing and enumeration.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you manage secrets in a Spring Boot application?',
        answer: `Keep them out of source control and images. Inject them at runtime from environment variables, a mounted secret file, or a secret manager such as Vault, AWS Secrets Manager or GCP Secret Manager, referenced with placeholders. Use different secrets per environment, rotate them, give the application only the permissions it needs, and never log them.`,
      },
      {
        question: 'Name the main areas of a Spring Boot security review.',
        answer: `Transport and headers (HTTPS, HSTS, CSP), authentication and session settings, authorization including ownership checks, input validation and parameterised queries, file upload and SSRF protection, secrets management, Actuator and error exposure, logging hygiene, rate limiting and auditing of security events, and dependency scanning with timely upgrades to supported Spring Boot versions.`,
      },
    ],
  },
}
