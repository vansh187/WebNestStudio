// Learning objectives, official documentation and cross-links for the Java Core course (Java 17).
// References point at dev.java, the Java SE 17 Language Specification, the Java SE 17 API
// documentation and the Oracle Java Tutorials.
const DEV = 'https://dev.java/learn/'
const JLS = 'https://docs.oracle.com/javase/specs/jls/se17/html/'
const API = 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/'
const TUT = 'https://docs.oracle.com/javase/tutorial/'
const jc = (slug) => `lesson_java_core_${slug.replace(/-/g, '_')}`
const py = (slug) => `lesson_python_${slug.replace(/-/g, '_')}`

export const javaCoreMeta = {
  'history-and-features-of-java': {
    objectives: [
      'Outline where Java came from and who maintains it today',
      'Explain how compiling to bytecode for the JVM makes Java platform independent',
      'Describe the core features of Java and what each means in practice',
    ],
    references: [
      { label: 'Java Language Specification 17: introduction', url: `${JLS}jls-1.html` },
      { label: 'dev.java: getting started with Java', url: `${DEV}first-steps/first-java-code/getting-started/` },
    ],
  },
  'setting-up-the-java-development-environment': {
    objectives: [
      'Install a JDK and point JAVA_HOME and PATH at it',
      'Confirm the installation with java -version and javac -version',
      'Compile a source file with javac and run it with java',
    ],
    references: [
      { label: 'JDK 17 installation guide', url: 'https://docs.oracle.com/en/java/javase/17/install/overview-jdk-installation.html' },
      { label: 'dev.java: getting started with Java', url: `${DEV}first-steps/first-java-code/getting-started/` },
    ],
    seeAlso: [{ label: 'Spring Framework: installing the JDK for Spring projects', lessonId: 'lesson_spring_framework_installing_the_jdk_on_windows_macos_and_linux' }],
  },
  'c-vs-java-key-differences': {
    objectives: [
      'Compare memory management in C++ and Java',
      'Contrast multiple inheritance of classes in C++ with interfaces in Java',
      'Explain native compilation versus portable bytecode',
    ],
    references: [
      { label: 'Java Language Specification 17: introduction', url: `${JLS}jls-1.html` },
    ],
  },
  'jvm-jdk-and-jre': {
    objectives: [
      'Explain what the JVM does with bytecode',
      'Tell the JDK, the runtime libraries and the JVM apart',
      'Pick what you need to run a program and what you need to build one',
    ],
    references: [
      { label: 'Java Virtual Machine Specification 17: introduction', url: 'https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-1.html' },
      { label: 'dev.java: introducing the core JDK tools', url: `${DEV}jvm/core-tools/intro/` },
    ],
  },
  'java-program-structure-and-first-program': {
    objectives: [
      'Order the package declaration, imports and class declarations in a source file',
      'Match the file name to its single public class',
      'Write the main method the JVM starts from',
    ],
    references: [
      { label: 'Java Language Specification 17: compilation units', url: `${JLS}jls-7.html#jls-7.3` },
      { label: 'Java Language Specification 17: invoking main', url: `${JLS}jls-12.html#jls-12.1.4` },
    ],
  },
  'java-variables': {
    objectives: [
      'Tell local, instance and static variables apart',
      'Explain why a local variable must be assigned before it is read',
      'Predict which variables are shared by all objects of a class',
    ],
    references: [
      { label: 'dev.java: creating variables and naming them', url: `${DEV}language/constructs/basics/variables/` },
      { label: 'Java Language Specification 17: kinds of variables', url: `${JLS}jls-4.html#jls-4.12.3` },
    ],
    seeAlso: [{ label: 'Java Core: static variables, methods and blocks', lessonId: jc('static-keyword') }],
  },
  'identifiers-in-java': {
    objectives: [
      'Apply the rules for legal identifiers',
      'Recognise reserved keywords and literals that cannot be used as names',
      'Separate compiler rules from naming conventions',
    ],
    references: [
      { label: 'Java Language Specification 17: identifiers', url: `${JLS}jls-3.html#jls-3.8` },
    ],
    seeAlso: [{ label: 'Python: keywords and identifiers', lessonId: py('keywords-and-identifiers') }],
  },
  'java-data-types': {
    objectives: [
      'List the eight primitive types with their sizes',
      'Tell primitive values from references to objects',
      'Predict the default value of a field and explain why locals have none',
    ],
    references: [
      { label: 'dev.java: primitive types', url: `${DEV}language/constructs/basics/primitive-types/` },
      { label: 'Java Language Specification 17: primitive types and values', url: `${JLS}jls-4.html#jls-4.2` },
    ],
  },
  'unicode-system-in-java': {
    objectives: [
      'Explain how a 16-bit char stores Unicode text',
      'Write Unicode escapes in the \\uXXXX form',
      'Handle supplementary characters with code points instead of chars',
    ],
    references: [
      { label: 'dev.java: characters', url: `${DEV}language/constructs/numbers-strings/characters/` },
      { label: 'Java Language Specification 17: Unicode escapes', url: `${JLS}jls-3.html#jls-3.3` },
    ],
  },
  'type-casting-and-type-promotion': {
    objectives: [
      'Tell automatic widening conversions from explicit narrowing casts',
      'Predict the data lost when a value is narrowed',
      'Explain why byte, short and char become int in arithmetic',
    ],
    references: [
      { label: 'Java Language Specification 17: widening primitive conversion', url: `${JLS}jls-5.html#jls-5.1.2` },
      { label: 'Java Language Specification 17: narrowing primitive conversion', url: `${JLS}jls-5.html#jls-5.1.3` },
    ],
  },
  'java-operators': {
    objectives: [
      'Predict the result of integer division and get decimal results when needed',
      'Use short-circuit && and || and know when & and | evaluate both sides',
      'Explain the hidden cast in compound assignment operators',
    ],
    references: [
      { label: 'dev.java: using operators', url: `${DEV}language/constructs/basics/using-operators/` },
      { label: 'dev.java: summary of operators', url: `${DEV}language/constructs/basics/all-operators/` },
    ],
    seeAlso: [{ label: 'Python: operators', lessonId: py('operators') }],
  },
  'java-keywords': {
    objectives: [
      'Group the reserved keywords by purpose',
      'Tell reserved literals and contextual keywords such as var and record apart',
    ],
    references: [
      { label: 'Java Language Specification 17: keywords', url: `${JLS}jls-3.html#jls-3.9` },
    ],
  },
  'java-comments': {
    objectives: [
      'Write single-line, multi-line and Javadoc comments',
      'Comment on why code exists rather than what it does',
      'Generate HTML documentation with the javadoc tool',
    ],
    references: [
      { label: 'Java Language Specification 17: comments', url: `${JLS}jls-3.html#jls-3.7` },
      { label: 'dev.java: the javadoc tool', url: `${DEV}jvm/core-tools/javadoc/` },
    ],
    seeAlso: [{ label: 'Python: comments and docstrings', lessonId: py('comments-and-docstrings') }],
  },
  'command-line-arguments': {
    objectives: [
      'Read command-line arguments from the args array',
      'Handle the case where no arguments are given',
      'Parse and validate arguments before using them',
    ],
    references: [
      { label: 'Java Tutorials: command-line arguments', url: `${TUT}essential/environment/cmdLineArgs.html` },
    ],
  },
  'java-if-else-statement': {
    objectives: [
      'Write if, if-else and if-else-if chains with boolean conditions',
      'Predict which branch of a ladder runs',
      'Avoid the dangling-else problem with braces',
    ],
    references: [
      { label: 'Java Language Specification 17: the if statement', url: `${JLS}jls-14.html#jls-14.9` },
      { label: 'dev.java: control flow statements', url: `${DEV}language/constructs/basics/controlling-flow/` },
    ],
  },
  'java-switch-statement': {
    objectives: [
      'Use a classic switch statement and control fall-through with break',
      'Write arrow-form switch expressions that return a value',
      'Make switch expressions exhaustive and use yield in a block',
    ],
    references: [
      { label: 'dev.java: switch statements', url: `${DEV}language/constructs/basics/switch-statement/` },
      { label: 'dev.java: switch expressions', url: `${DEV}language/constructs/basics/switch-expression/` },
    ],
  },
  'java-for-loop': {
    objectives: [
      'Trace the order of initialisation, condition, body and update in a for loop',
      'Count how many times a loop body and its condition run',
      'Work out the total iterations of nested loops',
    ],
    references: [
      { label: 'Java Language Specification 17: the basic for statement', url: `${JLS}jls-14.html#jls-14.14.1` },
      { label: 'dev.java: control flow statements', url: `${DEV}language/constructs/basics/controlling-flow/` },
    ],
    seeAlso: [{ label: 'Java Core: while and do-while loops', lessonId: jc('java-while-and-do-while-loop') }],
  },
  'java-while-and-do-while-loop': {
    objectives: [
      'Tell a loop that may run zero times from one that runs at least once',
      'Choose for, for-each, while or do-while for a given task',
      'Predict how continue behaves in while loops compared with for loops',
    ],
    references: [
      { label: 'Java Language Specification 17: the while statement', url: `${JLS}jls-14.html#jls-14.12` },
      { label: 'Java Language Specification 17: the do statement', url: `${JLS}jls-14.html#jls-14.13` },
    ],
    seeAlso: [{ label: 'Java Core: the for loop step by step', lessonId: jc('java-for-loop') }],
  },
  'java-for-each-loop': {
    objectives: [
      'Iterate arrays and any Iterable with the enhanced for loop',
      'Explain why assigning to the loop variable never changes the collection',
      'Avoid ConcurrentModificationException when changing a collection',
    ],
    references: [
      { label: 'Java Language Specification 17: the enhanced for statement', url: `${JLS}jls-14.html#jls-14.14.2` },
    ],
    seeAlso: [{ label: 'Java Core: fail-fast iterators and safe removal', lessonId: jc('collections-utility-methods-and-fail-fast-vs-fail-safe-iterators') }],
  },
  'java-break-and-continue': {
    objectives: [
      'Leave a loop with break and skip an iteration with continue',
      'Target an outer loop with labelled break and continue',
    ],
    references: [
      { label: 'Java Language Specification 17: the break statement', url: `${JLS}jls-14.html#jls-14.15` },
      { label: 'Java Language Specification 17: the continue statement', url: `${JLS}jls-14.html#jls-14.16` },
    ],
    seeAlso: [{ label: 'Python: break, continue and pass', lessonId: py('break-continue-and-pass') }],
  },
  'java-arrays': {
    objectives: [
      'Create, initialise and index fixed-size arrays',
      'Read the length field and stay within valid indices',
      'Predict the default values of a new array\'s elements',
    ],
    references: [
      { label: 'dev.java: creating arrays', url: `${DEV}language/constructs/basics/arrays/` },
      { label: 'Java Language Specification 17: arrays', url: `${JLS}jls-10.html` },
    ],
  },
  'java-multidimensional-arrays': {
    objectives: [
      'Build two-dimensional arrays as arrays of arrays',
      'Create jagged arrays whose rows have different lengths',
      'Visit and print every element with nested loops and Arrays.deepToString',
    ],
    references: [
      { label: 'dev.java: creating arrays', url: `${DEV}language/constructs/basics/arrays/` },
      { label: 'Java 17 API: Arrays.deepToString', url: `${API}java/util/Arrays.html#deepToString(java.lang.Object%5B%5D)` },
    ],
  },
  'java-arrays-class-and-copying-arrays': {
    objectives: [
      'Explain why assigning an array shares it instead of copying it',
      'Copy arrays with Arrays.copyOf, copyOfRange and System.arraycopy',
      'Sort an array before searching it with Arrays.binarySearch',
    ],
    references: [
      { label: 'Java 17 API: java.util.Arrays', url: `${API}java/util/Arrays.html` },
      { label: 'Java 17 API: System.arraycopy', url: `${API}java/lang/System.html#arraycopy(java.lang.Object,int,java.lang.Object,int,int)` },
    ],
  },
  'java-recursion': {
    objectives: [
      'Write a recursive method with a base case and a recursive case',
      'Trace how stack frames build up and unwind',
      'Recognise the cause of a StackOverflowError',
    ],
    references: [
      { label: 'Java 17 API: StackOverflowError', url: `${API}java/lang/StackOverflowError.html` },
    ],
    seeAlso: [{ label: 'Python: recursion', lessonId: py('recursion') }],
  },
  'java-string': {
    objectives: [
      'Create strings from literals and with new, and know where each lives',
      'Show that reassigning a String variable never changes the original object',
      'Explain why calling s.toUpperCase() on its own leaves s unchanged',
    ],
    references: [
      { label: 'dev.java: strings', url: `${DEV}language/constructs/numbers-strings/strings/` },
      { label: 'Java 17 API: String', url: `${API}java/lang/String.html` },
    ],
    seeAlso: [
      { label: 'Java Core: the reasons behind String immutability', lessonId: jc('why-strings-are-immutable-in-java') },
      { label: 'Java Core: == versus equals() and the String pool', lessonId: jc('string-comparison-and-the-string-pool') },
    ],
  },
  'why-strings-are-immutable-in-java': {
    objectives: [
      'Explain how immutability protects security-sensitive values',
      'Connect immutability to safe sharing in the String pool',
      'Explain why immutable strings make reliable hash keys and are thread-safe',
    ],
    references: [
      { label: 'Java 17 API: String', url: `${API}java/lang/String.html` },
    ],
    seeAlso: [{ label: 'Java Core: String basics and creation', lessonId: jc('java-string') }],
  },
  'java-string-methods': {
    objectives: [
      'Use the everyday String methods for searching, slicing and changing case',
      'Compare strings by content with equals, equalsIgnoreCase and compareTo',
      'Remember that substring ends are exclusive and split takes a regular expression',
    ],
    references: [
      { label: 'Java 17 API: String', url: `${API}java/lang/String.html` },
      { label: 'dev.java: strings', url: `${DEV}language/constructs/numbers-strings/strings/` },
    ],
  },
  'java-stringbuffer': {
    objectives: [
      'Change text in place with StringBuffer methods',
      'Explain the cost and benefit of its synchronized methods',
      'Take an immutable snapshot with toString()',
    ],
    references: [
      { label: 'Java 17 API: StringBuffer', url: `${API}java/lang/StringBuffer.html` },
    ],
    seeAlso: [
      { label: 'Java Core: StringBuilder, the unsynchronized version', lessonId: jc('java-stringbuilder') },
      { label: 'Java Core: choosing String, StringBuffer or StringBuilder', lessonId: jc('string-vs-stringbuffer-vs-stringbuilder') },
    ],
  },
  'java-stringbuilder': {
    objectives: [
      'Build strings efficiently with append, insert, delete and reverse',
      'Explain why StringBuilder is the default choice in single-threaded code',
    ],
    references: [
      { label: 'dev.java: string builders', url: `${DEV}language/constructs/numbers-strings/string-builders/` },
      { label: 'Java 17 API: StringBuilder', url: `${API}java/lang/StringBuilder.html` },
    ],
    seeAlso: [
      { label: 'Java Core: StringBuffer and synchronization', lessonId: jc('java-stringbuffer') },
      { label: 'Java Core: choosing String, StringBuffer or StringBuilder', lessonId: jc('string-vs-stringbuffer-vs-stringbuilder') },
    ],
  },
  'string-vs-stringbuffer-vs-stringbuilder': {
    objectives: [
      'Compare String, StringBuffer and StringBuilder on mutability and thread safety',
      'Pick the right type for fixed text, single-threaded building and shared buffers',
    ],
    references: [
      { label: 'dev.java: string builders', url: `${DEV}language/constructs/numbers-strings/string-builders/` },
    ],
    seeAlso: [
      { label: 'Java Core: StringBuilder in detail', lessonId: jc('java-stringbuilder') },
      { label: 'Java Core: StringBuffer in detail', lessonId: jc('java-stringbuffer') },
    ],
  },
  'string-comparison-and-the-string-pool': {
    objectives: [
      'Explain how the String pool reuses literals',
      'Compare strings by content with equals() and by identity with ==',
      'Predict what new String(...) and intern() return',
    ],
    references: [
      { label: 'Java Language Specification 17: string literals', url: `${JLS}jls-3.html#jls-3.10.5` },
      { label: 'Java 17 API: String.intern', url: `${API}java/lang/String.html#intern()` },
    ],
    seeAlso: [{ label: 'Java Core: String basics and creation', lessonId: jc('java-string') }],
  },
  'how-to-create-an-immutable-class-in-java': {
    objectives: [
      'Write an immutable class: final, private final fields, no setters',
      'Protect mutable fields with defensive copies in the constructor and getters',
      'Explain why immutable objects are safe to share between threads',
    ],
    references: [
      { label: 'Java Tutorials: a strategy for defining immutable objects', url: `${TUT}essential/concurrency/imstrat.html` },
      { label: 'dev.java: records for immutable data', url: `${DEV}language/oop/records/` },
    ],
    seeAlso: [{ label: 'Java Core: encapsulation with private fields and accessors', lessonId: jc('encapsulation') }],
  },
  'stringtokenizer-class-in-java': {
    objectives: [
      'Split text into tokens with StringTokenizer',
      'Use hasMoreTokens, nextToken and countTokens',
      'Prefer String.split in new code and recognise StringTokenizer in old code',
    ],
    references: [
      { label: 'Java 17 API: StringTokenizer', url: `${API}java/util/StringTokenizer.html` },
    ],
  },
  'java-regular-expressions-regex': {
    objectives: [
      'Compile a Pattern once and match text with a Matcher',
      'Use the common metacharacters, classes and quantifiers',
      'Use the regex methods built into String',
    ],
    references: [
      { label: 'dev.java: introducing regular expressions', url: `${DEV}api/date-time-regex/regex/intro/` },
      { label: 'Java 17 API: Pattern', url: `${API}java/util/regex/Pattern.html` },
    ],
  },
  'oops-concepts-in-java': {
    objectives: [
      'Name the four pillars of object-oriented programming',
      'Tell a class from an object',
      'See how the pillars combine in one small design',
    ],
    references: [
      { label: 'dev.java: objects, classes, interfaces, packages and inheritance', url: `${DEV}language/oop/classes/` },
    ],
  },
  'classes-and-objects': {
    objectives: [
      'Create objects from a class with new',
      'Explain why each object has its own fields but shares its methods',
      'Tell state, behaviour and identity apart and what == compares',
    ],
    references: [
      { label: 'dev.java: creating classes', url: `${DEV}language/oop/classes-objects/creating-classes/` },
      { label: 'dev.java: creating and using objects', url: `${DEV}language/oop/classes-objects/creating-objects/` },
    ],
  },
  'java-naming-conventions': {
    objectives: [
      'Name classes, methods, variables, constants and packages in the standard style',
      'Name enum constants, type parameters, getters and setters',
    ],
    references: [
      { label: 'Java Language Specification 17: declarations and naming', url: `${JLS}jls-6.html#jls-6.1` },
      { label: 'dev.java: creating variables and naming them', url: `${DEV}language/constructs/basics/variables/` },
    ],
  },
  'java-methods-and-method-overloading': {
    objectives: [
      'Declare methods with parameters and return values',
      'Overload a method by changing its parameter list',
      'Predict which overload the compiler picks: exact match, widening, boxing, then varargs',
    ],
    references: [
      { label: 'dev.java: defining methods', url: `${DEV}language/oop/classes-objects/defining-methods/` },
      { label: 'Java Language Specification 17: overloading', url: `${JLS}jls-8.html#jls-8.4.9` },
    ],
    seeAlso: [
      { label: 'Java Core: overloading and overriding side by side', lessonId: jc('method-overloading-vs-method-overriding-a-comparison') },
      { label: 'Java Core: varargs methods', lessonId: jc('java-varargs') },
    ],
  },
  'call-by-value-in-java': {
    objectives: [
      'Explain why Java always passes arguments by value',
      'Predict when a method\'s change to an object is visible to the caller',
      'Show why reassigning a parameter does not affect the caller',
    ],
    references: [
      { label: 'dev.java: calling methods and constructors', url: `${DEV}language/oop/classes-objects/calling-methods-constructors/` },
    ],
  },
  'constructors-and-constructor-overloading': {
    objectives: [
      'Write constructors and know when the compiler adds a default one',
      'Overload constructors and chain them with this(...)',
      'Validate arguments so an object can never start in an invalid state',
    ],
    references: [
      { label: 'dev.java: providing constructors', url: `${DEV}language/oop/classes-objects/defining-constructors/` },
      { label: 'Java Language Specification 17: constructor declarations', url: `${JLS}jls-8.html#jls-8.8` },
    ],
    seeAlso: [
      { label: 'Java Core: this and constructor chaining', lessonId: jc('this-keyword') },
      { label: 'Java Core: super(...) and superclass constructors', lessonId: jc('super-keyword') },
    ],
  },
  'static-keyword': {
    objectives: [
      'Share fields and methods across all instances with static',
      'Explain what a static method cannot access directly',
      'Predict when static blocks run and how static methods are hidden',
    ],
    references: [
      { label: 'Java Tutorials: understanding class members', url: `${TUT}java/javaOO/classvars.html` },
      { label: 'Java Language Specification 17: static initializers', url: `${JLS}jls-8.html#jls-8.7` },
    ],
    seeAlso: [
      { label: 'Java Core: instance initializer blocks and initialisation order', lessonId: jc('instance-initializer-block') },
      { label: 'Java Core: local, instance and static variables', lessonId: 'lesson_java_core_java_variables' },
      { label: 'Java Core: super and hidden members', lessonId: 'lesson_java_core_super_keyword' },
    ],
  },
  'this-keyword': {
    objectives: [
      'Resolve a field hidden by a parameter with this.field',
      'Chain constructors with this(...)',
      'Reach the enclosing object from an inner class with Outer.this',
    ],
    references: [
      { label: 'Java Tutorials: using the this keyword', url: `${TUT}java/javaOO/thiskey.html` },
    ],
    seeAlso: [{ label: 'Java Core: constructors and overloading', lessonId: jc('constructors-and-constructor-overloading') }],
  },
  'java-inheritance': {
    objectives: [
      'Reuse a superclass with extends and model an is-a relationship',
      'Explain single inheritance of classes and multiple inheritance of interfaces',
      'Predict the order in which constructors run along a chain',
    ],
    references: [
      { label: 'dev.java: inheritance', url: `${DEV}language/oop/inheritance/what-is-inheritance/` },
      { label: 'dev.java: Object as a superclass', url: `${DEV}language/oop/inheritance/objects/` },
    ],
    seeAlso: [
      { label: 'Java Core: the super keyword', lessonId: jc('super-keyword') },
      { label: 'Python: inheritance', lessonId: py('inheritance') },
      { label: 'Java Core: abstract class or interface?', lessonId: 'lesson_java_core_abstract_class_vs_interface' },
    ],
  },
  'aggregation-in-java': {
    objectives: [
      'Model has-a relationships with fields',
      'Tell aggregation from composition by who owns the part\'s lifecycle',
      'Choose between has-a and is-a for a design',
    ],
    references: [
      { label: 'dev.java: creating classes', url: `${DEV}language/oop/classes-objects/creating-classes/` },
    ],
  },
  'super-keyword': {
    objectives: [
      'Call a superclass constructor with super(...)',
      'Call an overridden method or read a hidden field with super',
      'Explain why fields are hidden, not overridden',
    ],
    references: [
      { label: 'Java Tutorials: using the keyword super', url: `${TUT}java/IandI/super.html` },
      { label: 'Java Language Specification 17: explicit constructor invocations', url: `${JLS}jls-8.html#jls-8.8.7.1` },
    ],
    seeAlso: [
      { label: 'Java Core: inheritance basics', lessonId: jc('java-inheritance') },
      { label: 'Java Core: overriding rules', lessonId: jc('method-overriding') },
      { label: 'Java Core: initialisation order with instance initializer blocks', lessonId: 'lesson_java_core_instance_initializer_block' },
      { label: 'Java Core: constructors and this(...) chaining', lessonId: 'lesson_java_core_constructors_and_constructor_overloading' },
      { label: 'Java Core: static members, which cannot use super', lessonId: 'lesson_java_core_static_keyword' },
    ],
  },
  'polymorphism-in-java-an-overview': {
    objectives: [
      'Define polymorphism and its two forms in Java',
      'Separate what the declared type allows from what the object does',
      'See how polymorphism makes designs extensible',
    ],
    references: [
      { label: 'dev.java: polymorphism', url: `${DEV}language/oop/inheritance/polymorphism/` },
    ],
    seeAlso: [
      { label: 'Java Core: dynamic dispatch in detail', lessonId: jc('runtime-polymorphism-and-dynamic-binding') },
      { label: 'Java Core: overriding rules', lessonId: jc('method-overriding') },
      { label: 'Java Core: overloading versus overriding', lessonId: jc('method-overloading-vs-method-overriding-a-comparison') },
    ],
  },
  'method-overriding': {
    objectives: [
      'Apply the rules for a legal override: signature, return type, access and exceptions',
      'Explain why static, final and private methods cannot be overridden',
      'Use @Override and call the parent version with super',
    ],
    references: [
      { label: 'dev.java: overriding and hiding methods', url: `${DEV}language/oop/inheritance/overriding/` },
      { label: 'Java Language Specification 17: overriding', url: `${JLS}jls-8.html#jls-8.4.8.1` },
    ],
    seeAlso: [
      { label: 'Java Core: polymorphism overview', lessonId: jc('polymorphism-in-java-an-overview') },
      { label: 'Java Core: exception rules for overriding methods', lessonId: jc('exception-handling-rules-with-method-overriding') },
    ],
  },
  'runtime-polymorphism-and-dynamic-binding': {
    objectives: [
      'Explain dynamic method dispatch through an upcast reference',
      'Tell static binding from dynamic binding',
      'Predict which members are polymorphic and which are not',
    ],
    references: [
      { label: 'dev.java: polymorphism', url: `${DEV}language/oop/inheritance/polymorphism/` },
      { label: 'Java Language Specification 17: runtime evaluation of method invocation', url: `${JLS}jls-15.html#jls-15.12.4` },
    ],
    seeAlso: [
      { label: 'Java Core: polymorphism overview', lessonId: jc('polymorphism-in-java-an-overview') },
      { label: 'Java Core: instanceof and downcasting', lessonId: jc('instanceof-and-downcasting') },
    ],
  },
  'instance-initializer-block': {
    objectives: [
      'Write an instance initializer block and know when it runs',
      'Trace the full initialisation order with static blocks, fields and constructors',
    ],
    references: [
      { label: 'Java Language Specification 17: instance initializers', url: `${JLS}jls-8.html#jls-8.6` },
      { label: 'Java Language Specification 17: creation of new class instances', url: `${JLS}jls-12.html#jls-12.5` },
    ],
    seeAlso: [{ label: 'Java Core: static blocks and static members', lessonId: jc('static-keyword') }],
  },
  'abstraction-and-abstract-classes': {
    objectives: [
      'Declare abstract classes and abstract methods',
      'Implement every inherited abstract method in a concrete subclass',
      'Use abstraction to hide implementation details behind a contract',
    ],
    references: [
      { label: 'dev.java: abstract methods and classes', url: `${DEV}language/oop/inheritance/abstract-classes/` },
    ],
    seeAlso: [{ label: 'Java Core: abstract class or interface?', lessonId: jc('abstract-class-vs-interface') }],
  },
  'interfaces-in-java': {
    objectives: [
      'Declare and implement interfaces',
      'Add behaviour with default and static methods',
      'Resolve a conflict between two default methods',
    ],
    references: [
      { label: 'dev.java: interfaces', url: `${DEV}language/oop/interfaces/defining-interfaces/` },
      { label: 'dev.java: using an interface as a type', url: `${DEV}language/oop/interfaces/interfaces-as-a-type/` },
    ],
    seeAlso: [{ label: 'Java Core: abstract class or interface?', lessonId: jc('abstract-class-vs-interface') }],
  },
  'abstract-class-vs-interface': {
    objectives: [
      'Compare abstract classes and interfaces on state, constructors and members',
      'Choose between them for an is-a or a can-do relationship',
    ],
    references: [
      { label: 'dev.java: abstract methods and classes', url: `${DEV}language/oop/inheritance/abstract-classes/` },
      { label: 'dev.java: interfaces', url: `${DEV}language/oop/interfaces/defining-interfaces/` },
    ],
    seeAlso: [
      { label: 'Java Core: interfaces in depth', lessonId: jc('interfaces-in-java') },
      { label: 'Java Core: abstract classes in depth', lessonId: jc('abstraction-and-abstract-classes') },
      { label: 'Java Core: inheritance basics', lessonId: jc('java-inheritance') },
    ],
  },
  encapsulation: {
    objectives: [
      'Hide fields behind getters and setters',
      'Validate data when it is written',
      'Make read-only and write-only properties',
    ],
    references: [
      { label: 'Java Tutorials: controlling access to members', url: `${TUT}java/javaOO/accesscontrol.html` },
    ],
    seeAlso: [{ label: 'Java Core: building immutable classes', lessonId: jc('how-to-create-an-immutable-class-in-java') }],
  },
  'packages-and-access-modifiers': {
    objectives: [
      'Group types into packages and import them',
      'Apply private, package-private, protected and public access',
    ],
    references: [
      { label: 'dev.java: packages', url: `${DEV}language/oop/packages/` },
      { label: 'Java Language Specification 17: access control', url: `${JLS}jls-6.html#jls-6.6` },
    ],
  },
  'java-final-keyword': {
    objectives: [
      'Make variables, methods and classes final',
      'Explain why a final reference can still point to a changing object',
    ],
    references: [
      { label: 'Java Language Specification 17: final variables', url: `${JLS}jls-4.html#jls-4.12.4` },
      { label: 'Java Tutorials: writing final classes and methods', url: `${TUT}java/IandI/final.html` },
    ],
  },
  'object-class-and-its-methods': {
    objectives: [
      'Use the methods every class inherits from Object',
      'Override equals and hashCode together according to their contract',
      'Write those overrides with Objects.equals and Objects.hash',
    ],
    references: [
      { label: 'dev.java: Object as a superclass', url: `${DEV}language/oop/inheritance/objects/` },
      { label: 'Java 17 API: Object', url: `${API}java/lang/Object.html` },
    ],
  },
  'object-cloning': {
    objectives: [
      'Implement clone() with Cloneable and super.clone()',
      'Tell a shallow copy from a deep copy',
      'Choose a copy constructor as a simpler alternative',
    ],
    references: [
      { label: 'Java 17 API: Object.clone', url: `${API}java/lang/Object.html#clone()` },
      { label: 'Java 17 API: Cloneable', url: `${API}java/lang/Cloneable.html` },
    ],
  },
  'wrapper-classes': {
    objectives: [
      'Use wrapper classes where objects are required, such as in collections',
      'Predict autoboxing and unboxing',
      'Compare wrapper values with equals() rather than ==',
    ],
    references: [
      { label: 'dev.java: autoboxing and unboxing', url: `${DEV}language/constructs/numbers-strings/autoboxing/` },
      { label: 'Java 17 API: Integer.valueOf and its cache', url: `${API}java/lang/Integer.html#valueOf(int)` },
    ],
  },
  'java-math-class-and-utility-methods': {
    objectives: [
      'Use the common Math methods for powers, roots, absolute values and limits',
      'Tell round, floor, ceil and rint apart',
      'Scale Math.random() to a range of integers',
    ],
    references: [
      { label: 'Java 17 API: Math', url: `${API}java/lang/Math.html` },
      { label: 'dev.java: numbers', url: `${DEV}language/constructs/numbers-strings/numbers/` },
    ],
  },
  'strictfp-keyword-in-java': {
    objectives: [
      'Explain the problem strictfp was added to solve',
      'Know where strictfp is allowed',
      'Explain why it has no effect from Java 17 onwards',
    ],
    references: [
      { label: 'JEP 306: restore always-strict floating-point semantics', url: 'https://openjdk.org/jeps/306' },
    ],
  },
  'java-varargs': {
    objectives: [
      'Declare a varargs parameter and use it as an array',
      'Call a varargs method with values, an array or nothing',
      'Predict overload resolution when a fixed-arity method also matches',
    ],
    references: [
      { label: 'Java Language Specification 17: formal parameters', url: `${JLS}jls-8.html#jls-8.4.1` },
    ],
    seeAlso: [{ label: 'Java Core: methods and overloading', lessonId: jc('java-methods-and-method-overloading') }],
  },
  'static-import': {
    objectives: [
      'Import single static members and all static members of a class',
      'Decide when static imports help readability and when they hurt it',
    ],
    references: [
      { label: 'Java Language Specification 17: single-static-import declarations', url: `${JLS}jls-7.html#jls-7.5.3` },
    ],
  },
  'instanceof-and-downcasting': {
    objectives: [
      'Tell safe upcasting from risky downcasting',
      'Guard a downcast with instanceof to avoid ClassCastException',
      'Combine the check and the cast with pattern matching for instanceof',
    ],
    references: [
      { label: 'dev.java: using pattern matching', url: `${DEV}language/fp/pattern-matching/` },
      { label: 'Java Language Specification 17: the instanceof operator', url: `${JLS}jls-15.html#jls-15.20.2` },
    ],
    seeAlso: [{ label: 'Java Core: dynamic dispatch through parent references', lessonId: jc('runtime-polymorphism-and-dynamic-binding') }],
  },
  'nested-and-inner-classes': {
    objectives: [
      'Tell static nested, inner, local and anonymous classes apart',
      'Decide which kind of nested class fits a design',
      'Replace an anonymous class with a lambda where possible',
    ],
    references: [
      { label: 'dev.java: nested classes', url: `${DEV}language/oop/classes-objects/nested-classes/` },
      { label: 'dev.java: when to use nested, local and anonymous classes', url: `${DEV}language/oop/classes-objects/design-best-practices/` },
    ],
    seeAlso: [{ label: 'Java Core: lambda expressions', lessonId: jc('lambda-expressions') }],
  },
  'nested-interfaces-in-java': {
    objectives: [
      'Declare an interface inside a class or another interface',
      'Refer to a nested interface from outside as Outer.Inner',
      'Use nested interfaces for listener and callback contracts',
    ],
    references: [
      { label: 'Java Language Specification 17: member type declarations', url: `${JLS}jls-8.html#jls-8.5` },
    ],
  },
  'method-overloading-vs-method-overriding-a-comparison': {
    objectives: [
      'Compare overloading and overriding on where, when and how each is resolved',
      'Spot whether a method overloads, overrides or hides another',
    ],
    references: [
      { label: 'Java Language Specification 17: overloading', url: `${JLS}jls-8.html#jls-8.4.9` },
      { label: 'Java Language Specification 17: overriding', url: `${JLS}jls-8.html#jls-8.4.8.1` },
    ],
    seeAlso: [
      { label: 'Java Core: overloading in detail', lessonId: jc('java-methods-and-method-overloading') },
      { label: 'Java Core: overriding rules in detail', lessonId: jc('method-overriding') },
      { label: 'Java Core: polymorphism overview', lessonId: 'lesson_java_core_polymorphism_in_java_an_overview' },
      { label: 'Java Core: dynamic dispatch at runtime', lessonId: 'lesson_java_core_runtime_polymorphism_and_dynamic_binding' },
    ],
  },
  'exception-handling-basics': {
    objectives: [
      'Explain what an exception is and how it disrupts normal flow',
      'Trace an unhandled exception up the call stack',
    ],
    references: [
      { label: 'dev.java: what is an exception?', url: `${DEV}language/annotations-exceptions/exceptions/what-is-an-exception/` },
    ],
  },
  'try-catch-and-finally': {
    objectives: [
      'Order catch blocks from specific to general',
      'Predict when finally runs, even after return',
      'Close resources with try-with-resources and handle several types with multi-catch',
    ],
    references: [
      { label: 'dev.java: catching and handling exceptions', url: `${DEV}language/annotations-exceptions/exceptions/catching-handling/` },
      { label: 'Java Language Specification 17: try-with-resources', url: `${JLS}jls-14.html#jls-14.20.3` },
    ],
  },
  'throw-and-throws': {
    objectives: [
      'Throw an exception object with throw',
      'Declare checked exceptions with throws',
      'Follow a checked exception up the call chain until it is handled',
    ],
    references: [
      { label: 'dev.java: throwing exceptions', url: `${DEV}language/annotations-exceptions/exceptions/throwing/` },
    ],
  },
  'exception-propagation-and-nested-try-blocks': {
    objectives: [
      'Trace propagation frame by frame until a matching catch',
      'Predict which handler catches an exception in nested try blocks',
      'Predict the order in which finally blocks run during propagation',
    ],
    references: [
      { label: 'Java Language Specification 17: run-time handling of an exception', url: `${JLS}jls-11.html#jls-11.3` },
    ],
  },
  'final-vs-finally-vs-finalize': {
    objectives: [
      'Tell the final keyword, the finally block and the finalize() method apart',
      'Replace finalize() with try-with-resources and AutoCloseable',
    ],
    references: [
      { label: 'Java 17 API: Object.finalize (deprecated)', url: `${API}java/lang/Object.html#finalize()` },
      { label: 'Java 17 API: AutoCloseable', url: `${API}java/lang/AutoCloseable.html` },
    ],
  },
  'exception-handling-rules-with-method-overriding': {
    objectives: [
      'Apply the checked-exception rule for overriding methods',
      'Explain why the rule protects callers that use a superclass reference',
    ],
    references: [
      { label: 'Java Language Specification 17: requirements in overriding', url: `${JLS}jls-8.html#jls-8.4.8.3` },
    ],
    seeAlso: [{ label: 'Java Core: general overriding rules', lessonId: jc('method-overriding') }],
  },
  'custom-exceptions': {
    objectives: [
      'Create checked and unchecked custom exceptions',
      'Pass the message and cause to the superclass constructor',
      'Choose checked or unchecked for a given failure',
    ],
    references: [
      { label: 'dev.java: throwing exceptions', url: `${DEV}language/annotations-exceptions/exceptions/throwing/` },
      { label: 'dev.java: unchecked exceptions, the controversy', url: `${DEV}language/annotations-exceptions/exceptions/unchecked-exception-controversy/` },
    ],
  },
  'checked-vs-unchecked-exceptions': {
    objectives: [
      'Classify an exception as checked or unchecked',
      'Explain why the compiler enforces handling only for checked exceptions',
      'Place Error in the picture as a third category',
    ],
    references: [
      { label: 'Java Language Specification 17: kinds of exceptions', url: `${JLS}jls-11.html#jls-11.1.1` },
      { label: 'dev.java: unchecked exceptions, the controversy', url: `${DEV}language/annotations-exceptions/exceptions/unchecked-exception-controversy/` },
    ],
  },
  'exception-hierarchy': {
    objectives: [
      'Draw the hierarchy from Throwable through Exception and Error',
      'Predict which exceptions a catch block matches',
    ],
    references: [
      { label: 'Java 17 API: Throwable', url: `${API}java/lang/Throwable.html` },
      { label: 'Java Language Specification 17: kinds and causes of exceptions', url: `${JLS}jls-11.html#jls-11.1` },
    ],
  },
  'multithreading-basics-and-thread-life-cycle': {
    objectives: [
      'Tell processes from threads and what they share',
      'Name the thread states and the transitions between them',
    ],
    references: [
      { label: 'Java 17 API: Thread.State', url: `${API}java/lang/Thread.State.html` },
      { label: 'Java Tutorials: processes and threads', url: `${TUT}essential/concurrency/procthread.html` },
    ],
    seeAlso: [{ label: 'Java Core: multitasking versus multithreading', lessonId: jc('multitasking-vs-multithreading-in-java') }],
  },
  'creating-threads-thread-class-vs-runnable': {
    objectives: [
      'Create threads by extending Thread and by implementing Runnable',
      'Explain why Runnable is usually preferred',
      'Show why calling run() directly does not start a new thread',
    ],
    references: [
      { label: 'Java Tutorials: defining and starting a thread', url: `${TUT}essential/concurrency/runthread.html` },
    ],
  },
  'thread-priority-and-sleep': {
    objectives: [
      'Set thread priorities and treat them as hints',
      'Pause a thread with sleep() and handle InterruptedException',
      'Explain why sleep() keeps any locks the thread holds',
    ],
    references: [
      { label: 'Java Tutorials: pausing execution with sleep', url: `${TUT}essential/concurrency/sleep.html` },
      { label: 'Java 17 API: Thread', url: `${API}java/lang/Thread.html` },
    ],
  },
  'daemon-threads-thread-naming-and-start-vs-run': {
    objectives: [
      'Create daemon threads and know when the JVM exits',
      'Name threads for easier debugging',
      'Explain why a thread can be started only once',
    ],
    references: [
      { label: 'Java 17 API: Thread.setDaemon', url: `${API}java/lang/Thread.html#setDaemon(boolean)` },
    ],
  },
  'thread-scheduler-threadgroup-and-shutdown-hooks-in-java': {
    objectives: [
      'Explain why thread scheduling order cannot be relied on',
      'Recognise ThreadGroup as a legacy grouping tool',
      'Register cleanup code with a shutdown hook and know when it runs',
    ],
    references: [
      { label: 'Java 17 API: Runtime.addShutdownHook', url: `${API}java/lang/Runtime.html#addShutdownHook(java.lang.Thread)` },
      { label: 'Java 17 API: ThreadGroup', url: `${API}java/lang/ThreadGroup.html` },
    ],
  },
  'multitasking-vs-multithreading-in-java': {
    objectives: [
      'Compare process-based and thread-based multitasking',
      'Explain why shared memory makes threads light but needs synchronization',
    ],
    references: [
      { label: 'Java Tutorials: processes and threads', url: `${TUT}essential/concurrency/procthread.html` },
    ],
    seeAlso: [{ label: 'Java Core: thread states and life cycle', lessonId: jc('multithreading-basics-and-thread-life-cycle') }],
  },
  synchronization: {
    objectives: [
      'Recognise a race condition on shared state',
      'Protect shared state with synchronized methods and blocks',
      'Tell instance locks from the class lock used by static synchronized methods',
    ],
    references: [
      { label: 'Java Tutorials: synchronization', url: `${TUT}essential/concurrency/sync.html` },
      { label: 'Java Language Specification 17: synchronization', url: `${JLS}jls-17.html#jls-17.1` },
    ],
    seeAlso: [{ label: 'Java Core: reentrant locks and interrupting threads', lessonId: jc('advanced-synchronization-reentrant-locks-and-interrupting-threads') }],
  },
  'advanced-synchronization-reentrant-locks-and-interrupting-threads': {
    objectives: [
      'Lock on a chosen object for finer-grained control',
      'Explain why intrinsic locks are reentrant',
      'Stop a thread cooperatively with interrupt()',
    ],
    references: [
      { label: 'Java Tutorials: interrupts', url: `${TUT}essential/concurrency/interrupt.html` },
      { label: 'Java 17 API: ReentrantLock', url: `${API}java/util/concurrent/locks/ReentrantLock.html` },
    ],
    seeAlso: [{ label: 'Java Core: synchronization basics', lessonId: jc('synchronization') }],
  },
  'inter-thread-communication-wait-notify-notifyall': {
    objectives: [
      'Coordinate threads with wait(), notify() and notifyAll() inside synchronized code',
      'Re-check the waiting condition in a loop to handle spurious wakeups',
      'Build a producer-consumer exchange',
    ],
    references: [
      { label: 'Java Tutorials: guarded blocks', url: `${TUT}essential/concurrency/guardmeth.html` },
      { label: 'Java Language Specification 17: wait sets and notification', url: `${JLS}jls-17.html#jls-17.2` },
    ],
  },
  deadlock: {
    objectives: [
      'Name the four conditions needed for deadlock',
      'Reproduce a deadlock with two locks taken in opposite order',
      'Prevent deadlock with lock ordering or tryLock with a timeout',
    ],
    references: [
      { label: 'Java Tutorials: deadlock', url: `${TUT}essential/concurrency/deadlock.html` },
      { label: 'Java 17 API: Lock.tryLock', url: `${API}java/util/concurrent/locks/Lock.html#tryLock(long,java.util.concurrent.TimeUnit)` },
    ],
    seeAlso: [{ label: 'SQL: locking and database deadlocks', lessonId: 'lesson_database_sql_locking_concepts' }],
  },
  'thread-pool-and-the-executor-framework': {
    objectives: [
      'Reuse worker threads with an ExecutorService',
      'Pick a pool type from the Executors factory methods',
      'Submit tasks, collect results and shut the pool down',
    ],
    references: [
      { label: 'Java Tutorials: executors', url: `${TUT}essential/concurrency/executors.html` },
      { label: 'Java 17 API: ExecutorService', url: `${API}java/util/concurrent/ExecutorService.html` },
    ],
  },
  'callable-future-and-completablefuture': {
    objectives: [
      'Return a value from a background task with Callable and Future',
      'Handle timeouts and ExecutionException when calling get()',
      'Compose asynchronous steps with CompletableFuture',
    ],
    references: [
      { label: 'Java 17 API: Future', url: `${API}java/util/concurrent/Future.html` },
      { label: 'Java 17 API: CompletableFuture', url: `${API}java/util/concurrent/CompletableFuture.html` },
    ],
  },
  'java-memory-management-stack-vs-heap': {
    objectives: [
      'Tell what is stored on the stack and what on the heap',
      'Explain StackOverflowError and OutOfMemoryError',
    ],
    references: [
      { label: 'Java Virtual Machine Specification 17: run-time data areas', url: 'https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.5' },
      { label: 'dev.java: introduction to memory management', url: `${DEV}jvm/tool/garbage-collection/intro/` },
    ],
  },
  'garbage-collection-in-java': {
    objectives: [
      'Explain reachability from GC roots and mark-and-sweep',
      'Explain why System.gc() is only a request',
      'Recognise memory leaks that garbage collection cannot fix',
    ],
    references: [
      { label: 'dev.java: garbage collection concepts and JVM collectors', url: `${DEV}jvm/tool/garbage-collection/java-specifics/` },
      { label: 'HotSpot garbage collection tuning guide (Java 17)', url: 'https://docs.oracle.com/en/java/javase/17/gctuning/introduction-garbage-collection-tuning.html' },
    ],
  },
  'volatile-keyword-in-java': {
    objectives: [
      'Explain the visibility problem volatile solves',
      'Explain why volatile does not make i++ atomic',
      'Use a volatile flag to stop a worker thread',
    ],
    references: [
      { label: 'Java Language Specification 17: volatile fields', url: `${JLS}jls-8.html#jls-8.3.1.4` },
      { label: 'Java Tutorials: atomic access', url: `${TUT}essential/concurrency/atomic.html` },
    ],
  },
  'transient-keyword-in-java': {
    objectives: [
      'Exclude a field from serialization with transient',
      'Predict the value of a transient field after deserialization',
      'Choose which fields should be transient: secrets, derived data and resources',
    ],
    references: [
      { label: 'Java Language Specification 17: transient fields', url: `${JLS}jls-8.html#jls-8.3.1.3` },
    ],
    seeAlso: [{ label: 'Java Core: the whole serialization process', lessonId: jc('serialization') }],
  },
  'collections-framework-overview': {
    objectives: [
      'Map the Collection, List, Set, Queue and Map interfaces',
      'Program against interfaces so implementations can be swapped',
      'Use the algorithms in the Collections class',
    ],
    references: [
      { label: 'dev.java: the Collections Framework', url: `${DEV}api/collections-and-streams/collections-framework/intro/` },
      { label: 'dev.java: the collection hierarchy', url: `${DEV}api/collections-and-streams/collections-framework/organization/` },
    ],
  },
  'list-interface-arraylist-linkedlist-vector': {
    objectives: [
      'Compare ArrayList and LinkedList for access and insertion',
      'Explain why Vector is a legacy choice',
    ],
    references: [
      { label: 'dev.java: extending Collection with List', url: `${DEV}api/collections-and-streams/collections-framework/lists/` },
      { label: 'dev.java: choosing between ArrayList and LinkedList', url: `${DEV}api/collections-and-streams/collections-framework/arraylist-vs-linkedlist/` },
    ],
  },
  'set-interface-hashset-linkedhashset-treeset': {
    objectives: [
      'Pick HashSet, LinkedHashSet or TreeSet by ordering and speed',
      'Explain how each set decides that two elements are duplicates',
    ],
    references: [
      { label: 'dev.java: Set, SortedSet and NavigableSet', url: `${DEV}api/collections-and-streams/collections-framework/sets/` },
    ],
  },
  'map-interface-hashmap-linkedhashmap-treemap-hashtable': {
    objectives: [
      'Pick HashMap, LinkedHashMap or TreeMap by ordering needs',
      'Know which maps allow null keys and values',
      'Explain why Hashtable is legacy',
    ],
    references: [
      { label: 'dev.java: using maps to store key-value pairs', url: `${DEV}api/collections-and-streams/collections-framework/maps/` },
      { label: 'dev.java: SortedMap and NavigableMap', url: `${DEV}api/collections-and-streams/collections-framework/sorted-maps/` },
    ],
    seeAlso: [{ label: 'Java Core: how HashMap works inside', lessonId: jc('how-hashmap-works-internally') }],
  },
  'how-hashmap-works-internally': {
    objectives: [
      'Trace how a key\'s hashCode selects a bucket',
      'Explain collision chaining and when a bucket becomes a tree',
      'Explain resizing, load factor and the equals and hashCode contract',
    ],
    references: [
      { label: 'Java 17 API: HashMap', url: `${API}java/util/HashMap.html` },
      { label: 'dev.java: choosing immutable types for keys', url: `${DEV}api/collections-and-streams/collections-framework/choosing-keys/` },
    ],
    seeAlso: [{ label: 'Java Core: choosing a Map implementation', lessonId: jc('map-interface-hashmap-linkedhashmap-treemap-hashtable') }],
  },
  'queue-and-deque-priorityqueue-arraydeque': {
    objectives: [
      'Use the throwing and value-returning Queue methods',
      'Process elements in priority order with PriorityQueue',
      'Use ArrayDeque as a queue and as a stack',
    ],
    references: [
      { label: 'dev.java: stacks and queues', url: `${DEV}api/collections-and-streams/collections-framework/stacks-queues/` },
    ],
  },
  'iterator-and-listiterator': {
    objectives: [
      'Traverse and remove elements safely with an Iterator',
      'Move both ways and edit a list with ListIterator',
    ],
    references: [
      { label: 'dev.java: iterating over a collection', url: `${DEV}api/collections-and-streams/collections-framework/iterating/` },
      { label: 'Java 17 API: ListIterator', url: `${API}java/util/ListIterator.html` },
    ],
    seeAlso: [{ label: 'Java Core: fail-fast and fail-safe iterators', lessonId: jc('collections-utility-methods-and-fail-fast-vs-fail-safe-iterators') }],
  },
  'comparable-vs-comparator': {
    objectives: [
      'Give a class a natural ordering with Comparable',
      'Define other orderings with Comparator',
      'Build multi-field sorts with comparing, thenComparing and reversed',
    ],
    references: [
      { label: 'dev.java: writing and combining comparators', url: `${DEV}language/fp/lambdas/writing-comparators/` },
      { label: 'Java 17 API: Comparator', url: `${API}java/util/Comparator.html` },
    ],
  },
  'generics-in-java': {
    objectives: [
      'Write generic classes and methods',
      'Explain type erasure and the restrictions it causes',
      'Use bounded types and the extends and super wildcards',
    ],
    references: [
      { label: 'dev.java: introducing generics', url: `${DEV}language/fp/generics/intro/` },
      { label: 'dev.java: wildcards', url: `${DEV}language/fp/generics/wildcards/` },
      { label: 'dev.java: type erasure', url: `${DEV}language/fp/generics/type-erasure/` },
    ],
  },
  'collections-utility-methods-and-fail-fast-vs-fail-safe-iterators': {
    objectives: [
      'Use Collections helpers such as sort, reverse and unmodifiable wrappers',
      'Explain how fail-fast iterators detect changes',
      'Remove elements during iteration safely',
    ],
    references: [
      { label: 'Java 17 API: Collections', url: `${API}java/util/Collections.html` },
      { label: 'Java 17 API: ConcurrentModificationException', url: `${API}java/util/ConcurrentModificationException.html` },
    ],
    seeAlso: [
      { label: 'Java Core: Iterator and ListIterator', lessonId: jc('iterator-and-listiterator') },
      { label: 'Java Core: concurrent collections', lessonId: jc('concurrent-collections-concurrenthashmap-and-copyonwritearraylist') },
      { label: 'Java Core: the for-each loop and ConcurrentModificationException', lessonId: 'lesson_java_core_java_for_each_loop' },
    ],
  },
  'concurrent-collections-concurrenthashmap-and-copyonwritearraylist': {
    objectives: [
      'Explain why plain HashMap and ArrayList break under concurrent writes',
      'Use ConcurrentHashMap for shared maps and its atomic update methods',
      'Use CopyOnWriteArrayList for read-heavy lists such as listeners',
    ],
    references: [
      { label: 'Java 17 API: ConcurrentHashMap', url: `${API}java/util/concurrent/ConcurrentHashMap.html` },
      { label: 'Java 17 API: CopyOnWriteArrayList', url: `${API}java/util/concurrent/CopyOnWriteArrayList.html` },
    ],
    seeAlso: [{ label: 'Java Core: fail-fast iterators on ordinary collections', lessonId: jc('collections-utility-methods-and-fail-fast-vs-fail-safe-iterators') }],
  },
  'enummap-enumset-properties-class-and-how-hashset-works-internally': {
    objectives: [
      'Use EnumMap and EnumSet for enum keys and values',
      'Load and read configuration with Properties',
      'Explain how HashSet stores its elements in a HashMap',
    ],
    references: [
      { label: 'Java 17 API: EnumSet', url: `${API}java/util/EnumSet.html` },
      { label: 'Java 17 API: EnumMap', url: `${API}java/util/EnumMap.html` },
      { label: 'Java 17 API: Properties', url: `${API}java/util/Properties.html` },
    ],
  },
  'lambda-expressions': {
    objectives: [
      'Write lambdas in expression and block form',
      'Replace anonymous classes with lambdas for single-method interfaces',
      'Explain the effectively final rule for captured variables',
    ],
    references: [
      { label: 'dev.java: writing your first lambda expression', url: `${DEV}language/fp/lambdas/first-lambdas/` },
      { label: 'Java Language Specification 17: lambda expressions', url: `${JLS}jls-15.html#jls-15.27` },
    ],
    seeAlso: [{ label: 'Java Core: anonymous and other nested classes', lessonId: jc('nested-and-inner-classes') }],
  },
  'functional-interfaces': {
    objectives: [
      'Recognise a functional interface by its single abstract method',
      'Use Predicate, Function, Supplier, Consumer and BiFunction',
    ],
    references: [
      { label: 'dev.java: using lambdas in your application', url: `${DEV}language/fp/lambdas/functional-interfaces/` },
      { label: 'Java Language Specification 17: functional interfaces', url: `${JLS}jls-9.html#jls-9.8` },
    ],
  },
  'stream-api': {
    objectives: [
      'Build a stream pipeline from source to terminal operation',
      'Explain lazy evaluation of intermediate operations',
      'Explain why a stream can be consumed only once',
    ],
    references: [
      { label: 'dev.java: processing data with the Stream API', url: `${DEV}api/collections-and-streams/streams/map-filter-reduce/` },
      { label: 'dev.java: intermediate operations', url: `${DEV}api/collections-and-streams/streams/intermediate-operation/` },
    ],
  },
  'method-references': {
    objectives: [
      'Write the four kinds of method reference',
      'Decide when a method reference reads better than a lambda',
    ],
    references: [
      { label: 'dev.java: lambdas as method references', url: `${DEV}language/fp/lambdas/method-references/` },
    ],
  },
  'optional-class': {
    objectives: [
      'Return Optional to make a missing value explicit',
      'Create Optionals with of, ofNullable and empty',
      'Read values with map, orElse, orElseGet and ifPresent instead of get()',
    ],
    references: [
      { label: 'dev.java: using optionals', url: `${DEV}api/collections-and-streams/streams/optionals/` },
      { label: 'Java 17 API: Optional', url: `${API}java/util/Optional.html` },
    ],
  },
  'date-and-time-api': {
    objectives: [
      'Work with LocalDate, LocalTime and LocalDateTime',
      'Measure differences with Period and Duration',
      'Format and parse dates with DateTimeFormatter',
    ],
    references: [
      { label: 'dev.java: Date Time API overview', url: `${DEV}api/date-time-regex/date-time/intro/` },
      { label: 'dev.java: period and duration', url: `${DEV}api/date-time-regex/date-time/period-duration/` },
      { label: 'dev.java: parsing and formatting', url: `${DEV}api/date-time-regex/date-time/parsing-formatting/` },
    ],
  },
  'java-i-o-streams-fundamentals': {
    objectives: [
      'Tell byte streams from character streams',
      'Wrap streams in buffered versions to reduce I/O calls',
      'Open every stream with try-with-resources',
    ],
    references: [
      { label: 'dev.java: the main Java I/O concepts', url: `${DEV}api/io/java-io/intro/` },
      { label: 'dev.java: decorating I/O streams', url: `${DEV}api/io/java-io/reading-writing/decorating/` },
    ],
    seeAlso: [
      { label: 'Java Core: character stream classes', lessonId: jc('java-character-stream-classes-filereader-writer-bufferedreader-writer-chararrayreader-writer-stringreader-writer-and-printwriter') },
      { label: 'Java Core: everyday file handling', lessonId: jc('file-handling-file-filereader-filewriter-bufferedreader') },
    ],
  },
  'scanner-and-reading-user-input': {
    objectives: [
      'Read typed input with Scanner',
      'Fix the leftover newline after nextInt() and nextLine()',
      'Read whole lines faster with BufferedReader',
    ],
    references: [
      { label: 'Java 17 API: Scanner', url: `${API}java/util/Scanner.html` },
      { label: 'Java Tutorials: scanning', url: `${TUT}essential/io/scanning.html` },
    ],
  },
  'java-byte-stream-classes-fileinputstream-fileoutputstream-bufferedstream-bytearraystream-datastream-objectstream-and-printstream': {
    objectives: [
      'Read and write files byte by byte and through buffers',
      'Use in-memory byte streams',
      'Write primitives with Data streams and objects with Object streams',
    ],
    references: [
      { label: 'dev.java: reading and writing binary files', url: `${DEV}api/io/java-io/reading-writing/binary-files/` },
      { label: 'dev.java: in-memory I/O streams', url: `${DEV}api/io/java-io/reading-writing/in-memory/` },
    ],
    seeAlso: [{ label: 'Java Core: the matching character stream classes', lessonId: jc('java-character-stream-classes-filereader-writer-bufferedreader-writer-chararrayreader-writer-stringreader-writer-and-printwriter') }],
  },
  'java-character-stream-classes-filereader-writer-bufferedreader-writer-chararrayreader-writer-stringreader-writer-and-printwriter': {
    objectives: [
      'Read and write text with Reader and Writer classes',
      'Read line by line with BufferedReader',
      'Use in-memory character streams and PrintWriter',
    ],
    references: [
      { label: 'dev.java: reading and writing text files', url: `${DEV}api/io/java-io/reading-writing/buffered-text/` },
      { label: 'Java Tutorials: character streams', url: `${TUT}essential/io/charstreams.html` },
    ],
    seeAlso: [
      { label: 'Java Core: the matching byte stream classes', lessonId: jc('java-byte-stream-classes-fileinputstream-fileoutputstream-bufferedstream-bytearraystream-datastream-objectstream-and-printstream') },
      { label: 'Java Core: I/O stream fundamentals', lessonId: jc('java-i-o-streams-fundamentals') },
      { label: 'Java Core: everyday file handling with File and BufferedReader', lessonId: 'lesson_java_core_file_handling_file_filereader_filewriter_bufferedreader' },
    ],
  },
  'file-handling-file-filereader-filewriter-bufferedreader': {
    objectives: [
      'Check, create and delete files with the File class',
      'Read a text file line by line and write one with buffering',
    ],
    references: [
      { label: 'dev.java: reading and writing small files', url: `${DEV}api/io/java-io/reading-writing/small-files/` },
      { label: 'Java 17 API: File', url: `${API}java/io/File.html` },
    ],
    seeAlso: [
      { label: 'Java Core: NIO.2 paths, random access and zip files', lessonId: jc('advanced-file-handling-randomaccessfile-the-path-api-nio-2-and-zip-files') },
      { label: 'Java Core: all character stream classes', lessonId: 'lesson_java_core_java_character_stream_classes_filereader_writer_bufferedreader_writer_chararrayreader_writer_stringreader_writer_and_printwriter' },
      { label: 'Java Core: I/O stream fundamentals', lessonId: 'lesson_java_core_java_i_o_streams_fundamentals' },
    ],
  },
  'advanced-file-handling-randomaccessfile-the-path-api-nio-2-and-zip-files': {
    objectives: [
      'Seek and update data with RandomAccessFile',
      'Use Path and Files in place of the legacy File class',
      'Create and read zip archives with java.util.zip',
    ],
    references: [
      { label: 'dev.java: working with paths', url: `${DEV}api/io/java-io/file-system/path/` },
      { label: 'Java 17 API: RandomAccessFile', url: `${API}java/io/RandomAccessFile.html` },
      { label: 'Java 17 API: java.util.zip', url: `${API}java/util/zip/package-summary.html` },
    ],
  },
  serialization: {
    objectives: [
      'Make a class serializable and write and read objects',
      'Declare serialVersionUID to control compatibility',
      'Explain the security risk of deserializing untrusted data',
    ],
    references: [
      { label: 'Java Object Serialization Specification (Java 17)', url: 'https://docs.oracle.com/en/java/javase/17/docs/specs/serialization/index.html' },
      { label: 'Java 17 API: Serializable', url: `${API}java/io/Serializable.html` },
    ],
    seeAlso: [{ label: 'Java Core: excluding fields with transient', lessonId: jc('transient-keyword-in-java') }],
  },
  'modern-java-features-var-records-sealed-classes-pattern-matching-and-text-blocks': {
    objectives: [
      'Use var for local type inference',
      'Model data carriers with records',
      'Restrict a hierarchy with sealed classes and match on it',
      'Write multi-line strings with text blocks',
    ],
    references: [
      { label: 'dev.java: records', url: `${DEV}language/oop/records/` },
      { label: 'dev.java: using var', url: `${DEV}language/constructs/basics/using-var/` },
      { label: 'JEP 409: sealed classes', url: 'https://openjdk.org/jeps/409' },
    ],
  },
  'java-networking-sockets-url-urlconnection-httpurlconnection-and-inetaddress': {
    objectives: [
      'Exchange data over TCP with Socket and ServerSocket',
      'Make HTTP requests with URL and HttpURLConnection',
      'Resolve host names with InetAddress and choose HttpClient for modern HTTP',
    ],
    references: [
      { label: 'Java Tutorials: all about sockets', url: `${TUT}networking/sockets/index.html` },
      { label: 'Java 17 API: HttpClient', url: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpClient.html' },
    ],
    seeAlso: [{ label: 'Advanced Java: networking basics with Socket, ServerSocket and URL', lessonId: 'lesson_advanced_java_networking_basics_socket_serversocket_and_url' }],
  },
  'java-reflection-api-and-the-javap-tool': {
    objectives: [
      'Inspect fields, methods and constructors at runtime with reflection',
      'Explain what setAccessible(true) bypasses',
      'Read a class file\'s signatures and bytecode with javap',
    ],
    references: [
      { label: 'dev.java: introducing the Reflection API', url: `${DEV}api/reflection-method-handles/reflection/intro/` },
      { label: 'dev.java: javap, the disassembler', url: `${DEV}jvm/core-tools/javap/` },
    ],
  },
  'java-rmi-remote-method-invocation': {
    objectives: [
      'Build an RMI service from a remote interface, an implementation and the registry',
      'Explain how a stub turns a local call into a network call',
      'Explain why RMI is mostly replaced by REST, gRPC and messaging',
    ],
    references: [
      { label: 'Java Tutorials: RMI', url: `${TUT}rmi/index.html` },
    ],
  },
  'searching-algorithms-in-java-linear-search-and-binary-search': {
    objectives: [
      'Implement linear search and binary search',
      'Compare their time complexity',
      'Explain why binary search needs sorted input',
    ],
    references: [
      { label: 'Java 17 API: Arrays.binarySearch', url: `${API}java/util/Arrays.html#binarySearch(int%5B%5D,int)` },
    ],
    seeAlso: [{ label: 'Python: the same searches in Python', lessonId: py('searching-algorithms') }],
  },
  'sorting-algorithms-in-java-bubble-selection-insertion-and-merge-sort': {
    objectives: [
      'Implement bubble, selection, insertion and merge sort in Java',
      'Compare their time and space complexity',
      'Choose insertion sort for small or nearly sorted input',
    ],
    references: [
      { label: 'Java 17 API: Arrays.sort', url: `${API}java/util/Arrays.html#sort(int%5B%5D)` },
    ],
    seeAlso: [{ label: 'Python: sorting algorithms, including quick sort and heap sort', lessonId: py('sorting-algorithms') }],
  },
  'internationalization-i18n-in-java': {
    objectives: [
      'Represent a language and region with Locale',
      'Load translated text from ResourceBundle properties files',
      'Format numbers, currency and dates for a locale',
    ],
    references: [
      { label: 'Java Tutorials: internationalization', url: `${TUT}i18n/index.html` },
      { label: 'Java 17 API: ResourceBundle', url: `${API}java/util/ResourceBundle.html` },
    ],
    seeAlso: [{ label: 'Spring Boot: message bundles and locale resolution in web apps', lessonId: 'lesson_spring_boot_internationalization_i18n' }],
  },
}
