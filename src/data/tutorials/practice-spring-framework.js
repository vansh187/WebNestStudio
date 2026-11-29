// Hand-written practice for the Spring Framework course. Merged onto the lesson entries in
// index.js by slug, replacing the generated fallback in lessons/derivedPractice.js.
// Spring code needs a project (the in-browser playground runs only plain Java), so every
// exercise is marked runnable: false and is done in a local Maven/Gradle project.
export const practiceSpringFramework = {
  'spring-framework-overview-and-modules': {
    exercise: {
      runnable: false,
      prompt: `The class below creates its own dependency with <code>new</code>, so it can only ever send e-mail through SMTP and cannot be tested without a mail server. Rewrite it so that the dependency is passed in through the constructor, as the Spring container would do, and write a two-line <code>main</code> that wires it by hand with a fake sender.

Expected output: <code>FAKE: Order placed</code>`,
      starterCode: `interface EmailSender { void send(String text); }

class SmtpEmailSender implements EmailSender {
    public void send(String text) { System.out.println("SMTP: " + text); }
}

class OrderService {
    private final EmailSender sender = new SmtpEmailSender(); // TODO: receive it instead

    void placeOrder() { sender.send("Order placed"); }
}`,
      hints: [
        'Give <code>OrderService</code> a constructor that takes an <code>EmailSender</code> and stores it in the final field.',
        'A fake can be a lambda, because <code>EmailSender</code> has a single abstract method.',
      ],
      solution: `interface EmailSender { void send(String text); }

class OrderService {
    private final EmailSender sender;

    OrderService(EmailSender sender) {   // the container (or a test) decides which sender
        this.sender = sender;
    }

    void placeOrder() { sender.send("Order placed"); }
}

public class Main {
    public static void main(String[] args) {
        EmailSender fake = text -> System.out.println("FAKE: " + text);
        new OrderService(fake).placeOrder();   // FAKE: Order placed
    }
}`,
    },
    quiz: [
      {
        question: 'What does "inversion of control" mean in Spring?',
        options: ['The container creates objects and their dependencies', 'Objects create their own dependencies with the new operator', 'Controllers call services in the reverse order of a request', 'Spring replaces Java interfaces with XML declarations'],
        answer: 0,
        explanation: 'Control over creating and wiring objects moves from your code to the container. Dependency injection is how the container hands the dependencies in.',
      },
      {
        question: 'How does Spring Boot relate to Spring Framework?',
        options: ['It replaces Spring Framework with a simpler container', 'It is built on Spring Framework', 'It is a separate framework with its own container', 'It is only for reactive applications'],
        answer: 1,
        explanation: 'Boot adds starters, auto-configuration and an embedded server on top. Every Boot application runs a Spring Framework ApplicationContext; Boot automates the setup.',
      },
      {
        question: 'Which Java version does Spring Boot 4.1 require at minimum?',
        options: ['Java 8', 'Java 11', 'Java 17', 'Java 25'],
        answer: 2,
        explanation: 'Spring Framework 6 raised the baseline to Java 17 and Spring Framework 7 / Boot 4 keep it, while also supporting newer releases such as 21 and 25.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What problem does Spring solve?',
        answer: `Without a container, every class builds its own collaborators with <code>new</code>, which ties it to concrete implementations and makes testing hard. Spring's container creates the objects, injects the dependencies each one declares and manages their lifecycle, so classes depend on interfaces and can be tested with fakes. On top of that core it removes repetitive plumbing: transaction management, JDBC resource handling, exception translation, and web request mapping.`,
      },
      {
        question: 'Name some Spring Framework modules and what they provide.',
        answer: `<code>spring-core</code> and <code>spring-beans</code> hold the bean factory; <code>spring-context</code> adds the ApplicationContext with events, profiles and annotation configuration; <code>spring-aop</code> provides proxies for cross-cutting concerns; <code>spring-jdbc</code>, <code>spring-tx</code> and <code>spring-orm</code> cover data access and transactions; <code>spring-webmvc</code> is the servlet web stack and <code>spring-webflux</code> the reactive one; <code>spring-test</code> supplies the TestContext framework and MockMvc. An application adds only the modules it uses.`,
      },
    ],
  },

  'installing-the-jdk-on-windows-macos-and-linux': {
    exercise: {
      runnable: false,
      prompt: `On your own machine, find out which JDK the terminal uses and whether <code>JAVA_HOME</code> points at the same JDK. Write the commands for your operating system, then fill in the checklist with your results.

Expected result: <code>java -version</code> and <code>javac -version</code> report the same major version (17 or newer), and <code>JAVA_HOME</code> is the JDK folder that contains <code>bin</code>, not the <code>bin</code> folder itself.`,
      starterCode: `# TODO: print the java and javac versions

# TODO: print JAVA_HOME

# TODO: show which java executable is found first on PATH

# Checklist
# java major version:  ...
# javac major version: ...
# JAVA_HOME:           ...
# first java on PATH:  ...`,
      hints: [
        'macOS/Linux: <code>echo $JAVA_HOME</code> and <code>which java</code>. Windows PowerShell: <code>echo $env:JAVA_HOME</code> and <code>where.exe java</code>.',
        'If <code>javac</code> is not found, only a JRE is installed, or the JDK\'s bin folder is not on PATH.',
      ],
      solution: `# macOS / Linux
java -version
javac -version
echo $JAVA_HOME
which java

# Windows PowerShell
java -version
javac -version
echo $env:JAVA_HOME
where.exe java

# A healthy result, for example:
# java major version:  21
# javac major version: 21
# JAVA_HOME:           /usr/lib/jvm/temurin-21   (or C:\\Program Files\\Eclipse Adoptium\\jdk-21...)
# first java on PATH:  inside that same JDK's bin folder (on Windows a javapath shim may come first:
#                      move the JDK's bin folder above it in PATH)`,
    },
    quiz: [
      {
        question: 'Why do Maven and Gradle need a JDK and not just a JRE?',
        options: ['A JRE cannot run jar files, only class files', 'A JRE does not support Java 17 features', 'They download their own JDK automatically on first use', 'They need javac, which only a JDK has'],
        answer: 3,
        explanation: 'A JRE can run compiled code but cannot compile it.',
      },
      {
        question: 'Where should JAVA_HOME point?',
        options: ['The JDK root folder (the one containing bin)', 'The bin folder of the JDK, where java.exe is', 'The java.exe file itself', 'The Maven installation folder'],
        answer: 0,
        explanation: 'Tools append bin themselves. Pointing at bin produces errors such as "JAVA_HOME is not defined correctly".',
      },
      {
        question: 'You changed JAVA_HOME but java -version still shows the old version. What is the most likely cause?',
        options: ['The JDK installation is corrupt and must be reinstalled', 'The terminal was opened before the change', 'Java caches its version in the user profile', 'Spring overrides JAVA_HOME when it starts'],
        answer: 1,
        explanation: 'A terminal reads environment variables when it starts. Open a new one after changing them.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How would you choose a JDK version and distribution for a new Spring Boot 4 project?',
        answer: `Spring Boot 4 needs Java 17 or newer, so pick a long-term-support release, typically 21 or 25, and use it everywhere: developer machines, CI and the container image. Distributions such as Eclipse Temurin, Amazon Corretto or Microsoft's build are all OpenJDK builds; choose one with the support and update policy your team needs and keep it consistent.`,
      },
      {
        question: 'A build works in the IDE but fails with an "invalid target release" error on the command line. What do you check?',
        answer: `That the terminal and the IDE use the same JDK. <code>java -version</code>, <code>javac -version</code> and <code>JAVA_HOME</code> in the terminal must match the JDK configured in the IDE, and the project's release level (<code>maven.compiler.release</code> or the Gradle toolchain) must not be higher than that JDK. An older JDK earlier on PATH is the usual cause.`,
      },
    ],
  },

  'installing-maven-and-gradle': {
    exercise: {
      runnable: false,
      prompt: `You have cloned a project and see these files in its root: <code>mvnw</code>, <code>mvnw.cmd</code>, a <code>.mvn</code> folder and <code>pom.xml</code>. Write the commands to (1) check which Maven version the wrapper uses, (2) run the tests, and (3) build the jar without installing Maven, on macOS/Linux and on Windows.

Expected result: every command uses the wrapper, never a globally installed <code>mvn</code>.`,
      starterCode: `# macOS / Linux
# TODO: Maven version used by the wrapper
# TODO: run the tests
# TODO: build the jar

# Windows (PowerShell or cmd)
# TODO: the same three commands`,
      hints: [
        'The wrapper script is <code>./mvnw</code> on macOS/Linux and <code>mvnw.cmd</code> (or <code>.\\mvnw</code> in PowerShell) on Windows.',
        'If macOS/Linux says "permission denied", make the script executable with <code>chmod +x mvnw</code>.',
      ],
      solution: `# macOS / Linux
./mvnw -v
./mvnw test
./mvnw package          # the jar is written to target/

# Windows
mvnw.cmd -v
mvnw.cmd test
mvnw.cmd package`,
    },
    quiz: [
      {
        question: 'Why is the build wrapper (mvnw or gradlew) recommended over a globally installed tool?',
        options: ['The wrapper runs builds faster than plain Maven', 'The wrapper works without any internet connection', 'Everyone uses the same tool version', 'The wrapper replaces the JDK on the machine'],
        answer: 2,
        explanation: 'Only a JDK needs installing; the wrapper downloads the pinned tool version. The wrapper downloads the version recorded in the project the first time it runs.',
      },
      {
        question: 'Which file tells you a project uses Gradle?',
        options: ['pom.xml', 'mvnw', 'application.properties or application.yml', 'build.gradle or build.gradle.kts'],
        answer: 3,
        explanation: 'Maven projects have pom.xml; Gradle projects have build.gradle (Groovy) or build.gradle.kts (Kotlin DSL).',
      },
      {
        question: './mvnw fails on Linux with "permission denied". What fixes it?',
        options: ['chmod +x mvnw', 'Reinstall the JDK', 'Delete the .m2 folder', 'Run it with sudo'],
        answer: 0,
        explanation: 'The script lost its executable bit, often after a checkout on Windows or a zip download.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Maven or Gradle: how do you choose?',
        answer: `Both build Spring projects equally well. Maven uses a declarative XML pom with a fixed lifecycle, which is predictable and very common in enterprise teams. Gradle uses a Kotlin or Groovy build script, is more flexible and usually faster thanks to its incremental build and caching. The practical rule is to follow what the team and the existing projects use, and to never mix both in one project.`,
      },
      {
        question: 'What does the local .m2 folder contain, and should you delete it to fix build errors?',
        answer: `It is Maven's local repository: every dependency and plugin downloaded so far, so later builds do not download them again. Deleting it rarely fixes anything; it only forces a long re-download. Read the actual error first: a missing dependency, a wrong version or a network or proxy problem is usually named in the message.`,
      },
    ],
  },

  'setting-up-your-ide-for-spring': {
    exercise: {
      runnable: false,
      prompt: `Write the checklist you would follow after opening an existing Spring Boot project in an IDE, so that it builds and runs the same way as on the command line. Cover the JDK, the import, Lombok (if used) and how to start the application.

Expected result: a short ordered list that someone new to the project could follow.`,
      starterCode: `1. TODO: open the right folder
2. TODO: check the project JDK
3. TODO: let the IDE import the build
4. TODO: annotation processing (Lombok)
5. TODO: run the application
6. TODO: confirm it works`,
      hints: [
        'Open the folder that contains pom.xml or build.gradle, not its parent.',
        'Run the class annotated with @SpringBootApplication, which has the main method.',
      ],
      solution: `1. Open the folder that contains pom.xml (or build.gradle), not its parent folder.
2. Set the project SDK/JDK to the same JDK the terminal uses (17 or newer); check java -version in both.
3. Accept "Load Maven/Gradle project" and wait until dependencies are downloaded and indexed.
4. If the project uses Lombok, install the Lombok plugin (VS Code/Eclipse) and enable annotation processing.
5. Run the class annotated with @SpringBootApplication (it contains main).
6. Watch the log for "Started ... in N seconds" and call an endpoint, e.g. curl http://localhost:8080/actuator/health.`,
    },
    quiz: [
      {
        question: 'The IDE opened the project but shows no Maven tool window and no dependencies. What is the most likely mistake?',
        options: ['The JDK is too new for the IDE', 'The parent folder was opened, not the pom.xml one', 'Spring Boot is not installed on the machine', 'Port 8080 is already in use'],
        answer: 1,
        explanation: 'Open the folder that contains pom.xml. The IDE detects the build tool from pom.xml or build.gradle in the opened folder.',
      },
      {
        question: 'Code compiles with Maven, but the IDE reports missing getters on a Lombok class. What is needed?',
        options: ['Write the getters by hand', 'A newer Spring version', 'Annotation processing (Lombok plugin)', 'A different JDK distribution, such as Temurin'],
        answer: 2,
        explanation: 'Lombok generates code during compilation through annotation processing, which the IDE must run too.',
      },
      {
        question: 'Which class do you run to start a Spring Boot application from the IDE?',
        options: ['Any class annotated with @Component', 'The test class annotated with @SpringBootTest', 'pom.xml, through the IDE\'s Maven run configuration', 'The @SpringBootApplication class with main()'],
        answer: 3,
        explanation: 'Its main method calls SpringApplication.run, which starts the container and embedded server.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why can a project behave differently in the IDE and in Maven, and how do you prevent it?',
        answer: `The IDE may use a different JDK, run its own compiler instead of Maven's, skip annotation processing or use stale build output. Keep the IDE's project JDK identical to the one in the terminal and CI, let it delegate build and run to Maven or Gradle when in doubt, and treat the command-line build as the reference.`,
      },
      {
        question: 'Which tools besides the IDE does a Spring developer usually need?',
        answer: `A JDK, Git, an HTTP client (curl, HTTPie or Postman) to call endpoints, and Docker to run databases and message brokers locally or through Testcontainers. A database client is also useful. The build tool itself comes with the project through the Maven or Gradle wrapper.`,
      },
    ],
  },

  'setting-up-a-spring-project': {
    exercise: {
      runnable: false,
      prompt: `Write the minimal <code>pom.xml</code> dependency section for a plain Spring Framework 7 application (no Spring Boot) that uses the container and annotations. Use a single property for the Spring version so it is declared once, and set the Java release to 17.

Expected result: one <code>spring-context</code> dependency whose version comes from a <code>spring.version</code> property, and <code>maven.compiler.release</code> set to 17.`,
      starterCode: `<properties>
    <!-- TODO: Java release and Spring version -->
</properties>

<dependencies>
    <!-- TODO: spring-context -->
</dependencies>`,
      hints: [
        '<code>spring-context</code> brings <code>spring-core</code>, <code>spring-beans</code>, <code>spring-aop</code> and <code>spring-expression</code> with it.',
        'Reference the property with <code>&lt;version&gt;\${spring.version}&lt;/version&gt;</code>.',
      ],
      solution: `<properties>
    <maven.compiler.release>17</maven.compiler.release>
    <spring.version>7.0.9</spring.version>
</properties>

<dependencies>
    <dependency>
        <groupId>org.springframework</groupId>
        <artifactId>spring-context</artifactId>
        <version>\${spring.version}</version>
    </dependency>
</dependencies>`,
    },
    quiz: [
      {
        question: 'Where must Java source files go in a Maven or Gradle project?',
        options: ['In src/main/java', 'In the project root', 'In src/main', 'In resources'],
        answer: 0,
        explanation: 'Files elsewhere are ignored by the compiler; tests go in src/test/java and other files in src/main/resources.',
      },
      {
        question: 'Which single dependency is enough to use the Spring container with annotations?',
        options: ['spring-core', 'spring-context', 'spring-webmvc', 'spring-boot-starter'],
        answer: 1,
        explanation: 'spring-context depends on the core, beans, AOP and expression modules.',
      },
      {
        question: 'What replaces manual version management in a Spring Boot project?',
        options: ['Copying versions from Maven Central by hand', 'Writing a version for every dependency', 'The Boot parent (or BOM) and starters', 'The JDK, which pins library versions'],
        answer: 2,
        explanation: 'The parent manages compatible versions, so starters are declared without versions.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why should all Spring modules in a project share one version?',
        answer: `The modules are released together and tested against each other. Mixing versions, such as spring-context 7.0 with spring-jdbc 6.2, can cause missing methods or class conflicts at runtime. Declaring one version property, importing the Spring BOM, or letting Spring Boot manage versions keeps them aligned.`,
      },
      {
        question: 'An old tutorial imports javax.validation and javax.persistence. Why does that fail on Spring 7?',
        answer: `Since Spring 6 the framework uses the Jakarta EE namespaces, so the packages are <code>jakarta.validation</code>, <code>jakarta.persistence</code> and <code>jakarta.servlet</code>. The javax packages belong to Java EE 8 and earlier and are not on the class path of a current Spring application.`,
      },
    ],
  },

  'creating-a-project-with-spring-initializr': {
    exercise: {
      runnable: false,
      prompt: `Using the start.spring.io API with <code>curl</code>, generate a Maven project for Spring Boot 4.1.1 and Java 17 named <code>catalog</code>, in package <code>com.webnest.catalog</code>, with the Spring Web and Validation dependencies, and unzip it.

Expected result: a <code>catalog</code> folder containing <code>mvnw</code>, <code>pom.xml</code> and <code>src/main/java/com/webnest/catalog/CatalogApplication.java</code>.`,
      starterCode: `# TODO: curl start.spring.io/starter.zip with the parameters above
# TODO: unzip into a catalog folder`,
      hints: [
        'Query parameters include <code>type=maven-project</code>, <code>bootVersion</code>, <code>javaVersion</code>, <code>name</code>, <code>packageName</code> and <code>dependencies=web,validation</code>.',
        'Use <code>-o catalog.zip</code> to save the file, then <code>unzip catalog.zip -d catalog</code>.',
      ],
      solution: `curl -G https://start.spring.io/starter.zip \\
  -d type=maven-project -d language=java \\
  -d bootVersion=4.1.1 -d javaVersion=17 \\
  -d name=catalog -d artifactId=catalog \\
  -d packageName=com.webnest.catalog \\
  -d dependencies=web,validation \\
  -o catalog.zip
unzip catalog.zip -d catalog
ls catalog          # mvnw  mvnw.cmd  pom.xml  src ...`,
    },
    quiz: [
      {
        question: 'Your machine has JDK 17 and you generate a project with Java 21 selected. What happens?',
        options: ['It builds fine, because Java is backward compatible', 'Spring downgrades the release level automatically', 'Only the tests fail; the application compiles', 'The build fails: release 21 needs JDK 21'],
        answer: 3,
        explanation: 'The release level is newer than the installed JDK. Choose a Java version no newer than the JDK you will build with.',
      },
      {
        question: 'You add Spring Data JPA but no database driver and no datasource. What happens at startup?',
        options: ['Startup fails: no DataSource can be configured', 'An in-memory database is created anyway', 'JPA is ignored until a driver is added', 'Hibernate creates a file database in the project folder'],
        answer: 0,
        explanation: 'Add a driver (for example H2 for a quick start) or configure spring.datasource.url.',
      },
      {
        question: 'Which Spring Boot version should you pick for a project you plan to keep?',
        options: ['The newest SNAPSHOT build', 'The latest stable (GA) release', 'A milestone or release candidate (M1, RC1)', 'Any version; they are all equally supported'],
        answer: 1,
        explanation: 'Snapshots and milestones change and are not supported for production use.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does a project generated by Spring Initializr contain?',
        answer: `The build wrapper (mvnw or gradlew), the build file with the Boot parent and the chosen starters, an application class annotated with @SpringBootApplication, an empty application.properties, a context-loads test, and the standard src/main and src/test folder layout. It builds and starts immediately.`,
      },
      {
        question: 'Why not add every dependency you might need later when generating a project?',
        answer: `Each starter brings auto-configuration that activates on startup: a datasource, a message listener, security filters. Unused ones slow startup, enlarge the jar and can fail when they cannot connect to something that does not exist yet. Add starters when a feature needs them.`,
      },
    ],
  },

  'your-first-spring-application': {
    exercise: {
      runnable: false,
      prompt: `Create a tiny Spring application without Spring Boot: a <code>ClockService</code> bean that returns the text <code>"It is lesson time"</code>, a <code>Announcer</code> bean that receives the service through its constructor and prints the text, a configuration class with component scanning, and a <code>main</code> that starts the container, calls the announcer and closes the context.

Expected output: <code>Announcement: It is lesson time</code>`,
      starterCode: `package com.webnest.first;

// TODO: @Component class ClockService with String now()
// TODO: @Component class Announcer that gets ClockService through its constructor
// TODO: @Configuration @ComponentScan class AppConfig
// TODO: main that starts AnnotationConfigApplicationContext and calls announce()`,
      hints: [
        'With a single constructor no <code>@Autowired</code> is needed.',
        'Start the container with <code>new AnnotationConfigApplicationContext(AppConfig.class)</code> inside try-with-resources so it is closed.',
      ],
      solution: `package com.webnest.first;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;

@Component
class ClockService {
    String now() { return "It is lesson time"; }
}

@Component
class Announcer {
    private final ClockService clock;

    Announcer(ClockService clock) {      // constructor injection
        this.clock = clock;
    }

    void announce() { System.out.println("Announcement: " + clock.now()); }
}

@Configuration
@ComponentScan                         // scans com.webnest.first and below
class AppConfig { }

public class Main {
    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(AppConfig.class)) {
            context.getBean(Announcer.class).announce();   // Announcement: It is lesson time
        }
    }
}`,
    },
    quiz: [
      {
        question: 'What is the default name of a bean created from a class called MessageService?',
        options: ['MessageService', 'message-service', 'messageService', 'bean1'],
        answer: 2,
        explanation: 'Spring uses the simple class name with a lowercase first letter.',
      },
      {
        question: 'You write new GreetingPrinter(...) yourself. What does Spring inject into it?',
        options: ['All of its dependencies, by type', 'Only its constructor arguments', 'A proxy wrapping the new object', 'Nothing: it is not a managed bean'],
        answer: 3,
        explanation: 'Only objects the container creates take part in injection.',
      },
      {
        question: 'A class has a single constructor with one parameter. What is needed for Spring to use it?',
        options: ['Nothing; a single constructor is used', '@Autowired on the constructor', 'A setter for the same dependency as well', 'An XML file that lists the constructor argument'],
        answer: 0,
        explanation: '@Autowired is only needed to choose between several constructors.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What happens when AnnotationConfigApplicationContext starts?',
        answer: `It reads the configuration classes, runs component scanning to find stereotype-annotated classes, registers bean definitions, then creates every non-lazy singleton: it calls the constructors, injects dependencies, runs initialization callbacks and applies post-processors such as AOP proxies. When it is closed, it runs the destruction callbacks.`,
      },
      {
        question: 'Why is constructor injection the preferred style?',
        answer: `Dependencies are explicit in the constructor, fields can be final, the object can never exist in a half-wired state, and a unit test can create it with plain <code>new</code> and fakes, without Spring. A long constructor also makes it visible when a class has too many responsibilities.`,
      },
    ],
  },

  'your-first-spring-boot-web-application': {
    exercise: {
      runnable: false,
      prompt: `In a Spring Boot 4.1 project generated with the Spring Web dependency, add a controller with two endpoints: <code>GET /hello</code> returning <code>Hello, Spring</code>, and <code>GET /hello/{name}</code> returning <code>Hello, &lt;name&gt;</code>. Put it in a package under the application class so it is scanned, then call both with curl.

Expected output: <code>Hello, Spring</code> and <code>Hello, Asha</code>`,
      starterCode: `package com.webnest.hello.web;   // the application class is in com.webnest.hello

// TODO: @RestController with two @GetMapping methods`,
      hints: [
        '<code>@PathVariable String name</code> reads the <code>{name}</code> segment.',
        'Run with <code>./mvnw spring-boot:run</code> and call <code>curl localhost:8080/hello/Asha</code>.',
      ],
      solution: `package com.webnest.hello.web;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello, Spring";
    }

    @GetMapping("/hello/{name}")
    public String helloName(@PathVariable String name) {
        return "Hello, " + name;
    }
}

// $ curl localhost:8080/hello        -> Hello, Spring
// $ curl localhost:8080/hello/Asha   -> Hello, Asha`,
    },
    quiz: [
      {
        question: 'The application starts but every request to your controller returns 404. What is the most likely cause?',
        options: ['Tomcat is not installed on the machine', 'The controller is outside the scanned package', 'The application listens on a different port', 'The JDK is too old for Spring MVC'],
        answer: 1,
        explanation: 'Component scanning starts at the package of the application class. Component scanning starts at the @SpringBootApplication class package; classes outside it are never registered.',
      },
      {
        question: 'Which server and port does a Spring Boot 4.1 web application use by default?',
        options: ['Jetty on 8000', 'Netty on 80', 'Tomcat on 8080', 'Undertow on 8443'],
        answer: 2,
        explanation: 'spring-boot-starter-webmvc embeds Tomcat; server.port changes the port.',
      },
      {
        question: 'A method in a @Controller (not @RestController) returns "Hello". What does Spring do?',
        options: ['Writes Hello to the response', 'Returns {"value":"Hello"} as JSON', 'Fails to compile', 'Looks for a view named Hello'],
        answer: 3,
        explanation: 'Without @ResponseBody the return value is a view name; @RestController adds @ResponseBody.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What does Spring Boot do for you when a web application starts?',
        answer: `It creates the ApplicationContext, scans your packages, applies auto-configuration for what is on the class path (Spring MVC, Jackson for JSON, an embedded Tomcat, error handling), binds application.properties, starts the server on the configured port and logs the startup time. You add only the controllers and services.`,
      },
      {
        question: 'The second instance of your app fails to start with "Port 8080 was already in use". What are your options?',
        answer: `Stop the first instance, or start the second on another port with <code>--server.port=8081</code> (or <code>server.port</code> in properties, or <code>SERVER_PORT</code> as an environment variable). In tests, <code>server.port=0</code> or <code>webEnvironment = RANDOM_PORT</code> picks a free port.`,
      },
    ],
  },

  'running-packaging-and-troubleshooting-spring-applications': {
    exercise: {
      runnable: false,
      prompt: `Package an application as an executable jar, skipping nothing, and run it on port 9090 with the <code>prod</code> profile, without editing any file. Then write down where in a failed startup log you look first.

Expected result: the commands, and the rule for reading a failure.`,
      starterCode: `# TODO: build the jar with the wrapper (run the tests too)

# TODO: run it on port 9090 with the prod profile

# Where do I look first in a failed startup log?
# TODO`,
      hints: [
        'Command-line arguments such as <code>--server.port=9090</code> override application.properties.',
        'The root cause is usually the last "Caused by:" line, plus the "Action:" text in the failure box.',
      ],
      solution: `./mvnw package
java -jar target/app-0.0.1-SNAPSHOT.jar --server.port=9090 --spring.profiles.active=prod

# Reading a failure: scroll to the end of the stack trace, read the LAST "Caused by:" line
# (the root cause), then the APPLICATION FAILED TO START box's "Description" and "Action".`,
    },
    quiz: [
      {
        question: 'Which source wins when the same property is set in application.properties and on the command line?',
        options: ['The command line', 'application.properties', 'Whichever was set first', 'Neither; startup fails'],
        answer: 0,
        explanation: 'Command-line arguments have higher precedence than files and environment variables.',
      },
      {
        question: 'Where is the root cause of a startup failure usually found in the stack trace?',
        options: ['On the first line of the trace', 'In the last "Caused by:" line', 'In the Spring Boot banner printed at startup', 'In pom.xml, next to the failing dependency'],
        answer: 1,
        explanation: 'Each wrapper exception adds a layer on top; the deepest cause is at the bottom.',
      },
      {
        question: 'What is inside a Spring Boot executable jar that a plain jar lacks?',
        options: ['A copy of the JDK it was built with', 'The source code of the application', 'Dependencies and a launcher (BOOT-INF)', 'An embedded database'],
        answer: 2,
        explanation: 'That is why java -jar can run it. The Boot plugin repackages the jar with nested dependency jars and a launcher main class.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you run the same jar in different environments?',
        answer: `Keep environment-specific values out of the jar: activate a profile with <code>--spring.profiles.active</code> or <code>SPRING_PROFILES_ACTIVE</code>, and supply secrets and URLs through environment variables or a secrets manager. The same artifact then moves unchanged from test to production.`,
      },
      {
        question: 'Why should you never skip tests to make a failing build pass?',
        answer: `The failing test is reporting a real difference between expected and actual behaviour. Skipping it ships that defect and hides it from everyone else. Read the failure, fix the code or the test, and keep the build green.`,
      },
    ],
  },

  'ioc-and-dependency-injection': {
    exercise: {
      runnable: false,
      prompt: `<code>ReportService</code> below uses field injection, so a unit test cannot create it without Spring. Change it to constructor injection, then write a plain unit test (no Spring) that passes a fake repository.

Expected result: <code>new ReportService(fakeRepo).totalOrders()</code> returns <code>3</code> in a test that starts no container.`,
      starterCode: `@Service
class ReportService {
    @Autowired
    private OrderRepository repository;   // TODO: constructor injection

    int totalOrders() { return repository.count(); }
}

interface OrderRepository { int count(); }`,
      hints: [
        'Make the field <code>final</code> and assign it in a constructor; drop <code>@Autowired</code>.',
        '<code>OrderRepository</code> has one method, so a lambda <code>() -&gt; 3</code> is a valid fake.',
      ],
      solution: `@Service
class ReportService {
    private final OrderRepository repository;

    ReportService(OrderRepository repository) {   // single constructor: Spring uses it automatically
        this.repository = repository;
    }

    int totalOrders() { return repository.count(); }
}

interface OrderRepository { int count(); }

class ReportServiceTest {
    @org.junit.jupiter.api.Test
    void countsOrders() {
        OrderRepository fakeRepo = () -> 3;
        org.junit.jupiter.api.Assertions.assertEquals(3, new ReportService(fakeRepo).totalOrders());
    }
}`,
    },
    quiz: [
      {
        question: 'Which injection style is recommended as the default?',
        options: ['Field injection with @Autowired', 'Setter injection for every dependency', 'Static injection into class fields', 'Constructor injection'],
        answer: 3,
        explanation: 'It makes dependencies explicit and final, and allows testing without a container.',
      },
      {
        question: 'Bean A needs B in its constructor and B needs A in its constructor. What happens?',
        options: ['Startup fails with a circular reference', 'Spring resolves the cycle lazily on first use', 'One of the two beans receives null', 'Spring creates two copies of each bean'],
        answer: 0,
        explanation: 'Neither can be constructed first. Redesign (extract a third bean or use events) rather than hiding the cycle.',
      },
      {
        question: 'When is setter injection a reasonable choice?',
        options: ['For mandatory dependencies of the bean', 'For optional dependencies with a default', 'Always, because setters are more flexible', 'Never; Spring 7 no longer supports it'],
        answer: 1,
        explanation: 'Mandatory dependencies belong in the constructor.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between IoC and dependency injection?',
        answer: `Inversion of control is the principle: something other than your class controls the creation and wiring of objects. Dependency injection is the technique Spring uses to apply it: the container passes each object the dependencies it declares, through its constructor, setters or fields, instead of the object looking them up or creating them.`,
      },
      {
        question: 'Why is field injection discouraged?',
        answer: `The dependency is hidden in a private field, so the class cannot be created correctly with <code>new</code> in a unit test without reflection, the field cannot be final, and nothing stops the object from existing with the dependency missing. Constructor injection has none of these problems.`,
      },
    ],
  },

  beans: {
    exercise: {
      runnable: false,
      prompt: `A singleton <code>ReportBuilder</code> keeps the lines of the report being built in a field, and two users' reports get mixed together. Change <code>ReportBuilder</code> to prototype scope and make the singleton <code>ReportService</code> obtain a <strong>new</strong> builder for every report.

Expected result: two calls to <code>reportService.build("A")</code> and <code>build("B")</code> use two different builder instances.`,
      starterCode: `@Component
class ReportBuilder {
    private final List<String> lines = new ArrayList<>();
    void add(String line) { lines.add(line); }
    String result() { return String.join("\\n", lines); }
}

@Service
class ReportService {
    private final ReportBuilder builder;          // TODO: one builder per report
    ReportService(ReportBuilder builder) { this.builder = builder; }

    String build(String title) {
        builder.add(title);
        return builder.result();
    }
}`,
      hints: [
        'Add <code>@Scope("prototype")</code> to the builder.',
        'Injecting a prototype into a singleton happens only once. Inject <code>ObjectProvider&lt;ReportBuilder&gt;</code> and call <code>getObject()</code> per report.',
      ],
      solution: `@Component
@Scope("prototype")                              // a new instance every time one is requested
class ReportBuilder {
    private final List<String> lines = new ArrayList<>();
    void add(String line) { lines.add(line); }
    String result() { return String.join("\\n", lines); }
}

@Service
class ReportService {
    private final ObjectProvider<ReportBuilder> builders;

    ReportService(ObjectProvider<ReportBuilder> builders) {
        this.builders = builders;
    }

    String build(String title) {
        ReportBuilder builder = builders.getObject();   // fresh prototype per report
        builder.add(title);
        return builder.result();
    }
}`,
    },
    quiz: [
      {
        question: 'What is the default scope of a Spring bean?',
        options: ['prototype', 'request', 'singleton', 'session'],
        answer: 2,
        explanation: 'One instance per container, shared by everything that injects it.',
      },
      {
        question: 'A prototype bean is injected into a singleton through the constructor. How many prototype instances does the singleton use?',
        options: ['A new one for every method call', 'None: prototypes cannot be injected', 'One per thread that calls the singleton', 'One, created with the singleton'],
        answer: 3,
        explanation: 'Injection happens once; use ObjectProvider, a lookup method or a scoped proxy to get fresh instances.',
      },
      {
        question: 'What extra behaviour does @Repository add compared with @Component?',
        options: ['Persistence exception translation', 'Transactions around every public method', 'Caching of query results', 'Nothing at all; it is only a name'],
        answer: 0,
        explanation: 'Persistence exceptions are translated into Spring\'s DataAccessException hierarchy. The other stereotypes mainly document the role of the class.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why must singleton beans be stateless or thread-safe?',
        answer: `A singleton is shared by every request and thread in the application. Mutable fields that hold per-request data are visible to all callers at the same time, so data leaks between users or is corrupted by concurrent updates. Keep request data in local variables and parameters, and use thread-safe structures for genuinely shared state.`,
      },
      {
        question: 'Name the bean scopes Spring offers.',
        answer: `<code>singleton</code> (default, one per container) and <code>prototype</code> (a new instance per request for the bean) are always available. Web-aware contexts add <code>request</code>, <code>session</code>, <code>application</code> and <code>websocket</code>, which tie the bean's lifetime to an HTTP request, an HTTP session, the servlet context or a WebSocket session.`,
      },
    ],
  },

  'application-context': {
    exercise: {
      runnable: false,
      prompt: `Write a <code>main</code> method that starts an <code>AnnotationConfigApplicationContext</code> from a configuration class declaring one <code>@Bean</code> (a <code>String</code> named <code>greeting</code> with value <code>"Hello from the context"</code>), prints the bean, prints whether the context contains a bean named <code>greeting</code>, and closes the context properly.

Expected output: <code>Hello from the context</code> then <code>true</code>`,
      starterCode: `// TODO: @Configuration class with a @Bean String greeting()

public class Main {
    public static void main(String[] args) {
        // TODO: start the context, print the bean and containsBean("greeting"), close it
    }
}`,
      hints: [
        'The bean name of a <code>@Bean</code> method is the method name.',
        'try-with-resources closes the context, which runs destroy callbacks.',
      ],
      solution: `import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class AppConfig {
    @Bean
    String greeting() {
        return "Hello from the context";
    }
}

public class Main {
    public static void main(String[] args) {
        try (var context = new AnnotationConfigApplicationContext(AppConfig.class)) {
            System.out.println(context.getBean("greeting", String.class)); // Hello from the context
            System.out.println(context.containsBean("greeting"));          // true
        }
    }
}`,
    },
    quiz: [
      {
        question: 'When does an ApplicationContext create singleton beans by default?',
        options: ['Lazily, on first use', 'Eagerly, at startup', 'Never; you create them yourself', 'Only when running tests'],
        answer: 1,
        explanation: 'Eager creation surfaces configuration errors at startup; @Lazy changes it per bean.',
      },
      {
        question: 'What does ApplicationContext add on top of BeanFactory?',
        options: ['Nothing; the two are the same', 'Only support for XML configuration', 'Events, i18n, profiles, resources and more', 'An embedded web server'],
        answer: 2,
        explanation: 'It also creates singletons eagerly. BeanFactory is the minimal container; ApplicationContext is what applications use.',
      },
      {
        question: 'Why should a manually created context be closed?',
        options: ['To free memory immediately', 'Closing a context is never needed', 'To save the beans to disk for the next start', 'So destroy callbacks run'],
        answer: 3,
        explanation: 'Resources such as connection pools are then released. In Spring Boot the shutdown hook closes the context for you.',
      },
    ],
    interviewQuestions: [
      {
        question: 'BeanFactory or ApplicationContext: which do you use and why?',
        answer: `ApplicationContext, in practically every application. It includes everything BeanFactory does and adds event publishing, message sources for i18n, the Environment with profiles and properties, resource loading and automatic registration of post-processors. BeanFactory alone is only of interest for very constrained environments or for understanding the internals.`,
      },
      {
        question: 'Which ApplicationContext implementation does Spring Boot use for a servlet web application?',
        answer: `A servlet web server application context (an AnnotationConfig-based WebApplicationContext) that also starts the embedded server. For non-web applications Boot uses a plain annotation-config context, and for WebFlux a reactive web server context. Boot chooses it from what is on the class path, and <code>spring.main.web-application-type</code> can override the choice.`,
      },
    ],
  },

  'component-scanning': {
    exercise: {
      runnable: false,
      prompt: `The configuration below lives in <code>com.webnest.app.config</code>, while the services are in <code>com.webnest.app.orders</code> and <code>com.webnest.app.billing</code>. Fix the <code>@ComponentScan</code> so both service packages are scanned, using the type-safe attribute instead of package strings.

Expected result: <code>OrderService</code> (in orders) and <code>InvoiceService</code> (in billing) are both registered.`,
      starterCode: `package com.webnest.app.config;

@Configuration
@ComponentScan               // TODO: scans only com.webnest.app.config today
public class AppConfig { }`,
      hints: [
        '<code>@ComponentScan</code> with no attributes scans only the package of the annotated class and its sub-packages.',
        '<code>basePackageClasses</code> takes classes; their packages become the base packages, and refactoring tools keep them correct.',
      ],
      solution: `package com.webnest.app.config;

import com.webnest.app.billing.InvoiceService;
import com.webnest.app.orders.OrderService;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan(basePackageClasses = { OrderService.class, InvoiceService.class })
public class AppConfig { }

// Simpler alternative: move AppConfig up to com.webnest.app,
// so a plain @ComponentScan covers every sub-package.`,
    },
    quiz: [
      {
        question: 'Without attributes, which packages does @ComponentScan scan?',
        options: ['The package of the class and its sub-packages', 'The whole class path, including all jars', 'Only the java.* packages of the JDK', 'Only the default (unnamed) package'],
        answer: 0,
        explanation: 'This is why the Spring Boot application class belongs in the root package.',
      },
      {
        question: 'A @Service class sits in a package that is not scanned. When do you notice?',
        options: ['At compile time, as an unresolved symbol', 'When something needs it, or never', 'Never; Spring finds it anyway', 'When the JVM starts, before Spring runs'],
        answer: 1,
        explanation: 'It shows up as a missing-bean error when another bean injects it; if nothing does, you may never notice. There is no error at the class itself; the bean simply does not exist.',
      },
      {
        question: 'Why is basePackageClasses often preferred to basePackages strings?',
        options: ['Class-based scanning is faster', 'It also scans the test classes', 'It is type-safe', 'Spring 7 requires it'],
        answer: 2,
        explanation: 'A renamed or moved package is updated by the IDE, and typos fail to compile. A string with a typo silently scans nothing.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why should the @SpringBootApplication class sit in the root package of the application?',
        answer: `@SpringBootApplication includes @ComponentScan without attributes, which scans the class's own package and everything below it. In the root package it finds every controller, service and repository; in a sub-package, classes in sibling packages are silently skipped and requests return 404 or injection fails.`,
      },
      {
        question: 'What are the costs of scanning a very broad base package such as com?',
        answer: `Startup is slower because many more classes are examined, and unrelated components, including test fixtures or classes from shared libraries, can be registered by accident and conflict with your own beans. Scan the application's root package and nothing wider.`,
      },
    ],
  },
}
