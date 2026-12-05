// Learning objectives, official documentation and cross-links for the Python course.
// References point at docs.python.org (tutorial, language reference and library), PEPs and the
// official documentation of each third-party library the lesson uses.
const PY = 'https://docs.python.org/3/'
const TUT = `${PY}tutorial/`
const REF = `${PY}reference/`
const LIB = `${PY}library/`
const FASTAPI = 'https://fastapi.tiangolo.com/'
const PANDAS = 'https://pandas.pydata.org/docs/'
const NUMPY = 'https://numpy.org/doc/stable/'
const SKLEARN = 'https://scikit-learn.org/stable/'
const py = (slug) => `lesson_python_${slug.replace(/-/g, '_')}`
const jc = (slug) => `lesson_java_core_${slug.replace(/-/g, '_')}`

export const pythonMeta = {
  'introduction-to-python': {
    objectives: [
      'Describe what kind of language Python is: interpreted, dynamically typed and multi-paradigm',
      'Name the main areas where Python is used',
      'Weigh slower raw execution against faster development',
    ],
    references: [
      { label: 'The Python Tutorial: whetting your appetite', url: `${TUT}appetite.html` },
      { label: 'Python documentation home', url: `${PY}index.html` },
    ],
  },
  'setting-up-the-python-environment': {
    objectives: [
      'Install Python and confirm the version from a terminal',
      'Run a saved .py file and use the REPL for quick experiments',
    ],
    references: [
      { label: 'Python setup and usage', url: `${PY}using/index.html` },
      { label: 'The Python Tutorial: using the interpreter', url: `${TUT}interpreter.html` },
    ],
  },
  'python-ides-and-tools': {
    objectives: [
      'Choose between VS Code, PyCharm and Jupyter notebooks for a task',
      'Select the project\'s virtual environment as the interpreter',
      'Use a debugger and a formatter or linter such as Ruff from the start',
    ],
    references: [
      { label: 'VS Code: Python tutorial', url: 'https://code.visualstudio.com/docs/python/python-tutorial' },
      { label: 'Ruff documentation', url: 'https://docs.astral.sh/ruff/' },
    ],
  },
  'hello-world-program': {
    objectives: [
      'Write and run a first program with print()',
      'Control output with print()\'s sep and end parameters',
      'Structure a script with main() and the __name__ == "__main__" guard',
    ],
    references: [
      { label: 'Python built-in functions: print', url: `${PY}builtins/functions.html#print` },
      { label: 'Python library: __main__', url: `${LIB}__main__.html` },
    ],
  },
  syntax: {
    objectives: [
      'Define code blocks with indentation instead of braces',
      'Explain where statements end and when semicolons are allowed',
      'Run code as a script or interactively in the REPL',
    ],
    references: [
      { label: 'Python reference: line structure and indentation', url: `${REF}lexical_analysis.html#indentation` },
      { label: 'The Python Tutorial: an informal introduction', url: `${TUT}introduction.html` },
    ],
  },
  'keywords-and-identifiers': {
    objectives: [
      'Recognise Python keywords and soft keywords',
      'Write valid identifiers and follow PEP 8 naming',
      'Avoid shadowing built-in names',
    ],
    references: [
      { label: 'Python reference: keywords', url: `${REF}lexical_analysis.html#keywords` },
      { label: 'PEP 8: naming conventions', url: 'https://peps.python.org/pep-0008/#naming-conventions' },
    ],
    seeAlso: [
      { label: 'Python: variables and assignment', lessonId: py('variables') },
      { label: 'Java Core: identifiers in Java', lessonId: jc('identifiers-in-java') },
    ],
  },
  'comments-and-docstrings': {
    objectives: [
      'Write comments that explain why, not what',
      'Document modules, functions and classes with docstrings',
      'Read docstrings with help() and __doc__',
    ],
    references: [
      { label: 'PEP 257: docstring conventions', url: 'https://peps.python.org/pep-0257/' },
      { label: 'The Python Tutorial: documentation strings', url: `${TUT}controlflow.html#documentation-strings` },
    ],
    seeAlso: [{ label: 'Java Core: comments and Javadoc', lessonId: jc('java-comments') }],
  },
  'input-and-output': {
    objectives: [
      'Read input with input() and convert it to numbers',
      'Re-ask for input in a loop until it is valid',
      'Format output with f-string format specifiers',
    ],
    references: [
      { label: 'Python built-in functions: input', url: `${PY}builtins/functions.html#input` },
      { label: 'The Python Tutorial: fancier output formatting', url: `${TUT}inputoutput.html#fancier-output-formatting` },
    ],
  },
  variables: {
    objectives: [
      'Create and reassign variables without declaring a type',
      'Use multiple assignment and swap values in one line',
      'Name variables in snake_case',
    ],
    references: [
      { label: 'Python reference: naming and binding', url: `${REF}executionmodel.html#naming-and-binding` },
      { label: 'PEP 8: naming conventions', url: 'https://peps.python.org/pep-0008/#naming-conventions' },
    ],
    seeAlso: [{ label: 'Python: keywords and identifiers', lessonId: py('keywords-and-identifiers') }],
  },
  'data-types': {
    objectives: [
      'Name the core built-in types: int, float, str, bool, None and complex',
      'Check types with type() and isinstance() and know which to prefer',
      'Explain what None means and how it differs from 0 or an empty string',
    ],
    references: [
      { label: 'Python library: built-in types', url: `${PY}builtins/stdtypes.html` },
    ],
    seeAlso: [{ label: 'Python: converting between types', lessonId: py('type-casting') }],
  },
  literals: {
    objectives: [
      'Write integer literals in decimal, binary, octal and hex',
      'Use raw, formatted and bytes string prefixes',
      'Tell an empty dict literal from an empty set',
    ],
    references: [
      { label: 'Python reference: literals', url: `${REF}lexical_analysis.html#literals` },
    ],
  },
  'numbers-and-math': {
    objectives: [
      'Predict the results of /, // and %',
      'Explain banker\'s rounding in round()',
      'Compare floats with math.isclose and handle money with Decimal',
    ],
    references: [
      { label: 'Python library: numeric types', url: `${PY}builtins/stdtypes.html#numeric-types-int-float-complex` },
      { label: 'The Python Tutorial: floating-point arithmetic', url: `${TUT}floatingpoint.html` },
      { label: 'Python library: decimal', url: `${LIB}decimal.html` },
    ],
  },
  'booleans-and-none': {
    objectives: [
      'Predict which values are truthy and which are falsy',
      'Use the operand-returning behaviour of and and or',
      'Test for None with is and is not',
    ],
    references: [
      { label: 'Python library: truth value testing', url: `${PY}builtins/stdtypes.html#truth-value-testing` },
      { label: 'Python library: boolean operations', url: `${PY}builtins/stdtypes.html#boolean-operations-and-or-not` },
    ],
  },
  'type-casting': {
    objectives: [
      'Convert values explicitly with int(), float(), str() and the collection constructors',
      'Parse and format numbers in other bases',
      'Handle ValueError and TypeError from bad conversions',
    ],
    references: [
      { label: 'Python built-in functions: int', url: `${PY}builtins/functions.html#int` },
      { label: 'Python built-in functions', url: `${PY}builtins/functions.html` },
    ],
    seeAlso: [{ label: 'Python: the built-in data types', lessonId: py('data-types') }],
  },
  operators: {
    objectives: [
      'Use arithmetic operators, including floor division and exponentiation',
      'Combine conditions with and, or and not',
      'Tell value equality (==) from identity (is)',
    ],
    references: [
      { label: 'Python reference: operator precedence', url: `${REF}expressions.html#operator-precedence` },
      { label: 'Python reference: comparisons', url: `${REF}expressions.html#comparisons` },
    ],
    seeAlso: [{ label: 'Java Core: operators in Java', lessonId: jc('java-operators') }],
  },
  'control-flow': {
    objectives: [
      'Branch with if, elif and else',
      'Loop over iterables with for and range(), and over conditions with while',
      'Assign inside a condition with the walrus operator',
    ],
    references: [
      { label: 'The Python Tutorial: more control flow tools', url: `${TUT}controlflow.html` },
    ],
    seeAlso: [
      { label: 'Python: conditionals and match in depth', lessonId: py('conditional-statements-and-match') },
      { label: 'Python: for and while loops in depth', lessonId: py('loops-for-and-while') },
    ],
  },
  'conditional-statements-and-match': {
    objectives: [
      'Write chained comparisons and guard clauses',
      'Use the one-line conditional expression',
      'Match literal, sequence, mapping and class patterns with match-case',
    ],
    references: [
      { label: 'The Python Tutorial: match statements', url: `${TUT}controlflow.html#match-statements` },
      { label: 'PEP 636: structural pattern matching tutorial', url: 'https://peps.python.org/pep-0636/' },
    ],
  },
  'loops-for-and-while': {
    objectives: [
      'Loop with range(), enumerate(), zip() and dict.items()',
      'Write while loops that are sure to end',
      'Use a loop\'s else clause correctly',
    ],
    references: [
      { label: 'The Python Tutorial: for statements', url: `${TUT}controlflow.html#for-statements` },
      { label: 'The Python Tutorial: looping techniques', url: `${TUT}datastructures.html#looping-techniques` },
    ],
    seeAlso: [{ label: 'Python: control flow overview', lessonId: py('control-flow') }],
  },
  'break-continue-and-pass': {
    objectives: [
      'Exit the innermost loop with break and skip to the next pass with continue',
      'Use pass as a placeholder statement',
      'Leave several nested loops at once with a function and return',
    ],
    references: [
      { label: 'The Python Tutorial: break and continue', url: `${TUT}controlflow.html#break-and-continue-statements` },
      { label: 'The Python Tutorial: pass statements', url: `${TUT}controlflow.html#pass-statements` },
    ],
    seeAlso: [{ label: 'Java Core: break, continue and labels', lessonId: jc('java-break-and-continue') }],
  },
  strings: {
    objectives: [
      'Explain why string operations return new strings',
      'Read characters and substrings with indexing and slicing',
      'Embed expressions in text with f-strings',
    ],
    references: [
      { label: 'The Python Tutorial: text', url: `${TUT}introduction.html#text` },
      { label: 'Python library: text sequence type (str)', url: `${PY}builtins/stdtypes.html#text-sequence-type-str` },
    ],
  },
  'string-methods-reference': {
    objectives: [
      'Change case and test the content of strings',
      'Search with find and index and know how each reports a miss',
      'Split, join, strip, pad and replace text',
    ],
    references: [
      { label: 'Python library: string methods', url: `${PY}builtins/stdtypes.html#string-methods` },
    ],
  },
  'string-formatting': {
    objectives: [
      'Control alignment, width, precision and separators with format specs',
      'Print a variable name and value with {x=} and use !r for debugging',
      'Choose between f-strings, str.format(), % and string.Template',
    ],
    references: [
      { label: 'Python library: format specification mini-language', url: `${LIB}string.html#format-specification-mini-language` },
      { label: 'Python reference: f-strings', url: `${REF}lexical_analysis.html#f-strings` },
    ],
  },
  'lists-tuples-sets-dictionaries': {
    objectives: [
      'Create lists, tuples, sets and dictionaries',
      'Compare them on order, mutability and uniqueness',
      'Slice ordered sequences with start, stop and step',
    ],
    references: [
      { label: 'The Python Tutorial: data structures', url: `${TUT}datastructures.html` },
    ],
    seeAlso: [
      { label: 'Python: choosing the right data structure', lessonId: py('choosing-the-right-data-structure') },
      { label: 'Python: set methods in detail', lessonId: py('sets-and-set-methods') },
    ],
  },
  'lists-and-list-methods': {
    objectives: [
      'Add, remove and find items with the list methods',
      'Tell sort() from sorted()',
      'Copy nested lists safely with copy.deepcopy',
    ],
    references: [
      { label: 'The Python Tutorial: more on lists', url: `${TUT}datastructures.html#more-on-lists` },
      { label: 'Python library: copy', url: `${LIB}copy.html` },
    ],
  },
  'tuples-and-tuple-methods': {
    objectives: [
      'Pack and unpack tuples, including star unpacking',
      'Use tuples as dictionary keys and set members',
      'Name tuple fields with namedtuple or NamedTuple',
    ],
    references: [
      { label: 'The Python Tutorial: tuples and sequences', url: `${TUT}datastructures.html#tuples-and-sequences` },
    ],
    seeAlso: [{ label: 'Python: choosing the right data structure', lessonId: py('choosing-the-right-data-structure') }],
  },
  'sets-and-set-methods': {
    objectives: [
      'Add and remove set items, and know which removal raises KeyError',
      'Combine sets with union, intersection, difference and symmetric difference',
      'Use frozenset where a hashable set is needed',
    ],
    references: [
      { label: 'Python library: set types', url: `${PY}builtins/stdtypes.html#set-types-set-frozenset` },
    ],
    seeAlso: [{ label: 'Python: the four built-in collections side by side', lessonId: py('lists-tuples-sets-dictionaries') }],
  },
  'dictionaries-and-dictionary-methods': {
    objectives: [
      'Read keys safely with get() and update dictionaries',
      'Walk keys, values and items views',
      'Build dictionaries with comprehensions and handle nested JSON-like data',
    ],
    references: [
      { label: 'Python library: dict', url: `${PY}builtins/stdtypes.html#dict` },
    ],
  },
  'choosing-the-right-data-structure': {
    objectives: [
      'Pick a list, tuple, set or dict from how the data will be accessed',
      'Compare membership and lookup costs across collections',
    ],
    references: [
      { label: 'Python wiki: time complexity of built-in operations', url: 'https://wiki.python.org/python/language/TimeComplexity.html' },
    ],
    seeAlso: [
      { label: 'Python: the four collections introduced', lessonId: py('lists-tuples-sets-dictionaries') },
      { label: 'Python: tuples in depth', lessonId: py('tuples-and-tuple-methods') },
    ],
  },
  comprehensions: {
    objectives: [
      'Build lists, dicts and sets with comprehensions',
      'Filter items inside a comprehension',
      'Save memory with generator expressions and know they run once',
    ],
    references: [
      { label: 'The Python Tutorial: list comprehensions', url: `${TUT}datastructures.html#list-comprehensions` },
      { label: 'The Python Tutorial: generator expressions', url: `${TUT}classes.html#generator-expressions` },
    ],
  },
  'arrays-stacks-and-queues': {
    objectives: [
      'Use a list as a stack and collections.deque as a queue',
      'Build a priority queue with heapq',
      'Share work between threads with queue.Queue',
    ],
    references: [
      { label: 'The Python Tutorial: lists as stacks and queues', url: `${TUT}datastructures.html#using-lists-as-stacks` },
      { label: 'Python library: heapq', url: `${LIB}heapq.html` },
      { label: 'Python library: array', url: `${LIB}array.html` },
    ],
  },
  'the-collections-module': {
    objectives: [
      'Count items and find the most common with Counter',
      'Create missing values automatically with defaultdict',
      'Use OrderedDict, deque, namedtuple and ChainMap for their special jobs',
    ],
    references: [
      { label: 'Python library: collections', url: `${LIB}collections.html` },
    ],
  },
  functions: {
    objectives: [
      'Define functions with def, return values and docstrings',
      'Avoid the shared mutable default argument pitfall',
      'Collect extra arguments with *args and **kwargs',
    ],
    references: [
      { label: 'The Python Tutorial: defining functions', url: `${TUT}controlflow.html#defining-functions` },
    ],
    seeAlso: [{ label: 'Python: every kind of function argument', lessonId: py('function-arguments') }],
  },
  'function-arguments': {
    objectives: [
      'Call functions with positional and keyword arguments',
      'Declare keyword-only and positional-only parameters',
      'Unpack sequences and dicts into a call',
    ],
    references: [
      { label: 'The Python Tutorial: more on defining functions', url: `${TUT}controlflow.html#more-on-defining-functions` },
      { label: 'The Python Tutorial: special parameters', url: `${TUT}controlflow.html#special-parameters` },
    ],
    seeAlso: [{ label: 'Python: function basics', lessonId: py('functions') }],
  },
  'lambda-functions': {
    objectives: [
      'Write lambdas as sort keys and short callbacks',
      'Avoid late binding of loop variables in lambdas',
      'Decide when a named def is clearer',
    ],
    references: [
      { label: 'The Python Tutorial: lambda expressions', url: `${TUT}controlflow.html#lambda-expressions` },
      { label: 'Python HOWTO: sorting', url: `${PY}howto/sorting.html` },
    ],
  },
  'higher-order-functions-map-filter-and-reduce': {
    objectives: [
      'Pass and return functions as values',
      'Transform, select and combine data with map, filter and reduce',
      'Prefer comprehensions and built-ins where they read better',
    ],
    references: [
      { label: 'Python HOWTO: functional programming', url: `${PY}howto/functional.html` },
      { label: 'Python library: functools.reduce', url: `${LIB}functools.html#functools.reduce` },
    ],
  },
  recursion: {
    objectives: [
      'Write recursive functions with a base case',
      'Explain the recursion depth limit',
      'Memoize repeated calls with functools.cache',
    ],
    references: [
      { label: 'Python library: sys.setrecursionlimit', url: `${LIB}sys.html#sys.setrecursionlimit` },
      { label: 'Python library: functools.lru_cache', url: `${LIB}functools.html#functools.lru_cache` },
    ],
    seeAlso: [{ label: 'Java Core: recursion and the call stack', lessonId: jc('java-recursion') }],
  },
  'scope-closures-and-namespaces': {
    objectives: [
      'Resolve names with the LEGB rule',
      'Change outer variables with global and nonlocal',
      'Build function factories with closures',
    ],
    references: [
      { label: 'The Python Tutorial: scopes and namespaces', url: `${TUT}classes.html#python-scopes-and-namespaces` },
      { label: 'Python reference: resolution of names', url: `${REF}executionmodel.html#resolution-of-names` },
    ],
  },
  'built-in-functions-reference': {
    objectives: [
      'Use key functions with min, max and sorted',
      'Access attributes dynamically with getattr, setattr and hasattr',
      'Parse literals safely with ast.literal_eval instead of eval',
    ],
    references: [
      { label: 'Python library: built-in functions', url: `${PY}builtins/functions.html` },
      { label: 'Python library: ast.literal_eval', url: `${LIB}ast.html#ast.literal_eval` },
    ],
  },
  oop: {
    objectives: [
      'Explain classes, instances and self',
      'Reuse behaviour with inheritance and super()',
      'Plug classes into Python syntax with dunder methods',
    ],
    references: [
      { label: 'The Python Tutorial: classes', url: `${TUT}classes.html` },
    ],
    seeAlso: [{ label: 'Python: class and instance attributes in depth', lessonId: py('classes-and-objects') }],
  },
  'classes-and-objects': {
    objectives: [
      'Create objects and set instance attributes in __init__',
      'Tell shared class attributes from per-object instance attributes',
      'Compare objects by identity and by value',
    ],
    references: [
      { label: 'The Python Tutorial: a first look at classes', url: `${TUT}classes.html#a-first-look-at-classes` },
      { label: 'The Python Tutorial: class and instance variables', url: `${TUT}classes.html#class-and-instance-variables` },
    ],
    seeAlso: [{ label: 'Python: OOP overview', lessonId: py('oop') }],
  },
  'constructors-and-the-init-method': {
    objectives: [
      'Validate arguments in __init__',
      'Add alternative constructors with @classmethod',
      'Call super().__init__() in subclasses',
    ],
    references: [
      { label: 'Python reference: object.__init__', url: `${REF}datamodel.html#object.__init__` },
      { label: 'Python reference: object.__new__', url: `${REF}datamodel.html#object.__new__` },
    ],
  },
  'instance-class-and-static-methods': {
    objectives: [
      'Choose between instance, class and static methods',
      'Write factory methods with @classmethod that also work in subclasses',
    ],
    references: [
      { label: 'Python built-in functions: classmethod', url: `${PY}builtins/functions.html#classmethod` },
      { label: 'Python built-in functions: staticmethod', url: `${PY}builtins/functions.html#staticmethod` },
    ],
  },
  inheritance: {
    objectives: [
      'Override and extend parent methods with super()',
      'Read the method resolution order of a class',
      'Add focused capabilities with mixins',
    ],
    references: [
      { label: 'The Python Tutorial: inheritance', url: `${TUT}classes.html#inheritance` },
      { label: 'Python HOWTO: method resolution order', url: `${PY}howto/mro.html` },
    ],
    seeAlso: [{ label: 'Java Core: inheritance in Java', lessonId: jc('java-inheritance') }],
  },
  'polymorphism-and-method-overriding': {
    objectives: [
      'Override methods to give subclasses their own behaviour',
      'Rely on duck typing instead of type checks',
      'Type-check duck-typed interfaces with typing.Protocol',
    ],
    references: [
      { label: 'Python library: typing.Protocol', url: `${LIB}typing.html#typing.Protocol` },
      { label: 'Python glossary: duck typing', url: `${PY}glossary.html#term-duck-typing` },
    ],
  },
  'method-overloading-in-python': {
    objectives: [
      'Explain why Python keeps only the last definition of a name',
      'Cover overloading needs with defaults and *args',
      'Dispatch on argument type with functools.singledispatch',
    ],
    references: [
      { label: 'Python library: functools.singledispatch', url: `${LIB}functools.html#functools.singledispatch` },
      { label: 'Python library: typing.overload', url: `${LIB}typing.html#typing.overload` },
    ],
  },
  'encapsulation-and-access-modifiers': {
    objectives: [
      'Use the _protected and __private naming conventions',
      'Explain name mangling and its limits',
      'Protect invariants through methods and properties',
    ],
    references: [
      { label: 'The Python Tutorial: private variables', url: `${TUT}classes.html#private-variables` },
    ],
  },
  'abstraction-and-abstract-base-classes': {
    objectives: [
      'Define an interface with ABC and @abstractmethod',
      'Keep a fixed workflow with a template method',
      'Reuse ready-made ABCs from collections.abc',
    ],
    references: [
      { label: 'Python library: abc', url: `${LIB}abc.html` },
      { label: 'Python library: collections.abc', url: `${LIB}collections.abc.html` },
    ],
  },
  'magic-methods-and-operator-overloading': {
    objectives: [
      'Write __repr__ and __str__ for developers and users',
      'Make objects comparable, hashable and sortable',
      'Overload arithmetic operators and build container-like classes',
    ],
    references: [
      { label: 'Python reference: special method names', url: `${REF}datamodel.html#special-method-names` },
      { label: 'Python library: functools.total_ordering', url: `${LIB}functools.html#functools.total_ordering` },
    ],
  },
  'properties-and-descriptors': {
    objectives: [
      'Expose validated and computed attributes with @property',
      'Cache an expensive attribute with cached_property',
      'Write a reusable descriptor',
    ],
    references: [
      { label: 'Python built-in functions: property', url: `${PY}builtins/functions.html#property` },
      { label: 'Python HOWTO: descriptors', url: `${PY}howto/descriptor.html` },
    ],
  },
  dataclasses: {
    objectives: [
      'Generate __init__, __repr__ and __eq__ with @dataclass',
      'Give mutable fields a default_factory',
      'Validate in __post_init__ and use the frozen, order and slots options',
    ],
    references: [
      { label: 'Python library: dataclasses', url: `${LIB}dataclasses.html` },
    ],
  },
  enums: {
    objectives: [
      'Define enums and look members up by name or value',
      'Use auto(), StrEnum and IntEnum',
      'Combine options with Flag',
    ],
    references: [
      { label: 'Python library: enum', url: `${LIB}enum.html` },
      { label: 'Python HOWTO: enum', url: `${PY}howto/enum.html` },
    ],
  },
  'composition-vs-inheritance': {
    objectives: [
      'Tell is-a from has-a relationships',
      'Combine behaviours by composition instead of many subclasses',
      'Inject dependencies through __init__ for easier testing',
    ],
    references: [
      { label: 'The Python Tutorial: classes', url: `${TUT}classes.html` },
    ],
  },
  'design-patterns-in-python': {
    objectives: [
      'Implement creational patterns the Python way',
      'Apply adapter, decorator and facade',
      'Use first-class functions for strategy, observer and command',
    ],
    references: [
      { label: 'Python glossary: decorator', url: `${PY}glossary.html#term-decorator` },
      { label: 'Python HOWTO: functional programming', url: `${PY}howto/functional.html` },
    ],
  },
  modules: {
    objectives: [
      'Import modules and names in different ways',
      'Explain how Python finds a module on sys.path',
      'Guard script code with if __name__ == "__main__"',
    ],
    references: [
      { label: 'The Python Tutorial: modules', url: `${TUT}modules.html` },
      { label: 'The Python Tutorial: the module search path', url: `${TUT}modules.html#the-module-search-path` },
    ],
  },
  packages: {
    objectives: [
      'Organise modules into packages with __init__.py',
      'Use absolute and relative imports',
      'Explain why relative imports fail in a directly run script',
    ],
    references: [
      { label: 'The Python Tutorial: packages', url: `${TUT}modules.html#packages` },
      { label: 'Python reference: the import system', url: `${REF}import.html` },
    ],
  },
  'standard-library': {
    objectives: [
      'Find common tasks in the standard library before installing packages',
      'Use os, sys, datetime, collections and itertools',
    ],
    references: [
      { label: 'The Python Tutorial: brief tour of the standard library', url: `${TUT}stdlib.html` },
      { label: 'The Python Standard Library', url: `${LIB}index.html` },
    ],
  },
  'math-random-and-statistics-modules': {
    objectives: [
      'Use math for rounding, powers, logarithms and combinatorics',
      'Generate reproducible random data with random and secure tokens with secrets',
      'Describe data with the statistics module',
    ],
    references: [
      { label: 'Python library: math', url: `${LIB}math.html` },
      { label: 'Python library: random', url: `${LIB}random.html` },
      { label: 'Python library: statistics', url: `${LIB}statistics.html` },
    ],
  },
  'os-sys-and-pathlib': {
    objectives: [
      'Work with paths and files through pathlib.Path',
      'Read environment variables and walk directories with os',
      'Use sys for arguments, exit codes and interpreter details',
    ],
    references: [
      { label: 'Python library: pathlib', url: `${LIB}pathlib.html` },
      { label: 'Python library: os', url: `${LIB}os.html` },
      { label: 'Python library: shutil', url: `${LIB}shutil.html` },
    ],
  },
  'command-line-arguments': {
    objectives: [
      'Read raw arguments from sys.argv',
      'Build a command-line interface with argparse',
      'Create multi-command tools with sub-parsers',
    ],
    references: [
      { label: 'Python library: argparse', url: `${LIB}argparse.html` },
      { label: 'Python HOWTO: argparse tutorial', url: `${PY}howto/argparse.html` },
    ],
  },
  'virtual-environments': {
    objectives: [
      'Create and activate a virtual environment with python -m venv',
      'Explain why pip installs into the active environment',
      'Reproduce a project\'s packages from requirements.txt',
    ],
    references: [
      { label: 'The Python Tutorial: virtual environments and packages', url: `${TUT}venv.html` },
      { label: 'Python library: venv', url: `${LIB}venv.html` },
    ],
    seeAlso: [{ label: 'Python: pip, version specifiers and pyproject.toml', lessonId: py('pip-and-dependency-management') }],
  },
  'pip-and-dependency-management': {
    objectives: [
      'Install packages with python -m pip and pin versions',
      'Write version specifiers such as ==, >= and ~=',
      'Describe a project in pyproject.toml and manage it with uv',
    ],
    references: [
      { label: 'pip user guide', url: 'https://pip.pypa.io/en/stable/user_guide/' },
      { label: 'Python Packaging User Guide: writing pyproject.toml', url: 'https://packaging.python.org/en/latest/guides/writing-pyproject-toml/' },
      { label: 'uv documentation', url: 'https://docs.astral.sh/uv/' },
    ],
    seeAlso: [{ label: 'Python: creating and activating virtual environments', lessonId: py('virtual-environments') }],
  },
  exceptions: {
    objectives: [
      'Use try, except, else and finally for their separate jobs',
      'Re-raise the current exception without losing its traceback',
      'Create custom exceptions for application errors',
    ],
    references: [
      { label: 'The Python Tutorial: errors and exceptions', url: `${TUT}errors.html` },
    ],
    seeAlso: [
      { label: 'Python: several exception types and finally', lessonId: py('handling-multiple-exceptions-and-finally') },
      { label: 'Python: raising, chaining and custom exceptions', lessonId: py('raising-and-custom-exceptions') },
    ],
  },
  'handling-multiple-exceptions-and-finally': {
    objectives: [
      'Order except clauses from specific to general',
      'Catch several types with one tuple',
      'Handle several simultaneous errors with ExceptionGroup and except*',
    ],
    references: [
      { label: 'The Python Tutorial: handling exceptions', url: `${TUT}errors.html#handling-exceptions` },
      { label: 'The Python Tutorial: raising and handling multiple unrelated exceptions', url: `${TUT}errors.html#raising-and-handling-multiple-unrelated-exceptions` },
    ],
    seeAlso: [{ label: 'Python: exception basics', lessonId: py('exceptions') }],
  },
  'raising-and-custom-exceptions': {
    objectives: [
      'Raise specific exceptions with clear messages',
      'Chain exceptions with raise ... from',
      'Design a custom exception hierarchy and add notes',
    ],
    references: [
      { label: 'The Python Tutorial: exception chaining', url: `${TUT}errors.html#exception-chaining` },
      { label: 'The Python Tutorial: user-defined exceptions', url: `${TUT}errors.html#user-defined-exceptions` },
    ],
    seeAlso: [{ label: 'Python: exception basics', lessonId: py('exceptions') }],
  },
  'built-in-exceptions-reference': {
    objectives: [
      'Navigate the built-in exception hierarchy and its families',
      'Recognise the common exceptions and their causes',
      'Read a traceback from the bottom up',
    ],
    references: [
      { label: 'Python library: built-in exceptions', url: `${PY}builtins/exceptions.html` },
      { label: 'Python library: traceback', url: `${LIB}traceback.html` },
    ],
  },
  'assertions-and-debugging': {
    objectives: [
      'Use assert for internal assumptions, not user input',
      'Debug systematically from reproduction to fix',
      'Step through code with breakpoint() and pdb commands',
    ],
    references: [
      { label: 'Python reference: the assert statement', url: `${REF}simple_stmts.html#the-assert-statement` },
      { label: 'Python library: pdb', url: `${LIB}pdb.html` },
    ],
  },
  logging: {
    objectives: [
      'Log at the right level with a per-module logger',
      'Send logs to files with rotation and format them',
      'Record tracebacks with log.exception() and configure logging once',
    ],
    references: [
      { label: 'Python HOWTO: logging', url: `${PY}howto/logging.html` },
      { label: 'Python library: logging.config', url: `${LIB}logging.config.html` },
    ],
  },
  files: {
    objectives: [
      'Open files in read, write and append modes',
      'Close files automatically with the with statement',
      'Read whole files, lists of lines or line by line',
    ],
    references: [
      { label: 'The Python Tutorial: reading and writing files', url: `${TUT}inputoutput.html#reading-and-writing-files` },
      { label: 'Python built-in functions: open', url: `${PY}builtins/functions.html#open` },
    ],
  },
  'csv-files': {
    objectives: [
      'Read and write CSV files with csv.reader and csv.writer',
      'Work by column name with DictReader and DictWriter',
      'Handle delimiters, quoting and Excel-friendly encodings',
    ],
    references: [
      { label: 'Python library: csv', url: `${LIB}csv.html` },
    ],
  },
  'excel-files': {
    objectives: [
      'Create and read workbooks with openpyxl',
      'Format reports with number formats, widths and frozen panes',
      'Read and write whole sheets with pandas',
    ],
    references: [
      { label: 'openpyxl tutorial', url: 'https://openpyxl.readthedocs.io/en/stable/tutorial.html' },
      { label: 'pandas: read_excel', url: `${PANDAS}reference/api/pandas.read_excel.html` },
    ],
  },
  json: {
    objectives: [
      'Convert between Python objects and JSON strings',
      'Read and write JSON files',
      'Handle invalid JSON with JSONDecodeError',
    ],
    references: [
      { label: 'Python library: json', url: `${LIB}json.html` },
      { label: 'The Python Tutorial: saving structured data with json', url: `${TUT}inputoutput.html#saving-structured-data-with-json` },
    ],
  },
  'context-managers': {
    objectives: [
      'Explain how with calls __enter__ and __exit__',
      'Write a context manager class',
      'Write a context manager from a generator with contextlib',
    ],
    references: [
      { label: 'Python reference: the with statement', url: `${REF}compound_stmts.html#the-with-statement` },
      { label: 'Python library: contextlib', url: `${LIB}contextlib.html` },
    ],
  },
  'database-connectivity-with-sqlite3': {
    objectives: [
      'Follow the DB-API pattern from connect to close',
      'Pass values with placeholders',
      'Read rows by name with sqlite3.Row and manage transactions with with conn',
    ],
    references: [
      { label: 'Python library: sqlite3', url: `${LIB}sqlite3.html` },
      { label: 'PEP 249: Python Database API', url: 'https://peps.python.org/pep-0249/' },
    ],
  },
  'crud-operations-with-sqlite3': {
    objectives: [
      'Insert, read, update and delete rows and check lastrowid and rowcount',
      'Parameterise LIKE patterns and IN lists',
      'Whitelist identifiers such as sort columns',
    ],
    references: [
      { label: 'Python library: sqlite3 placeholders', url: `${LIB}sqlite3.html#sqlite3-placeholders` },
      { label: 'SQLite: SQL language reference', url: 'https://www.sqlite.org/lang.html' },
    ],
  },
  'transactions-and-sql-injection': {
    objectives: [
      'Explain how SQL injection works and prevent it with parameters',
      'Make related changes all-or-nothing with a transaction',
      'Catch IntegrityError and roll back',
    ],
    references: [
      { label: 'Python library: sqlite3 transaction control', url: `${LIB}sqlite3.html#sqlite3-controlling-transactions` },
    ],
  },
  'connecting-to-mysql': {
    objectives: [
      'Connect to MySQL with mysql-connector-python or PyMySQL',
      'Use %s placeholders, commit and roll back',
      'Read rows as dictionaries and keep credentials in environment variables',
    ],
    references: [
      { label: 'MySQL Connector/Python developer guide', url: 'https://dev.mysql.com/doc/connector-python/en/' },
    ],
  },
  'connecting-to-postgresql': {
    objectives: [
      'Connect with psycopg 3 and run parameterised queries',
      'Get generated ids with RETURNING and rows as dictionaries',
      'Group statements in conn.transaction() and use a connection pool',
    ],
    references: [
      { label: 'Psycopg 3: basic module usage', url: 'https://www.psycopg.org/psycopg3/docs/basic/usage.html' },
      { label: 'Psycopg 3: transactions management', url: 'https://www.psycopg.org/psycopg3/docs/basic/transactions.html' },
    ],
  },
  'sqlalchemy-orm': {
    objectives: [
      'Declare models with DeclarativeBase, Mapped and mapped_column',
      'Query with select() and save changes through a Session',
      'Link models with relationship() and manage schema changes with Alembic',
    ],
    references: [
      { label: 'SQLAlchemy 2.0: ORM quick start', url: 'https://docs.sqlalchemy.org/en/20/orm/quickstart.html' },
      { label: 'SQLAlchemy 2.0: unified tutorial', url: 'https://docs.sqlalchemy.org/en/20/tutorial/index.html' },
    ],
    seeAlso: [{ label: 'Python: using SQLAlchemy sessions inside FastAPI', lessonId: py('fastapi-with-a-database') }],
  },
  'mongodb-with-pymongo': {
    objectives: [
      'Insert, find, update and delete documents with PyMongo',
      'Query and update with operators such as $gt, $in, $set and $push',
      'Add indexes and summarise data with the aggregation pipeline',
    ],
    references: [
      { label: 'PyMongo documentation', url: 'https://www.mongodb.com/docs/languages/python/pymongo-driver/current/' },
      { label: 'MongoDB: aggregation operations', url: 'https://www.mongodb.com/docs/manual/aggregation/' },
    ],
    seeAlso: [{ label: 'Spring Boot: Spring Data MongoDB', lessonId: 'lesson_spring_boot_spring_data_mongodb' }],
  },
  'iterators-generators': {
    objectives: [
      'Explain the iterable and iterator protocols',
      'Show how a for loop uses iter() and next()',
      'Produce values lazily with generator functions',
    ],
    references: [
      { label: 'The Python Tutorial: iterators', url: `${TUT}classes.html#iterators` },
      { label: 'The Python Tutorial: generators', url: `${TUT}classes.html#generators` },
    ],
  },
  decorators: {
    objectives: [
      'Explain what @decorator does to a function',
      'Write wrappers that forward *args and **kwargs',
      'Keep function metadata with functools.wraps',
    ],
    references: [
      { label: 'Python glossary: decorator', url: `${PY}glossary.html#term-decorator` },
      { label: 'Python library: functools.wraps', url: `${LIB}functools.html#functools.wraps` },
    ],
  },
  'type-hints': {
    objectives: [
      'Annotate variables, parameters and return types',
      'Write optional, union and generic collection types',
      'Find type errors before running code with mypy',
    ],
    references: [
      { label: 'Python library: typing', url: `${LIB}typing.html` },
      { label: 'mypy documentation', url: 'https://mypy.readthedocs.io/en/stable/' },
    ],
  },
  'itertools-and-functools': {
    objectives: [
      'Build lazy pipelines with itertools',
      'Group consecutive items with groupby after sorting',
      'Use partial, lru_cache and total_ordering from functools',
    ],
    references: [
      { label: 'Python library: itertools', url: `${LIB}itertools.html` },
      { label: 'Python library: functools', url: `${LIB}functools.html` },
    ],
  },
  'regular-expressions': {
    objectives: [
      'Write patterns as raw strings',
      'Choose search, match, fullmatch, findall or sub for a task',
      'Extract data with groups and named groups',
    ],
    references: [
      { label: 'Python HOWTO: regular expressions', url: `${PY}howto/regex.html` },
      { label: 'Python library: re', url: `${LIB}re.html` },
    ],
  },
  'date-and-time': {
    objectives: [
      'Format and parse dates with strftime and strptime',
      'Do date arithmetic with timedelta',
      'Store UTC and convert to local time with zoneinfo',
    ],
    references: [
      { label: 'Python library: datetime', url: `${LIB}datetime.html` },
      { label: 'Python library: zoneinfo', url: `${LIB}zoneinfo.html` },
    ],
  },
  'async-programming-with-asyncio': {
    objectives: [
      'Write coroutines with async def and await',
      'Start a program with asyncio.run()',
      'Run coroutines concurrently with asyncio.gather()',
    ],
    references: [
      { label: 'Python library: coroutines and tasks', url: `${LIB}asyncio-task.html` },
      { label: 'Python library: asyncio', url: `${LIB}asyncio.html` },
    ],
  },
  multithreading: {
    objectives: [
      'Explain why threads suit I/O-bound work under the GIL',
      'Run tasks with ThreadPoolExecutor',
      'Protect shared state with Lock or avoid it with queue.Queue',
    ],
    references: [
      { label: 'Python library: concurrent.futures', url: `${LIB}concurrent.futures.html` },
      { label: 'Python library: threading', url: `${LIB}threading.html` },
    ],
  },
  multiprocessing: {
    objectives: [
      'Run CPU-bound work in parallel with ProcessPoolExecutor',
      'Explain the __main__ guard and why data is pickled between processes',
      'Communicate between processes with Queue and Pipe',
    ],
    references: [
      { label: 'Python library: multiprocessing', url: `${LIB}multiprocessing.html` },
      { label: 'Python library: ProcessPoolExecutor', url: `${LIB}concurrent.futures.html#processpoolexecutor` },
    ],
  },
  'searching-algorithms': {
    objectives: [
      'Implement linear, binary, jump and interpolation search',
      'Use bisect for binary search on sorted lists',
      'Use sets and dicts for repeated membership tests',
    ],
    references: [
      { label: 'Python library: bisect', url: `${LIB}bisect.html` },
    ],
    seeAlso: [{ label: 'Java Core: linear and binary search in Java', lessonId: jc('searching-algorithms-in-java-linear-search-and-binary-search') }],
  },
  'sorting-algorithms': {
    objectives: [
      'Implement the quadratic sorts and the O(n log n) sorts in Python',
      'Explain Timsort and why stability matters',
      'Sort by several keys at once with tuple keys',
    ],
    references: [
      { label: 'Python HOWTO: sorting techniques', url: `${PY}howto/sorting.html` },
    ],
    seeAlso: [{ label: 'Java Core: bubble, selection, insertion and merge sort in Java', lessonId: jc('sorting-algorithms-in-java-bubble-selection-insertion-and-merge-sort') }],
  },
  'classic-python-programs': {
    objectives: [
      'Write classic programs such as Fibonacci, primes and palindromes efficiently',
      'Handle edge cases like empty input, 0 and 1',
      'Solve the Tower of Hanoi recursively',
    ],
    references: [
      { label: 'The Python Tutorial: more control flow tools', url: `${TUT}controlflow.html` },
    ],
  },
  testing: {
    objectives: [
      'Write tests with unittest and with pytest',
      'Let both frameworks discover tests by naming convention',
    ],
    references: [
      { label: 'Python library: unittest', url: `${LIB}unittest.html` },
      { label: 'pytest: get started', url: 'https://docs.pytest.org/en/stable/getting-started.html' },
    ],
  },
  'http-api-basics': {
    objectives: [
      'Explain HTTP methods and status code classes',
      'Call JSON APIs with requests',
      'Fall back to urllib when requests is not available',
    ],
    references: [
      { label: 'Requests: quickstart', url: 'https://requests.readthedocs.io/en/latest/user/quickstart/' },
      { label: 'Python library: urllib.request', url: `${LIB}urllib.request.html` },
    ],
  },
  'introductory-data-handling': {
    objectives: [
      'Represent records as a list of dictionaries',
      'Filter and transform records with loops and comprehensions',
      'Summarise data with sum, len, max, min and sorted',
    ],
    references: [
      { label: 'The Python Tutorial: data structures', url: `${TUT}datastructures.html` },
    ],
  },
  'introduction-to-fastapi': {
    objectives: [
      'Build endpoints with FastAPI path operations',
      'Run the app with fastapi dev and explore /docs',
      'Choose between async def and def for an endpoint',
    ],
    references: [
      { label: 'FastAPI: first steps', url: `${FASTAPI}tutorial/first-steps/` },
      { label: 'FastAPI: concurrency and async / await', url: `${FASTAPI}async/` },
    ],
  },
  'path-and-query-parameters': {
    objectives: [
      'Declare path and query parameters with type hints',
      'Add limits with Annotated, Query() and Path()',
      'Read the automatic 422 response for invalid input',
    ],
    references: [
      { label: 'FastAPI: path parameters', url: `${FASTAPI}tutorial/path-params/` },
      { label: 'FastAPI: query parameters and string validations', url: `${FASTAPI}tutorial/query-params-str-validations/` },
    ],
  },
  'request-body-and-pydantic-models': {
    objectives: [
      'Read and validate a JSON body with a Pydantic model',
      'Add constraints and custom validators',
      'Implement partial updates with model_dump(exclude_unset=True)',
    ],
    references: [
      { label: 'FastAPI: request body', url: `${FASTAPI}tutorial/body/` },
      { label: 'Pydantic: models', url: 'https://pydantic.dev/docs/validation/latest/concepts/models/' },
      { label: 'Pydantic: validators', url: 'https://pydantic.dev/docs/validation/latest/concepts/validators/' },
    ],
  },
  'response-models-status-codes-and-errors': {
    objectives: [
      'Filter and document output with response models',
      'Choose the right status code for each operation',
      'Return errors with HTTPException and custom exception handlers',
    ],
    references: [
      { label: 'FastAPI: response model', url: `${FASTAPI}tutorial/response-model/` },
      { label: 'FastAPI: handling errors', url: `${FASTAPI}tutorial/handling-errors/` },
    ],
  },
  'dependency-injection-and-routers': {
    objectives: [
      'Share logic between endpoints with Depends()',
      'Clean up resources with yield dependencies',
      'Split an app into APIRouter modules',
    ],
    references: [
      { label: 'FastAPI: dependencies', url: `${FASTAPI}tutorial/dependencies/` },
      { label: 'FastAPI: bigger applications with multiple files', url: `${FASTAPI}tutorial/bigger-applications/` },
    ],
  },
  'fastapi-with-a-database': {
    objectives: [
      'Open one database session per request with a yield dependency',
      'Keep ORM models and Pydantic schemas separate',
      'Implement CRUD endpoints and map IntegrityError to an HTTP status',
    ],
    references: [
      { label: 'FastAPI: SQL (relational) databases', url: `${FASTAPI}tutorial/sql-databases/` },
    ],
    seeAlso: [{ label: 'Python: SQLAlchemy ORM on its own', lessonId: py('sqlalchemy-orm') }],
  },
  'authentication-with-oauth2-and-jwt': {
    objectives: [
      'Hash and verify passwords with pwdlib',
      'Issue and verify JWTs with expiry and claims',
      'Protect endpoints with a get_current_user dependency and role checks',
    ],
    references: [
      { label: 'FastAPI: OAuth2 with password and JWT bearer tokens', url: `${FASTAPI}tutorial/security/oauth2-jwt/` },
      { label: 'RFC 7519: JSON Web Token', url: 'https://www.rfc-editor.org/rfc/rfc7519.html' },
    ],
    seeAlso: [{ label: 'Spring Boot: JWT concepts', lessonId: 'lesson_spring_boot_jwt_concepts' }],
  },
  'middleware-background-tasks-and-websockets': {
    objectives: [
      'Wrap every request with middleware and configure CORS',
      'Run small jobs after the response with BackgroundTasks',
      'Manage start-up and shutdown with a lifespan handler and talk over WebSockets',
    ],
    references: [
      { label: 'FastAPI: middleware', url: `${FASTAPI}tutorial/middleware/` },
      { label: 'FastAPI: background tasks', url: `${FASTAPI}tutorial/background-tasks/` },
      { label: 'FastAPI: WebSockets', url: `${FASTAPI}advanced/websockets/` },
    ],
  },
  'testing-fastapi-applications': {
    objectives: [
      'Call the app in tests with TestClient',
      'Prepare data and clients with pytest fixtures',
      'Swap databases and users with dependency_overrides',
    ],
    references: [
      { label: 'FastAPI: testing', url: `${FASTAPI}tutorial/testing/` },
      { label: 'FastAPI: testing dependencies with overrides', url: `${FASTAPI}advanced/testing-dependencies/` },
      { label: 'pytest: fixtures', url: 'https://docs.pytest.org/en/stable/how-to/fixtures.html' },
    ],
  },
  'deploying-fastapi-applications': {
    objectives: [
      'Validate configuration from environment variables with pydantic-settings',
      'Serve production traffic with fastapi run and workers',
      'Package the app in a Docker image behind an HTTPS proxy',
    ],
    references: [
      { label: 'FastAPI: deployment', url: `${FASTAPI}deployment/` },
      { label: 'FastAPI: settings and environment variables', url: `${FASTAPI}advanced/settings/` },
      { label: 'FastAPI: in Docker containers', url: `${FASTAPI}deployment/docker/` },
    ],
  },
  'flask-basics': {
    objectives: [
      'Map routes to view functions and read the request',
      'Render Jinja2 templates with auto-escaping',
      'Organise routes with blueprints and test them',
    ],
    references: [
      { label: 'Flask: quickstart', url: 'https://flask.palletsprojects.com/en/stable/quickstart/' },
      { label: 'Flask: blueprints', url: 'https://flask.palletsprojects.com/en/stable/blueprints/' },
    ],
  },
  'introduction-to-numpy': {
    objectives: [
      'Create NumPy arrays in several ways',
      'Read shape, ndim, size and dtype',
      'Replace loops with vectorised operations',
    ],
    references: [
      { label: 'NumPy: the absolute basics for beginners', url: `${NUMPY}user/absolute_beginners.html` },
    ],
  },
  'numpy-indexing-and-array-operations': {
    objectives: [
      'Index with slices, boolean masks and fancy indexing',
      'Aggregate along axis 0 and axis 1',
      'Combine shapes with broadcasting and know when a slice is a view',
    ],
    references: [
      { label: 'NumPy: indexing on ndarrays', url: `${NUMPY}user/basics.indexing.html` },
      { label: 'NumPy: broadcasting', url: `${NUMPY}user/basics.broadcasting.html` },
    ],
  },
  'numpy-for-math-statistics-and-linear-algebra': {
    objectives: [
      'Generate reproducible random numbers with default_rng',
      'Describe data with NumPy statistics functions',
      'Multiply matrices and solve linear systems with np.linalg',
    ],
    references: [
      { label: 'NumPy: random generator', url: `${NUMPY}reference/random/generator.html` },
      { label: 'NumPy: statistics', url: `${NUMPY}reference/routines.statistics.html` },
      { label: 'NumPy: linear algebra', url: `${NUMPY}reference/routines.linalg.html` },
    ],
  },
  'introduction-to-pandas': {
    objectives: [
      'Tell a Series from a DataFrame',
      'Load and save data with the read_ and to_ functions',
      'Take a first look at a dataset with head, info and describe',
    ],
    references: [
      { label: 'pandas: 10 minutes to pandas', url: `${PANDAS}user_guide/10min.html` },
      { label: 'pandas: IO tools', url: `${PANDAS}user_guide/io.html` },
    ],
  },
  'selecting-and-filtering-data-with-pandas': {
    objectives: [
      'Select by label with loc and by position with iloc',
      'Filter rows with boolean masks, isin and query',
      'Create columns and use the .str and .dt accessors',
    ],
    references: [
      { label: 'pandas: indexing and selecting data', url: `${PANDAS}user_guide/indexing.html` },
    ],
  },
  'cleaning-data-with-pandas': {
    objectives: [
      'Find missing values, duplicates and wrong types',
      'Fill or drop missing data deliberately',
      'Convert dirty columns with to_numeric and to_datetime and handle outliers',
    ],
    references: [
      { label: 'pandas: working with missing data', url: `${PANDAS}user_guide/missing_data.html` },
      { label: 'pandas: to_numeric', url: `${PANDAS}reference/api/pandas.to_numeric.html` },
    ],
  },
  'grouping-merging-and-pivoting-in-pandas': {
    objectives: [
      'Summarise groups with groupby and named aggregation',
      'Join tables with merge and stack them with concat',
      'Reshape with pivot_table and melt and analyse time series',
    ],
    references: [
      { label: 'pandas: group by', url: `${PANDAS}user_guide/groupby.html` },
      { label: 'pandas: merge, join and concatenate', url: `${PANDAS}user_guide/merging.html` },
      { label: 'pandas: reshaping and pivot tables', url: `${PANDAS}user_guide/reshaping.html` },
    ],
  },
  'data-visualization-with-matplotlib': {
    objectives: [
      'Draw line, bar, scatter, histogram and box plots with the axes API',
      'Pick a chart type for the question being asked',
      'Label charts clearly and save them to files',
    ],
    references: [
      { label: 'Matplotlib: quick start guide', url: 'https://matplotlib.org/stable/users/explain/quick_start.html' },
    ],
  },
  'exploratory-data-analysis-project': {
    objectives: [
      'Follow an analysis from questions to a written report',
      'Enrich data with merges and derived columns',
      'Answer business questions with groupby and clear charts',
    ],
    references: [
      { label: 'pandas: getting started tutorials', url: `${PANDAS}getting_started/intro_tutorials/index.html` },
    ],
  },
  'introduction-to-machine-learning': {
    objectives: [
      'Explain features, targets, and supervised versus unsupervised learning',
      'Split data into training and test sets',
      'Spot overfitting from training and test scores',
    ],
    references: [
      { label: 'scikit-learn: getting started', url: `${SKLEARN}getting_started.html` },
      { label: 'scikit-learn: common pitfalls', url: `${SKLEARN}common_pitfalls.html` },
    ],
  },
  'linear-regression-with-scikit-learn': {
    objectives: [
      'Fit a linear regression and read its coefficients',
      'Evaluate with MAE, RMSE and R squared against a baseline',
      'Handle curves and overfitting with polynomial features and regularisation',
    ],
    references: [
      { label: 'scikit-learn: linear models', url: `${SKLEARN}modules/linear_model.html` },
      { label: 'scikit-learn: regression metrics', url: `${SKLEARN}modules/model_evaluation.html#regression-metrics` },
    ],
  },
  'classification-with-scikit-learn': {
    objectives: [
      'Train a logistic regression baseline and tree ensembles',
      'Evaluate with the confusion matrix, precision, recall and F1',
      'Choose a probability threshold that matches the cost of errors',
    ],
    references: [
      { label: 'scikit-learn: classification metrics', url: `${SKLEARN}modules/model_evaluation.html#classification-metrics` },
      { label: 'scikit-learn: ensembles', url: `${SKLEARN}modules/ensemble.html` },
    ],
  },
  'data-preprocessing-and-pipelines': {
    objectives: [
      'Impute, encode and scale features',
      'Route column groups through ColumnTransformer',
      'Prevent leakage by wrapping preprocessing and model in a Pipeline',
    ],
    references: [
      { label: 'scikit-learn: pipelines and composite estimators', url: `${SKLEARN}modules/compose.html` },
      { label: 'scikit-learn: preprocessing data', url: `${SKLEARN}modules/preprocessing.html` },
    ],
  },
  'model-evaluation-and-hyperparameter-tuning': {
    objectives: [
      'Estimate performance with cross-validation',
      'Tune hyperparameters with GridSearchCV and RandomizedSearchCV',
      'Keep a final test set untouched and compare classifiers with ROC AUC',
    ],
    references: [
      { label: 'scikit-learn: cross-validation', url: `${SKLEARN}modules/cross_validation.html` },
      { label: 'scikit-learn: tuning hyperparameters', url: `${SKLEARN}modules/grid_search.html` },
    ],
  },
  'clustering-with-k-means': {
    objectives: [
      'Cluster scaled data with k-means',
      'Choose k with the elbow method and silhouette score',
      'Profile clusters into named segments and know when DBSCAN fits better',
    ],
    references: [
      { label: 'scikit-learn: clustering', url: `${SKLEARN}modules/clustering.html` },
    ],
  },
  'saving-and-deploying-ml-models': {
    objectives: [
      'Save and load fitted pipelines with joblib',
      'Record the metadata a saved model needs',
      'Serve predictions from FastAPI and monitor them for drift',
    ],
    references: [
      { label: 'scikit-learn: model persistence', url: `${SKLEARN}model_persistence.html` },
      { label: 'FastAPI: lifespan events', url: `${FASTAPI}advanced/events/` },
    ],
  },
}
