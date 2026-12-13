import { Question } from '../types/cs';

export const CS12_LESSONS_1_TO_4_EN: Question[] = [
  // =========================================================================
  // Lesson 1: Function (24 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l1-1m-1',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'The small sections of code that are used to perform a particular task is called',
    options: [
      { label: 'a', text: 'Subroutines' },
      { label: 'b', text: 'Files' },
      { label: 'c', text: 'Pseudo code' },
      { label: 'd', text: 'Modules' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l1-1m-2',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which of the following is a unit of code that is often defined within a greater code structure?',
    options: [
      { label: 'a', text: 'Subroutines' },
      { label: 'b', text: 'Function' },
      { label: 'c', text: 'Files' },
      { label: 'd', text: 'Modules' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l1-1m-3',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following is a distinct syntactic block?',
    options: [
      { label: 'a', text: 'Subroutines' },
      { label: 'b', text: 'Function' },
      { label: 'c', text: 'Definition' },
      { label: 'd', text: 'Modules' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l1-1m-4',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'The variables in a function definition are called as',
    options: [
      { label: 'a', text: 'Subroutines' },
      { label: 'b', text: 'Function' },
      { label: 'c', text: 'Definition' },
      { label: 'd', text: 'Parameters' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l1-1m-5',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'The values which are passed to a function definition are called',
    options: [
      { label: 'a', text: 'Arguments' },
      { label: 'b', text: 'Subroutines' },
      { label: 'c', text: 'Function' },
      { label: 'd', text: 'Definition' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l1-1m-6',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following are mandatory to write the type annotations in the function definition?',
    options: [
      { label: 'a', text: 'Curly braces' },
      { label: 'b', text: 'Parentheses' },
      { label: 'c', text: 'Square brackets' },
      { label: 'd', text: 'indentations' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l1-1m-7',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following defines what an object can do?',
    options: [
      { label: 'a', text: 'Operating System' },
      { label: 'b', text: 'Compiler' },
      { label: 'c', text: 'Interface' },
      { label: 'd', text: 'Interpreter' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l1-1m-8',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following carries out the instructions defined in the interface?',
    options: [
      { label: 'a', text: 'Operating System' },
      { label: 'b', text: 'Compiler' },
      { label: 'c', text: 'Implementation' },
      { label: 'd', text: 'Interpreter' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l1-1m-9',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'The functions which will give exact result when same arguments are passed are called',
    options: [
      { label: 'a', text: 'Impure functions' },
      { label: 'b', text: 'Partial Functions' },
      { label: 'c', text: 'Dynamic Functions' },
      { label: 'd', text: 'Pure functions' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l1-1m-10',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'The functions which cause side effects to the arguments passed are called',
    options: [
      { label: 'a', text: 'Impure function' },
      { label: 'b', text: 'Partial Functions' },
      { label: 'c', text: 'Dynamic Functions' },
      { label: 'd', text: 'Pure functions' },
    ],
    correctIndex: 0,
  },
  // Lesson 1 - 2 Marks
  {
    id: 'cs12-en-l1-2m-1',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is a subroutine?',
    answerPoints: [
      'Subroutines are the basic building blocks of computer programs.',
      'Subroutines are small sections of code that are used to perform a particular task that can be used repeatedly.',
      'In Programming languages, these subroutines are called as Functions.',
    ],
  },
  {
    id: 'cs12-en-l1-2m-2',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Define Function with respect to Programming language.',
    answerPoints: [
      'A function is a unit of code that is often defined within a greater code structure.',
      'Specifically, a function contains a set of code that works on many kinds of inputs, like variants, expressions and produces a concrete output.',
    ],
  },
  {
    id: 'cs12-en-l1-2m-3',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the inference you get from X:=(78).',
    answerPoints: [
      'In X := (78), (78) is a function definition that binds the expression 78 to the name X.',
      'Definitions are distinct syntactic blocks that bind values to names and are not expressions.',
    ],
  },
  {
    id: 'cs12-en-l1-2m-4',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Differentiate interface and implementation.',
    answerTables: [
      {
        headers: ['Interface', 'Implementation'],
        rows: [
          ['Interface just defines what an object can do, but won’t actually do it.', 'Implementation carries out the instructions defined in the interface.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l1-2m-5',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Which of the following is a normal function definition and which is recursive function definition',
    questionCode: `i) let sum x y:
     return x + y

ii) let disp :
     print 'welcome'

iii) let rec sum num:
     if (num!=0) then return num + sum (num-1)
     else
     return num`,
    answerPoints: [
      'i) Normal function',
      'ii) Normal Function',
      'iii) Recursive Function',
    ],
  },
  // Lesson 1 - 3 Marks
  {
    id: 'cs12-en-l1-3m-1',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Mention the characteristics of Interface.',
    answerPoints: [
      'The class template specifies the interfaces to enable an object to be created and operated properly.',
      'An object’s attributes and behaviour is controlled by sending functions to the object.',
    ],
  },
  {
    id: 'cs12-en-l1-3m-2',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Why strlen is called pure function?',
    answerPoints: [
      'strlen is a pure function because the function takes one variable as a parameter, and accesses it to find its length.',
      'This function reads external memory but does not change it, and the value returned derives from the external memory accessed.',
      'Whenever called with the same argument, strlen returns the exact same value without any side effects.',
    ],
  },
  {
    id: 'cs12-en-l1-3m-3',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the side effect of impure function. Give example.',
    answerText: 'Impure functions cause side effects when they modify external variables or have output that depends on external state other than their arguments.',
    answerCode: `let randomnumber :=
    a := random()
    if a > 10 then
        return: a
    else
        return: 10`,
    answerPoints: [
      'Example: The function random() is an impure function because it does not take any arguments and gives different outputs each time it is called.',
      'Side-effects occur when a function has any observable effect outside its scope, such as modifying a global variable or changing arguments passed by reference.',
    ],
  },
  {
    id: 'cs12-en-l1-3m-4',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Differentiate pure and impure function.',
    answerTables: [
      {
        headers: ['Pure Function', 'Impure Function'],
        rows: [
          ['The return value of the pure functions solely depends on its arguments passed.', 'The return value of the impure functions does not solely depend on its arguments passed.'],
          ['If you call the pure functions with the same set of arguments, you will always get the same return values.', 'If you call the impure functions with the same set of arguments, you might get the different return values.'],
          ['They do not have any side effects.', 'They have side effects.'],
          ['They do not modify the arguments which are passed to them.', 'They may modify the arguments which are passed to them.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l1-3m-5',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'What happens if you modify a variable outside the function? Give an example.',
    answerText: 'One of the most popular groups of side effects is modifying the variable outside of function. It makes the function impure because its output changes even for the same input.',
    answerCode: `y := 0
(int) inc (int) x
    y := y + x;
    return (y)`,
    answerPoints: [
      'Here, the result of inc() will change every time if the value of ‘y’ gets changed inside the function definition.',
      'Thus, the side effect of inc() function is changing the data of the external visible variable ‘y’.',
    ],
  },
  // Lesson 1 - 5 Marks
  {
    id: 'cs12-en-l1-5m-1',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'What are called Parameters and write a note on\n(i) Parameter without Type\n(ii) Parameter with Type',
    answerSections: [
      {
        heading: 'Parameters & Arguments',
        points: [
          'Parameters are the variables in a function definition and arguments are the values which are passed to a function definition.',
        ],
      },
      {
        heading: '(i) Parameter without Type',
        text: 'Let us see an example of a function definition without specifying data types:',
        code: `(requires: b >= 0 )
(returns: a to the power of b)
let rec pow a b:=
    if b = 0 then 1
    else a * pow a (b-1)`,
        points: [
          'In the above function definition, variable ‘b’ is the parameter and the value passed to the variable ‘b’ is the argument.',
          'The precondition (requires) and postcondition (returns) of the function are given.',
          'Notice we have not mentioned any types (data types). Some language compilers solve this type (data type) inference problem algorithmically, while some require the type to be mentioned.',
        ],
      },
      {
        heading: '(ii) Parameter with Type',
        text: 'Now let us write the same function definition with types for some reason:',
        code: `(requires: b > 0 )
(returns: a to the power of b )
let rec pow (a: int) (b: int) : int :=
    if b = 0 then 1
    else a * pow a (b-1)`,
        points: [
          'When we write the type annotations for ‘a’ and ‘b’, the parentheses are mandatory.',
          'Explicitly annotating the types can help with debugging errors and makes the syntax clear for the compiler.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l1-5m-2',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Identify in the following program:',
    questionCode: `let rec gcd a b :=
if b <> 0 then gcd b (a mod b) else return a`,
    questionAfter: 'i) Name of the function\nii) Identify the statement which tells it is a recursive function\niii) Name of the argument variable\niv) Statement which invoke the function recursively\nv) Statement which terminates the recursion',
    answerPoints: [
      'i) gcd',
      'ii) let rec gcd a b',
      'iii) a, b',
      'iv) if b <> 0 then gcd b (a mod b)',
      'v) return a',
    ],
  },
  {
    id: 'cs12-en-l1-5m-3',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain with example Pure and impure functions.',
    answerSections: [
      {
        heading: 'Pure Functions',
        points: [
          'Pure functions are functions which will give exact result when the same arguments are passed.',
          'They do not have any side effects and do not modify any external variables or arguments.',
          'Example: Mathematical functions like sin(0) always give the result 0; strlen() counts the length of a string without modifying it.',
        ],
        code: `let square x :=
    return: x * x`,
      },
      {
        heading: 'Impure Functions',
        points: [
          'The variables used inside the function may cause side effects though the functions which are not passed with any arguments. In such cases the function is called impure function.',
          'When a function depends on variables or functions outside of its definition block, it may give different outputs for the same set of arguments.',
          'Example: random(), Date().',
        ],
        code: `let randomnumber :=
    a := random()
    if a > 10 then
        return: a
    else
        return: 10`,
        diagram: 'cs12_l1_pure_impure',
      },
    ],
  },
  {
    id: 'cs12-en-l1-5m-4',
    lessonId: 1,
    partLabel: '1. Function',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain with an example interface and implementation.',
    answerSections: [
      {
        heading: 'Interface',
        points: [
          'An interface is a set of action that an object can do.',
          'In Object Oriented Programming language, an Interface is a description of all functions that a class must have in order to be a new interface.',
          'For example, when you press a light switch, the light goes on, you may not have cared how it splashed the light. A class template specifies the interfaces to enable an object to be created and operated properly.',
        ],
      },
      {
        heading: 'Implementation',
        points: [
          'Implementation carries out the instructions defined in the interface.',
          'The person who drives the car doesn’t care about the internal working. To increase the speed of the car he just presses the accelerator to get the desired behaviour. Here the accelerator is the interface between the driver and the engine.',
        ],
        diagram: 'cs12_l1_engine_flow',
      },
      {
        heading: 'Example (Minimum of 3 numbers)',
        text: 'Let us take the example of increasing a car’s speed or finding the minimum among three arguments:',
        code: `let min 3 x y z :=
    if x < y then
        if x < z then x else z
    else
        if y < z then y else z`,
        points: [
          'In this example, the function definition specifies what min 3 does (interface) and the internal conditional statements execute the instruction (implementation).',
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 2: Data Abstraction (23 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l2-1m-1',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following functions that build the abstract data type?',
    options: [
      { label: 'a', text: 'Constructors' },
      { label: 'b', text: 'Destructors' },
      { label: 'c', text: 'recursive' },
      { label: 'd', text: 'Nested' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l2-1m-2',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which of the following functions that retrieve information from the data type?',
    options: [
      { label: 'a', text: 'Constructors' },
      { label: 'b', text: 'Selectors' },
      { label: 'c', text: 'recursive' },
      { label: 'd', text: 'Nested' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l2-1m-3',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'The data structure which is a mutable ordered sequence of elements is called',
    options: [
      { label: 'a', text: 'Built in' },
      { label: 'b', text: 'List' },
      { label: 'c', text: 'Tuple' },
      { label: 'd', text: 'Derived data' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l2-1m-4',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'A sequence of immutable objects is called',
    options: [
      { label: 'a', text: 'Built in' },
      { label: 'b', text: 'List' },
      { label: 'c', text: 'Tuple' },
      { label: 'd', text: 'Derived data' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l2-1m-5',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'The data type whose representation is known are called',
    options: [
      { label: 'a', text: 'Built in datatype' },
      { label: 'b', text: 'Derived datatype' },
      { label: 'c', text: 'Concrete datatype' },
      { label: 'd', text: 'Abstract datatype' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l2-1m-6',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'The data type whose representation is unknown are called',
    options: [
      { label: 'a', text: 'Built in datatype' },
      { label: 'b', text: 'Derived datatype' },
      { label: 'c', text: 'Concrete datatype' },
      { label: 'd', text: 'Abstract datatype' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l2-1m-7',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following is a compound structure?',
    options: [
      { label: 'a', text: 'Pair' },
      { label: 'b', text: 'Triplet' },
      { label: 'c', text: 'Single' },
      { label: 'd', text: 'Quadrat' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l2-1m-8',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Bundling two values together into one can be considered as',
    options: [
      { label: 'a', text: 'Pair' },
      { label: 'b', text: 'Triplet' },
      { label: 'c', text: 'Single' },
      { label: 'd', text: 'Quadrat' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l2-1m-9',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following allow to name the various parts of a multi-item object?',
    options: [
      { label: 'a', text: 'Tuples' },
      { label: 'b', text: 'Lists' },
      { label: 'c', text: 'Classes' },
      { label: 'd', text: 'quadrats' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l2-1m-10',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Which of the following is constructed by placing expressions within square brackets?',
    options: [
      { label: 'a', text: 'Tuples' },
      { label: 'b', text: 'Lists' },
      { label: 'c', text: 'Classes' },
      { label: 'd', text: 'quadrats' },
    ],
    correctIndex: 1,
  },
  // Lesson 2 - 2 Marks
  {
    id: 'cs12-en-l2-2m-1',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is abstract data type?',
    answerPoints: [
      'Abstract Data Type (ADT) is a type (or class) for objects whose behavior is defined by a set of value and a set of operations.',
      'The definition of ADT only mentions what operations are to be performed but not how these operations will be implemented.',
    ],
  },
  {
    id: 'cs12-en-l2-2m-2',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Differentiate constructors and selectors.',
    answerTables: [
      {
        headers: ['Constructors', 'Selectors'],
        rows: [
          ['Constructors are functions that build the abstract data type.', 'Selectors are functions that retrieve information from the data type.'],
          ['Constructors create an object, bundling together different pieces of information.', 'Selectors extract individual pieces of information from the object.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l2-2m-3',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is a Pair? Give an example.',
    answerPoints: [
      'Any way of bundling two values together into one can be considered as a pair.',
      'Lists are a common method to do so. Therefore List can be called as Pairs.',
    ],
    answerCode: 'lst := [5, 10, 20]',
  },
  {
    id: 'cs12-en-l2-2m-4',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is a List? Give an example.',
    answerPoints: [
      'List is constructed by placing expressions within square brackets separated by commas.',
      'Such an expression is called a list literal. List can store multiple values of any type and even another list.',
    ],
    answerCode: 'lst := [10, 20]',
  },
  {
    id: 'cs12-en-l2-2m-5',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is a Tuple? Give an example.',
    answerPoints: [
      'A tuple is a comma-separated sequence of values surrounded with parentheses.',
      'Tuple is similar to a list, except elements of a tuple cannot be changed (immutable).',
    ],
    answerCode: 't := (10, 12)',
  },
  // Lesson 2 - 3 Marks
  {
    id: 'cs12-en-l2-3m-1',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Differentiate Concrete data type and abstract datatype.',
    answerTables: [
      {
        headers: ['Concrete Data Type', 'Abstract Data Type'],
        rows: [
          ['Concrete data types or structures (CDT’s) are direct implementations of a relatively simple concept.', 'Abstract Data Types (ADT’s) offer a high level view (and use) of a concept independent of its implementation.'],
          ['A concrete data type is a data type whose representation is known.', 'In abstract data type the representation of a data type is unknown.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l2-3m-2',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Which strategy is used for program designing? Define that Strategy.',
    answerPoints: [
      'A powerful strategy for designing programs: ‘Wishful Thinking’.',
      'Wishful Thinking is the formation of beliefs and making decisions according to what might be pleasing to imagine instead of by appealing to reality.',
      'Using this strategy, we assume the constructor and selector functions already exist before implementing their actual representation.',
    ],
  },
  {
    id: 'cs12-en-l2-3m-3',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Identify Which of the following are constructors and selectors?',
    questionCode: `(a) N1=number()
(b) accetnum(n1)
(c) displaynum(n1)
(d) eval(a/b)
(e) x,y= makeslope (m), makeslope(n)
(f) display()`,
    answerPoints: [
      '(a) N1 = number() — Constructor',
      '(b) accetnum(n1) — Selector',
      '(c) displaynum(n1) — Selector',
      '(d) eval(a/b) — Selector',
      '(e) x,y = makeslope (m), makeslope(n) — Constructor',
      '(f) display() — Selector',
    ],
  },
  {
    id: 'cs12-en-l2-3m-4',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'What are the different ways to access the elements of a list. Give example.',
    answerSections: [
      {
        heading: '1] Multiple Assignment',
        text: 'This method unpacks a list into its elements and binds each element to a different name:',
        code: `lst := [10, 20]
x, y := lst
// x will become 10 and y will become 20`,
      },
      {
        heading: '2] Element Selection Operator',
        text: 'Unlike a list literal, a square-brackets expression directly following another expression does not evaluate to a list value, but instead selects an element from the value of the preceding expression:',
        code: `lst[0]  // 10
lst[1]  // 20`,
      },
    ],
  },
  {
    id: 'cs12-en-l2-3m-5',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Identify Which of the following are List, Tuple and class?',
    questionCode: `(a) arr [1, 2, 34]
(b) arr (1, 2, 34)
(c) student [rno, name, mark]
(d) day= ('sun', 'mon', 'tue', 'wed')
(e) x= [2, 5, 6.5, [5, 6], 8.2]
(f) employee [eno, ename, esal, eaddress]`,
    answerPoints: [
      '(a) arr [1, 2, 34] — List',
      '(b) arr (1, 2, 34) — Tuple',
      '(c) student [rno, name, mark] — Class',
      '(d) day= (\'sun\', \'mon\', \'tue\', \'wed\') — Tuple',
      '(e) x= [2, 5, 6.5, [5, 6], 8.2] — List',
      '(f) employee [eno, ename, esal, eaddress] — Class',
    ],
  },
  // Lesson 2 - 5 Marks
  {
    id: 'cs12-en-l2-5m-1',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'How will you facilitate data abstraction. Explain it with suitable example.',
    answerSections: [
      {
        text: 'Data abstraction is supported by defining an abstract data type (ADT), which is a collection of constructors and selectors. To facilitate data abstraction, you will need to create two types of functions: Constructors and Selectors.',
      },
      {
        heading: 'Constructors and Selectors',
        points: [
          'Constructors are functions that build the abstract data type.',
          'Selectors are functions that retrieve information from the data type.',
        ],
      },
      {
        heading: 'Example: City Abstract Data Type',
        text: 'Suppose we have an abstract data type called city. This city object will hold the city’s name, and its latitude and longitude. To create a city object, we use a constructor function like:',
        code: `city := makecity (name, lat, lon)`,
      },
      {
        text: 'To extract the information of a city object, we use selector functions like getname(city), getlat(city), getlon(city). Consider the pseudo code to find distance between two city objects:',
        code: `distance(city1, city2):
    lt1, lg1 := getlat(city1), getlon(city1)
    lt2, lg2 := getlat(city2), getlon(city2)
    return ((lt1 - lt2)**2 + (lg1 - lg2)**2)**1/2`,
        points: [
          'In the above code, distance() does not need to know how makecity() or getlat()/getlon() are implemented internally.',
          'makecity() acts as a constructor and getlat(), getlon() act as selectors, providing clear data abstraction.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l2-5m-2',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is a List? Why List can be called as Pairs? Explain with suitable example.',
    answerSections: [
      {
        heading: 'List',
        points: [
          'List is constructed by placing expressions within square brackets separated by commas. Such an expression is called a list literal.',
          'List can store multiple values. Each value can be of any type and can even be another list.',
          'Example: lst := [10, 20]',
        ],
      },
      {
        heading: 'Accessing Elements of a List',
        points: [
          '1. Multiple Assignment: Unpacks a list into its elements and binds each element to a different name (e.g., x, y := lst binds x = 10, y = 20).',
          '2. Element Selection Operator: Uses index in square brackets (e.g., lst[0] = 10, lst[1] = 20).',
        ],
      },
      {
        heading: 'Why List can be called as Pairs?',
        points: [
          'Any way of bundling two values together into one can be considered as a pair. Lists are a common method to do so. Therefore List can be called as Pairs.',
          'In our representation of a list as a pair of (index, value), each element is paired with its position:',
        ],
        code: `lst[(0, 10), (1, 20)]`,
        text: 'Here, 0 is the index position paired with value 10, and 1 is the index position paired with value 20.',
      },
    ],
  },
  {
    id: 'cs12-en-l2-5m-3',
    lessonId: 2,
    partLabel: '2. Data Abstraction',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'How will you access the multi-item. Explain with example.',
    answerSections: [
      {
        text: 'To represent multi-part objects where each part has a distinct name, bundling values into a single compound structure using Classes (Object-Oriented style) allows us to name the various parts of a multi-item object.',
      },
      {
        heading: 'Pseudo Code Example',
        code: `class Person:
    creation( )
    firstName := " "
    lastName := " "
    id := " "
    email := " "`,
        points: [
          'In the above class, Person is the name of the class, and firstName, lastName, id, and email are the named data fields (multi-items) of the object.',
          'Let us create an object p1 of class Person: p1 := Person()',
          'We can assign values and access the named items using the dot (.) operator:',
        ],
      },
      {
        code: `p1 := Person()
firstName[p1] := "Padmashri"
lastName[p1] := "Baskar"
id[p1] := "994–222–1234"
email[p1] := "compsci@gmail.com"`,
        points: [
          'The class construct defines the form for multi-item objects that represent a person. Its definition adds a new data type, in this case a type named Person.',
          'Once defined, we can create new variables (instances) of the type. In this example Person is referred to as a class or a type, while p1 is referred to as an object or an instance.',
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 3: Scoping (23 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l3-1m-1',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following refers to the visibility of variables in one part of a program to another part of the same program.',
    options: [
      { label: 'a', text: 'Scope' },
      { label: 'b', text: 'Memory' },
      { label: 'c', text: 'Address' },
      { label: 'd', text: 'Accessibility' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l3-1m-2',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'The process of binding a variable name with an object is called',
    options: [
      { label: 'a', text: 'Scope' },
      { label: 'b', text: 'Mapping' },
      { label: 'c', text: 'late binding' },
      { label: 'd', text: 'early binding' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l3-1m-3',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following is used in programming languages to map the variable and object?',
    options: [
      { label: 'a', text: '::' },
      { label: 'b', text: ':=' },
      { label: 'c', text: '=' },
      { label: 'd', text: '==' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l3-1m-4',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Containers for mapping names of variables to objects is called',
    options: [
      { label: 'a', text: 'Scope' },
      { label: 'b', text: 'Mapping' },
      { label: 'c', text: 'Binding' },
      { label: 'd', text: 'Namespaces' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l3-1m-5',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which scope refers to variables defined in current function?',
    options: [
      { label: 'a', text: 'Local Scope' },
      { label: 'b', text: 'Global scope' },
      { label: 'c', text: 'Module scope' },
      { label: 'd', text: 'Function Scope' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l3-1m-6',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'The process of subdividing a computer program into separate sub-programs is called',
    options: [
      { label: 'a', text: 'Procedural Programming' },
      { label: 'b', text: 'Modular programming' },
      { label: 'c', text: 'Event Driven Programming' },
      { label: 'd', text: 'Object oriented Programming' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l3-1m-7',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following security technique that regulates who can use resources in a computing environment?',
    options: [
      { label: 'a', text: 'Password' },
      { label: 'b', text: 'Authentication' },
      { label: 'c', text: 'Access control' },
      { label: 'd', text: 'Certification' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l3-1m-8',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following members of a class can be handled only from within the class?',
    options: [
      { label: 'a', text: 'Public members' },
      { label: 'b', text: 'Protected members' },
      { label: 'c', text: 'Secured members' },
      { label: 'd', text: 'Private members' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l3-1m-9',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which members are accessible from outside the class?',
    options: [
      { label: 'a', text: 'Public members' },
      { label: 'b', text: 'Protected members' },
      { label: 'c', text: 'Secured members' },
      { label: 'd', text: 'Private members' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l3-1m-10',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'The members that are accessible from within the class and are also available to its sub-classes is called',
    options: [
      { label: 'a', text: 'Public members' },
      { label: 'b', text: 'Protected members' },
      { label: 'c', text: 'Secured members' },
      { label: 'd', text: 'Private members' },
    ],
    correctIndex: 1,
  },
  // Lesson 3 - 2 Marks
  {
    id: 'cs12-en-l3-2m-1',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is a scope?',
    answerPoints: [
      'Scope refers to the visibility of variables, parameters and functions in one part of a program to another part of the same program.',
    ],
  },
  {
    id: 'cs12-en-l3-2m-2',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Why scope should be used for variable. State the reason.',
    answerPoints: [
      'Normally, every variable defined in a program has global scope once defined, allowing every part of the program to access it.',
      'To limit a variable’s visibility and avoid accidental modification or name clashes in large programs, it is good practice to limit a variable’s scope to a single definition.',
    ],
  },
  {
    id: 'cs12-en-l3-2m-3',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is Mapping?',
    answerPoints: [
      'The process of binding a variable name with an object is called mapping.',
      '= (equal to sign) is used in programming languages to map the variable and object.',
    ],
  },
  {
    id: 'cs12-en-l3-2m-4',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What do you mean by Namespaces?',
    answerPoints: [
      'Namespaces are containers for mapping names of variables to objects (name : object).',
      'Think of it as a dictionary where the keys are the variable names and the values are the objects.',
    ],
  },
  {
    id: 'cs12-en-l3-2m-5',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'How Python represents the private and protected Access specifiers?',
    answerPoints: [
      'Python prescribes a convention of prefixing the name of the variable/method with single or double underscore to emulate the behaviour of protected and private access specifiers.',
      'Single underscore (_) represents Protected members and Double underscore (__) represents Private members.',
      'By default, all members in a Python class are Public.',
    ],
  },
  // Lesson 3 - 3 Marks
  {
    id: 'cs12-en-l3-3m-1',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Define Local scope with an example.',
    answerPoints: [
      'Local scope refers to variables defined in current function.',
      'Always, a function will first look up for a variable name in its local scope. Only if it does not find it there, the outer scopes are checked.',
    ],
    answerCode: `1. Disp():
2.     a := 7
3.     print a
4. Disp()

Output:
7`,
  },
  {
    id: 'cs12-en-l3-3m-2',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Define Global scope with an example.',
    answerPoints: [
      'A variable which is declared outside of all the functions in a program is known as global variable.',
      'Global variable can be accessed inside or outside of all the functions in a program.',
    ],
    answerCode: `1. a := 10
2. Disp():
3.     a := 7
4.     print a
5. Disp()
6. print a

Output:
7
10`,
  },
  {
    id: 'cs12-en-l3-3m-3',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Define Enclosed scope with an example.',
    answerPoints: [
      'All programming languages permit functions to be nested. A function (method) with in another function is called nested function.',
      'A variable which is declared inside a function which contains another function definition with in it, the inner function can also access the variable of the outer function. This scope is called enclosed scope.',
    ],
    answerCode: `1. Disp():
2.     a := 10
3.     Disp1():
4.         print a
5.     Disp1()
6.     print a
7. Disp()

Output:
10
10`,
  },
  {
    id: 'cs12-en-l3-3m-4',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Why access control is required?',
    answerPoints: [
      'Access control is a security technique that regulates who or what can view or use resources in a computing environment.',
      'It is a fundamental concept in security that minimizes risk to the object.',
      'In other words, access control is a selective restriction of access to data. In Object Oriented Programming languages, it is implemented through access modifiers (Public, Protected, Private).',
    ],
  },
  {
    id: 'cs12-en-l3-3m-5',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Identify the scope of the variables in the following pseudo code and write its output',
    questionCode: `color:= Red
mycolor():
    b:=Blue
    myfavcolor():
        g:=Green
        print color, b, g
    myfavcolor()
    print color, b
mycolor()
print color`,
    answerSections: [
      {
        heading: 'Scope of Variables',
        points: [
          'color -> Global scope',
          'b -> Enclosed scope (for myfavcolor) / Local scope (for mycolor)',
          'g -> Local scope (for myfavcolor)',
        ],
      },
      {
        heading: 'Output',
        code: `Red Blue Green
Red Blue
Red`,
      },
    ],
  },
  // Lesson 3 - 5 Marks
  {
    id: 'cs12-en-l3-5m-1',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain the types of scopes for variable or LEGB rule with example.',
    answerDiagram: 'cs12_l3_legb_rule',
    answerSections: [
      {
        heading: 'LEGB Rule',
        text: 'Scope defines the order in which variables have to be mapped to the object in order to obtain the value. The LEGB rule is used to decide the order in which the scopes are to be searched for scope resolution: Local -> Enclosed -> Global -> Built-in.',
      },
      {
        heading: '1. Local Scope (L)',
        points: [
          'Local scope refers to variables defined in current function. A function will first look up for a variable name in its local scope.',
        ],
      },
      {
        heading: '2. Enclosed Scope (E)',
        points: [
          'A variable declared inside an outer function can also be accessed by an inner (nested) function. When a compiler or interpreter searches for a variable in a program, it first searches Local, and then searches Enclosing scopes.',
        ],
      },
      {
        heading: '3. Global Scope (G)',
        points: [
          'A variable declared outside of all the functions in a program is known as global variable and can be accessed inside or outside of all functions.',
        ],
      },
      {
        heading: '4. Built-in Scope (B)',
        points: [
          'The built-in scope has all the names that are pre-loaded into the program scope when we start the compiler or interpreter (e.g., library functions/modules).',
        ],
      },
      {
        heading: 'Example',
        code: `x := "global"  // Global scope (or integer example)
a := 5         // Global
Outer():
    b := 7     // Enclosed for Inner
    Inner():
        c := 10 // Local
        print c
        print b
        print a
    Inner()
Outer()`,
        text: 'Output:\n10\n7\n5',
      },
    ],
  },
  {
    id: 'cs12-en-l3-5m-2',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write any Five Characteristics of Modules.',
    answerPoints: [
      '1. Modules contain instructions, processing logic, and data.',
      '2. Modules can be separately compiled and stored in a library.',
      '3. Modules can be included in a program.',
      '4. Module segments can be used by invoking a name and some parameters.',
      '5. Module segments can be used by other modules.',
    ],
  },
  {
    id: 'cs12-en-l3-5m-3',
    lessonId: 3,
    partLabel: '3. Scoping',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write any five benefits in using modular programming.',
    answerPoints: [
      '1. Less code to be written.',
      '2. A single procedure can be developed for reuse, eliminating the need to retype the code many times.',
      '3. Programs can be designed more easily because a small team deals with only a small part of the entire code.',
      '4. Modular programming allows many programmers to collaborate on the same application.',
      '5. The code is stored across multiple files.',
      '6. Code is short, simple and easy to understand.',
      '7. Errors can easily be identified, as they are localized to a subroutine or function.',
    ],
  },

  // =========================================================================
  // Lesson 4: Algorithmic Strategies (25 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l4-1m-1',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'The word comes from the name of a Persian mathematician Abu Ja’far Mohammed ibn-i Musa al Khowarizmi is called?',
    options: [
      { label: 'a', text: 'Flowchart' },
      { label: 'b', text: 'Flow' },
      { label: 'c', text: 'Algorithm' },
      { label: 'd', text: 'Syntax' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l4-1m-2',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'From the following sorting algorithms which algorithm needs the minimum number of swaps?',
    options: [
      { label: 'a', text: 'Bubble sort' },
      { label: 'b', text: 'Quick sort' },
      { label: 'c', text: 'Merge sort' },
      { label: 'd', text: 'Selection sort' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l4-1m-3',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Two main measures for the efficiency of an algorithm are',
    options: [
      { label: 'a', text: 'Processor and memory' },
      { label: 'b', text: 'Complexity and capacity' },
      { label: 'c', text: 'Time and space' },
      { label: 'd', text: 'Data and space' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l4-1m-4',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'The algorithm that yields expected output for a valid input is called as',
    options: [
      { label: 'a', text: 'Algorithmic solution' },
      { label: 'b', text: 'Algorithmic outcomes' },
      { label: 'c', text: 'Algorithmic problem' },
      { label: 'd', text: 'Algorithmic coding' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l4-1m-5',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which of the following is used to describe the worst case of an algorithm?',
    options: [
      { label: 'a', text: 'Big A' },
      { label: 'b', text: 'Big S' },
      { label: 'c', text: 'Big W' },
      { label: 'd', text: 'Big O' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l4-1m-6',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Big Ω is the reverse of',
    options: [
      { label: 'a', text: 'Big O' },
      { label: 'b', text: 'Big θ' },
      { label: 'c', text: 'Big A' },
      { label: 'd', text: 'Big S' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l4-1m-7',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Binary search is also called as',
    options: [
      { label: 'a', text: 'Linear search' },
      { label: 'b', text: 'Sequential search' },
      { label: 'c', text: 'Random search' },
      { label: 'd', text: 'Half-interval search' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l4-1m-8',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'The Θ notation in asymptotic evaluation represents',
    options: [
      { label: 'a', text: 'Base case' },
      { label: 'b', text: 'Average case' },
      { label: 'c', text: 'Worst case' },
      { label: 'd', text: 'NULL case' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l4-1m-9',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'If a problem can be broken into subproblems which are reused several times, the problem possesses which property?',
    options: [
      { label: 'a', text: 'Overlapping subproblems' },
      { label: 'b', text: 'Optimal substructure' },
      { label: 'c', text: 'Memoization' },
      { label: 'd', text: 'Greedy' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l4-1m-10',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'In dynamic programming, the technique of storing the previously calculated values is called?',
    options: [
      { label: 'a', text: 'Saving value property' },
      { label: 'b', text: 'Storing value property' },
      { label: 'c', text: 'Memoization' },
      { label: 'd', text: 'Mapping' },
    ],
    correctIndex: 2,
  },
  // Lesson 4 - 2 Marks
  {
    id: 'cs12-en-l4-2m-1',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is an Algorithm?',
    answerPoints: [
      'An algorithm is a finite set of instructions to accomplish a particular task.',
      'It is a step-by-step procedure for solving a given problem.',
    ],
  },
  {
    id: 'cs12-en-l4-2m-2',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the phase of the performance evaluation of an algorithm.',
    answerPoints: [
      '1. A Priori estimates: This is a theoretical performance analysis of an algorithm. Efficiency of an algorithm is measured by assuming the external factors.',
      '2. A Posteriori testing: This is called performance measurement. In this analysis, actual statistics like running time and required for the algorithm executions are collected.',
    ],
  },
  {
    id: 'cs12-en-l4-2m-3',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is Insertion sort?',
    answerPoints: [
      'Insertion sort is a simple sorting algorithm that works by taking elements from the list one by one and inserting them in their correct position into a new sorted list.',
      'It builds the final sorted array one item at a time and is much less efficient on large lists.',
    ],
  },
  {
    id: 'cs12-en-l4-2m-4',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is Sorting?',
    answerPoints: [
      'Sorting is the process of arranging data items in a particular order (ascending or descending).',
      'Examples of sorting algorithms: Bubble sort, Selection sort, and Insertion sort.',
    ],
  },
  {
    id: 'cs12-en-l4-2m-5',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is searching? Write its types.',
    answerPoints: [
      'Searching is the process of finding the location of a given target element in a list or array.',
      'Types of searching: 1. Linear Search (Sequential Search), 2. Binary Search (Half-interval Search).',
    ],
  },
  // Lesson 4 - 3 Marks
  {
    id: 'cs12-en-l4-3m-1',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'List the characteristics of an algorithm.',
    answerPoints: [
      'i) Input',
      'ii) Output',
      'iii) Finiteness',
      'iv) Definiteness',
      'v) Effectiveness',
      'vi) Correctness',
      'vii) Simplicity',
      'viii) Unambiguous',
      'ix) Feasibility',
      'x) Portable',
      'xi) Independent',
    ],
  },
  {
    id: 'cs12-en-l4-3m-2',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Discuss about Algorithmic complexity and its types.',
    answerPoints: [
      'Algorithmic complexity is concerned about how fast or slow a particular algorithm performs for a given input size n.',
      '1. Time Complexity: The Time complexity of an algorithm is given by the number of steps taken by the algorithm to complete the process.',
      '2. Space Complexity: Space complexity of an algorithm is the amount of memory required to run to its completion. Total space = Fixed part + Variable part.',
    ],
  },
  {
    id: 'cs12-en-l4-3m-3',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the factors that influence time and space complexity. / What are the factors that measure the execution time of an algorithm?',
    answerPoints: [
      '1. Speed of the machine',
      '2. Compiler and other system software tools',
      '3. Operating System',
      '4. Programming language used',
      '5. Volume of data required',
    ],
  },
  {
    id: 'cs12-en-l4-3m-4',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a note on Asymptotic notation.',
    answerPoints: [
      'Asymptotic Notations are languages that uses meaningful statements about time and space complexity. The following three asymptotic notations are mostly used:',
      'Big O: Big O is often used to describe the worst-case of an algorithm.',
      'Big Ω: Big Omega is the reverse Big O. If Big O is used to describe the upper bound (worst-case), Big Omega is used to describe the lower bound (best-case).',
      'Big Θ: When an algorithm has a complexity with lower bound = upper bound, say O(n log n) and Ω(n log n), it is denoted by Θ(n log n) (average case / tight bound).',
    ],
  },
  {
    id: 'cs12-en-l4-3m-5',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'What do you understand by Dynamic programming?',
    answerPoints: [
      'Dynamic programming is an algorithmic design method that can be used when the solution to a problem can be viewed as the result of a sequence of decisions.',
      'Dynamic programming approach is similar to divide and conquer, where the problem is divided into smaller sub-problems and the results of sub-problems are stored (Memoization) and reused rather than recomputed.',
      'Steps: 1. Characterize the structure of an optimal solution. 2. Recursively define the value of an optimal solution. 3. Compute the value in a bottom-up fashion.',
    ],
  },
  // Lesson 4 - 5 Marks
  {
    id: 'cs12-en-l4-5m-1',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain the characteristics of an algorithm.',
    answerPoints: [
      '1. Input: Zero or more quantities to be supplied.',
      '2. Output: At least one quantity is produced.',
      '3. Finiteness: Algorithms must terminate after finite number of steps.',
      '4. Definiteness: All operations should be well defined. For example operations involving division by zero or taking square root for negative number are unacceptable.',
      '5. Effectiveness: Every instruction must be carried out effectively.',
      '6. Correctness: The algorithms should be error free.',
      '7. Simplicity: Easy to implement.',
      '8. Unambiguous: Algorithm should be clear and unambiguous. Each of its steps and their inputs/outputs should be clear and must lead to only one meaning.',
      '9. Feasibility: Should be feasible with the available resources.',
      '10. Portable: An algorithm should be generic, independent of any programming language or an operating system able to handle all range of inputs.',
      '11. Independent: An algorithm should have step-by-step directions, which should be independent of any programming code.',
    ],
  },
  {
    id: 'cs12-en-l4-5m-2',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Discuss about Linear search algorithm.',
    answerSections: [
      {
        heading: 'Linear Search',
        points: [
          'Linear search also called sequential search is a sequential method for finding a particular value in a list.',
          'This method checks the search element with each element in sequence until the desired element is found or the list is exhausted. In this searching algorithm, list need not be ordered.',
        ],
      },
      {
        heading: 'Pseudo code',
        code: `1. Traverse the array using for loop
2. In every iteration, compare the target search key value with the current value of the list.
   • If the values match, display the current index and value of the array
   • If the values do not match, move on to the next array element.
3. If no match is found, display the search element not found.`,
      },
      {
        heading: 'Example',
        text: 'To search the number 25 in the array given below, linear search will go step by step in a sequential order starting from the first element in the given array. If the search element is found that index is returned otherwise the search is continued till the last index of the array.',
        table: {
          headers: ['Index', '0', '1', '2', '3', '4'],
          rows: [['values', '10', '12', '20', '25', '30']],
        },
        points: [
          'Search element = 25 -> Found at index 3 (Output: 3).',
          'Search element = 70 -> Not found in the array (Output: -1).',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l4-5m-3',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is Binary search? Discuss with example.',
    answerDiagram: 'cs12_l4_binary_search',
    answerSections: [
      {
        heading: 'Binary Search',
        points: [
          'Binary search also called half-interval search algorithm. It finds the position of a search element within a sorted array.',
          'The binary search algorithm can be done as divide-and-conquer search algorithm and executes in logarithmic time.',
        ],
      },
      {
        heading: 'Pseudo code for Binary search',
        code: `1. Start with the middle element:
   • If the search element is equal to the middle element of the array (i.e., the middle value = number of elements in array/2), then return the index of the middle element.
   • If not, then compare the middle element with the search value,
   • If the search element is greater than the number in the middle index, then select the elements to the right side of the middle index, and go to Step-1.
   • If the search element is less than the number in the middle index, then select the elements to the left side of the middle index, and start with Step-1.
2. When a match is found, display success message with the index of the element matched.
3. If no match is found for all comparisons, then display unsuccessful message.`,
      },
      {
        heading: 'Binary Search Working Example',
        points: [
          'Consider a sorted array of 10 elements: [10, 20, 30, 40, 50, 60, 70, 80, 90, 99] and search element = 60.',
          'Initially: low = 0, high = 9. mid = (0 + 9) / 2 = 4.5 -> 4. Value at index 4 is 50.',
          'Since 60 > 50, we change low = mid + 1 = 5 (high remains 9).',
          'Now mid = (5 + 9) / 2 = 7. Value at index 7 is 80.',
          'Since 60 < 80, we change high = mid - 1 = 6 (low remains 5).',
          'Now mid = (5 + 6) / 2 = 5.5 -> 5. Value at index 5 is 60.',
          'Match found! Search element 60 is found at index 5.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l4-5m-4',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain the Bubble sort algorithm with example.',
    answerSections: [
      {
        heading: 'Bubble Sort Algorithm',
        points: [
          'Bubble sort is a simple sorting algorithm. The algorithm starts at the beginning of the list of values stored in an array.',
          'It compares each pair of adjacent elements and swaps them if they are in the unsorted order.',
          'This comparison and passed to be continued until no swaps are needed, which indicates that the list of values stored in an array is sorted.',
        ],
      },
      {
        heading: 'Pseudo code',
        code: `1. Start with the first element i.e., index = 0, compare the current element with the next element of the array.
2. If the current element is greater than the next element of the array, swap them.
3. If the current element is less than the next element, move to the next element. Go to Step 1 and repeat until end of the index is reached.`,
      },
      {
        heading: 'Example (Iteration 1)',
        text: 'Let us take an array with values {15, 11, 16, 12, 14, 13}:',
        points: [
          'Compare 15 and 11: 15 > 11 -> Interchange -> {11, 15, 16, 12, 14, 13}',
          'Compare 15 and 16: 15 < 16 -> No swapping -> {11, 15, 16, 12, 14, 13}',
          'Compare 16 and 12: 16 > 12 -> Interchange -> {11, 15, 12, 16, 14, 13}',
          'Compare 16 and 14: 16 > 14 -> Interchange -> {11, 15, 12, 14, 16, 13}',
          'Compare 16 and 13: 16 > 13 -> Interchange -> {11, 15, 12, 14, 13, 16}',
          'At the end of Iteration 1, the largest element 16 reaches its final position. Repeating the iterations gives the final sorted array: {11, 12, 13, 14, 15, 16}.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l4-5m-5',
    lessonId: 4,
    partLabel: '4. Algorithmic Strategies',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Explain the concept of Dynamic programming with suitable example.',
    answerSections: [
      {
        heading: 'Dynamic Programming Concept',
        points: [
          'Dynamic programming is an algorithmic design method that can be used when the solution to a problem can be viewed as the result of a sequence of decisions.',
          'Dynamic programming approach is similar to divide and conquer. The given problem is divided into smaller and yet smaller possible sub-problems.',
          'Unlike divide and conquer, dynamic programming remembers the results of overlapping sub-problems (Memoization) and reuses them instead of recomputing.',
        ],
      },
      {
        heading: 'Steps to do Dynamic programming',
        points: [
          'The given problem will be divided into smaller overlapping sub-problems.',
          'An optimum solution for the given problem can be achieved by using result of smaller sub-problem.',
          'Dynamic algorithms uses Memoization.',
        ],
      },
      {
        heading: 'Example: Fibonacci Iterative Algorithm with Dynamic Programming',
        text: 'Initialize f0 = 0, f1 = 1:',
        code: `step-1: Print the initial values of Fibonacci f0 and f1
step-2: Calculate fibonacci fib <- f0 + f1
step-3: Assign f0 <- f1, f1 <- fib
step-4: Print the next consecutive value of fibonacci fib
step-5: Goto step-2 and repeat until the specified number of terms generated`,
        points: [
          'For example if we generate fibonacci series up to 10 digits, the algorithm will generate the series as shown below:',
          'The Fibonacci series is: 0 1 1 2 3 5 8 13 21 34 55',
        ],
      },
    ],
  },
];
