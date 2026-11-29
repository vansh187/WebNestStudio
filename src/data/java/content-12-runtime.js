// Java Runtime & Advanced Language Features module — hand-written lesson content.
// Keys are slugs from javaSlugify() applied to the topic titles in topics.js.
export const content12Runtime = {
  'networking-basics-socket-serversocket-and-url': {
    title: 'Networking Basics: Socket, ServerSocket, and URL',
    intro: `Java was built for the internet era, and the <code>java.net</code> package has provided TCP/IP networking support since the very first release. Two classes handle raw socket-based communication — <code>Socket</code> for the client side and <code>ServerSocket</code> for the server side — while <code>URL</code> and <code>URLConnection</code> provide a higher-level way to work with web resources without managing sockets directly.

Understanding both layers matters: sockets are the foundation that protocols like HTTP are built on top of, and most real applications use the higher-level URL classes (or a proper HTTP client library) rather than raw sockets. Advanced Java developers should be comfortable with both.`,
    sections: [
      {
        heading: 'Socket and ServerSocket',
        body: `A <code>ServerSocket</code> binds to a port and listens for incoming TCP connections. Calling <code>accept()</code> blocks the current thread until a client connects, then returns a <code>Socket</code> object representing that specific connection. A client creates its own <code>Socket</code> by specifying the server's host and port; once connected, both sides read and write through the socket's input and output streams, exactly like reading and writing a file.`,
        list: [
          '<code>ServerSocket(port)</code> — opens a listening socket on the given port.',
          '<code>serverSocket.accept()</code> — blocks until a client connects, then returns a connected <code>Socket</code>.',
          '<code>new Socket(host, port)</code> — the client-side call that initiates a TCP connection.',
          'Both sides use <code>getInputStream()</code> / <code>getOutputStream()</code> to exchange data.',
        ],
      },
      {
        heading: 'URL and URLConnection',
        body: `The <code>URL</code> class parses and represents a Uniform Resource Locator — it can break a web address down into its protocol, host, port, path, and query string without making any network call at all. <code>URLConnection</code> (obtained via <code>url.openConnection()</code>) is what actually performs network I/O: it opens a connection to the resource and lets you read its content as a stream, inspect response headers, or send data. This is the mechanism behind simple HTTP downloads in older and simpler Java code, though modern code typically prefers the more capable <code>java.net.http.HttpClient</code> introduced in Java 11.`,
      },
      {
        heading: 'Blocking Behavior and Real Applications',
        body: `Both <code>accept()</code> and stream reads are blocking calls by default — they pause the calling thread until data or a connection arrives. That is why simple socket servers usually accept connections in a loop, often handing each accepted socket off to its own thread (or a thread pool) so one slow client cannot stall every other client. Production servers rarely write raw socket loops like this by hand; they use frameworks (Netty, Spring's embedded servers, and so on) that solve these concurrency and buffering problems for you — but the concepts underneath are exactly Socket, ServerSocket, and the read/write stream model shown here.`,
      },
    ],
    examples: [
      {
        caption: 'A minimal client-server exchange using Socket and ServerSocket',
        code: `import java.io.*;
import java.net.*;

public class SocketDemo {
    public static void main(String[] args) throws Exception {
        // Server: accept one connection on its own thread
        Thread server = new Thread(() -> {
            try (ServerSocket serverSocket = new ServerSocket(5000)) {
                Socket client = serverSocket.accept(); // blocks until a client connects
                BufferedReader in = new BufferedReader(new InputStreamReader(client.getInputStream()));
                PrintWriter out = new PrintWriter(client.getOutputStream(), true);
                String received = in.readLine();
                out.println("Server received: " + received);
                client.close();
            } catch (IOException e) {
                e.printStackTrace();
            }
        });
        server.start();

        Thread.sleep(200); // give the server a moment to start listening

        // Client: connect, send a line, read the reply
        try (Socket socket = new Socket("localhost", 5000)) {
            PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
            BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
            out.println("Hello from client");
            System.out.println(in.readLine());
        }

        server.join();
    }
}`,
        output: 'Server received: Hello from client',
      },
      {
        caption: 'Parsing a resource address with URL (no network call required)',
        code: `import java.net.URL;

public class UrlDemo {
    public static void main(String[] args) throws Exception {
        URL url = new URL("https://api.example.com:8443/v1/data?id=42");
        System.out.println("Protocol: " + url.getProtocol());
        System.out.println("Host: " + url.getHost());
        System.out.println("Port: " + url.getPort());
        System.out.println("Path: " + url.getPath());
        System.out.println("Query: " + url.getQuery());
    }
}`,
        output: `Protocol: https
Host: api.example.com
Port: 8443
Path: /v1/data
Query: id=42`,
      },
    ],
    commonMistakes: [
      'Forgetting that ServerSocket.accept() blocks — calling it on the main thread of a GUI or single-threaded server freezes everything else until a client connects.',
      'Not closing sockets and streams (or not using try-with-resources), which leaks file descriptors and eventually exhausts the OS connection limit.',
      'Assuming a single ServerSocket automatically handles multiple simultaneous clients — you must accept in a loop and typically dispatch each connection to its own thread.',
      'Using raw URLConnection for serious HTTP work instead of java.net.http.HttpClient, which offers timeouts, redirects, and async support out of the box.',
    ],
    keyPoints: [
      'Socket is the client-side TCP endpoint; ServerSocket listens and accept() hands back a connected Socket per client.',
      'URL parses a web address into components; URLConnection performs the actual network I/O to fetch or send data.',
      'accept() and stream reads block by default, so real servers typically handle each client on a separate thread.',
      'Modern HTTP work should generally use java.net.http.HttpClient rather than raw sockets or legacy URLConnection.',
    ],
  },

  'reflection-api': {
    title: 'Reflection API',
    intro: `The Java Core lesson on reflection shows the basics: getting a <code>Class</code> object, listing fields and methods, and calling a private method with <code>setAccessible(true)</code>. This lesson covers what frameworks actually do with those tools. Spring, JUnit, Jackson and Hibernate never know your classes in advance; they find the members they care about by reading <strong>annotations at runtime</strong>, call them generically, and have to deal with the exceptions, the speed cost and the module boundaries that come with it.

You will build a miniature test runner that works the way JUnit does, see why a reflective call wraps exceptions in <code>InvocationTargetException</code>, meet <code>MethodHandle</code> as the faster, type-checked alternative, and see what JDK 17's strong encapsulation allows and refuses.`,
    sections: [
      {
        heading: 'Reading Annotations at Runtime',
        body: `An annotation is only visible to reflection if its declaration says <code>@Retention(RetentionPolicy.RUNTIME)</code>; with the default (<code>CLASS</code>) it is stored in the class file but invisible at runtime, and <code>getAnnotation</code> returns null. With runtime retention, <code>method.getAnnotation(Check.class)</code> returns the annotation instance, and its elements are read like methods (<code>check.value()</code>). This is the whole mechanism behind <code>@Test</code>, <code>@GetMapping</code> and <code>@Column</code>: the framework scans the class, keeps the members that carry its annotation and uses the values to decide what to do.`,
        list: [
          '<code>@Target</code> limits where the annotation may be placed (methods, fields, types...).',
          '<code>getDeclaredMethods()</code> does not return methods in declaration order; sort them if order matters.',
          '<code>isAnnotationPresent</code>, <code>getAnnotationsByType</code> (for repeatable annotations) and <code>getParameterAnnotations</code> cover the other common lookups.',
        ],
      },
      {
        heading: 'Calling Methods Generically and InvocationTargetException',
        body: `<code>Method.invoke</code> cannot know which checked exceptions the target declares, so anything the invoked method throws arrives wrapped in an <code>InvocationTargetException</code>; the original exception is <code>getCause()</code>. A framework must unwrap it to report the real failure, exactly as a test runner reports the assertion that failed rather than "InvocationTargetException". <code>IllegalAccessException</code> and <code>IllegalArgumentException</code>, by contrast, mean the reflective call itself was wrong: no access, or arguments of the wrong type or number.`,
      },
      {
        heading: 'MethodHandles: Faster, Checked Invocation',
        body: `<code>java.lang.invoke.MethodHandles.lookup().findVirtual(...)</code> returns a <code>MethodHandle</code>, a typed reference to a method. Access is checked once, when the handle is created, rather than on every call, and the JIT compiler can inline calls through a handle stored in a <code>static final</code> field, so in hot paths handles perform close to direct calls. Since JDK 18 core reflection itself is implemented on top of method handles. Use reflection to discover members and method handles when a discovered member is called many times.`,
      },
      {
        heading: 'Reflection and the Module System on JDK 17',
        body: `Since JDK 16 the JDK's own internals are strongly encapsulated, and JDK 17 removed the option to relax this globally. <code>setAccessible(true)</code> on a private member of a JDK class throws <code>InaccessibleObjectException</code> unless the package is opened, either on the command line (<code>--add-opens java.base/java.lang=ALL-UNNAMED</code>) or, for your own modules, with an <code>opens</code> directive in <code>module-info.java</code>. Code on the class path can still reflect freely into other class-path code, which is why most applications and frameworks keep working; the errors appear when old libraries reach into JDK internals.`,
      },
    ],
    examples: [
      {
        caption: 'A miniature test runner: find annotated methods, call them, unwrap failures',
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

@Retention(RetentionPolicy.RUNTIME)   // keep the annotation in the class file AND visible at runtime
@Target(ElementType.METHOD)
@interface Check {
    String value() default "";
}

class PriceRules {
    @Check("discount is capped at 50%")
    void discountIsCapped() {
        double price = 100 - 100 * Math.min(0.75, 0.50);
        if (price != 50.0) throw new AssertionError("expected 50.0 but was " + price);
    }

    @Check("prices are never negative")
    void neverNegative() {
        double price = 10 - 25;
        if (price < 0) throw new AssertionError("price went negative: " + price);
    }

    void helper() { }   // not annotated, so the runner ignores it
}

public class MiniTestRunner {
    public static void main(String[] args) throws Exception {
        Class<?> type = PriceRules.class;
        Object instance = type.getDeclaredConstructor().newInstance();

        Method[] methods = type.getDeclaredMethods();
        Arrays.sort(methods, Comparator.comparing(Method::getName)); // declaration order is not guaranteed

        for (Method method : methods) {
            Check check = method.getAnnotation(Check.class);
            if (check == null) continue;
            method.setAccessible(true);
            try {
                method.invoke(instance);
                System.out.println("PASS  " + check.value());
            } catch (InvocationTargetException e) {
                // the method itself threw: the real exception is the cause
                System.out.println("FAIL  " + check.value() + " -> " + e.getCause().getMessage());
            }
        }
    }
}`,
        output: `PASS  discount is capped at 50%
FAIL  prices are never negative -> price went negative: -15.0`,
      },
      {
        caption: 'A MethodHandle call, and JDK 17 refusing access to a JDK internal',
        code: `import java.lang.invoke.MethodHandle;
import java.lang.invoke.MethodHandles;
import java.lang.invoke.MethodType;

public class HandleDemo {
    public static void main(String[] args) throws Throwable {
        MethodHandle toUpper = MethodHandles.lookup()
            .findVirtual(String.class, "toUpperCase", MethodType.methodType(String.class));
        String result = (String) toUpper.invokeExact("webnest");
        System.out.println(result);

        // JDK 17 strong encapsulation: JDK internals are closed to reflection by default
        java.lang.reflect.Field value = String.class.getDeclaredField("value");
        try {
            value.setAccessible(true);
        } catch (RuntimeException e) {
            System.out.println(e.getClass().getSimpleName() + ": " + e.getMessage().replaceAll(" @[0-9a-f]+$", ""));
        }
    }
}`,
        output: `WEBNEST
InaccessibleObjectException: Unable to make field private final byte[] java.lang.String.value accessible: module java.base does not "opens java.lang" to unnamed module`,
        note: 'Run with --add-opens java.base/java.lang=ALL-UNNAMED and the second line disappears.',
      },
    ],
    commonMistakes: [
      'Declaring a custom annotation without @Retention(RetentionPolicy.RUNTIME), so getAnnotation returns null and the framework silently finds nothing.',
      'Catching InvocationTargetException and reporting it directly instead of its getCause(), which hides the real error.',
      'Relying on getDeclaredMethods() returning methods in source order; the order is unspecified.',
      'Looking up the same Method or Field by name on every call in a hot path instead of caching it (or a MethodHandle) once.',
      'Treating InaccessibleObjectException on JDK 17 as a bug to suppress, when the fix is an explicit opens/--add-opens or a library version that no longer reaches into JDK internals.',
    ],
    keyPoints: [
      'Frameworks discover your code by reading annotations at runtime; only RUNTIME-retention annotations are visible.',
      'Method.invoke wraps whatever the target throws in InvocationTargetException; unwrap getCause() to see the real failure.',
      'MethodHandles check access once and can be inlined by the JIT, making them the better tool for repeated calls.',
      'On JDK 17 JDK internals are strongly encapsulated; access needs --add-opens or an opens directive.',
    ],
    seeAlso: [{ lessonId: 'lesson_java_core_java_reflection_api_and_the_javap_tool', label: 'Java Core: Reflection API basics and the javap tool' }],
  },

  'java-annotations': {
    title: 'Java Annotations',
    intro: `An annotation is metadata attached to code — a class, method, field, or parameter — that does not change the program's logic directly but can be read by the compiler, by tools, or by other code at runtime through reflection. Annotations look like <code>@Something</code> placed above a declaration, and Java ships several built-in ones while also letting you define your own.

Annotations are central to how modern Java frameworks work: Spring uses them to wire dependencies and map HTTP routes, JUnit uses them to mark test methods, and JPA/Hibernate uses them to map classes to database tables. Even without a framework, the built-in annotations improve everyday code safety and clarity.`,
    sections: [
      {
        heading: 'Built-in Annotations',
        body: `The most commonly used compiler-recognized annotations ship with the language itself.`,
        list: [
          '<code>@Override</code> — tells the compiler this method must override a superclass/interface method; catches typos in method signatures at compile time.',
          '<code>@Deprecated</code> — marks a method or class as discouraged for future use, producing a compiler warning at call sites.',
          '<code>@SuppressWarnings("...")</code> — tells the compiler to suppress a specific category of warning (e.g. "unchecked") for the annotated element.',
          '<code>@FunctionalInterface</code> — documents that an interface is intended to have exactly one abstract method, and causes a compile error if that constraint is violated.',
        ],
      },
      {
        heading: 'Meta-Annotations: Retention and Target',
        body: `Meta-annotations are annotations that apply to other annotations, controlling how they behave. <code>@Retention</code> decides how long an annotation is kept: <code>SOURCE</code> (discarded by the compiler, useful for tools like Lombok), <code>CLASS</code> (kept in the .class file but not visible at runtime — the default), or <code>RUNTIME</code> (kept and readable via reflection while the program runs). <code>@Target</code> restricts which kinds of declarations the annotation may be placed on, such as <code>ElementType.METHOD</code>, <code>TYPE</code>, or <code>FIELD</code>. An annotation meant to be read reflectively at runtime, as frameworks do, must be declared with <code>@Retention(RetentionPolicy.RUNTIME)</code>.`,
      },
      {
        heading: 'Defining a Custom Annotation',
        body: `You declare a custom annotation with <code>@interface</code>, optionally giving it elements (which look like methods with no body, and can have default values). Combined with reflection, a custom annotation lets you mark code with metadata and then write generic code that discovers and acts on those marks — exactly how test runners find <code>@Test</code> methods without you ever registering them manually.`,
      },
    ],
    examples: [
      {
        caption: 'Built-in annotations in everyday use',
        code: `public class AnnotationBasicsDemo {

    @FunctionalInterface
    interface Greeter {
        String greet(String name);
    }

    static class Base {
        void show() {
            System.out.println("Base.show()");
        }
    }

    static class Derived extends Base {
        @Override
        void show() {
            System.out.println("Derived.show()");
        }

        @Deprecated
        void oldMethod() {
            System.out.println("This method should no longer be used.");
        }
    }

    @SuppressWarnings("unchecked")
    static void rawTypeExample() {
        java.util.List list = new java.util.ArrayList();
        list.add("no compiler warning shown here");
        System.out.println(list.get(0));
    }

    public static void main(String[] args) {
        Base obj = new Derived();
        obj.show();

        Greeter greeter = name -> "Hello, " + name + "!";
        System.out.println(greeter.greet("Webnest"));

        rawTypeExample();
    }
}`,
        output: `Derived.show()
Hello, Webnest!
no compiler warning shown here`,
      },
      {
        caption: 'A custom runtime annotation discovered through reflection',
        code: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Testable {
    String author() default "unknown";
}

class Calculator {
    @Testable(author = "Priya")
    public int add(int a, int b) {
        return a + b;
    }

    public int subtract(int a, int b) {
        return a - b;
    }
}

public class CustomAnnotationDemo {
    public static void main(String[] args) {
        for (Method method : Calculator.class.getDeclaredMethods()) {
            if (method.isAnnotationPresent(Testable.class)) {
                Testable info = method.getAnnotation(Testable.class);
                System.out.println(method.getName() + " is testable, written by " + info.author());
            }
        }
    }
}`,
        output: 'add is testable, written by Priya',
      },
    ],
    commonMistakes: [
      'Defining a custom annotation without @Retention(RetentionPolicy.RUNTIME) and then being confused when reflection cannot find it at runtime.',
      'Forgetting @Override on an intended override, so a typo in the method signature silently creates a brand-new overload instead of failing to compile.',
      'Overusing @SuppressWarnings on large blocks of code instead of the smallest possible scope, hiding warnings that mattered.',
      'Assuming annotations execute code by themselves — an annotation is inert metadata until something (the compiler or reflective code) actually reads and acts on it.',
    ],
    keyPoints: [
      '@Override, @Deprecated, @SuppressWarnings, and @FunctionalInterface are the most common built-in annotations.',
      '@Retention controls how long an annotation survives (SOURCE, CLASS, RUNTIME); @Target restricts where it can be applied.',
      'Custom annotations are declared with @interface and become useful once reflective code discovers and acts on them.',
      'An annotation by itself does nothing — its value comes entirely from the compiler checks or reflective code that reads it.',
    ],
  },

  'enums-in-java': {
    title: 'Enums in Java',
    intro: `An enum (short for enumeration) is a special Java type that represents a fixed set of named constants — think days of the week, directions, or order statuses. Unlike a plain set of <code>int</code> or <code>String</code> constants, an enum in Java is a full class: it can have its own constructor, fields, and methods, and every enum implicitly extends <code>java.lang.Enum</code>.

Because enum values are known and fixed at compile time, the compiler can catch mistakes that plain constants cannot — passing an invalid value simply cannot happen, because no such enum constant exists to pass. This makes enums one of the simplest ways to make Java code both safer and more self-documenting.`,
    sections: [
      {
        heading: 'Enums as Special Classes',
        body: `Declaring <code>enum Day { MONDAY, TUESDAY, ... }</code> creates a class with exactly those named, singleton instances — <code>Day.MONDAY</code> is not just a label, it is a real object, and it is always the same object every time it's referenced (enum constants are inherently singletons and safe to compare with <code>==</code>). Every enum automatically inherits useful methods: <code>name()</code> returns the constant's exact declared name, and <code>ordinal()</code> returns its position (starting at 0) in the declaration.`,
      },
      {
        heading: 'Adding Fields, Constructors, and Methods',
        body: `Enums become genuinely powerful once you attach data and behavior to each constant. You give the enum a private field and a constructor, and then supply constructor arguments after each constant's name. Each constant can also override methods individually if needed, but most commonly they share methods defined once on the enum type, using each constant's own field values.`,
      },
      {
        heading: 'values(), valueOf(), and switch',
        body: `Every enum automatically gets a static <code>values()</code> method that returns an array of all constants in declaration order — ideal for looping over every possible value. <code>valueOf(String)</code> converts a matching String back into the corresponding constant, throwing <code>IllegalArgumentException</code> if the name doesn't match exactly. Enums also work naturally in a <code>switch</code> statement or expression, where you reference the bare constant name (without the enum type prefix) in each case label.`,
        list: [
          '<code>EnumType.values()</code> — returns all constants as an array, in declaration order.',
          '<code>EnumType.valueOf("NAME")</code> — parses a String into the matching constant, or throws if none matches.',
          '<code>constant.name()</code> and <code>constant.ordinal()</code> — the declared name and zero-based position.',
        ],
      },
    ],
    examples: [
      {
        caption: 'A basic enum used with switch, values(), and valueOf()',
        code: `public class EnumBasicsDemo {

    enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }

    static boolean isWeekend(Day day) {
        switch (day) {
            case SATURDAY:
            case SUNDAY:
                return true;
            default:
                return false;
        }
    }

    public static void main(String[] args) {
        Day today = Day.SATURDAY;
        System.out.println(today + " is weekend: " + isWeekend(today));

        for (Day d : Day.values()) {
            System.out.print(d.ordinal() + ":" + d + " ");
        }
        System.out.println();

        Day parsed = Day.valueOf("FRIDAY");
        System.out.println("Parsed: " + parsed);
    }
}`,
        output: `SATURDAY is weekend: true
0:MONDAY 1:TUESDAY 2:WEDNESDAY 3:THURSDAY 4:FRIDAY 5:SATURDAY 6:SUNDAY
Parsed: FRIDAY`,
      },
      {
        caption: 'An enum with fields, a constructor, and a method per constant',
        code: `public class EnumWithFieldsDemo {

    enum Planet {
        MERCURY(3.303e+23, 2.4397e6),
        VENUS(4.869e+24, 6.0518e6),
        EARTH(5.976e+24, 6.37814e6);

        private final double mass;   // kilograms
        private final double radius; // meters

        Planet(double mass, double radius) {
            this.mass = mass;
            this.radius = radius;
        }

        double surfaceGravity() {
            final double G = 6.67300E-11;
            return G * mass / (radius * radius);
        }
    }

    public static void main(String[] args) {
        for (Planet p : Planet.values()) {
            System.out.printf("%-8s gravity: %.2f m/s^2%n", p, p.surfaceGravity());
        }
    }
}`,
        output: `MERCURY  gravity: 3.70 m/s^2
VENUS    gravity: 8.87 m/s^2
EARTH    gravity: 9.80 m/s^2`,
      },
    ],
    commonMistakes: [
      'Using plain int constants (e.g. public static final int MONDAY = 0) instead of an enum, which allows any invalid int to be passed where only a fixed set of values makes sense.',
      'Calling valueOf() with a name that doesn\'t exactly match a declared constant (including case) and not handling the resulting IllegalArgumentException.',
      'Comparing enum constants with .equals() out of habit — == is both safe and idiomatic for enums, since each constant is a single shared instance.',
      'Forgetting the semicolon after the last constant when an enum also declares fields, constructors, or methods below it.',
    ],
    keyPoints: [
      'An enum is a special class with a fixed set of singleton instances, not just a group of int or String constants.',
      'Enums can have constructors, fields, and methods, letting each constant carry its own data and behavior.',
      'values() lists all constants in order; valueOf(String) parses a name back into a constant.',
      'Enums are safer than int constants because the compiler guarantees only a valid, declared constant can ever be used.',
    ],
  },
}
