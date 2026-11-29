// Hand-written practice for the Advanced Java lessons that previously used the generated
// fallback (lessons/derivedPractice.js). JDBC exercises use the embedded H2 database
// (com.h2database:h2) so they run with: java -cp h2.jar Program.java
// Servlet, JSP and Hibernate exercises need a container or a project: runnable: false.
export const practiceAdvJavaK1 = {
  'jdbc-introduction-and-architecture': {
    exercise: {
      runnable: false,
      prompt: `Write a program that connects to an in-memory H2 database (<code>jdbc:h2:mem:shop</code>), creates a <code>products</code> table, inserts two rows and prints them with a JDBC <code>Statement</code> and <code>ResultSet</code>, closing every resource with try-with-resources. Run it with <code>java -cp h2.jar ProductsDemo.java</code>.

Expected output: <code>1 - Wireless Mouse</code> then <code>2 - USB-C Hub</code>`,
      starterCode: `import java.sql.*;

public class ProductsDemo {
    public static void main(String[] args) throws SQLException {
        // TODO: open a Connection to jdbc:h2:mem:shop
        // TODO: create the table, insert two rows, query and print them
    }
}`,
      hints: [
        'One <code>Statement</code> can run several statements in turn: <code>execute</code> for DDL, <code>executeUpdate</code> for inserts, <code>executeQuery</code> for the select.',
        'No <code>Class.forName</code> is needed: the H2 driver registers itself when the jar is on the class path.',
      ],
      solution: `import java.sql.*;

public class ProductsDemo {
    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:h2:mem:shop");
             Statement stmt = conn.createStatement()) {

            stmt.execute("CREATE TABLE products (id INT PRIMARY KEY, name VARCHAR(100))");
            stmt.executeUpdate("INSERT INTO products VALUES (1, 'Wireless Mouse'), (2, 'USB-C Hub')");

            try (ResultSet rs = stmt.executeQuery("SELECT id, name FROM products ORDER BY id")) {
                while (rs.next()) {
                    System.out.println(rs.getInt("id") + " - " + rs.getString("name"));
                }
            }
        }
    }
}`,
    },
    quiz: [
      {
        question: 'Which statement about JDBC is correct?',
        options: ['JDBC is an embedded database engine that ships with the JDK', 'JDBC works only with MySQL and MariaDB', 'Interfaces that a vendor driver implements', 'JDBC replaces SQL with Java method calls'],
        answer: 2,
        explanation: 'The driver implements them and talks to the database. Your code depends on java.sql interfaces; the driver jar supplies the implementation and the wire protocol.',
      },
      {
        question: 'Which object represents an open session with a specific database?',
        options: ['DriverManager', 'ResultSet', 'Driver', 'Connection'],
        answer: 3,
        explanation: 'A Connection creates statements and controls commit and rollback.',
      },
      {
        question: 'Why are JDBC objects opened in a try-with-resources block?',
        options: ['They are closed even when an exception occurs', 'Queries run faster inside try-with-resources', 'The compiler rejects JDBC calls outside it', 'It turns on transactions for the block'],
        answer: 0,
        explanation: 'Unclosed connections and cursors leak until the database runs out of them.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the JDBC architecture.',
        answer: `Application code calls the JDBC API: <code>DriverManager</code> or a <code>DataSource</code> provides a <code>Connection</code>, which creates <code>Statement</code> or <code>PreparedStatement</code> objects that return <code>ResultSet</code> cursors. A vendor driver implements these interfaces and translates the calls into the database's network protocol. Switching databases mostly means changing the driver jar and the URL, although SQL dialects still differ.`,
      },
      {
        question: 'How do JPA and Spring relate to JDBC?',
        answer: `They are built on it. Hibernate generates SQL and executes it through JDBC connections; Spring's JdbcTemplate and JdbcClient remove JDBC's boilerplate but still use Connection and PreparedStatement underneath; connection pools such as HikariCP hand out JDBC connections. Knowing JDBC explains their transaction, connection and exception behaviour.`,
      },
    ],
  },

  'jdbc-drivers': {
    exercise: {
      runnable: false,
      prompt: `A colleague's program fails with <code>java.sql.SQLException: No suitable driver found for jdbc:postgresql://localhost:5432/shop</code>. Write the checklist you would follow to fix it, and the Maven dependency for the PostgreSQL Type 4 driver.

Expected result: the two common causes are named, and the fix does not use <code>Class.forName</code>.`,
      starterCode: `<!-- TODO: PostgreSQL JDBC driver dependency -->

Checklist:
1. TODO
2. TODO
3. TODO`,
      hints: [
        '"No suitable driver" means no registered driver accepts the URL: either the driver jar is missing or the URL prefix is wrong.',
        'The PostgreSQL driver is <code>org.postgresql:postgresql</code>.',
      ],
      solution: `<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.7.8</version>   <!-- or let Spring Boot manage the version -->
</dependency>

Checklist:
1. Is the driver jar on the runtime class path? (dependency present, scope not "test")
2. Is the URL spelled exactly? jdbc:postgresql://host:port/database
   (a typo such as jdbc:postgres:// or jdbc:postgresqll:// gives the same error)
3. Remove any old Class.forName(...) line: JDBC 4 drivers register themselves through
   META-INF/services/java.sql.Driver, so it is unnecessary.`,
    },
    quiz: [
      {
        question: 'Which driver type is pure Java and connects directly to the database over a socket?',
        options: ['Type 1', 'Type 4', 'Type 2', 'Type 3'],
        answer: 1,
        explanation: 'Type 4 ("thin") drivers need no native libraries or middleware, which is why every modern driver is Type 4.',
      },
      {
        question: 'Why is Class.forName("org.postgresql.Driver") unnecessary today?',
        options: ['The PostgreSQL driver is part of the JDK', 'DriverManager no longer exists in Java 17', 'JDBC 4 drivers register themselves', 'PostgreSQL connections do not need a driver'],
        answer: 2,
        explanation: 'Drivers on the class path register through the ServiceLoader mechanism. The line is harmless but is legacy copy-paste from pre-Java 6 tutorials.',
      },
      {
        question: 'What happened to the Type 1 JDBC-ODBC bridge?',
        options: ['It became the Type 4 driver', 'It is still the default on Windows systems', 'It moved into the Spring Framework', 'It was removed from the JDK in Java 8'],
        answer: 3,
        explanation: 'Code that relies on it cannot run on any current JDK.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe the four JDBC driver types.',
        answer: `Type 1 translated JDBC to ODBC (the bridge, removed in Java 8). Type 2 calls a native client library of the database. Type 3 talks to a middleware server that forwards to the database. Type 4 is pure Java and speaks the database's own network protocol directly. Type 4 is the modern standard because it needs nothing but the jar.`,
      },
      {
        question: 'How does DriverManager pick a driver for a URL?',
        answer: `Every registered driver is asked whether it accepts the URL; the first that does opens the connection. Drivers register themselves when their jar is on the class path, through a <code>META-INF/services/java.sql.Driver</code> entry read by ServiceLoader. If none accepts the URL, getConnection throws "No suitable driver found".`,
      },
    ],
  },

  'connecting-to-a-database-with-drivermanager': {
    exercise: {
      runnable: false,
      prompt: `Write <code>ConnectCheck</code> that reads the JDBC URL, user and password from environment variables <code>DB_URL</code>, <code>DB_USER</code> and <code>DB_PASSWORD</code> (defaulting the URL to <code>jdbc:h2:mem:check</code> and the user to <code>sa</code>), opens a connection, prints the database product name and version, and on failure prints the SQLState instead of the stack trace.

Expected output with the defaults: <code>Connected to H2</code> followed by the version, for example <code>2.4.240 (2025-09-22)</code>`,
      starterCode: `import java.sql.*;

public class ConnectCheck {
    public static void main(String[] args) {
        // TODO: read the three environment variables with defaults
        // TODO: connect, print getDatabaseProductName() and getDatabaseProductVersion()
        // TODO: catch SQLException and print its SQLState and message
    }
}`,
      hints: [
        '<code>System.getenv().getOrDefault("DB_URL", "jdbc:h2:mem:check")</code> gives a default.',
        'The product name and version come from <code>conn.getMetaData()</code>.',
      ],
      solution: `import java.sql.*;

public class ConnectCheck {
    public static void main(String[] args) {
        String url = System.getenv().getOrDefault("DB_URL", "jdbc:h2:mem:check");
        String user = System.getenv().getOrDefault("DB_USER", "sa");
        String password = System.getenv().getOrDefault("DB_PASSWORD", "");

        try (Connection conn = DriverManager.getConnection(url, user, password)) {
            DatabaseMetaData meta = conn.getMetaData();
            System.out.println("Connected to " + meta.getDatabaseProductName());
            System.out.println(meta.getDatabaseProductVersion());
        } catch (SQLException e) {
            // 08xxx = cannot connect, 28xxx = invalid login
            System.out.println("Failed, SQLState " + e.getSQLState() + ": " + e.getMessage());
        }
    }
}`,
    },
    quiz: [
      {
        question: 'Which SQLState class indicates a failed login?',
        options: ['28', '08', '23', '42'],
        answer: 0,
        explanation: '08 is a connection problem, 23 a constraint violation, 42 a syntax or access error.',
      },
      {
        question: 'Why should credentials not be hard-coded in the source?',
        options: ['Hard-coded credentials slow down every connection', 'They end up in Git and in every build', 'JDBC rejects credentials passed as literals', 'They are only allowed in properties files'],
        answer: 1,
        explanation: 'They also cannot be changed per environment. Read them from environment variables, configuration or a secrets manager.',
      },
      {
        question: 'Why is calling DriverManager.getConnection() once per query in a busy service a problem?',
        options: ['DriverManager forbids more than one call per thread', 'It returns the same connection every time', 'Each call opens a new physical connection', 'It disables transactions for that query'],
        answer: 2,
        explanation: 'That is slow and can exhaust the database\'s connection limit. Connection pools reuse open connections for this reason.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you diagnose a connection failure in JDBC?',
        answer: `Read the exception's SQLState rather than its message text, which differs between drivers. "No suitable driver" means a missing jar or wrong URL; 08xxx means the network connection failed (host, port, firewall, database down); 28xxx means the user name or password was rejected. Then check the URL, the driver dependency and the credentials in that order.`,
      },
      {
        question: 'What is the structure of a JDBC URL?',
        answer: `<code>jdbc:&lt;subprotocol&gt;:&lt;subname&gt;</code>, where the subprotocol names the driver and the rest is driver specific, for example <code>jdbc:postgresql://localhost:5432/shop</code>, <code>jdbc:mysql://host:3306/shop?useSSL=true</code> or <code>jdbc:h2:mem:test</code>. A typo in the subprotocol produces "No suitable driver", not a clear syntax error.`,
      },
    ],
  },

  'statement-preparedstatement-and-callablestatement': {
    exercise: {
      runnable: false,
      prompt: `The login check below concatenates user input into SQL, so the password <code>' OR '1'='1</code> logs anyone in. Rewrite <code>login</code> with a <code>PreparedStatement</code> and show that the attack no longer works. Use H2 (<code>jdbc:h2:mem:auth</code>).

Expected output: <code>asha / secret: true</code> then <code>asha / ' OR '1'='1: false</code>`,
      starterCode: `static boolean login(Connection conn, String user, String password) throws SQLException {
    String sql = "SELECT COUNT(*) FROM users WHERE name = '" + user + "' AND password = '" + password + "'";
    try (Statement st = conn.createStatement(); ResultSet rs = st.executeQuery(sql)) {
        rs.next();
        return rs.getInt(1) > 0;
    }
}`,
      hints: [
        'Use <code>?</code> placeholders and bind the values with <code>setString(1, ...)</code> and <code>setString(2, ...)</code>; indexes start at 1.',
        'With parameters the input is always treated as a value, never as SQL text.',
      ],
      solution: `import java.sql.*;

public class LoginDemo {
    static boolean login(Connection conn, String user, String password) throws SQLException {
        String sql = "SELECT COUNT(*) FROM users WHERE name = ? AND password = ?";
        try (PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, user);
            ps.setString(2, password);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1) > 0;
            }
        }
    }

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:h2:mem:auth");
             Statement st = conn.createStatement()) {
            st.execute("CREATE TABLE users (name VARCHAR(50), password VARCHAR(50))");
            st.execute("INSERT INTO users VALUES ('asha', 'secret')");   // demo only: store hashes in real code

            System.out.println("asha / secret: " + login(conn, "asha", "secret"));
            String attack = "' OR '1'='1";
            System.out.println("asha / " + attack + ": " + login(conn, "asha", attack));
        }
    }
}`,
    },
    quiz: [
      {
        question: 'What is the first parameter index of a PreparedStatement?',
        options: ['0', '-1', 'It depends on the driver', '1'],
        answer: 3,
        explanation: 'JDBC parameter and column indexes are 1-based.',
      },
      {
        question: 'Can a ? placeholder stand for a table name, as in SELECT * FROM ?',
        options: ['No; placeholders only take values', 'Yes, any part of the SQL can be a placeholder', 'Only in MySQL, which allows table placeholders', 'Only with CallableStatement and stored procedures'],
        answer: 0,
        explanation: 'Check table and column names against an allow-list instead. Identifiers and keywords such as ASC/DESC are part of the SQL text, not values.',
      },
      {
        question: 'What does executeUpdate() return?',
        options: ['A ResultSet with the changed rows', 'The number of rows affected', 'true or false, depending on success', 'The generated key of the inserted row'],
        answer: 1,
        explanation: 'Check it: an UPDATE that matched no rows returns 0.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does PreparedStatement prevent SQL injection?',
        answer: `The SQL text with its placeholders is sent separately from the parameter values, and the values are bound as data of a given type. Whatever the user types, quotes and SQL keywords included, can only ever be a value in the comparison; it can never change the structure of the statement. String concatenation, in contrast, lets input become part of the SQL itself.`,
      },
      {
        question: 'When would you use CallableStatement?',
        answer: `To call a stored procedure or function in the database, using the <code>{call name(?, ?)}</code> escape syntax. It extends PreparedStatement with OUT and INOUT parameters, which must be registered with <code>registerOutParameter</code> before execution and read afterwards with the getters.`,
      },
    ],
  },

  'working-with-resultset': {
    exercise: {
      runnable: false,
      prompt: `A <code>products</code> table has a nullable <code>discount</code> integer column. Print each product with its discount, writing <code>none</code> when the column is NULL instead of <code>0</code>. Use H2 (<code>jdbc:h2:mem:rs</code>) and read prices with <code>getBigDecimal</code>.

Expected output: <code>Pen 10.50 discount 5</code> then <code>Book 250.00 discount none</code>`,
      starterCode: `// table: products(name VARCHAR, price DECIMAL(10,2), discount INT NULL)
// rows: ('Pen', 10.50, 5) and ('Book', 250.00, NULL)

// TODO: query the rows and print "name price discount X" or "... discount none"`,
      hints: [
        '<code>rs.getInt("discount")</code> returns 0 for NULL; call <code>rs.wasNull()</code> right after it, or use <code>rs.getObject("discount", Integer.class)</code>.',
        'Never read money with <code>getDouble</code>; <code>getBigDecimal</code> keeps the exact decimal value.',
      ],
      solution: `import java.sql.*;

public class DiscountDemo {
    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:h2:mem:rs");
             Statement st = conn.createStatement()) {
            st.execute("CREATE TABLE products (name VARCHAR(50), price DECIMAL(10,2), discount INT)");
            st.execute("INSERT INTO products VALUES ('Pen', 10.50, 5), ('Book', 250.00, NULL)");

            try (ResultSet rs = st.executeQuery("SELECT name, price, discount FROM products ORDER BY price")) {
                while (rs.next()) {
                    Integer discount = rs.getObject("discount", Integer.class);   // null stays null
                    System.out.println(rs.getString("name") + " " + rs.getBigDecimal("price")
                            + " discount " + (discount == null ? "none" : discount));
                }
            }
        }
    }
}`,
    },
    quiz: [
      {
        question: 'Where is a ResultSet cursor positioned right after executeQuery()?',
        options: ['On the first row', 'On the last row', 'Before the first row', 'It depends on the query'],
        answer: 2,
        explanation: 'Call next() before reading; it returns false when there are no more rows.',
      },
      {
        question: 'A column is NULL and you call getInt() on it. What do you get?',
        options: ['null', 'An exception', '-1', '0'],
        answer: 3,
        explanation: 'Primitive getters cannot return null; check wasNull() or use getObject(column, Integer.class).',
      },
      {
        question: 'A method returns a ResultSet created inside try-with-resources that closes its Statement. What happens when the caller reads it?',
        options: ['It fails: the ResultSet was closed', 'It works normally', 'It returns rows cached by the driver', 'It reopens the connection to read the rows'],
        answer: 0,
        explanation: 'Closing the Statement closes its ResultSet. Copy rows into objects before the resources are closed.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you read a nullable numeric column correctly?',
        answer: `Either call the primitive getter and then <code>wasNull()</code> immediately afterwards, or use <code>getObject(column, Integer.class)</code> (or the matching wrapper type), which returns null for SQL NULL. Treating the 0 from <code>getInt</code> as a real value silently turns missing data into zero.`,
      },
      {
        question: 'What is ResultSetMetaData used for?',
        answer: `It describes the result's columns: count, names, labels, SQL types and nullability. Generic code, such as an export to CSV, a reporting tool or a framework's row mapper, uses it to process any query without hard-coding the columns.`,
      },
    ],
  },

  'transactions-in-jdbc': {
    exercise: {
      runnable: false,
      prompt: `Transfer 300 from account 1 to account 2 as one transaction. Account 1 has a <code>CHECK (balance &gt;= 0)</code> constraint and only 200, so the debit must fail and nothing may change. Use H2 (<code>jdbc:h2:mem:bank</code>), BigDecimal amounts and the commit/rollback pattern.

Expected output: <code>transfer failed, rolled back</code> then <code>balances: 200.00 / 50.00</code>`,
      starterCode: `// accounts(id INT PRIMARY KEY, balance DECIMAL(10,2) CHECK (balance >= 0))
// rows: (1, 200.00), (2, 50.00)

static void transfer(Connection conn, int from, int to, BigDecimal amount) throws SQLException {
    // TODO: auto-commit off, two updates, commit; on SQLException roll back and rethrow
}`,
      hints: [
        'Call <code>conn.setAutoCommit(false)</code> first; then <code>commit()</code> after both updates and <code>rollback()</code> in the catch block.',
        'Restore <code>setAutoCommit(true)</code> in a finally block, especially when connections come from a pool.',
      ],
      solution: `import java.math.BigDecimal;
import java.sql.*;

public class TransferDemo {
    static void transfer(Connection conn, int from, int to, BigDecimal amount) throws SQLException {
        conn.setAutoCommit(false);
        try (PreparedStatement debit = conn.prepareStatement("UPDATE accounts SET balance = balance - ? WHERE id = ?");
             PreparedStatement credit = conn.prepareStatement("UPDATE accounts SET balance = balance + ? WHERE id = ?")) {
            debit.setBigDecimal(1, amount);  debit.setInt(2, from);  debit.executeUpdate();
            credit.setBigDecimal(1, amount); credit.setInt(2, to);   credit.executeUpdate();
            conn.commit();
        } catch (SQLException e) {
            conn.rollback();
            throw e;
        } finally {
            conn.setAutoCommit(true);
        }
    }

    public static void main(String[] args) throws SQLException {
        try (Connection conn = DriverManager.getConnection("jdbc:h2:mem:bank");
             Statement st = conn.createStatement()) {
            st.execute("CREATE TABLE accounts (id INT PRIMARY KEY, balance DECIMAL(10,2) CHECK (balance >= 0))");
            st.execute("INSERT INTO accounts VALUES (1, 200.00), (2, 50.00)");
            try {
                transfer(conn, 1, 2, new BigDecimal("300.00"));
            } catch (SQLException e) {
                System.out.println("transfer failed, rolled back");
            }
            try (ResultSet rs = st.executeQuery("SELECT balance FROM accounts ORDER BY id")) {
                rs.next(); BigDecimal a = rs.getBigDecimal(1);
                rs.next(); BigDecimal b = rs.getBigDecimal(1);
                System.out.println("balances: " + a + " / " + b);
            }
        }
    }
}`,
    },
    quiz: [
      {
        question: 'What is the default commit behaviour of a new JDBC connection?',
        options: ['Manual commit until commit() is called', 'Auto-commit', 'Commit when the connection is closed', 'No transactions at all'],
        answer: 1,
        explanation: 'Every statement is its own transaction. Grouping statements requires setAutoCommit(false).',
      },
      {
        question: 'An UPDATE matches no rows. Does JDBC throw an exception?',
        options: ['Yes, an SQLException is always thrown', 'Only in MySQL, which reports zero matches', 'No; executeUpdate() returns 0', 'Only when auto-commit is switched off'],
        answer: 2,
        explanation: 'The code must check the count itself. Logical failures must be detected and turned into a rollback by your code.',
      },
      {
        question: 'After rollback(savepoint), what is the state of the transaction?',
        options: ['Committed up to the savepoint', 'Closed, together with the connection', 'Rolled back entirely, including earlier work', 'Still open'],
        answer: 3,
        explanation: 'A savepoint undoes only the work after it.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Write the standard JDBC transaction pattern and explain each part.',
        answer: `Turn auto-commit off, run the statements, and call <code>commit()</code> at the end of the try block. In the catch block call <code>rollback()</code> so a failure undoes every statement, then rethrow or report. In finally restore auto-commit, because a pooled connection keeps its settings for the next user. Use try-with-resources for the statements.`,
      },
      {
        question: 'What are transaction isolation levels?',
        answer: `They define which effects of other concurrent transactions a transaction can see: READ_UNCOMMITTED allows dirty reads, READ_COMMITTED (the default in PostgreSQL, Oracle and SQL Server) prevents them, REPEATABLE_READ (MySQL InnoDB's default) also prevents non-repeatable reads, and SERIALIZABLE behaves as if transactions ran one after another. Higher levels are safer and usually slower.`,
      },
    ],
  },

  'connection-pooling-concepts': {
    exercise: {
      runnable: false,
      prompt: `Configure a HikariCP pool for an H2 database (<code>jdbc:h2:mem:pool</code>) with at most 5 connections and a 2-second connection timeout. Borrow a connection, run <code>SELECT 1</code>, return it, and print the pool's total and idle connection counts.

Expected output: <code>result 1</code>, then a line such as <code>total=1 idle=1</code> (idle grows as connections come back).`,
      starterCode: `// dependency: com.zaxxer:HikariCP

// TODO: HikariConfig with URL, maximumPoolSize 5, connectionTimeout 2000
// TODO: borrow a connection with try-with-resources, run SELECT 1, print the result
// TODO: print getHikariPoolMXBean() totals, then close the data source`,
      hints: [
        '<code>connection.close()</code> on a pooled connection returns it to the pool instead of closing the socket.',
        'Statistics come from <code>dataSource.getHikariPoolMXBean()</code>: <code>getTotalConnections()</code> and <code>getIdleConnections()</code>.',
      ],
      solution: `import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import java.sql.*;

public class PoolDemo {
    public static void main(String[] args) throws SQLException {
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl("jdbc:h2:mem:pool");
        config.setMaximumPoolSize(5);
        config.setConnectionTimeout(2000);   // ms to wait for a free connection

        try (HikariDataSource ds = new HikariDataSource(config)) {
            try (Connection conn = ds.getConnection();            // borrow
                 Statement st = conn.createStatement();
                 ResultSet rs = st.executeQuery("SELECT 1")) {
                rs.next();
                System.out.println("result " + rs.getInt(1));
            }                                                     // close() = give back to the pool
            var pool = ds.getHikariPoolMXBean();
            System.out.println("total=" + pool.getTotalConnections() + " idle=" + pool.getIdleConnections());
        }
    }
}`,
    },
    quiz: [
      {
        question: 'What does close() do on a connection obtained from a pool?',
        options: ['Returns it to the pool', 'Closes the network socket to the database', 'Nothing at all', 'Shuts the whole pool down'],
        answer: 0,
        explanation: 'Forgetting close() leaks the connection until the pool is exhausted.',
      },
      {
        question: 'What happens when all pooled connections are in use and another request asks for one?',
        options: ['A new connection is opened beyond the maximum', 'It waits, then fails after the timeout', 'It shares a connection with another thread', 'The pool restarts and drops idle connections'],
        answer: 1,
        explanation: 'Timeouts under load usually mean leaked connections or a pool smaller than real concurrency needs.',
      },
      {
        question: 'Why is a very large maximum pool size not automatically better?',
        options: ['Pools have a hard limit of 10 connections', 'Large pools use less memory per connection', 'Extra connections overload the database', 'A large pool disables transactions'],
        answer: 2,
        explanation: 'Beyond the database\'s capacity, more connections only add contention. A small pool sized to the database often gives the best throughput.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why use a connection pool?',
        answer: `Opening a database connection means a network handshake, authentication and session setup, which takes many milliseconds. A pool opens a limited number of connections once and lends them to requests, so each request skips that cost, and the pool's maximum size protects the database from more concurrent sessions than it can handle.`,
      },
      {
        question: 'Which HikariCP settings matter most?',
        answer: `<code>maximumPoolSize</code> (upper bound of open connections), <code>minimumIdle</code>, <code>connectionTimeout</code> (how long a caller waits for a free connection), <code>idleTimeout</code> and <code>maxLifetime</code> (retire connections before the database or a firewall drops them). Spring Boot uses HikariCP by default and exposes these as <code>spring.datasource.hikari.*</code>.`,
      },
    ],
  },

  'servlet-introduction-and-lifecycle': {
    exercise: {
      runnable: false,
      prompt: `Write a servlet mapped to <code>/visits</code> that counts how many times it has been called across all users and returns <code>Visit number N</code>. It will be called by many threads at once, so the counter must not lose updates. Log a line in <code>init()</code> and <code>destroy()</code>.

Expected result: <code>init</code> is logged once, each request returns an increasing number, and concurrent requests never return the same number.`,
      starterCode: `@WebServlet("/visits")
public class VisitServlet extends HttpServlet {
    private int visits;   // TODO: safe under concurrent requests

    // TODO: init(), doGet(), destroy()
}`,
      hints: [
        'One servlet instance serves all requests on different threads; <code>visits++</code> on an int is not atomic.',
        'Use an <code>AtomicInteger</code> and <code>incrementAndGet()</code>.',
      ],
      solution: `import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.concurrent.atomic.AtomicInteger;

@WebServlet("/visits")
public class VisitServlet extends HttpServlet {
    private final AtomicInteger visits = new AtomicInteger();

    @Override
    public void init() {
        log("VisitServlet initialised");          // once, before the first request
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        resp.setContentType("text/plain;charset=UTF-8");
        resp.getWriter().println("Visit number " + visits.incrementAndGet());
    }

    @Override
    public void destroy() {
        log("VisitServlet destroyed after " + visits.get() + " visits");   // once, at shutdown
    }
}`,
    },
    quiz: [
      {
        question: 'How many times is init() called for a servlet?',
        options: ['Once per request', 'Once per user session', 'Never; the constructor is used instead', 'Once, after the instance is created'],
        answer: 3,
        explanation: 'service()/doGet() run per request; destroy() runs once at shutdown.',
      },
      {
        question: 'Why is a mutable instance field in a servlet risky?',
        options: ['One instance serves concurrent requests', 'Servlets are not allowed to have fields', 'Fields are reset on every request', 'The container serializes the fields'],
        answer: 0,
        explanation: 'The field is therefore shared between threads. Keep request data in local variables, and make shared state thread-safe.',
      },
      {
        question: 'When extending HttpServlet, which methods should you normally override?',
        options: ['service(), which dispatches every request', 'doGet(), doPost() and the other doXxx', 'main(), which the container calls', 'finalize(), for cleanup'],
        answer: 1,
        explanation: 'HttpServlet.service() already dispatches to them by HTTP method.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Describe the servlet lifecycle.',
        answer: `The container loads the class and creates one instance, at startup if <code>loadOnStartup</code> is set or on the first request otherwise. It calls <code>init()</code> once, then <code>service()</code> for each request, which dispatches to <code>doGet</code>, <code>doPost</code> and the others, on many threads concurrently. When the application stops, it calls <code>destroy()</code> once.`,
      },
      {
        question: 'How do you make a servlet thread-safe?',
        answer: `Avoid mutable instance fields: keep per-request data in local variables and request attributes. Shared state that is really needed uses thread-safe types (AtomicInteger, ConcurrentHashMap) or synchronization. The old SingleThreadModel interface was deprecated and removed and is not the answer.`,
      },
    ],
  },

  'servlet-configuration-web-xml-vs-annotations': {
    exercise: {
      runnable: false,
      prompt: `A servlet is declared in <code>web.xml</code> with the URL <code>/report</code> and an init parameter <code>format</code> = <code>csv</code>. Write the equivalent annotation-based declaration and the code that reads the parameter in <code>init()</code>.

Expected result: the servlet answers on <code>/report</code> and logs <code>report format: csv</code> at startup, with no web.xml entry.`,
      starterCode: `<!-- web.xml today -->
<servlet>
    <servlet-name>report</servlet-name>
    <servlet-class>com.webnest.ReportServlet</servlet-class>
    <init-param><param-name>format</param-name><param-value>csv</param-value></init-param>
</servlet>
<servlet-mapping>
    <servlet-name>report</servlet-name>
    <url-pattern>/report</url-pattern>
</servlet-mapping>

// TODO: the same with @WebServlet`,
      hints: [
        '<code>@WebServlet</code> has <code>name</code>, <code>urlPatterns</code> and <code>initParams</code> attributes; init params use <code>@WebInitParam</code>.',
        'Read the value with <code>getInitParameter("format")</code> in <code>init()</code>.',
      ],
      solution: `import jakarta.servlet.annotation.WebInitParam;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;

@WebServlet(name = "report", urlPatterns = "/report",
            initParams = @WebInitParam(name = "format", value = "csv"))
public class ReportServlet extends HttpServlet {
    private String format;

    @Override
    public void init() {
        format = getInitParameter("format");
        log("report format: " + format);
    }
}

// Remove the web.xml entries: a web.xml declaration for the same servlet would override the annotation.`,
    },
    quiz: [
      {
        question: 'Since which Servlet version can servlets be declared with @WebServlet?',
        options: ['2.5', '4.0', '3.0', '6.0'],
        answer: 2,
        explanation: 'Tomcat 7 was the first Tomcat to support it.',
      },
      {
        question: 'A servlet has @WebServlet and is also declared in web.xml with the same name. Which wins?',
        options: ['The annotation', 'Both are merged equally', 'Deployment fails always', 'web.xml'],
        answer: 3,
        explanation: 'Deployment-descriptor entries override annotation metadata for the same servlet.',
      },
      {
        question: 'Two servlets are mapped to the same URL pattern. What happens?',
        options: ['Deployment fails', 'The one declared first wins', 'Requests alternate between the two', 'Both servlets run for each request'],
        answer: 0,
        explanation: 'Mappings must be unique. The container reports the conflicting mapping at startup.',
      },
    ],
    interviewQuestions: [
      {
        question: 'web.xml or annotations: when would you use each?',
        answer: `Annotations keep the URL and parameters next to the class and suit most application code. web.xml centralises configuration, lets you change mappings without recompiling, controls filter order explicitly and can override annotations in a specific deployment. Many applications use annotations and keep web.xml for global settings such as error pages and session timeout.`,
      },
      {
        question: 'How does a servlet read configuration values?',
        answer: `Servlet-specific init parameters come from <code>getInitParameter(name)</code> (via ServletConfig), declared in <code>@WebServlet(initParams = ...)</code> or <code>&lt;init-param&gt;</code>. Application-wide values come from <code>getServletContext().getInitParameter(name)</code>, declared as <code>&lt;context-param&gt;</code> in web.xml.`,
      },
    ],
  },

  'request-and-response-objects': {
    exercise: {
      runnable: false,
      prompt: `Write a servlet that handles <code>POST /greet</code> with a form field <code>name</code>, which may contain Hindi text. Reply with an HTML page saying <code>Namaste, &lt;name&gt;</code>, return 400 with a message when the field is missing or blank, and escape the name before writing it.

Expected result: <code>name=आशा</code> displays correctly; a missing name returns status 400.`,
      starterCode: `@WebServlet("/greet")
public class GreetServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        // TODO: encoding, read and validate the parameter, content type, write the page
    }
}`,
      hints: [
        'Call <code>req.setCharacterEncoding("UTF-8")</code> before the first <code>getParameter</code>, and set the content type before <code>getWriter()</code>.',
        '<code>getParameter</code> returns null when the field is absent; use <code>resp.sendError(400, "...")</code> for the error.',
      ],
      solution: `@WebServlet("/greet")
public class GreetServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        req.setCharacterEncoding("UTF-8");                 // before reading any parameter
        String name = req.getParameter("name");
        if (name == null || name.isBlank()) {
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST, "name is required");
            return;
        }
        String safe = name.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\\"", "&quot;");

        resp.setContentType("text/html;charset=UTF-8");    // before getWriter()
        resp.getWriter().println("<p>Namaste, " + safe + "</p>");
    }
}`,
    },
    quiz: [
      {
        question: 'A form field is not sent at all. What does getParameter("name") return?',
        options: ['An empty string', 'null', '"undefined"', 'It throws an exception'],
        answer: 1,
        explanation: 'An empty field that is sent returns "", a missing one returns null; handle both.',
      },
      {
        question: 'What happens if a servlet calls getWriter() and then getOutputStream() on the same response?',
        options: ['Both work', 'The second call is ignored', 'IllegalStateException', 'The response is reset'],
        answer: 2,
        explanation: 'A response body is either character-based or byte-based, not both.',
      },
      {
        question: 'Non-English form input arrives garbled. What is the usual fix?',
        options: ['Write the response with getOutputStream()', 'Change the form method to GET', 'Restart the server with a new locale', 'request.setCharacterEncoding("UTF-8")'],
        answer: 3,
        explanation: 'Call it before reading any parameter. The encoding must be set before the first parameter is parsed.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What information does HttpServletRequest provide?',
        answer: `Request parameters (query string and form fields), headers, cookies, the method, URI and path, the session, attributes set by filters or other servlets, the request body as a reader or stream, and connection details such as the remote address, protocol and whether the request is secure.`,
      },
      {
        question: 'Why must user input be escaped before writing it into HTML?',
        answer: `Otherwise characters such as &lt; and &gt; are interpreted by the browser, so input like <code>&lt;script&gt;</code> becomes executable code in the page: a cross-site scripting attack. Escaping turns them into entities that display as text. Template engines and JSTL's c:out escape by default; raw <code>println</code> does not.`,
      },
    ],
  },

  'session-tracking-cookies-httpsession-url-rewriting': {
    exercise: {
      runnable: false,
      prompt: `Implement login and logout for a servlet application with <code>HttpSession</code>: <code>/login</code> stores the user name in the session, <code>/account</code> shows it only if a session already exists (without creating one), and <code>/logout</code> invalidates the session.

Expected result: after logout, <code>/account</code> responds with 401 and no new session is created by checking.`,
      starterCode: `// TODO: LoginServlet  (POST /login)   -> session attribute "user"
// TODO: AccountServlet (GET /account) -> 401 if there is no session or no user
// TODO: LogoutServlet (POST /logout)  -> invalidate`,
      hints: [
        '<code>req.getSession()</code> creates a session when none exists; <code>req.getSession(false)</code> returns null instead.',
        'After a successful login call <code>req.changeSessionId()</code> to defend against session fixation.',
      ],
      solution: `@WebServlet("/login")
class LoginServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String user = req.getParameter("user");            // credentials checked here in real code
        HttpSession session = req.getSession();            // create if needed
        req.changeSessionId();                             // new id after login
        session.setAttribute("user", user);
        resp.sendRedirect(resp.encodeRedirectURL(req.getContextPath() + "/account"));
    }
}

@WebServlet("/account")
class AccountServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        HttpSession session = req.getSession(false);       // never creates one
        Object user = session == null ? null : session.getAttribute("user");
        if (user == null) {
            resp.sendError(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }
        resp.setContentType("text/plain;charset=UTF-8");
        resp.getWriter().println("Signed in as " + user);
    }
}

@WebServlet("/logout")
class LogoutServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        HttpSession session = req.getSession(false);
        if (session != null) session.invalidate();
        resp.sendRedirect(req.getContextPath() + "/");
    }
}`,
    },
    quiz: [
      {
        question: 'What does request.getSession() do when the browser has no session yet?',
        options: ['Creates a new session', 'Returns null', 'Throws an exception', 'Reads it from a cookie only'],
        answer: 0,
        explanation: 'Use getSession(false) when you only want to check.',
      },
      {
        question: 'Where is HttpSession data stored?',
        options: ['In the browser cookie, encrypted', 'On the server', 'In the URL of every link', 'In the database, by default'],
        answer: 1,
        explanation: 'The browser only holds the session id (JSESSIONID). Cookies hold client-side data, which the user can read and edit.',
      },
      {
        question: 'When is URL rewriting (encodeURL) used for session tracking?',
        options: ['Always, for every link', 'Only for HTTPS connections', 'When cookies are refused', 'Never in Java web applications'],
        answer: 2,
        explanation: 'It is a fallback for clients that do not accept cookies. The container appends ;jsessionid=... to links when cookies are unavailable.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do Java web applications keep state over stateless HTTP?',
        answer: `The container creates an HttpSession on the server and sends its id to the browser in the JSESSIONID cookie; each later request carries the cookie, so the container finds the same session. Without cookies the id can travel in the URL through URL rewriting. Small, non-sensitive client-side values can be kept in ordinary cookies.`,
      },
      {
        question: 'What should a secure logout and login do with the session?',
        answer: `Logout calls <code>session.invalidate()</code> so the old id becomes useless. Login changes the session id (<code>changeSessionId()</code>) so an attacker who planted an id before login cannot use it (session fixation). Session cookies should be HttpOnly and Secure, with a reasonable timeout.`,
      },
    ],
  },

  'servlet-filters-and-listeners': {
    exercise: {
      runnable: false,
      prompt: `Write a filter for <code>/api/*</code> that rejects requests without the header <code>X-Api-Key: demo-key</code> with status 401, and otherwise lets them through and logs how long the request took.

Expected result: requests with the right key reach the servlet and log a timing line; others get 401 and never reach the servlet.`,
      starterCode: `@WebFilter("/api/*")
public class ApiKeyFilter implements Filter {
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        // TODO: check the header, reject or continue, time the rest of the chain
    }
}`,
      hints: [
        'Cast to <code>HttpServletRequest</code> and <code>HttpServletResponse</code> to read headers and send a status.',
        'Code before <code>chain.doFilter</code> runs on the way in, code after it on the way out; call it exactly once.',
      ],
      solution: `@WebFilter("/api/*")
public class ApiKeyFilter implements Filter {
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse resp = (HttpServletResponse) response;

        if (!"demo-key".equals(req.getHeader("X-Api-Key"))) {
            resp.sendError(HttpServletResponse.SC_UNAUTHORIZED, "missing or wrong API key");
            return;                                   // chain not called: the servlet never runs
        }
        long start = System.nanoTime();
        chain.doFilter(request, response);            // the rest of the chain and the servlet
        long ms = (System.nanoTime() - start) / 1_000_000;
        req.getServletContext().log(req.getMethod() + " " + req.getRequestURI() + " took " + ms + " ms");
    }
}`,
    },
    quiz: [
      {
        question: 'A filter forgets to call chain.doFilter(). What happens?',
        options: ['The request continues to the servlet anyway', 'The container calls doFilter() automatically', 'Deployment fails with an exception', 'The request never reaches the servlet'],
        answer: 3,
        explanation: 'That is correct behaviour when rejecting a request, and a silent bug otherwise.',
      },
      {
        question: 'How often does a ServletContextListener\'s contextInitialized() run?',
        options: ['Once, when the application starts', 'On every request', 'Once per session', 'Every minute, while the application runs'],
        answer: 0,
        explanation: 'contextDestroyed() runs once at shutdown; HttpSessionListener reacts per session.',
      },
      {
        question: 'Several filters are declared only with @WebFilter. What is guaranteed about their order?',
        options: ['Alphabetical order by class name', 'Nothing: use web.xml when order matters', 'Declaration order in the source', 'Shortest URL pattern first'],
        answer: 1,
        explanation: 'The Servlet specification does not define an order for annotation-only filters.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What are filters used for?',
        answer: `Cross-cutting request processing that applies to many URLs: authentication and authorization checks, logging and timing, compression, character encoding, CORS headers, and wrapping requests or responses. A filter can inspect or change the request before the servlet runs, the response afterwards, or stop the request altogether. Spring Security is built as a chain of servlet filters.`,
      },
      {
        question: 'What kinds of listeners does the Servlet API offer?',
        answer: `Lifecycle listeners for the application (<code>ServletContextListener</code>), sessions (<code>HttpSessionListener</code>) and requests (<code>ServletRequestListener</code>), and attribute listeners that react when attributes are added, replaced or removed in each scope. They are used for initialisation and cleanup, metrics such as active sessions, and auditing.`,
      },
    ],
  },

  'requestdispatcher-forward-vs-include': {
    exercise: {
      runnable: false,
      prompt: `After a successful form POST to <code>/orders</code>, the browser must not resubmit the order when the user presses refresh. Write the end of <code>doPost</code> using the Post/Redirect/Get pattern, and explain why a forward to the confirmation JSP would be wrong here.

Expected result: the browser ends on <code>GET /orders/42</code>, and refreshing shows the order again instead of placing a new one.`,
      starterCode: `protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
    long orderId = orderService.place(req.getParameter("item"));
    // TODO: send the browser to the order page
}`,
      hints: [
        'A redirect makes the browser issue a new GET; the address bar then shows the GET URL.',
        'Request attributes do not survive a redirect; pass the id in the URL.',
      ],
      solution: `protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {
    long orderId = orderService.place(req.getParameter("item"));
    resp.sendRedirect(req.getContextPath() + "/orders/" + orderId);   // 302 -> browser GETs /orders/42
}

// A forward would render the confirmation within the same POST request, so the address bar
// would still show the POST and a refresh would repeat it, placing a second order.`,
    },
    quiz: [
      {
        question: 'Which of these changes the URL in the browser\'s address bar?',
        options: ['forward()', 'include()', 'sendRedirect()', 'None of them; the URL never changes'],
        answer: 2,
        explanation: 'forward and include happen inside the server within one request.',
      },
      {
        question: 'A servlet sets a request attribute and then calls sendRedirect(). Can the next page read the attribute?',
        options: ['Yes, attributes survive the redirect', 'Only if both pages share the session', 'Only when include() is used instead', 'No: the redirect is a new request'],
        answer: 3,
        explanation: 'Use the URL, the session or a flash attribute to carry data across a redirect.',
      },
      {
        question: 'What happens when forward() is called after the response has been committed?',
        options: ['IllegalStateException', 'It works', 'The output is merged', 'The browser is redirected'],
        answer: 0,
        explanation: 'Once headers and data have been flushed, control can no longer be handed over.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Compare forward, include and sendRedirect.',
        answer: `<code>forward</code> hands the same request and response to another resource in the same application, which produces the whole response; the URL does not change. <code>include</code> inserts another resource's output into the current response and then returns control. <code>sendRedirect</code> sends a 302 with a Location header, so the browser makes a brand-new request, possibly to another site, and the URL changes.`,
      },
      {
        question: 'What is the Post/Redirect/Get pattern?',
        answer: `After handling a form POST the server redirects to a GET URL that shows the result. Refreshing or bookmarking then repeats the harmless GET, not the POST, so the form is not submitted twice and the address bar shows a meaningful URL.`,
      },
    ],
  },

  'jsp-introduction-and-lifecycle': {
    exercise: {
      runnable: false,
      prompt: `A JSP page <code>hello.jsp</code> contains <code>&lt;p&gt;Hello, \${param.name}&lt;/p&gt;</code>. Describe, step by step, what the container does on the first request after deployment and on the second request, naming the lifecycle methods involved.

Expected result: translation and compilation happen once; <code>jspInit()</code> once; <code>_jspService()</code> on every request.`,
      starterCode: `First request after deployment:
1. TODO
2. TODO
3. TODO
4. TODO

Second request:
1. TODO`,
      hints: [
        'The container generates a servlet source file (for example <code>hello_jsp.java</code>) from the page.',
        'The page is translated again only when the .jsp file changes.',
      ],
      solution: `First request after deployment:
1. Translation: the container turns hello.jsp into a servlet class (e.g. hello_jsp.java);
   the HTML becomes out.write(...) calls and the EL expression becomes code that reads param.name.
2. Compilation: hello_jsp.java is compiled to a .class file.
3. Initialisation: one instance is created and jspInit() runs once.
4. Execution: _jspService(request, response) runs and writes the HTML.

Second request:
1. Only _jspService() runs again; no translation, compilation or jspInit()
   (unless hello.jsp was changed in the meantime).`,
    },
    quiz: [
      {
        question: 'How is a JSP page executed?',
        options: ['Interpreted line by line on each request', 'Translated into a servlet and compiled', 'Sent to the browser as Java source', 'Converted to JavaScript for the browser'],
        answer: 1,
        explanation: 'The compiled servlet then runs like any other servlet. This is why stack traces mention generated files such as index_jsp.java.',
      },
      {
        question: 'Why is the first request to a newly deployed JSP slower?',
        options: ['The database connection pool warms up', 'A session is created for the first user', 'The page is translated and compiled', 'The JVM restarts the web application'],
        answer: 2,
        explanation: 'Precompiling JSPs at build time removes this delay.',
      },
      {
        question: 'Which method runs once per request in a JSP?',
        options: ['jspInit()', 'jspDestroy()', 'main(String[])', '_jspService()'],
        answer: 3,
        explanation: 'jspInit and jspDestroy run once each, like a servlet\'s init and destroy.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the relationship between a JSP and a servlet?',
        answer: `A JSP is a convenient way to write a servlet whose main job is producing markup. The container translates it into a servlet class, compiles it and runs it; static text becomes write calls and scripting elements or EL become Java code in the service method. Anything a JSP does, a servlet can do; JSPs are simply easier for HTML-heavy views.`,
      },
      {
        question: 'Why are JSPs still found in projects, and what replaced them in new ones?',
        answer: `Many long-lived enterprise applications were built with servlets and JSP and are still maintained. New server-rendered Java applications usually choose Thymeleaf or another template engine, and many systems now render the user interface in a JavaScript frontend that calls a REST API, so the server returns JSON instead of HTML.`,
      },
    ],
  },

  'jsp-scripting-elements': {
    exercise: {
      runnable: false,
      prompt: `The page below counts visits in a declaration and prints a greeting with scriptlets. Explain why every user sees the same counter, then rewrite the greeting with Expression Language and JSTL instead of scriptlets.

Expected result: the counter problem is explained, and the greeting uses <code>\${...}</code> and <code>&lt;c:if&gt;</code> with no Java code in the page.`,
      starterCode: `<%! int visits = 0; %>
<% visits++; %>
<p>Visits: <%= visits %></p>
<% String name = request.getParameter("name");
   if (name != null) { %>
  <p>Hello, <%= name %></p>
<% } %>`,
      hints: [
        'A declaration (<code>&lt;%! %&gt;</code>) creates a field of the generated servlet, and one instance serves all requests.',
        'In EL, <code>\${param.name}</code> reads the request parameter; <code>&lt;c:out&gt;</code> escapes it.',
      ],
      solution: `<%-- The declaration creates an instance field of the generated servlet. One instance serves
     every request, so all users share (and race on) the same counter. --%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<c:if test="\${not empty param.name}">
  <p>Hello, <c:out value="\${param.name}"/></p>
</c:if>

<%-- A visit counter belongs in a servlet or service (e.g. an AtomicInteger in application scope),
     not in the page. --%>`,
    },
    quiz: [
      {
        question: 'What is wrong with <%= total; %>?',
        options: ['An expression must not end with a semicolon', 'Nothing; the code is valid', 'It must use out.println instead', 'Expressions cannot read variables'],
        answer: 0,
        explanation: 'An expression becomes out.print(total); the extra semicolon breaks the generated code.',
      },
      {
        question: 'Where does a variable declared in <%! int count; %> live?',
        options: ['In each request, as a local variable', 'As an instance field shared by all requests', 'In the user\'s session', 'In the browser, as a JavaScript variable'],
        answer: 1,
        explanation: 'A variable declared in a scriptlet <% int count; %> is local to one request instead.',
      },
      {
        question: 'What replaces scriptlets in modern JSP pages?',
        options: ['More scriptlets in included files', 'Java applets embedded in the page', 'Expression Language and JSTL tags', 'Inline SQL with the sql: tags'],
        answer: 2,
        explanation: 'Logic moves to servlets or services; the page only displays data.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the three JSP scripting elements.',
        answer: `A scriptlet <code>&lt;% ... %&gt;</code> inserts Java statements into the generated service method. An expression <code>&lt;%= ... %&gt;</code> evaluates one Java expression and writes its value. A declaration <code>&lt;%! ... %&gt;</code> adds fields or methods to the generated servlet class, so its variables are shared by all requests.`,
      },
      {
        question: 'Why are scriptlets discouraged?',
        answer: `They mix Java logic into presentation, make pages hard to read, test and maintain, encourage business logic and even database access in the view, and do not escape output by default. EL and JSTL keep the page declarative, while the controller servlet and services hold the logic.`,
      },
    ],
  },

  'jsp-implicit-objects': {
    exercise: {
      runnable: false,
      prompt: `Rewrite this scriptlet page with Expression Language so it shows the requested URI, the logged-in user stored in the session attribute <code>user</code>, and a <code>lang</code> request parameter defaulting to <code>en</code>, without any Java code.

Expected result: three lines rendered from EL implicit objects; user input is escaped.`,
      starterCode: `<p>URI: <%= request.getRequestURI() %></p>
<p>User: <%= session.getAttribute("user") %></p>
<p>Language: <%= request.getParameter("lang") == null ? "en" : request.getParameter("lang") %></p>`,
      hints: [
        'EL reaches the request through <code>pageContext.request</code>, session attributes through <code>sessionScope</code> and parameters through <code>param</code>.',
        'Use <code>&lt;c:out&gt;</code> for values that come from users; the <code>empty</code> operator tests for null or blank.',
      ],
      solution: `<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<p>URI: <c:out value="\${pageContext.request.requestURI}"/></p>
<p>User: <c:out value="\${sessionScope.user}"/></p>
<p>Language: <c:out value="\${empty param.lang ? 'en' : param.lang}"/></p>`,
    },
    quiz: [
      {
        question: 'Which implicit object is shared by every user of the application?',
        options: ['session', 'request', 'pageContext', 'application'],
        answer: 3,
        explanation: 'application is the ServletContext; session is per user, request per call.',
      },
      {
        question: 'On which pages is the exception implicit object available?',
        options: ['Only on pages with isErrorPage="true"', 'On every page', 'Only in servlets, not JSPs', 'Only when session="false"'],
        answer: 0,
        explanation: 'Elsewhere the variable does not exist and the page fails to compile.',
      },
      {
        question: 'What is special about the out implicit object compared with response.getWriter()?',
        options: ['It writes to a file on the server', 'It is buffered', 'It is faster because it is unbuffered', 'It writes only JSON'],
        answer: 1,
        explanation: 'It is a JspWriter, so headers can still change until the buffer is flushed. Once the buffer flushes, the response is committed.',
      },
    ],
    interviewQuestions: [
      {
        question: 'List the nine JSP implicit objects.',
        answer: `<code>request</code>, <code>response</code>, <code>session</code>, <code>application</code> (the ServletContext), <code>out</code> (a JspWriter), <code>config</code> (the ServletConfig), <code>pageContext</code>, <code>page</code> (the servlet instance itself) and <code>exception</code> (only on error pages).`,
      },
      {
        question: 'What are the four attribute scopes, and how does pageContext help?',
        answer: `Page (this page only), request (survives a forward), session (one user across requests) and application (all users). <code>pageContext</code> can set, get and remove attributes in any of them, and <code>findAttribute</code> searches page, request, session and application in that order, which is also how EL resolves a bare name.`,
      },
    ],
  },

  'jsp-directives-and-actions': {
    exercise: {
      runnable: false,
      prompt: `Build a page layout from parts: a static <code>header.jspf</code> that never changes, and a <code>cart-summary.jsp</code> whose content depends on the current session. Choose the right include mechanism for each and declare JSTL so the page can loop over <code>\${products}</code>.

Expected result: the header uses the include directive, the cart summary the include action, and the loop uses <code>&lt;c:forEach&gt;</code>.`,
      starterCode: `<%-- TODO: taglib directive for JSTL core --%>
<%-- TODO: include header.jspf (static) --%>
<%-- TODO: include cart-summary.jsp (dynamic, per request) --%>
<%-- TODO: loop over products and print each name --%>`,
      hints: [
        'The include directive <code>&lt;%@ include file="..." %&gt;</code> copies the file into the page at translation time.',
        'The include action <code>&lt;jsp:include page="..."/&gt;</code> runs the other page on every request and inserts its output.',
      ],
      solution: `<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ include file="/WEB-INF/fragments/header.jspf" %>     <%-- pasted in at translation time --%>

<jsp:include page="/WEB-INF/views/cart-summary.jsp"/>   <%-- executed on every request --%>

<ul>
  <c:forEach var="product" items="\${products}">
    <li><c:out value="\${product.name}"/></li>
  </c:forEach>
</ul>`,
    },
    quiz: [
      {
        question: 'When is the include directive (<%@ include file %>) processed?',
        options: ['On every request', 'When the session starts', 'Once, at translation time', 'Only in production'],
        answer: 2,
        explanation: 'Its content is copied into the including page before compilation.',
      },
      {
        question: 'JSTL tags appear as literal text in the browser. What is missing?',
        options: ['A servlet mapped to the JSP', 'A database connection for the tags', 'A jsp:include action for the library', 'The taglib directive for the prefix'],
        answer: 3,
        explanation: 'Without the taglib declaration the container does not recognise the tags.',
      },
      {
        question: 'What does <code>&lt;jsp:forward&gt;</code> do?',
        options: ['Transfers control to another resource', 'Includes another page and continues', 'Redirects the browser to a new URL', 'Copies a file at translation time'],
        answer: 0,
        explanation: 'It behaves like RequestDispatcher.forward and fails if the response is already committed.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the difference between the include directive and the include action.',
        answer: `The directive inserts the target file's source into the page at translation time, so both become one servlet and later changes to the included file may need retranslation. The action calls the target at request time and inserts its output, so it can include dynamic pages and always reflects their current state, at the cost of an extra dispatch per request.`,
      },
      {
        question: 'What do the page, include and taglib directives do?',
        answer: `<code>page</code> sets page-level options such as imports, content type, session use, buffer size and the error page. <code>include</code> copies another file in at translation time. <code>taglib</code> declares a tag library and its prefix, such as JSTL core with <code>c</code>.`,
      },
    ],
  },

  'mvc-architecture-with-servlets-and-jsp': {
    exercise: {
      runnable: false,
      prompt: `Implement a small MVC flow for <code>GET /products</code>: a <code>ProductService</code> (model) returning a list, a controller servlet that puts the list in request scope and forwards to <code>/WEB-INF/views/products.jsp</code>, and the JSP that displays it with JSTL.

Expected result: the JSP contains no Java code and cannot be requested directly by URL.`,
      starterCode: `// TODO: ProductService.list() returning List<String>
// TODO: @WebServlet("/products") controller: attribute + forward
// TODO: products.jsp under WEB-INF with <c:forEach>`,
      hints: [
        'Files under <code>WEB-INF</code> cannot be requested directly, so every request goes through the controller.',
        'Use request scope: the data is needed only for this one forwarded request.',
      ],
      solution: `class ProductService {
    List<String> list() { return List.of("Pen", "Notebook", "Bag"); }
}

@WebServlet("/products")
public class ProductController extends HttpServlet {
    private final ProductService service = new ProductService();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {
        req.setAttribute("products", service.list());                  // model -> request scope
        req.getRequestDispatcher("/WEB-INF/views/products.jsp").forward(req, resp);
    }
}

<%-- /WEB-INF/views/products.jsp --%>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<ul>
  <c:forEach var="p" items="\${products}">
    <li><c:out value="\${p}"/></li>
  </c:forEach>
</ul>`,
    },
    quiz: [
      {
        question: 'In servlet/JSP MVC, which part plays the controller?',
        options: ['The JSP, which renders the response', 'The servlet', 'The database, through stored procedures', 'web.xml, which maps the URLs'],
        answer: 1,
        explanation: 'It receives the request, calls the model and chooses the view. The model holds data and business logic; the JSP view only presents it.',
      },
      {
        question: 'Why put view JSPs under WEB-INF?',
        options: ['Pages under WEB-INF load faster', 'JSTL only works under WEB-INF', 'They cannot be requested directly', 'They only become servlets there'],
        answer: 2,
        explanation: 'All access then goes through the controller. A view reached without its controller would have no data and could skip checks.',
      },
      {
        question: 'Which scope should hold data needed only to render one forwarded request?',
        options: ['application', 'session', 'page of the controller', 'request'],
        answer: 3,
        explanation: 'Session or application scope would leak the data into later, unrelated requests.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why separate model, view and controller?',
        answer: `Each part changes for different reasons and can be developed and tested separately: business rules in the model are tested without HTTP, the controller handles request details and navigation, and the view is presentation only. It also allows several views of the same model, and it is the structure that Spring MVC later formalised.`,
      },
      {
        question: 'What was the "Model 1" architecture and why was it replaced?',
        answer: `In Model 1 the browser requested JSP pages directly and each page contained its own request handling and logic, often in scriptlets. Logic was duplicated across pages and hard to test. Model 2, the MVC approach, routes every request through a controller servlet and uses JSPs only as views.`,
      },
    ],
  },

  'hibernate-introduction-and-architecture': {
    exercise: {
      runnable: false,
      prompt: `Using Hibernate's native API with H2, persist a <code>Course</code> entity, then load it in a new session, change its title without calling any update method, and show that Hibernate writes the change on commit (dirty checking). Build the <code>SessionFactory</code> once.

Expected result: the log shows an <code>insert</code>, a <code>select</code> and an <code>update course set title=?</code>, although the code never calls <code>update</code>.`,
      starterCode: `@Entity
class Course {
    @Id @GeneratedValue Long id;
    String title;
    protected Course() {}
    Course(String title) { this.title = title; }
}

// TODO: build the SessionFactory once (H2, show_sql, hbm2ddl create)
// TODO: transaction 1: persist; transaction 2: find and change the title`,
      hints: [
        '<code>factory.inTransaction(session -&gt; ...)</code> opens a session, begins and commits a transaction.',
        'A managed entity loaded in the transaction is compared with its snapshot at flush, so plain field changes become an UPDATE.',
      ],
      solution: `SessionFactory factory = new Configuration()
        .addAnnotatedClass(Course.class)
        .setProperty("hibernate.connection.url", "jdbc:h2:mem:school")
        .setProperty("hibernate.hbm2ddl.auto", "create")
        .setProperty("hibernate.show_sql", "true")
        .buildSessionFactory();                                  // once per application

Long id = factory.fromTransaction(session -> {
    Course course = new Course("Java Basics");
    session.persist(course);                                     // insert at commit
    return course.id;
});

factory.inTransaction(session -> {
    Course course = session.find(Course.class, id);              // select
    course.title = "Java Fundamentals";                          // no update() call
});                                                              // commit: update course set title=? ...

factory.close();`,
    },
    quiz: [
      {
        question: 'How often should a SessionFactory be created?',
        options: ['Once for the application', 'Once per request', 'Once per query', 'Once per thread'],
        answer: 0,
        explanation: 'It is expensive to build and thread-safe; Sessions are cheap and opened per unit of work.',
      },
      {
        question: 'Can one Session be shared between threads?',
        options: ['Yes, a Session is thread-safe', 'No, a Session is single-threaded', 'Only for read-only queries', 'Only when Spring manages it'],
        answer: 1,
        explanation: 'Open a separate Session for each unit of work and thread.',
      },
      {
        question: 'Why does an entity class need a no-argument constructor?',
        options: ['Only for serialization', 'Java requires it for every class', 'Hibernate instantiates it by reflection', 'equals() needs it'],
        answer: 2,
        explanation: 'It creates entity instances when loading rows. It may be protected, so application code still uses the meaningful constructors.',
      },
    ],
    interviewQuestions: [
      {
        question: 'What is dirty checking?',
        answer: `Hibernate keeps a snapshot of every entity loaded in a persistence context. At flush time, usually at commit, it compares each managed entity with its snapshot and issues UPDATE statements for the changed ones. Code therefore changes fields on managed objects and never calls an explicit update method.`,
      },
      {
        question: 'What does Hibernate give you over plain JDBC, and what does it cost?',
        answer: `It maps classes to tables, generates SQL, manages identity and relationships, tracks changes and caches, which removes most data-access boilerplate. The cost is less direct control over SQL, extra concepts (persistence context, lazy loading, flush timing) and pitfalls such as N+1 queries that must be understood to keep performance under control.`,
      },
    ],
  },

  'entity-mapping-and-configuration': {
    exercise: {
      runnable: false,
      prompt: `Map an <code>Order</code> entity to a table named <code>orders</code> (ORDER is an SQL keyword) with: a sequence-generated id, a non-null <code>customer_email</code> column of at most 120 characters, a <code>status</code> enum stored as text, and a <code>displayLabel</code> field that is computed in Java and must not be stored.

Expected result: the generated DDL has <code>status varchar</code> (not an integer) and no <code>displayLabel</code> column.`,
      starterCode: `enum OrderStatus { NEW, PAID, SHIPPED }

// TODO: @Entity Order with the mapping described above
class Order {
    Long id;
    String customerEmail;
    OrderStatus status;
    String displayLabel;
}`,
      hints: [
        'Use <code>@Table(name = "orders")</code>, <code>@GeneratedValue(strategy = GenerationType.SEQUENCE)</code> and <code>@Column(name = "customer_email", nullable = false, length = 120)</code>.',
        '<code>@Enumerated(EnumType.STRING)</code> stores the name; <code>@Transient</code> excludes a field.',
      ],
      solution: `enum OrderStatus { NEW, PAID, SHIPPED }

@Entity
@Table(name = "orders")                     // "order" is reserved in SQL
class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    Long id;

    @Column(name = "customer_email", nullable = false, length = 120)
    String customerEmail;

    @Enumerated(EnumType.STRING)            // stores 'PAID', not 1
    OrderStatus status;

    @Transient                              // computed, never persisted
    String displayLabel;

    protected Order() {}
}`,
    },
    quiz: [
      {
        question: 'Why is @Enumerated(EnumType.STRING) safer than the default?',
        options: ['STRING columns are faster to query', 'STRING uses less space than an integer', 'The default mapping is not allowed', 'The default stores the ordinal'],
        answer: 3,
        explanation: 'Reordering the enum then silently changes the meaning of stored rows. Names survive reordering; ordinals do not.',
      },
      {
        question: 'Which id generation strategy prevents Hibernate from batching inserts?',
        options: ['IDENTITY', 'SEQUENCE', 'TABLE', 'UUID'],
        answer: 0,
        explanation: 'With IDENTITY the id is known only after each INSERT runs, so inserts cannot be grouped.',
      },
      {
        question: 'Which hbm2ddl.auto setting suits a production database?',
        options: ['create', 'validate (or none, with migrations)', 'create-drop', 'update'],
        answer: 1,
        explanation: 'Schema changes belong in versioned migrations such as Flyway or Liquibase.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Compare the id generation strategies.',
        answer: `IDENTITY uses an auto-increment column: simple, but the row must be inserted to get the id, which disables JDBC batching. SEQUENCE uses a database sequence and can allocate ids in blocks, so inserts can be batched; it is the best choice where sequences exist (PostgreSQL, Oracle, H2). TABLE emulates sequences with a table and is slow. UUIDs are generated in the application and need no database round trip.`,
      },
      {
        question: 'What is @Transient used for?',
        answer: `It marks a field that Hibernate must ignore: values computed from other fields, caches or helper state. Without it Hibernate tries to map the field to a column and fails at schema validation or creates an unwanted column.`,
      },
    ],
  },

  'hibernate-relationships-one-to-one-one-to-many-many-to-many': {
    exercise: {
      runnable: false,
      prompt: `Map a bidirectional one-to-many relationship between <code>Department</code> and <code>Employee</code> so that the foreign key lives in the <code>employee</code> table, saving a department saves its new employees, and removing an employee from the department's list deletes it. Add a helper that keeps both sides in sync.

Expected result: the schema has <code>employee.department_id</code> and no <code>department_employees</code> join table.`,
      starterCode: `@Entity class Department {
    @Id @GeneratedValue Long id;
    String name;
    List<Employee> employees = new ArrayList<>();   // TODO mapping + helper
}

@Entity class Employee {
    @Id @GeneratedValue Long id;
    String name;
    Department department;                          // TODO mapping (owning side)
}`,
      hints: [
        'The owning side is <code>@ManyToOne</code> on Employee; the other side uses <code>@OneToMany(mappedBy = "department")</code>.',
        'Use <code>cascade = CascadeType.ALL, orphanRemoval = true</code> on the collection, and <code>fetch = FetchType.LAZY</code> on the @ManyToOne.',
      ],
      solution: `@Entity
class Department {
    @Id @GeneratedValue Long id;
    String name;

    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL, orphanRemoval = true)
    List<Employee> employees = new ArrayList<>();

    void addEmployee(Employee e)    { employees.add(e);    e.department = this; }
    void removeEmployee(Employee e) { employees.remove(e); e.department = null; }
}

@Entity
class Employee {
    @Id @GeneratedValue Long id;
    String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")   // the foreign key column
    Department department;
}`,
    },
    quiz: [
      {
        question: 'In a bidirectional one-to-many, which side owns the relationship?',
        options: ['The @OneToMany side, which holds the list', 'Both sides equally', 'The @ManyToOne side', 'Neither; a join table owns it'],
        answer: 2,
        explanation: 'It holds the foreign key. mappedBy on the collection says the other side owns it.',
      },
      {
        question: 'mappedBy is left out of the @OneToMany. What does Hibernate do?',
        options: ['Nothing changes', 'It fails to start', 'It deletes the foreign key', 'It creates an extra join table'],
        answer: 3,
        explanation: 'It treats the list as a separate relationship. The link is then stored twice: in the foreign key and in the join table.',
      },
      {
        question: 'How is a many-to-many relationship stored?',
        options: ['A join table with two foreign keys', 'A foreign key column on each side', 'A comma-separated column of ids', 'Two tables with the same primary key'],
        answer: 0,
        explanation: 'If the link itself has data (a date, a grade), map the join table as its own entity.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why should you keep both sides of a bidirectional relationship in sync?',
        answer: `Hibernate writes the foreign key from the owning side only. If code adds an employee to the department's list but never sets the employee's department, nothing is stored; if it sets only the employee side, the in-memory list is stale for the rest of the session. Helper methods on the parent that update both sides avoid both problems.`,
      },
      {
        question: 'What is the difference between cascade remove and orphanRemoval?',
        answer: `Cascade REMOVE deletes the children when the parent entity is deleted. orphanRemoval also deletes a child that is merely removed from the parent's collection while the parent stays. Use them only when the children truly belong to the parent, never for shared entities.`,
      },
    ],
  },

  'hibernate-inheritance-mapping-strategies': {
    exercise: {
      runnable: false,
      prompt: `A <code>Payment</code> hierarchy has <code>CardPayment</code> (cardLast4) and <code>UpiPayment</code> (upiId). Most queries list all payments of an order. Choose and map the inheritance strategy, with an explicit, stable discriminator value per subclass.

Expected result: one <code>payment</code> table with a <code>payment_type</code> column holding <code>CARD</code> or <code>UPI</code>.`,
      starterCode: `// TODO: @Entity @Inheritance(...) abstract class Payment { id, amount }
// TODO: CardPayment and UpiPayment with discriminator values`,
      hints: [
        'Hierarchy-wide queries with few subclass fields favour <code>InheritanceType.SINGLE_TABLE</code>.',
        'Set <code>@DiscriminatorColumn(name = "payment_type")</code> and <code>@DiscriminatorValue</code> on each subclass so a class rename never changes stored data.',
      ],
      solution: `@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "payment_type")
abstract class Payment {
    @Id @GeneratedValue Long id;
    BigDecimal amount;
}

@Entity
@DiscriminatorValue("CARD")
class CardPayment extends Payment {
    String cardLast4;     // NULL for UPI rows
}

@Entity
@DiscriminatorValue("UPI")
class UpiPayment extends Payment {
    String upiId;         // NULL for card rows
}

// select p from Payment p where ... reads one table, no joins or unions.`,
    },
    quiz: [
      {
        question: 'Which strategy reads the whole hierarchy from one table without joins?',
        options: ['JOINED', 'SINGLE_TABLE', 'TABLE_PER_CLASS', 'MAPPED_SUPERCLASS'],
        answer: 1,
        explanation: 'The cost is nullable subclass columns.',
      },
      {
        question: 'Which strategy needs UNION queries to load all instances of the base class?',
        options: ['SINGLE_TABLE', 'JOINED', 'TABLE_PER_CLASS', 'None of the three strategies'],
        answer: 2,
        explanation: 'Each concrete class has its own complete table.',
      },
      {
        question: 'Why set @DiscriminatorValue explicitly?',
        options: ['It is mandatory for SINGLE_TABLE', 'It speeds up polymorphic queries', 'It creates an index on the column', 'The default is the entity name'],
        answer: 3,
        explanation: 'Renaming a class would then no longer match existing rows. Stored discriminator values must stay stable.',
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you choose an inheritance mapping strategy?',
        answer: `SINGLE_TABLE when subclasses add few fields and polymorphic queries are common: fastest reads, but nullable columns. JOINED when subclasses have many fields and data integrity (NOT NULL per subclass) matters: normalized, but every read joins. TABLE_PER_CLASS when the hierarchy is rarely queried as a whole, since polymorphic queries need UNIONs.`,
      },
      {
        question: 'What is @MappedSuperclass, and how is it different from entity inheritance?',
        answer: `A @MappedSuperclass shares mapped fields such as id and audit timestamps with its subclasses, but it is not an entity: it has no table and cannot be queried or referenced polymorphically. Entity inheritance with @Inheritance makes the base class an entity that can be queried and used in relationships.`,
      },
    ],
  },

  'hibernate-caching-first-level-and-second-level': {
    exercise: {
      runnable: false,
      prompt: `Decide which of these entities should use the second-level cache, and with which concurrency strategy: <code>Country</code> (about 250 rows, never changes), <code>Product</code> (read thousands of times per minute, price changes a few times a day), <code>StockLevel</code> (updated on every order). Then annotate the one you would cache most aggressively.

Expected result: Country cached read-only, Product cached read-write, StockLevel not cached.`,
      starterCode: `// Country:    cache? strategy?
// Product:    cache? strategy?
// StockLevel: cache? strategy?

@Entity
class Country { @Id String code; String name; }   // TODO annotations`,
      hints: [
        '<code>READ_ONLY</code> suits data that never changes; <code>READ_WRITE</code> keeps the cache consistent for data that changes occasionally.',
        'Data written on almost every request gains little from a cache and risks stale reads.',
      ],
      solution: `// Country:    cache, READ_ONLY   (reference data that never changes)
// Product:    cache, READ_WRITE  (read very often, changed rarely through Hibernate)
// StockLevel: do not cache       (changes constantly; readers would see stale values)

@Entity
@Cacheable
@Cache(usage = CacheConcurrencyStrategy.READ_ONLY)
class Country {
    @Id String code;
    String name;
}`,
    },
    quiz: [
      {
        question: 'What is the scope of the first-level cache?',
        options: ['One Session (persistence context)', 'The whole application', 'One query', 'One JVM thread, for its whole lifetime'],
        answer: 0,
        explanation: 'It is always on and ends when the Session closes.',
      },
      {
        question: 'Which of these is required to use the second-level cache?',
        options: ['Nothing; it is on by default', 'A provider, the setting and @Cacheable', 'Only @Cacheable on the entities', 'Only a bigger heap'],
        answer: 1,
        explanation: 'Use a cache provider, hibernate.cache.use_second_level_cache and @Cacheable (or a cache mode) on the entities. The lesson\'s run shows a second session reading without SQL only when it is enabled.',
      },
      {
        question: 'What does the query cache store?',
        options: ['Full entity objects', 'The SQL text of the query', 'The ids returned by the query', 'Execution plans from the database'],
        answer: 2,
        explanation: 'The entities themselves come from the second-level cache. Without the second-level cache it saves little.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Explain the difference between Hibernate\'s first-level and second-level caches.',
        answer: `The first-level cache is the Session's persistence context: always enabled, per session, it guarantees that the same row loads as the same object within that session. The second-level cache is optional and shared by all sessions of a SessionFactory, through a provider such as Caffeine or Ehcache, so a new session can read an entity without SQL. It needs explicit configuration and suits read-mostly data.`,
      },
      {
        question: 'What are the risks of the second-level cache?',
        answer: `Stale data when the database is changed outside Hibernate (another application, a SQL script, bulk HQL updates), memory use, and in clusters the need for a distributed or invalidating cache. Cache read-mostly entities, choose the right concurrency strategy, and measure before and after.`,
      },
    ],
  },

  'hql-and-the-criteria-api': {
    exercise: {
      runnable: false,
      prompt: `Write the same search twice: courses whose title contains a keyword and whose price is at most a limit, ordered by price. First in HQL with named parameters, then with the Criteria API, adding the price condition only when a limit is given.

Expected result: both return the same courses; the Criteria version skips the price condition when the limit is null.`,
      starterCode: `// TODO: HQL with :keyword and :maxPrice
List<Course> hql(Session session, String keyword, BigDecimal maxPrice) { ... }

// TODO: Criteria API, price condition only if maxPrice != null
List<Course> criteria(Session session, String keyword, BigDecimal maxPrice) { ... }`,
      hints: [
        'HQL uses entity and field names: <code>from Course c where c.title like :keyword</code>; bind <code>"%" + keyword + "%"</code>.',
        'In Criteria, collect <code>Predicate</code> objects in a list and pass them to <code>where(...)</code>.',
      ],
      solution: `List<Course> hql(Session session, String keyword, BigDecimal maxPrice) {
    return session.createQuery(
            "from Course c where c.title like :keyword and c.price <= :maxPrice order by c.price",
            Course.class)
        .setParameter("keyword", "%" + keyword + "%")
        .setParameter("maxPrice", maxPrice)
        .getResultList();
}

List<Course> criteria(Session session, String keyword, BigDecimal maxPrice) {
    CriteriaBuilder cb = session.getCriteriaBuilder();
    CriteriaQuery<Course> query = cb.createQuery(Course.class);
    Root<Course> course = query.from(Course.class);

    List<Predicate> conditions = new ArrayList<>();
    conditions.add(cb.like(course.get("title"), "%" + keyword + "%"));
    if (maxPrice != null) {
        conditions.add(cb.le(course.get("price"), maxPrice));        // only when given
    }
    query.select(course).where(conditions.toArray(Predicate[]::new)).orderBy(cb.asc(course.get("price")));
    return session.createQuery(query).getResultList();
}`,
    },
    quiz: [
      {
        question: 'What does HQL refer to in its queries?',
        options: ['Table and column names', 'Stored procedures in the database', 'JSON keys of the returned rows', 'Entity class and field names'],
        answer: 3,
        explanation: 'That is why HQL is case-sensitive on entity and field names.',
      },
      {
        question: 'Why use :named parameters instead of concatenating values into HQL?',
        options: ['Parameters are bound safely', 'Named parameters are required syntax', 'Parameters make queries return more rows', 'HQL does not support concatenation'],
        answer: 0,
        explanation: 'Concatenation reintroduces injection and breaks on quotes. HQL injection is as real as SQL injection.',
      },
      {
        question: 'When is the Criteria API the better choice?',
        options: ['For every query', 'When the structure is decided at runtime', 'Only for DELETE statements', 'When you need native SQL'],
        answer: 1,
        explanation: 'For example a search with optional filters. For fixed queries a short HQL string is clearer.',
      },
    ],
    interviewQuestions: [
      {
        question: 'Compare HQL, the Criteria API and native SQL.',
        answer: `HQL is a readable, entity-oriented query language that Hibernate translates to the database's SQL dialect. The Criteria API builds the same queries as Java objects, which suits dynamic queries and catches some mistakes at compile time (more with the generated metamodel). Native SQL gives full access to database-specific features, but ties the query to one database and its schema names.`,
      },
      {
        question: 'How do you avoid the N+1 problem when querying with HQL?',
        answer: `Fetch the associations the screen needs in the same query with <code>join fetch</code> (for example <code>select d from Department d join fetch d.employees</code>), or use an entity graph. Without it, loading N parents and touching each lazy collection runs one extra query per parent.`,
      },
    ],
  },
}
