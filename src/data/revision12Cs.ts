import { LessonQuickRevision } from '../types/cs';

export const REVISION_12_CS: LessonQuickRevision[] = [
  {
    lessonId: 1,
    keyConceptsTa: [
      'அளவுருக்கள் (Parameters) செயற்கூறு வரையறையில் உள்ள மாறிகள்; செயலுருபுகள் (Arguments) செயற்கூற்றை அழைக்கும்போது அனுப்பப்படும் மதிப்புகள்.',
      'இடைமுகம் (Interface) ஒரு பொருள் என்ன செய்யும் என்பதைக் குறிக்கும்; செயல்படுத்தல் (Implementation) அதை எவ்வாறு செய்கிறது என்பதைக் குறிக்கும்.',
      'Pure செயற்கூறு: ஒரே உள்ளீட்டிற்கு எப்போதும் ஒரே வெளியீட்டைத் தரும், பக்க விளைவு (Side Effect) இல்லை (எ.கா: strlen, sqrt).',
      'Impure செயற்கூறு: வெளிப்புற மாறியை மாற்றும் அல்லது வேறுபட்ட வெளியீட்டைத் தரும் (எ.கா: random(), Date()).',
    ],
    keyConceptsEn: [
      'Parameters are variables in a function definition; Arguments are actual values passed during a function call.',
      'Interface defines what an object can do without explaining how; Implementation executes those instructions.',
      'Pure Functions always return the exact same output for identical arguments with zero side effects.',
      'Impure Functions depend on external mutable state or cause side effects (e.g., random(), print).',
    ],
    syntaxReminders: [
      {
        labelTa: 'செயற்கூறு வரையறை & Pure / Impure எடுத்துக்காட்டு',
        labelEn: 'Function Type Annotation & Pure vs Impure',
        code: 'let rec pow a b :=          (* Recursive function syntax *)\n  if b = 0 then 1\n  else a * pow a (b - 1)\n\n-- Pure:   square(x) -> x * x     (Deterministic, no side effect)\n-- Impure: random()               (Different result on each call)',
      },
    ],
  },
  {
    lessonId: 2,
    keyConceptsTa: [
      'தரவு அருவமாக்கம் (Data Abstraction) என்பது அருவமாக்க தரவு வகையை (ADT) செயல்படுத்துவதன் மூலம் சிக்கலைக் குறைக்கிறது.',
      'ஆக்கி (Constructor): அருவமாக்க தரவு வகையை உருவாக்கும் செயற்கூறு (எ.கா: makepoint(x, y)).',
      'செலக்டர் (Selector): தரவு வகையிலிருந்து தகவலைப் பெறும் செயற்கூறு (எ.கா: xcoord(p), ycoord(p)).',
      'List [10, 20] மாறக்கூடியது (Mutable); Tuple (10, 20) மாற்ற முடியாதது (Immutable). Pair என்பது இரு மதிப்புகளை இணைக்கும் கட்டமைப்பு.',
    ],
    keyConceptsEn: [
      'Abstract Data Type (ADT) defines operations by behavior independently of concrete storage representation.',
      'Constructors build values of an abstract type (e.g., makepoint(x, y)); Selectors extract parts (xcoord(p)).',
      'Wishful Thinking lets us design programs using constructors/selectors before deciding internal data layout.',
      'Pairs can be modeled using Python Lists [x, y] (mutable) or Tuples (x, y) (immutable).',
    ],
    syntaxReminders: [
      {
        labelTa: 'ADT ஆக்கி & செலக்டர் எடுத்துக்காட்டு',
        labelEn: 'ADT Constructor, Selector & Pair Syntax',
        code: '-- Constructor:  city := makecity(name, lat, lon)\n-- Selectors:    getname(city), getlat(city), getlon(city)\n\n# Python Pair using List vs Tuple\npair_list  = [10, 20]    # Mutable\npair_tuple = (10, 20)    # Immutable',
      },
    ],
  },
  {
    lessonId: 3,
    keyConceptsTa: [
      'வரையெல்லை (Scope) என்பது ஒரு மாறி நிரலின் எந்தப் பகுதியில் அணுகப்படலாம் என்பதைக் குறிக்கிறது.',
      'பெயர்வெளி (Namespace): பெயர்களையும் பொருள்களையும் (Objects) இணைக்கும் கொள்கலன் (Dictionary போன்று).',
      'LEGB விதிமுறை தேடல் வரிசை: Local (L) → Enclosed (E) → Global (G) → Built-in (B).',
      'தொகுதி நிரலாக்கம் (Modular Programming) பெரிய நிரலைச் சிறிய தொகுதிகளாகப் பிரித்து அணுகல் கட்டுப்பாட்டை (Access Control) வழங்குகிறது.',
    ],
    keyConceptsEn: [
      'Scope determines the region of a program where a variable or identifier is visible and accessible.',
      'Namespaces map variable names to objects so identifiers do not collide across scopes.',
      'LEGB Rule lookup order: Local (L) → Enclosed (E) → Global (G) → Built-in (B).',
      'Access Control modifiers (Public, Protected, Private) enforce encapsulation in modular OOP.',
    ],
    syntaxReminders: [
      {
        labelTa: 'LEGB தேடல் வரிசை & அணுகல் கட்டுப்பாடு',
        labelEn: 'LEGB Scope Resolution Order',
        code: 'B : Built-in   (print, len, int ...)\nG : Global     (Top-level module variables)\nE : Enclosed   (Outer enclosing function variables)\nL : Local      (Innermost current function variables)\nLookup: L ──▶ E ──▶ G ──▶ B',
      },
    ],
  },
  {
    lessonId: 4,
    keyConceptsTa: [
      'நெறிமுறை பகுப்பாய்வு: நேரச் சிக்கல் (Time Complexity) மற்றும் இடச் சிக்கல் (Space Complexity).',
      'Asymptotic குறியீடுகள்: Big O (மேல் எல்லை / Worst case), Big Ω (கீழ் எல்லை / Best case), Big Θ (சராசரி / Tight bound).',
      'தேடல் நெறிமுறைகள்: வரிசைமுறைத் தேடல் (Linear Search - O(n)), இருமத் தேடல் (Binary Search - O(log n), வரிசைப்படுத்தப்பட்ட அணி தேவை).',
      'வரிசையாக்க நெறிமுறைகள்: Bubble Sort, Selection Sort, Insertion Sort (அனைத்தும் O(n²)); இயங்கு நிரலாக்கம் (Dynamic Programming) Memoization மூலம் துணைப் பிரச்சனைகளைச் சேமிக்கும்.',
    ],
    keyConceptsEn: [
      'Algorithm efficiency is measured by Time Complexity (steps) and Space Complexity (memory).',
      'Asymptotic Notations: Big-O (upper bound / worst case), Big-Omega Ω (lower bound), Big-Theta Θ (tight bound).',
      'Search: Linear Search O(n) works on any list; Binary Search O(log n) requires a sorted list.',
      'Sorting: Bubble, Selection & Insertion Sort take O(n²); Dynamic Programming uses Memoization to cache subproblems.',
    ],
    syntaxReminders: [
      {
        labelTa: 'இருமத் தேடல் (Binary Search) நடு மதிப்பு சூத்திரம்',
        labelEn: 'Binary Search Mid Formula & Complexities',
        code: 'mid = low + (high - low) // 2\n\nLinear Search : Best O(1), Worst O(n)\nBinary Search : Best O(1), Worst O(log n)\nBubble / Selection / Insertion Sort : O(n²)',
      },
    ],
  },
  {
    lessonId: 5,
    keyConceptsTa: [
      'Python என்பது Guido van Rossum உருவாக்கிய பொது-நோக்க உயர்நிலை நிரலாக்க மொழி (Interactive & Script பாணிகள்).',
      'Python வில்லைகள் (Tokens): Identifiers, Keywords, Operators, Delimiters, Literals.',
      'உள்ளீடு & வெளியீடு: input() எப்போதும் சரம் (String) திருப்பும்; int(input()) எண்ணாக மாற்றும்; print() sep & end அளவுருக்களைக் கொண்டிருக்கும்.',
      'தரவு வகைகள்: Number (int, float, complex), Boolean, String.',
    ],
    keyConceptsEn: [
      'Python runs in two modes: Interactive Mode (>>> prompt) and Script Mode (.py files).',
      'Python Tokens: Identifiers, Keywords, Operators, Delimiters, and Literals.',
      'input() always returns a string (cast with int() or float()); print() accepts sep= and end= parameters.',
      'Floor division (//) returns integer quotient; Exponent (**) computes power; % returns remainder.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Python input() / print() & செயற்குறிகள்',
        labelEn: 'Python I/O & Key Operators',
        code: 'name = input("Enter name: ")\nage  = int(input("Enter age: "))\nprint(name, age, sep=" | ", end="\\n")\n\n# Arithmetic: // (Floor Div), ** (Power), % (Modulo)\n# Ternary:    min_val = a if a < b else b',
      },
    ],
  },
  {
    lessonId: 6,
    keyConceptsTa: [
      'கிளைப்பிரிப்பு கூற்றுகள்: if, if..else, if..elif..else (Python-ல் switch கூற்று இல்லை; உள்தள்ளல் / Indentation கட்டாயம்).',
      'while மடக்கு நிபந்தனை True வரை இயங்கும்; for மடக்கு sequence அல்லது range() மீது சுழலும்.',
      'range(start, stop, step): start முதல் stop-1 வரை step இடைவெளியில் எண்களைத் தரும்.',
      'தாவல் கூற்றுகள்: break (மடக்கை நிறுத்தும்), continue (அடுத்த சுற்றுக்குத் தாவும்), pass (வெற்று placeholder).',
    ],
    keyConceptsEn: [
      'Python uses Indentation (spaces/tabs) instead of braces {} to define code blocks.',
      'Branching: if, if..else, if..elif..else (and inline conditional expression).',
      'Iteration: while loop (condition-based) and for loop (iterating sequences or range(start, stop, step)).',
      'Jump statements: break exits loop, continue jumps to next iteration, pass does nothing (null statement).',
    ],
    syntaxReminders: [
      {
        labelTa: 'if..elif..else & for with range() தொடரியல்',
        labelEn: 'Branching & range() Loop Syntax',
        code: 'if marks >= 90:\n    grade = "A"\nelif marks >= 75:\n    grade = "B"\nelse:\n    grade = "C"\n\nfor i in range(1, 11, 2):  # 1, 3, 5, 7, 9\n    print(i, end=" ")',
      },
    ],
  },
  {
    lessonId: 7,
    keyConceptsTa: [
      'பயனர் வரையறுத்த செயற்கூறு def சிறப்புச் சொல்லுடன் தொடங்கும்; return மதிப்பைத் திருப்பி அனுப்பும் (இல்லையெனில் None).',
      'செயலுருபு வகைகள் (4): Required, Keyword, Default, Variable-length (*args).',
      'Lambda செயற்கூறு: பெயரில்லா ஒற்றை-வரி செயற்கூறு (lambda args: expression).',
      'global சிறப்புச் சொல் செயற்கூற்றுக்குள் இருந்து உலகளாவிய மாறியை மாற்றப் பயன்படுகிறது.',
    ],
    keyConceptsEn: [
      'User-defined functions start with def keyword; functions without return implicitly return None.',
      '4 Argument Types: Required (positional), Keyword, Default, and Variable-length (*args).',
      'Lambda functions are anonymous single-expression functions: lambda x, y: x + y.',
      'global keyword allows modifying a global variable inside a function; math module gives sqrt, ceil, floor.',
    ],
    syntaxReminders: [
      {
        labelTa: 'def, *args, global & lambda தொடரியல்',
        labelEn: 'def, Arguments & Lambda Syntax',
        code: 'def greet(name, msg="Welcome"):\n    return f"{msg}, {name}"\n\ndef total(*nums):         # Variable-length args\n    return sum(nums)\n\nsquare = lambda n: n * n  # Anonymous lambda function',
      },
    ],
  },
  {
    lessonId: 8,
    keyConceptsTa: [
      'Python சரங்கள் (Strings) மாற்ற முடியாதவை (Immutable); நேர்மறை (0..) & எதிர்மறை (..-1) சுட்டெண்களைக் கொண்டவை.',
      'சரக் கீற்றல் (Slicing): str[start : end : stride] — end சுட்டெண் சேர்க்கப்படாது.',
      'சரச் செயற்குறிகள்: + (இணைப்பு / Concatenation), * (மடங்காக்கம் / Repeating), in / not in (உறுப்பினர்).',
      'உள்ளிணைந்த செயற்கூறுகள்: len(), upper(), lower(), capitalize(), title(), count(), find(), replace(), format().',
    ],
    keyConceptsEn: [
      'Python Strings are Immutable; indexed forward from 0 and backward from -1.',
      'String Slicing syntax: str[start : end : stride] (excludes end index; [::-1] reverses string).',
      'String Operators: + (concatenation), += (append), * (repetition), in / not in (membership).',
      'Key Methods: len(), upper(), lower(), title(), swapcase(), count(), find(), replace(), format().',
    ],
    syntaxReminders: [
      {
        labelTa: 'சரக் கீற்றல் (Slicing) & வடிவமைப்பு (format)',
        labelEn: 'String Slicing & format() Syntax',
        code: 's = "COMPUTER"\ns[0:4]     # "COMP"      | s[-3:]   # "TER"\ns[::2]     # "CMUE"      | s[::-1]  # "RETUPMOC"\n"Sum of {} and {} is {}".format(4, 5, 9)',
      },
    ],
  },
  {
    lessonId: 9,
    keyConceptsTa: [
      'List [ ]: வரிசைப்படுத்தப்பட்ட, மாற்றக்கூடிய தொகுப்பு. முறைகள்: append(), extend(), insert(), pop(), remove(), del, sort().',
      'List Comprehension: [x**2 for x in range(1, 6)] போன்ற சுருக்கமான பட்டியல் உருவாக்கம்.',
      'Tuple ( ): மாற்ற முடியாத (Immutable) தொகுப்பு; ஒரு உறுப்பு tuple-க்கு காற்புள்ளி கட்டாயம்: t = (5,).',
      'Set { }: நகல்கள் (Duplicates) இல்லாத வரிசையற்ற தொகுப்பு (|, &, -, ^); Dictionary {key: value}: சாவி–மதிப்பு இணை.',
    ],
    keyConceptsEn: [
      'List [ ]: Ordered, mutable sequence. Methods: append(), extend(), insert(), remove(), pop(), del, clear().',
      'Tuple ( ): Ordered, immutable sequence; a singleton tuple requires a trailing comma: t = (10,).',
      'Set { }: Unordered collection of unique elements; supports Union (|), Intersection (&), Difference (-), Sym Diff (^).',
      'Dictionary {key: value}: Mutable mapping with unique keys and fast key-based lookup.',
    ],
    syntaxReminders: [
      {
        labelTa: 'List, Tuple, Set & Dictionary செயல்பாடுகள்',
        labelEn: 'Collection Types & Set Algebra',
        code: 'nums = [x*x for x in range(1, 6)]  # List comprehension\nA | B   # Union       | A & B  # Intersection\nA - B   # Difference  | A ^ B  # Symmetric Difference\nstudent = {"roll": 101, "name": "Arun"}',
      },
    ],
  },
  {
    lessonId: 10,
    keyConceptsTa: [
      'Python-ல் class வரையறைக்குள் உள்ள அனைத்து செயற்கூறுகளின் முதல் அளவுரு கட்டாயமாக self ஆக இருக்க வேண்டும்.',
      '__init__(self, ...): ஆக்கி (Constructor) — பொருள் உருவாகும்போது தானாகவே அழைக்கப்படும்.',
      '__del__(self): அழிப்பி (Destructor) — பொருள் நோக்கம் (Scope) முடிந்தவுடன் நினைவகத்தை விடுவிக்கும்.',
      'அணுகல் மாற்றி: __var (இரட்டை அடிக்கோடு) Private உறுப்பையும், சாதாரண பெயர் Public உறுப்பையும் குறிக்கும்.',
    ],
    keyConceptsEn: [
      'Every class method in Python takes self as its first parameter representing the current instance.',
      '__init__(self, ...) acts as the Constructor, invoked automatically when an object is instantiated.',
      '__del__(self) acts as the Destructor, invoked when an object is garbage-collected.',
      'Name mangling with double underscore (__member) makes an attribute Private; normal names are Public.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Python class, __init__ & __del__ தொடரியல்',
        labelEn: 'Python Class, Constructor & Destructor',
        code: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name        # Public\n        self.__marks = marks    # Private\n    def display(self):\n        print(self.name, self.__marks)\n    def __del__(self):\n        print("Object destroyed")',
      },
    ],
  },
  {
    lessonId: 11,
    keyConceptsTa: [
      'DBMS (DataBase Management System) தரவு மிகைமையைக் (Redundancy) குறைத்து, தரவு நிலைத்தன்மை (Consistency) & பாதுகாப்பைத் தரும்.',
      '5 தரவுதள மாதிரிகள்: படிநிலை (Hierarchical), வலையமைப்பு (Network), உறவுநிலை (Relational - E.F. Codd), ER மாதிரி, பொருள்நோக்கு.',
      'உறவுநிலை வகைகள் (4): ஒன்றுக்கு ஒன்று (1:1), ஒன்றுக்கு பல (1:N), பலவற்றிற்கு ஒன்று (N:1), பலவற்றிற்கு பல (M:N).',
      'உறவுநிலை இயற்கணிதம் (Relational Algebra): Select (σ), Project (Π), Union (∪), Intersection (∩), Difference (-), Cartesian Product (×).',
    ],
    keyConceptsEn: [
      'DBMS minimizes data redundancy, enforces consistency/integrity, and provides ACID transaction support.',
      '5 Data Models: Hierarchical, Network, Relational (Tables/Tuples/Attributes by E.F. Codd), ER Model, Object-Oriented.',
      '4 Relationship Types: One-to-One (1:1), One-to-Many (1:N), Many-to-One (N:1), Many-to-Many (M:N).',
      'Relational Algebra: Unary — Select (σ), Project (Π); Binary — Union (∪), Intersection (∩), Difference (-), Cartesian (×).',
    ],
    syntaxReminders: [
      {
        labelTa: 'RDBMS சொற்கள் & உறவுநிலை இயற்கணித குறியீடுகள்',
        labelEn: 'RDBMS Terminology & Algebra Symbols',
        code: 'Table = Relation | Row = Tuple | Column = Attribute\nσ_cond(R) : Select rows   | Π_cols(R) : Project columns\nR ∪ S     : Union         | R × S     : Cartesian Product',
      },
    ],
  },
  {
    lessonId: 12,
    keyConceptsTa: [
      'SQL-ன் 5 கூறுகள்: DDL (CREATE, ALTER, DROP, TRUNCATE), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT).',
      'அட்டவணைக் கட்டுப்பாடுகள் (Constraints): PRIMARY KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.',
      'SELECT வினவலில் DISTINCT (நகல்களைத் தவிர்க்க), WHERE, ORDER BY (ASC/DESC), GROUP BY, HAVING பயன்படுகின்றன.',
      'TRUNCATE முழு வரிசைகளையும் விரைந்து நீக்கி கட்டமைப்பை வைத்திருக்கும்; DROP முழு அட்டவணையையே நீக்கும்.',
    ],
    keyConceptsEn: [
      'SQL Components: DDL (CREATE, ALTER, DROP, TRUNCATE), DML (INSERT, UPDATE, DELETE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT).',
      'Table Constraints: PRIMARY KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.',
      'DQL clauses: DISTINCT (unique values), WHERE (filter rows), GROUP BY + HAVING, ORDER BY (ASC/DESC).',
      'DELETE removes selected rows (can rollback); TRUNCATE empties all rows; DROP removes structure + data.',
    ],
    syntaxReminders: [
      {
        labelTa: 'அத்தியாவசிய SQL கட்டளைகள்',
        labelEn: 'Essential SQL DDL / DML / SELECT Syntax',
        code: 'CREATE TABLE Student (id INT PRIMARY KEY, name VARCHAR(30) NOT NULL, mark INT CHECK (mark >= 0));\nINSERT INTO Student VALUES (101, "Kavi", 95);\nSELECT dept, COUNT(*) FROM Employee WHERE sal > 20000 GROUP BY dept ORDER BY dept ASC;',
      },
    ],
  },
  {
    lessonId: 13,
    keyConceptsTa: [
      'CSV (Comma Separated Values) எளிய உரைக்கோப்பு; Excel (.xls/.xlsx) இரும (Binary) வடிவமைப்பு.',
      'csv.reader() கோப்பை List வரிசைகளாகப் படிக்கும்; csv.DictReader() OrderedDict / Dictionary-ஆகப் படிக்கும்.',
      'csv.writer() writerow() (ஒரு வரிசை) மற்றும் writerows() (பல வரிசைகள்) மூலம் எழுதும்.',
      'Windows-ல் எழுதும்போது கூடுதல் வெற்று வரியைத் தவிர்க்க open(..., "w", newline="") பயன்படுத்த வேண்டும்.',
    ],
    keyConceptsEn: [
      'CSV is plain-text comma-delimited tabular data; Excel uses proprietary binary/XML workbooks.',
      'csv.reader() reads each row as a List of strings; csv.DictReader() maps header keys to each row.',
      'csv.writer() writes rows via writerow(single_row) or writerows(list_of_rows); csv.DictWriter() writes dicts.',
      'Always pass newline="" when opening CSV files in write mode to prevent extra blank lines.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Python CSV படித்தல் & எழுதுதல்',
        labelEn: 'Python CSV Reader & Writer Syntax',
        code: 'import csv\nwith open("data.csv", "r") as f:\n    for row in csv.reader(f):\n        print(row)\n\nwith open("out.csv", "w", newline="") as f:\n    w = csv.writer(f)\n    w.writerow(["Name", "Score"])',
      },
    ],
  },
  {
    lessonId: 14,
    keyConceptsTa: [
      'ஸ்கிரிப்டிங் மொழி (Python) வரி-வரியாக (Interpreter) இயங்கும்; நிரலாக்க மொழி (C++) தொகுக்கப்பட்டு (Compiled) இயங்கும்.',
      'Python-ல் C++ கோப்பை இயக்க MinGW g++ தொகுப்பியும் Python கூறுகளும் (sys, os, getopt) தேவை.',
      'sys.argv கட்டளை வரி செயலுருபுகளின் பட்டியல் (sys.argv[0] என்பது Python கோப்பின் பெயர்).',
      'os.system() Python-லிருந்து OS கட்டளைகளை (g++ தொகுத்தல் & .exe இயக்குதல்) செயல்படுத்தும்.',
    ],
    keyConceptsEn: [
      'Scripting languages (Python) are interpreted and dynamically typed; compiled languages (C++) produce machine executables.',
      'Standard modules used to wrap C++ in Python: sys (sys.argv), os (os.system), and getopt (CLI options).',
      'sys.argv[0] holds the Python script name; sys.argv[1:] holds passed command-line arguments.',
      'os.system("g++ file.cpp -o file.exe") compiles C++ and runs the executable via Python.',
    ],
    syntaxReminders: [
      {
        labelTa: 'sys, os, getopt பயன்படுத்தி C++ இயக்குதல்',
        labelEn: 'Wrapping C++ Execution in Python',
        code: 'import sys, os, getopt\nopts, args = getopt.getopt(sys.argv[1:], "i:")\nos.system("g++ prog.cpp -o prog.exe")\nos.system("prog.exe")',
      },
    ],
  },
  {
    lessonId: 15,
    keyConceptsTa: [
      'SQLite என்பது சேவையகமற்ற (Serverless) தொடர்புடைய தரவுதள இயந்திரம்; Python-ல் sqlite3 மூலம் இணைக்கப்படுகிறது.',
      'படிநிலைகள்: connect() → cursor() → execute() → fetch* / commit() → close().',
      'Fetch முறைகள்: fetchone() (அடுத்த 1 வரிசை), fetchmany(n) (n வரிசைகள்), fetchall() (மீதமுள்ள அனைத்து வரிசைகள்).',
      'Aggregate செயற்கூறுகள்: COUNT(), SUM(), AVG(), MIN(), MAX(); WHERE வரிசைகளையும் HAVING குழுக்களையும் வடிகட்டும்.',
    ],
    keyConceptsEn: [
      'SQLite is an embedded, serverless relational database bundled with Python via sqlite3.',
      'Workflow: sqlite3.connect() → conn.cursor() → cursor.execute() → fetch* / conn.commit() → conn.close().',
      'Fetch methods: fetchone() (next row), fetchmany(n) (next n rows), fetchall() (all remaining rows).',
      'SQL Aggregate functions: COUNT(), SUM(), AVG(), MIN(), MAX() used with GROUP BY and HAVING.',
    ],
    syntaxReminders: [
      {
        labelTa: 'SQLite3 Python இணைப்பு & Fetch முறைகள்',
        labelEn: 'SQLite3 Connect, Cursor & Fetch Syntax',
        code: 'import sqlite3\nconn = sqlite3.connect("Academy.db")\ncur  = conn.cursor()\ncur.execute("SELECT * FROM Student")\nrows = cur.fetchall()   # or fetchone() / fetchmany(5)\nconn.commit()\nconn.close()',
      },
    ],
  },
  {
    lessonId: 16,
    keyConceptsTa: [
      'தரவு காட்சிப்படுத்துதல் (Data Visualization) எண் தரவுகளை எளிதில் புரியும் வரைபடங்களாக மாற்றுகிறது.',
      'Matplotlib Pyplot: import matplotlib.pyplot as plt — plt.plot() (கோட்டு வரைபடம்), plt.bar() (பட்டை), plt.hist() (ஹிஸ்டோகிராம்), plt.pie() (வட்ட வரைபடம்).',
      'பட்டை வரைபடம் (Bar) தனித்த வகைகளை ஒப்பிடும் (இடைவெளி உண்டு); ஹிஸ்டோகிராம் தொடர் இடைவெளி நிகழ்வெண்ணைக் காட்டும் (இடைவெளி இல்லை).',
      'Matplotlib Toolbar: Home, Back, Forward, Pan, Zoom, Configure Subplots, Save Figure.',
    ],
    keyConceptsEn: [
      'Data Visualization transforms raw data into charts (Infographics, Dashboards, Line/Bar/Pie/Scatter plots).',
      'Matplotlib Pyplot functions: plt.plot() (Line), plt.bar() (Bar), plt.hist() (Histogram), plt.pie() (Pie).',
      'Bar Chart compares categorical values with gaps; Histogram shows continuous frequency distribution without gaps.',
      'Toolbar controls: Home, Back/Forward, Pan, Zoom, Configure Subplots, Save the Figure.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Pyplot Line, Bar & Pie வரைபடக் குறியீடு',
        labelEn: 'Matplotlib Pyplot Chart Syntax',
        code: 'import matplotlib.pyplot as plt\nplt.plot(x, y, label="Trend")   # Line chart (or plt.bar / plt.pie)\nplt.xlabel("Subjects")\nplt.ylabel("Marks")\nplt.title("Exam Score Analysis")\nplt.legend()\nplt.show()',
      },
    ],
  },
];
