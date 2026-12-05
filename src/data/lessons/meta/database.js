// Learning objectives, official documentation and cross-links for the SQL, PostgreSQL and Database
// Design courses. Most references point at the PostgreSQL documentation (the course databases are
// PostgreSQL and MySQL); a few point at MySQL, Microsoft Learn, OWASP and ERD tool documentation.
const PG = 'https://www.postgresql.org/docs/current/'
const sql = (slug) => `lesson_database_sql_${slug.replace(/-/g, '_')}`
const pg = (slug) => `lesson_postgresql_${slug.replace(/-/g, '_')}`
const dd = (slug) => `lesson_database_design_${slug.replace(/-/g, '_')}`

export const databaseSqlMeta = {
  'setting-up-a-local-database-for-practice': {
    objectives: [
      'Install PostgreSQL or MySQL locally for practice',
      'Connect with a GUI client or a command-line tool',
      'Use a hosted free tier as a no-install alternative',
    ],
    references: [
      { label: 'PostgreSQL downloads', url: 'https://www.postgresql.org/download/' },
      { label: 'MySQL 8.4: installing MySQL', url: 'https://dev.mysql.com/doc/refman/8.4/en/installing.html' },
      { label: 'PostgreSQL: psql', url: `${PG}app-psql.html` },
    ],
  },
  'database-fundamentals': {
    objectives: [
      'Explain what a DBMS takes care of for applications',
      'Describe how relational databases store and query data',
      'Compare SQL and NoSQL databases on schema and scale',
    ],
    references: [
      { label: 'PostgreSQL tutorial: concepts', url: `${PG}tutorial-concepts.html` },
      { label: 'PostgreSQL tutorial: architectural fundamentals', url: `${PG}tutorial-arch.html` },
    ],
  },
  'relational-model': {
    objectives: [
      'Use the relational vocabulary: relation, tuple and attribute',
      'Explain why SQL describes results instead of steps',
      'Remember that row order needs ORDER BY',
    ],
    references: [
      { label: 'PostgreSQL tutorial: concepts', url: `${PG}tutorial-concepts.html` },
      { label: 'PostgreSQL: sorting rows (ORDER BY)', url: `${PG}queries-order.html` },
    ],
  },
  'tables-rows-columns': {
    objectives: [
      'Create tables with named, typed columns',
      'Pick data types for money and dates that avoid subtle bugs',
      'Make each row represent one instance of one entity',
    ],
    references: [
      { label: 'PostgreSQL tutorial: creating a new table', url: `${PG}tutorial-table.html` },
      { label: 'PostgreSQL: data types', url: `${PG}datatype.html` },
    ],
  },
  keys: {
    objectives: [
      'Identify rows with a primary key',
      'Link tables with foreign keys',
      'Choose composite, surrogate or natural keys',
    ],
    references: [
      { label: 'PostgreSQL: primary keys', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS` },
      { label: 'PostgreSQL: foreign keys', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-FK` },
    ],
    seeAlso: [{ label: 'Database Design: cardinality and join tables', lessonId: dd('cardinality') }],
  },
  constraints: {
    objectives: [
      'Enforce valid data with NOT NULL, UNIQUE, CHECK and DEFAULT',
      'Choose what happens to child rows with ON DELETE actions',
      'Explain why rules belong in the database as well as the application',
    ],
    references: [
      { label: 'PostgreSQL: constraints', url: `${PG}ddl-constraints.html` },
    ],
    seeAlso: [{ label: 'Database Design: data integrity as a design decision', lessonId: dd('data-integrity') }],
  },
  normalization: {
    objectives: [
      'Apply the rules of first, second and third normal form',
      'Spot update, insert and delete anomalies caused by redundancy',
    ],
    references: [
      { label: 'Microsoft Learn: database normalization basics', url: 'https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description' },
    ],
    seeAlso: [{ label: 'Database Design: when to denormalize', lessonId: dd('normalization-denormalization-trade-offs') }],
  },
  'er-modelling': {
    objectives: [
      'Turn entities and attributes into tables and columns',
      'Implement one-to-many relationships with a foreign key',
      'Implement many-to-many relationships with a junction table',
    ],
    references: [
      { label: 'MySQL Workbench: data modeling', url: 'https://dev.mysql.com/doc/workbench/en/wb-data-modeling.html' },
      { label: 'PostgreSQL: foreign keys', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-FK` },
    ],
    seeAlso: [{ label: 'Database Design: cardinality in depth', lessonId: dd('cardinality') }],
  },
  'sql-crud': {
    objectives: [
      'Insert, select, update and delete rows',
      'Name columns explicitly in INSERT and SELECT',
      'Limit UPDATE and DELETE with WHERE',
    ],
    references: [
      { label: 'PostgreSQL: inserting data', url: `${PG}dml-insert.html` },
      { label: 'PostgreSQL: updating data', url: `${PG}dml-update.html` },
      { label: 'PostgreSQL: deleting data', url: `${PG}dml-delete.html` },
    ],
  },
  filtering: {
    objectives: [
      'Filter rows with WHERE and test for NULL correctly',
      'Combine conditions with AND, OR and parentheses',
      'Match lists, ranges and patterns with IN, BETWEEN and LIKE',
    ],
    references: [
      { label: 'PostgreSQL: the WHERE clause', url: `${PG}queries-table-expressions.html#QUERIES-WHERE` },
      { label: 'PostgreSQL: comparison operators', url: `${PG}functions-comparison.html` },
      { label: 'PostgreSQL: LIKE', url: `${PG}functions-matching.html#FUNCTIONS-LIKE` },
    ],
  },
  joins: {
    objectives: [
      'Combine tables with INNER JOIN and LEFT JOIN',
      'Write the ON condition that matches rows',
      'Predict which rows each join type returns',
    ],
    references: [
      { label: 'PostgreSQL tutorial: joins between tables', url: `${PG}tutorial-join.html` },
      { label: 'PostgreSQL: joined tables', url: `${PG}queries-table-expressions.html#QUERIES-JOIN` },
    ],
  },
  grouping: {
    objectives: [
      'Summarise groups with GROUP BY and aggregate functions',
      'Filter rows with WHERE and groups with HAVING',
    ],
    references: [
      { label: 'PostgreSQL tutorial: aggregate functions', url: `${PG}tutorial-agg.html` },
      { label: 'PostgreSQL: GROUP BY and HAVING', url: `${PG}queries-table-expressions.html#QUERIES-GROUP` },
    ],
  },
  subqueries: {
    objectives: [
      'Use scalar subqueries where a single value is expected',
      'Write correlated subqueries and derived tables',
      'Rewrite subqueries as joins where that is clearer',
    ],
    references: [
      { label: 'PostgreSQL: subquery expressions', url: `${PG}functions-subquery.html` },
      { label: 'PostgreSQL: scalar subqueries', url: `${PG}sql-expressions.html#SQL-SYNTAX-SCALAR-SUBQUERIES` },
    ],
  },
  views: {
    objectives: [
      'Save a query as a view and query it like a table',
      'Simplify repeated joins and restrict access with views',
    ],
    references: [
      { label: 'PostgreSQL tutorial: views', url: `${PG}tutorial-views.html` },
      { label: 'PostgreSQL: CREATE VIEW', url: `${PG}sql-createview.html` },
    ],
  },
  indexes: {
    objectives: [
      'Explain how an index avoids a full table scan',
      'Weigh faster reads against slower writes and extra storage',
      'Choose columns to index from WHERE, JOIN and ORDER BY usage',
    ],
    references: [
      { label: 'PostgreSQL: introduction to indexes', url: `${PG}indexes-intro.html` },
    ],
    seeAlso: [
      { label: 'Database Design: an indexing strategy from query patterns', lessonId: dd('indexing-strategy') },
      { label: 'PostgreSQL: B-tree, GIN and GiST index types', lessonId: pg('indexes') },
    ],
  },
  transactions: {
    objectives: [
      'Group statements with BEGIN, COMMIT and ROLLBACK',
      'Explain why multi-step changes such as transfers need a transaction',
    ],
    references: [
      { label: 'PostgreSQL tutorial: transactions', url: `${PG}tutorial-transactions.html` },
    ],
    seeAlso: [
      { label: 'SQL: the ACID guarantees', lessonId: sql('acid') },
      { label: 'PostgreSQL: savepoints and aborted transactions', lessonId: pg('transactions') },
      { label: 'Advanced Java: controlling transactions from JDBC', lessonId: 'lesson_advanced_java_transactions_in_jdbc' },
    ],
  },
  acid: {
    objectives: [
      'Explain atomicity, consistency, isolation and durability',
      'Connect each ACID property to a real failure it prevents',
    ],
    references: [
      { label: 'PostgreSQL glossary: ACID', url: `${PG}glossary.html#GLOSSARY-ACID` },
    ],
    seeAlso: [{ label: 'SQL: isolation levels in detail', lessonId: sql('isolation') }],
  },
  isolation: {
    objectives: [
      'Recognise dirty reads, non-repeatable reads and phantom reads',
      'Compare the four standard isolation levels',
      'Weigh stronger isolation against concurrency',
    ],
    references: [
      { label: 'PostgreSQL: transaction isolation', url: `${PG}transaction-iso.html` },
      { label: 'MySQL 8.4: transaction isolation levels', url: 'https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html' },
    ],
  },
  'locking-concepts': {
    objectives: [
      'Tell shared locks from exclusive locks',
      'Explain how databases detect and break deadlocks',
      'Fail fast with lock timeouts',
    ],
    references: [
      { label: 'PostgreSQL: explicit locking', url: `${PG}explicit-locking.html` },
      { label: 'PostgreSQL: deadlocks', url: `${PG}explicit-locking.html#LOCKING-DEADLOCKS` },
    ],
    seeAlso: [{ label: 'Java Core: deadlock between threads', lessonId: 'lesson_java_core_deadlock' }],
  },
  'query-optimization': {
    objectives: [
      'Read plans with EXPLAIN and real timings with EXPLAIN ANALYZE',
      'Explain why the optimizer may skip an index',
      'Spot and fix the N+1 query pattern',
    ],
    references: [
      { label: 'PostgreSQL: using EXPLAIN', url: `${PG}using-explain.html` },
      { label: 'PostgreSQL: performance tips', url: `${PG}performance-tips.html` },
    ],
    seeAlso: [{ label: 'PostgreSQL: reading EXPLAIN plans in depth', lessonId: pg('explain-plans') }],
  },
  'stored-procedures-concepts': {
    objectives: [
      'Tell stored procedures from stored functions',
      'Weigh fewer round trips against vendor lock-in',
    ],
    references: [
      { label: 'PostgreSQL: CREATE PROCEDURE', url: `${PG}sql-createprocedure.html` },
      { label: 'PostgreSQL: user-defined functions', url: `${PG}xfunc.html` },
    ],
  },
  security: {
    objectives: [
      'Prevent SQL injection with parameterised queries',
      'Give application accounts least privilege',
      'Protect especially sensitive columns',
    ],
    references: [
      { label: 'OWASP: SQL injection prevention cheat sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html' },
      { label: 'PostgreSQL: privileges', url: `${PG}ddl-priv.html` },
    ],
  },
}

export const postgresqlMeta = {
  'postgresql-setup-concepts': {
    objectives: [
      'Explain the PostgreSQL client-server model',
      'Connect with psql and switch databases',
      'Explore a database with \\l, \\dt and \\d',
    ],
    references: [
      { label: 'PostgreSQL: psql', url: `${PG}app-psql.html` },
      { label: 'PostgreSQL tutorial: accessing a database', url: `${PG}tutorial-accessdb.html` },
    ],
    seeAlso: [{ label: 'SQL: setting up a local database', lessonId: sql('setting-up-a-local-database-for-practice') }],
  },
  'data-types': {
    objectives: [
      'Use TEXT as the default string type',
      'Store money in NUMERIC, never in floating point',
      'Store instants in TIMESTAMPTZ',
    ],
    references: [
      { label: 'PostgreSQL: character types', url: `${PG}datatype-character.html` },
      { label: 'PostgreSQL: numeric types', url: `${PG}datatype-numeric.html` },
      { label: 'PostgreSQL: date/time types', url: `${PG}datatype-datetime.html` },
    ],
  },
  schemas: {
    objectives: [
      'Organise a database into schemas',
      'Control name resolution with search_path',
      'Scope permissions by schema',
    ],
    references: [
      { label: 'PostgreSQL: schemas', url: `${PG}ddl-schemas.html` },
    ],
  },
  'sequences-identity': {
    objectives: [
      'Generate keys with identity columns instead of SERIAL',
      'Choose GENERATED ALWAYS or BY DEFAULT',
      'Inspect and control sequences with nextval and setval',
    ],
    references: [
      { label: 'PostgreSQL: identity columns', url: `${PG}ddl-identity-columns.html` },
      { label: 'PostgreSQL: sequence functions', url: `${PG}functions-sequence.html` },
    ],
  },
  'json-jsonb': {
    objectives: [
      'Choose JSONB over JSON for querying',
      'Extract values with ->, ->>, #> and #>>',
      'Search with @> and ? and index them with GIN',
    ],
    references: [
      { label: 'PostgreSQL: JSON types', url: `${PG}datatype-json.html` },
      { label: 'PostgreSQL: JSON functions and operators', url: `${PG}functions-json.html` },
    ],
  },
  arrays: {
    objectives: [
      'Declare and query array columns',
      'Test membership with ANY and expand arrays with unnest',
      'Decide when a separate table beats an array',
    ],
    references: [
      { label: 'PostgreSQL: arrays', url: `${PG}arrays.html` },
      { label: 'PostgreSQL: array functions and operators', url: `${PG}functions-array.html` },
    ],
  },
  'practical-schema-design': {
    objectives: [
      'Decide between normalized tables, JSONB and arrays for each kind of data',
      'Promote frequently queried JSONB keys to real columns',
    ],
    references: [
      { label: 'PostgreSQL: data definition', url: `${PG}ddl.html` },
      { label: 'PostgreSQL: JSON types', url: `${PG}datatype-json.html` },
    ],
    seeAlso: [{ label: 'Database Design: from requirements to schema', lessonId: dd('requirement-to-schema-workflow') }],
  },
  indexes: {
    objectives: [
      'Use B-tree indexes for equality, ranges and sorting',
      'Use GIN for JSONB, arrays and full-text search, and GiST for ranges and geometry',
      'Confirm index use with EXPLAIN',
    ],
    references: [
      { label: 'PostgreSQL: index types', url: `${PG}indexes-types.html` },
    ],
    seeAlso: [{ label: 'SQL: index basics', lessonId: sql('indexes') }],
  },
  ctes: {
    objectives: [
      'Structure complex queries with WITH',
      'Query hierarchies with WITH RECURSIVE',
      'Control CTE inlining with MATERIALIZED',
    ],
    references: [
      { label: 'PostgreSQL: WITH queries', url: `${PG}queries-with.html` },
    ],
  },
  'window-functions': {
    objectives: [
      'Compute per-row values across related rows without grouping',
      'Rank rows with ROW_NUMBER, RANK and DENSE_RANK',
      'Restart calculations per group with PARTITION BY',
    ],
    references: [
      { label: 'PostgreSQL tutorial: window functions', url: `${PG}tutorial-window.html` },
      { label: 'PostgreSQL: window functions', url: `${PG}functions-window.html` },
    ],
  },
  functions: {
    objectives: [
      'Write PL/pgSQL functions with dollar quoting',
      'Use variables, conditionals and loops in a function body',
      'Call functions in queries and from triggers',
    ],
    references: [
      { label: 'PostgreSQL: PL/pgSQL', url: `${PG}plpgsql.html` },
      { label: 'PostgreSQL: CREATE FUNCTION', url: `${PG}sql-createfunction.html` },
    ],
  },
  transactions: {
    objectives: [
      'Group statements into one atomic unit',
      'Recover from an error that aborts the transaction',
      'Roll back part of a transaction with SAVEPOINT',
    ],
    references: [
      { label: 'PostgreSQL tutorial: transactions', url: `${PG}tutorial-transactions.html` },
      { label: 'PostgreSQL: SAVEPOINT', url: `${PG}sql-savepoint.html` },
    ],
    seeAlso: [
      { label: 'SQL: transaction basics', lessonId: sql('transactions') },
      { label: 'Advanced Java: controlling transactions from JDBC', lessonId: 'lesson_advanced_java_transactions_in_jdbc' },
    ],
  },
  'roles-permissions': {
    objectives: [
      'Create login and group roles',
      'Grant and revoke privileges on objects',
      'Combine role membership, INHERIT and schema USAGE',
    ],
    references: [
      { label: 'PostgreSQL: database roles', url: `${PG}user-manag.html` },
      { label: 'PostgreSQL: privileges', url: `${PG}ddl-priv.html` },
    ],
  },
  'explain-plans': {
    objectives: [
      'Compare estimated and actual plans with EXPLAIN and EXPLAIN ANALYZE',
      'Read buffers to see cache hits and disk reads',
      'Read a plan tree from the innermost node outward',
    ],
    references: [
      { label: 'PostgreSQL: using EXPLAIN', url: `${PG}using-explain.html` },
      { label: 'PostgreSQL: EXPLAIN', url: `${PG}sql-explain.html` },
    ],
    seeAlso: [{ label: 'SQL: query optimization basics', lessonId: sql('query-optimization') }],
  },
  'performance-basics': {
    objectives: [
      'Explain MVCC dead rows and how VACUUM reclaims them',
      'Keep planner statistics fresh with ANALYZE',
      'Reduce connection overhead with a pooler',
    ],
    references: [
      { label: 'PostgreSQL: routine vacuuming', url: `${PG}routine-vacuuming.html` },
      { label: 'PostgreSQL: concurrency control (MVCC)', url: `${PG}mvcc-intro.html` },
    ],
  },
  'backup-restore-concepts': {
    objectives: [
      'Compare logical and physical backups',
      'Back up and restore with pg_dump and pg_restore',
      'Explain what point-in-time recovery needs',
    ],
    references: [
      { label: 'PostgreSQL: backup and restore', url: `${PG}backup.html` },
      { label: 'PostgreSQL: pg_dump', url: `${PG}app-pgdump.html` },
      { label: 'PostgreSQL: continuous archiving and PITR', url: `${PG}continuous-archiving.html` },
    ],
  },
}

export const databaseDesignMeta = {
  'tools-for-database-design-erd-software': {
    objectives: [
      'Draw tables, columns and relationships in an ERD tool',
      'Compare lightweight and database-integrated design tools',
      'Generate SQL from a diagram or a diagram from a database',
    ],
    references: [
      { label: 'pgAdmin: ERD tool', url: 'https://www.pgadmin.org/docs/pgadmin4/latest/erd_tool.html' },
      { label: 'MySQL Workbench: data modeling', url: 'https://dev.mysql.com/doc/workbench/en/wb-data-modeling.html' },
      { label: 'DBML documentation (dbdiagram.io)', url: 'https://dbml.dbdiagram.io/docs/' },
    ],
  },
  'requirement-to-schema-workflow': {
    objectives: [
      'Follow the path from requirement to entities, relationships, attributes and DDL',
      'Trace every table and column back to a requirement or query',
      'Check a schema against the queries it must answer',
    ],
    references: [
      { label: 'PostgreSQL: data definition', url: `${PG}ddl.html` },
    ],
    seeAlso: [{ label: 'PostgreSQL: practical schema design choices', lessonId: pg('practical-schema-design') }],
  },
  entities: {
    objectives: [
      'Tell entities from attributes',
      'Model weak entities that depend on a parent',
      'Spot hidden entities such as addresses early',
    ],
    references: [
      { label: 'PostgreSQL tutorial: creating a new table', url: `${PG}tutorial-table.html` },
    ],
  },
  relationships: {
    objectives: [
      'Place the foreign key on the many side',
      'Make a relationship mandatory or optional with NOT NULL',
      'Choose CASCADE, RESTRICT or SET NULL deliberately',
    ],
    references: [
      { label: 'PostgreSQL: foreign keys', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-FK` },
    ],
  },
  cardinality: {
    objectives: [
      'Implement one-to-one with a unique foreign key',
      'Implement many-to-many with a join table',
      'Prevent duplicate associations with a composite primary key',
    ],
    references: [
      { label: 'PostgreSQL: unique constraints', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS` },
      { label: 'PostgreSQL: foreign keys', url: `${PG}ddl-constraints.html#DDL-CONSTRAINTS-FK` },
    ],
    seeAlso: [
      { label: 'SQL: ER modelling', lessonId: sql('er-modelling') },
      { label: 'SQL: primary, foreign and composite keys', lessonId: sql('keys') },
      { label: 'Advanced Java: mapping relationships with Hibernate', lessonId: 'lesson_advanced_java_hibernate_relationships_one_to_one_one_to_many_many_to_many' },
    ],
  },
  'normalization-denormalization-trade-offs': {
    objectives: [
      'Default to a normalized schema',
      'Recognise read paths where joins become too expensive',
      'Denormalize deliberately and keep copies in sync',
    ],
    references: [
      { label: 'Microsoft Learn: database normalization basics', url: 'https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description' },
      { label: 'PostgreSQL: materialized views', url: `${PG}rules-materializedviews.html` },
    ],
    seeAlso: [{ label: 'SQL: the normal forms', lessonId: sql('normalization') }],
  },
  'naming-standards': {
    objectives: [
      'Apply one casing and pluralisation convention everywhere',
      'Avoid reserved keywords as names',
      'Name primary and foreign keys predictably',
    ],
    references: [
      { label: 'PostgreSQL: identifiers and key words', url: `${PG}sql-syntax-lexical.html#SQL-SYNTAX-IDENTIFIERS` },
      { label: 'PostgreSQL: SQL key words', url: `${PG}sql-keywords-appendix.html` },
    ],
  },
  'data-integrity': {
    objectives: [
      'Enforce rules with database constraints that code cannot bypass',
      'Decide for every column whether it is required',
      'Prevent orphans and duplicates with foreign keys and unique constraints',
    ],
    references: [
      { label: 'PostgreSQL: constraints', url: `${PG}ddl-constraints.html` },
    ],
    seeAlso: [{ label: 'SQL: constraint syntax and ON DELETE actions', lessonId: sql('constraints') }],
  },
  'audit-fields': {
    objectives: [
      'Add created_at, updated_at, created_by and updated_by columns',
      'Maintain updated_at automatically with a trigger or ORM hook',
    ],
    references: [
      { label: 'PostgreSQL: trigger functions in PL/pgSQL', url: `${PG}plpgsql-trigger.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: auditing with Spring Data JPA', lessonId: 'lesson_spring_boot_auditing_optimistic_locking_and_soft_deletes' }],
  },
  'soft-delete': {
    objectives: [
      'Mark rows deleted with a deleted_at timestamp',
      'Exclude deleted rows consistently with views or default scopes',
      'Keep uniqueness working with partial unique indexes',
    ],
    references: [
      { label: 'PostgreSQL: partial indexes', url: `${PG}indexes-partial.html` },
      { label: 'PostgreSQL: CREATE VIEW', url: `${PG}sql-createview.html` },
    ],
  },
  versioning: {
    objectives: [
      'Decide when past states of data need keeping',
      'Keep history in a trigger-filled history table',
      'Answer "what was true on a date" with effective-dated rows',
    ],
    references: [
      { label: 'PostgreSQL: trigger functions in PL/pgSQL', url: `${PG}plpgsql-trigger.html` },
      { label: 'PostgreSQL: range types', url: `${PG}rangetypes.html` },
    ],
  },
  'migration-strategy': {
    objectives: [
      'Prefer additive, backward-compatible migrations',
      'Stage breaking changes across several deploys',
      'Track schema changes with a migration tool',
    ],
    references: [
      { label: 'PostgreSQL: ALTER TABLE', url: `${PG}sql-altertable.html` },
      { label: 'Flyway documentation', url: 'https://documentation.red-gate.com/fd' },
    ],
    seeAlso: [{ label: 'Spring Boot: Flyway and Liquibase in practice', lessonId: 'lesson_spring_boot_database_migrations_with_flyway_and_liquibase' }],
  },
  'indexing-strategy': {
    objectives: [
      'Choose indexes from known query patterns',
      'Order composite index columns: equality first, then ranges and sorts',
      'Weigh each index against its write and storage cost',
    ],
    references: [
      { label: 'PostgreSQL: multicolumn indexes', url: `${PG}indexes-multicolumn.html` },
      { label: 'PostgreSQL: indexes and ORDER BY', url: `${PG}indexes-ordering.html` },
    ],
    seeAlso: [{ label: 'SQL: index basics', lessonId: sql('indexes') }],
  },
  'scalable-api-oriented-database-design': {
    objectives: [
      'Paginate with keysets instead of large offsets',
      'Denormalize hot API paths deliberately',
      'Keep internal integer keys and expose stable public identifiers',
    ],
    references: [
      { label: 'PostgreSQL: LIMIT and OFFSET', url: `${PG}queries-limit.html` },
    ],
  },
}
