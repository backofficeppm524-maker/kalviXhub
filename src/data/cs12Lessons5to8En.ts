import { Question } from '../types/cs';

export const CS12_LESSONS_5_TO_8_EN: Question[] = [
  // =========================================================================
  // Lesson 5: Python – Variables and Operators (23 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l5-1m-1',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Who developed Python ?',
    options: [
      { label: 'a', text: 'Ritche' },
      { label: 'b', text: 'Guido Van Rossum' },
      { label: 'c', text: 'Bill Gates' },
      { label: 'd', text: 'Sunder Pitchai' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l5-1m-2',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'The Python prompt indicates that Interpreter is ready to accept instruction.',
    options: [
      { label: 'a', text: '>>>' },
      { label: 'b', text: '<<<' },
      { label: 'c', text: '#' },
      { label: 'd', text: '<<' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l5-1m-3',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following shortcut is used to create new Python Program ?',
    options: [
      { label: 'a', text: 'Ctrl + C' },
      { label: 'b', text: 'Ctrl + F' },
      { label: 'c', text: 'Ctrl + B' },
      { label: 'd', text: 'Ctrl + N' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l5-1m-4',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which of the following character is used to give comments in Python Program ?',
    options: [
      { label: 'a', text: '#' },
      { label: 'b', text: '&' },
      { label: 'c', text: '@' },
      { label: 'd', text: '$' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l5-1m-5',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'This symbol is used to print more than one item on a single line.',
    options: [
      { label: 'a', text: 'Semicolon (;)' },
      { label: 'b', text: 'Dollar ($)' },
      { label: 'c', text: 'comma (,)' },
      { label: 'd', text: 'Colon (:)' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l5-1m-6',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following is not a token ?',
    options: [
      { label: 'a', text: 'Interpreter' },
      { label: 'b', text: 'Identifiers' },
      { label: 'c', text: 'Keyword' },
      { label: 'd', text: 'Operators' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l5-1m-7',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following is not a Keyword in Python ?',
    options: [
      { label: 'a', text: 'break' },
      { label: 'b', text: 'while' },
      { label: 'c', text: 'continue' },
      { label: 'd', text: 'operators' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l5-1m-8',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which operator is also called as Comparative operator?',
    options: [
      { label: 'a', text: 'Arithmetic' },
      { label: 'b', text: 'Relational' },
      { label: 'c', text: 'Logical' },
      { label: 'd', text: 'Assignment' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l5-1m-9',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following is not Logical operator?',
    options: [
      { label: 'a', text: 'and' },
      { label: 'b', text: 'or' },
      { label: 'c', text: 'not' },
      { label: 'd', text: 'Assignment' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l5-1m-10',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Which operator is also called as Conditional operator?',
    options: [
      { label: 'a', text: 'Ternary' },
      { label: 'b', text: 'Relational' },
      { label: 'c', text: 'Logical' },
      { label: 'd', text: 'Assignment' },
    ],
    correctIndex: 0,
  },
  // Lesson 5 - 2 Marks
  {
    id: 'cs12-en-l5-2m-1',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What are the different modes that can be used to test Python Program ?',
    answerPoints: [
      'In Python, programs can be written in two ways namely Interactive mode and Script mode.',
      'Interactive mode allows us to write codes in Python command prompt (>>>) whereas in script mode programs can be written and stored as separate file with the extension .py and executed.',
    ],
  },
  {
    id: 'cs12-en-l5-2m-2',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write short notes on Tokens.',
    answerPoints: [
      'Python breaks each logical line into a sequence of elementary lexical components known as Tokens.',
      'The normal token types are: 1) Identifiers, 2) Keywords, 3) Operators, 4) Delimiters, 5) Literals.',
      'Whitespace separation is necessary between tokens, identifiers or keywords.',
    ],
  },
  {
    id: 'cs12-en-l5-2m-3',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the different operators that can be used in Python ?',
    answerPoints: [
      '1. Arithmetic operators',
      '2. Relational or Comparative operators',
      '3. Logical operators',
      '4. Assignment operators',
      '5. Conditional (Ternary) operator',
    ],
  },
  {
    id: 'cs12-en-l5-2m-4',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is a literal? Explain the types of literals ?',
    answerPoints: [
      'Literal is a raw data given in a variable or constant.',
      'In Python, there are various types of literals:',
      '1. Numeric Literals (Integer, Float, Complex)',
      '2. String Literals (Single-line and Multi-line)',
      '3. Boolean Literals (True, False)',
    ],
  },
  {
    id: 'cs12-en-l5-2m-5',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write short notes on Exponent data?',
    answerPoints: [
      'An Exponent data contains decimal digit part, decimal point, exponent part followed by one or more digits.',
      'Example: 12.E04, 24.e04',
    ],
  },
  // Lesson 5 - 3 Marks
  {
    id: 'cs12-en-l5-3m-1',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write short notes on Arithmetic operator with examples.',
    answerText: 'An arithmetic operator is a mathematical operator that takes two operands and performs a calculation on them. Assume a = 100 and b = 10:',
    answerTables: [
      {
        headers: ['Operator', 'Operation', 'Examples (a=100, b=10)', 'Result'],
        rows: [
          ['+', 'Addition', '>>> a + b', '110'],
          ['-', 'Subtraction', '>>> a - b', '90'],
          ['*', 'Multiplication', '>>> a * b', '1000'],
          ['/', 'Division', '>>> a / b', '10.0'],
          ['%', 'Modulus (Remainder)', '>>> a % 30', '10'],
          ['**', 'Exponent (Power)', '>>> a ** 2', '10000'],
          ['//', 'Floor Division (Integer)', '>>> a // 30', '3'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l5-3m-2',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'What are the assignment operators that can be used in Python?',
    answerText: 'In Python, = is a simple assignment operator to assign values to variables. Compound assignment operators perform an arithmetic operation and assign the result back to the variable:',
    answerTables: [
      {
        headers: ['Operator', 'Description', 'Example (x = 10)'],
        rows: [
          ['=', 'Assigns right side value to left side variable', 'x = 10'],
          ['+=', 'Add and Assign', 'x += 20 -> x = 30'],
          ['-=', 'Subtract and Assign', 'x -= 5 -> x = 25'],
          ['*=', 'Multiply and Assign', 'x *= 5 -> x = 125'],
          ['/=', 'Divide and Assign', 'x /= 2 -> x = 62.5'],
          ['%=', 'Modulus and Assign', 'x %= 3 -> x = 2.5'],
          ['**=', 'Exponent and Assign', 'x **= 2 -> x = 6.25'],
          ['//=', 'Floor Division and Assign', 'x //= 3 -> x = 2.0'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l5-3m-3',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain Ternary operator with examples.',
    answerPoints: [
      'Ternary operator is also known as conditional operator that evaluate something based on a condition being true or false.',
      'It simply allows testing a condition in a single line replacing the multiline if-else making the code compact.',
    ],
    answerCode: `Syntax:
Variable Name = [on_true] if [Test expression] else [on_false]

Example:
min = 49 if 49 < 50 else 50  # min = 49
min = 50 if 49 > 50 else 49  # min = 49`,
  },
  {
    id: 'cs12-en-l5-3m-4',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write short notes on Escape sequences with examples.',
    answerText: 'In Python strings, the backslash "\\" is a special character, also called the "escape" character. It is used in representing certain whitespace characters:',
    answerTables: [
      {
        headers: ['Escape sequence', 'Description', 'Example', 'Output'],
        rows: [
          ['\\\\', 'Backslash', '>>> print("\\\\test")', '\\test'],
          ["\\'", 'Single-quote', '>>> print("Doesn\\\'t")', "Doesn't"],
          ['\\"', 'Double-quote', '>>> print("\\"Python\\"")', '"Python"'],
          ['\\n', 'New line', '>>> print("Python", "\\n", "Lang..")', 'Python\nLang..'],
          ['\\t', 'Tab', '>>> print("Python", "\\t", "Lang..")', 'Python\tLang..'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l5-3m-5',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'What are string literals? Explain.',
    answerPoints: [
      'In Python a string literal is a sequence of characters surrounded by quotes.',
      'Python supports single, double and triple quotes for a string.',
      'A character literal is a single character surrounded by single or double quotes.',
      'The value with triple-quote \'\'\' \'\'\' or """ """ is used to give multi-line string literal.',
    ],
    answerCode: `strings = "This is Python"
char = "C"
multiline_str = """This is a multiline string with more than one lines."""
print(strings)
print(char)
print(multiline_str)`,
  },
  // Lesson 5 - 5 Marks
  {
    id: 'cs12-en-l5-5m-1',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Describe in detail the procedure Script mode programming.',
    answerSections: [
      {
        heading: 'Script Mode Programming',
        text: 'A script is a text file containing the Python statements. Python Scripts are reusable code. Once the script is created, it can be executed again and again without retyping. The Scripts are editable.',
      },
      {
        heading: 'Creating Scripts in Python',
        points: [
          '1. Choose File -> New File or press Ctrl + N in Python shell window.',
          '2. An untitled blank script text editor will be displayed on screen.',
          '3. Type the Python code in the editor (e.g., a=100, b=350, c=a+b, print("The Sum=", c)).',
        ],
      },
      {
        heading: 'Saving Python Script',
        points: [
          '1. Choose File -> Save or Press Ctrl + S.',
          '2. Now, Save As dialog box appears on the screen.',
          '3. Select the location to save your file and type the file name in File Name box (Python files are by default saved with extension .py).',
          '4. Click Save button to save your Python script.',
        ],
      },
      {
        heading: 'Executing Python Script',
        points: [
          '1. Choose Run -> Run Module or Press F5.',
          '2. If your code has any error, it will be shown in red color in the IDLE window, and Python describes the type of error occurred.',
          '3. To correct the errors, go back to Script editor, make corrections, save the file using Ctrl + S and execute it again.',
          '4. For all error-free code, the output will appear in the IDLE window of Python.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l5-5m-2',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain input() and print() functions with examples.',
    answerSections: [
      {
        heading: 'The print() function',
        points: [
          'In Python, the print() function is used to display result on the screen.',
          'Syntax: print("string to be displayed as output") or print(variable) or print("String to be displayed as output", variable).',
          'Comma (,) is used as a separator in print() to print more than one item.',
        ],
        code: `>>> print("Welcome to Python Programming")
Welcome to Python Programming
>>> x = 5
>>> y = 6
>>> z = x + y
>>> print("The sum =", z)
The sum = 11`,
      },
      {
        heading: 'The input() function',
        points: [
          'In Python, input() function is used to accept data as input at run time.',
          'Syntax: Variable = input("prompt string").',
          'input() takes whatever is typed from the keyboard and stores the entered data in the given variable as a string.',
          'If numerical values are needed, int() function is used to convert string data as integer data explicitly.',
        ],
        code: `x = int(input("Enter Number 1: "))
y = int(input("Enter Number 2: "))
print("The sum =", x + y)

# Alternate:
var1, var2 = int(input("Enter 1st: ")), int(input("Enter 2nd: "))`,
      },
    ],
  },
  {
    id: 'cs12-en-l5-5m-3',
    lessonId: 5,
    partLabel: '5. Python – Variables and Operators',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Discuss in detail about Tokens in Python.',
    answerSections: [
      {
        text: 'Python breaks each logical line into a sequence of elementary lexical components known as Tokens. The normal token types are:',
      },
      {
        heading: '1) Identifiers',
        points: [
          'An Identifier is a name used to identify a variable, function, class, module or object.',
          'An identifier must start with an alphabet (A..Z or a..z) or underscore (_), and may contain digits (0..9).',
          'Python identifiers are case sensitive and must not be a Python keyword or contain punctuation characters like %, $, @.',
          'Valid examples: Sum, total_marks, regno, num1.',
        ],
      },
      {
        heading: '2) Keywords',
        points: [
          'Keywords are special words used by Python interpreter to recognize the structure of program. As these words have specific meaning for interpreter, they cannot be used for any other purpose.',
          'Examples: False, None, True, and, as, assert, break, class, continue, def, del, elif, else, except, finally, for, from, global, if, import, in, is, lambda, nonlocal, not, or, pass, raise, return, try, while, with, yield.',
        ],
      },
      {
        heading: '3) Operators',
        points: [
          'In computer programming languages operators are special symbols which represent computations, conditional matching etc.',
          'The values an operator uses are called operands. Operators are categorized as Arithmetic, Relational, Logical, Assignment, and Conditional.',
        ],
      },
      {
        heading: '4) Delimiters',
        text: 'Python uses symbols and symbol combinations as delimiters in expressions, lists, dictionaries and strings:',
        table: {
          headers: ['Delimiters', '', '', '', '', ''],
          rows: [
            ['(', ')', '[', ']', '{', '}'],
            [',', ':', '.', '`', '=', ';'],
            ['+=', '-=', '*=', '/=', '//=', '%='],
            ['&=', '|=', '^=', '>>=', '<<=', '**='],
          ],
        },
      },
      {
        heading: '5) Literals',
        points: [
          'Literal is a raw data given in a variable or constant. Types include Numeric Literals (Integer, Float, Complex), String Literals (Single, Double, Triple quotes), and Boolean Literals (True, False).',
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 6: Control Structures (24 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l6-1m-1',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'How many important control structures are there in Python?',
    options: [
      { label: 'a', text: '3' },
      { label: 'b', text: '4' },
      { label: 'c', text: '5' },
      { label: 'd', text: '6' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l6-1m-2',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'elif can be considered to be abbreviation of',
    options: [
      { label: 'a', text: 'nested if' },
      { label: 'b', text: 'if..else' },
      { label: 'c', text: 'else if' },
      { label: 'd', text: 'if..elif' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l6-1m-3',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'What plays a vital role in Python programming?',
    options: [
      { label: 'a', text: 'Statements' },
      { label: 'b', text: 'Control' },
      { label: 'c', text: 'Structure' },
      { label: 'd', text: 'Indentation' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l6-1m-4',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which statement is generally used as a placeholder?',
    options: [
      { label: 'a', text: 'continue' },
      { label: 'b', text: 'break' },
      { label: 'c', text: 'pass' },
      { label: 'd', text: 'goto' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l6-1m-5',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'The condition in the if statement should be in the form of',
    options: [
      { label: 'a', text: 'Arithmetic or Relational expression' },
      { label: 'b', text: 'Arithmetic or Logical expression' },
      { label: 'c', text: 'Relational or Logical expression' },
      { label: 'd', text: 'Arithmetic' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l6-1m-6',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which is the most comfortable loop?',
    options: [
      { label: 'a', text: 'do..while' },
      { label: 'b', text: 'while' },
      { label: 'c', text: 'for' },
      { label: 'd', text: 'if..elif' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l6-1m-7',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'What is the output of the following snippet?',
    questionCode: `i=1
while True:
    if i%3 ==0:
        break
    print(i,end='')
    i +=1`,
    options: [
      { label: 'a', text: '12' },
      { label: 'b', text: '123' },
      { label: 'c', text: '1234' },
      { label: 'd', text: '124' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l6-1m-8',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'What is the output of the following snippet?',
    questionCode: `T=1
while T:
    print(True)
    break`,
    options: [
      { label: 'a', text: 'False' },
      { label: 'b', text: 'True' },
      { label: 'c', text: '0' },
      { label: 'd', text: '1' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l6-1m-9',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which amongst this is not a jump statement ?',
    options: [
      { label: 'a', text: 'for' },
      { label: 'b', text: 'pass' },
      { label: 'c', text: 'continue' },
      { label: 'd', text: 'break' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l6-1m-10',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Which punctuation should be used in the blank?',
    questionCode: `if <condition>_
    statements-block 1
else:
    statements-block 2`,
    options: [
      { label: 'a', text: ';' },
      { label: 'b', text: ':' },
      { label: 'c', text: '::' },
      { label: 'd', text: '!' },
    ],
    correctIndex: 1,
  },
  // Lesson 6 - 2 Marks
  {
    id: 'cs12-en-l6-2m-1',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'List the control structures in Python.',
    answerPoints: [
      'There are three important control structures in Python:',
      '1. Sequential',
      '2. Alternative or Branching',
      '3. Iterative or Looping',
    ],
  },
  {
    id: 'cs12-en-l6-2m-2',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write note on break statement.',
    answerPoints: [
      'The break statement terminates the loop containing it. Control of the program flows to the statement immediately after the body of the loop.',
      'A while or for loop will iterate till the condition becomes false, but one can even transfer control out of the loop (terminate) with help of break statement.',
    ],
    answerCode: 'Syntax:\nbreak',
  },
  {
    id: 'cs12-en-l6-2m-3',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the syntax of if .. else statement.',
    answerCode: `Syntax:
if <condition>:
    statements-block 1
else:
    statements-block 2`,
  },
  {
    id: 'cs12-en-l6-2m-4',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Define control structure.',
    answerPoints: [
      'A program statement that causes a jump of control from one part of the program to another is called control structure or control statement.',
    ],
  },
  {
    id: 'cs12-en-l6-2m-5',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write note on range() in loop.',
    answerPoints: [
      'The range() is a built-in function, to generate series of values between two numeric intervals.',
      'Syntax: range(start, stop, [step])',
      'Where: start refers to the initial value, stop refers to the final value (upper limit - 1), and step refers to increment value (optional).',
      'Examples: (i) range(1, 10) generates 1 to 9. (ii) range(1, 10, 2) generates 1, 3, 5, 7, 9.',
    ],
  },
  // Lesson 6 - 3 Marks
  {
    id: 'cs12-en-l6-3m-1',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a program to display',
    questionCode: `A
A B
A B C
A B C D
A B C D E`,
    answerCode: `for i in range(5):
    for j in range(65, 65 + i + 1):
        print(chr(j), end=' ')
    print()`,
  },
  {
    id: 'cs12-en-l6-3m-2',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the syntax of if..else statement and explain with example.',
    answerPoints: [
      'The if..else statement provides control to check the true block as well as the false block.',
    ],
    answerCode: `Syntax:
if <condition>:
    statements-block 1
else:
    statements-block 2

Example:
a = int(input("Enter any number :"))
if a % 2 == 0:
    print(a, "is an even number")
else:
    print(a, "is an odd number")

Output 1:
Enter any number :56
56 is an even number

Output 2:
Enter any number :67
67 is an odd number`,
  },
  {
    id: 'cs12-en-l6-3m-3',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write a program to display largest of 3 numbers.',
    answerCode: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
c = int(input("Enter third number: "))
if (a >= b) and (a >= c):
    print(a, "is the largest")
elif (b >= a) and (b >= c):
    print(b, "is the largest")
else:
    print(c, "is the largest")`,
  },
  {
    id: 'cs12-en-l6-3m-4',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write the syntax of while loop.',
    answerCode: `while <condition>:
    statements block 1
[else:
    statements block2]`,
    answerPoints: [
      'In the while loop, the condition is any valid Boolean expression returning True or False.',
      'The else part of while is optional part of while. The statements block1 is kept executed till the condition is True. If the else part is written, it is executed when the condition is tested False.',
    ],
  },
  {
    id: 'cs12-en-l6-3m-5',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'List the differences between break and continue statements.',
    answerTables: [
      {
        headers: ['break', 'continue'],
        rows: [
          ['The break statement terminates the loop containing it.', 'The continue statement is used to skip the remaining part of a loop and start with next iteration.'],
          ['Control of the program flows to the statement immediately after the body of the loop.', 'Control jumps back to the loop condition check for the next iteration.'],
          ['If break statement is inside a nested loop, break will terminate the innermost loop.', 'Continue skips remaining statements in the current iteration of the innermost loop.'],
        ],
      },
    ],
  },
  // Lesson 6 - 5 Marks
  {
    id: 'cs12-en-l6-5m-1',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a detail note on for loop.',
    answerSections: [
      {
        heading: 'for loop',
        points: [
          'for loop is the most comfortable loop. It is also an entry check loop.',
          'The condition is checked in the beginning and the body of the loop (statements-block 1) is executed if it is only True otherwise the loop is not executed.',
        ],
        code: `Syntax:
for counter_variable in sequence:
    statements-block 1
[else: # optional block
    statements-block 2]`,
      },
      {
        heading: 'Using range() in for loop',
        points: [
          'The counter_variable is the variable name and the sequence refers to the list of values.',
          'Usually in Python, for loop uses the range() function in the sequence to specify the initial, final and increment values.',
          'Syntax of range(): range(start, stop, [step]) where start is initial value, stop is final value (stop - 1), and step is increment value.',
        ],
      },
      {
        heading: 'Examples',
        code: `# Example 1: Using single argument in range()
for i in range(5):
    print("Welcome")
# Output: prints "Welcome" 5 times

# Example 2: Printing even numbers
for i in range(2, 10, 2):
    print(i, end=' ')
else:
    print("\\nEnd of the loop")
# Output:
# 2 4 6 8
# End of the loop`,
      },
    ],
  },
  {
    id: 'cs12-en-l6-5m-2',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a detail note on if.. elif.. else statement with suitable example. / Write the syntax of Nested if..elif...else statement with example.',
    answerSections: [
      {
        heading: 'Nested if..elif..else statement',
        points: [
          'When we need to construct a chain of if statement(s) then ‘elif’ clause can be used instead of ‘else’.',
          'elif clause combines if..else-if..else statements to one if..elif…else. ‘elif’ can be considered to be abbreviation of ‘else if’.',
          'In an ‘if’ statement there is no limit of ‘elif’ clause that can be used, but an ‘else’ clause if used should be placed at the end.',
        ],
        code: `Syntax:
if <condition-1>:
    statements-block 1
elif <condition-2>:
    statements-block 2
else:
    statements-block n`,
      },
      {
        heading: 'Working & Example',
        text: 'In the syntax, first <condition-1> is tested; if true then statements-block 1 is executed. Otherwise control checks <condition-2>; if true then statements-block 2 is executed; otherwise else part statements-block n is executed.',
        code: `# Program to find largest among three numbers
n1 = int(input("Enter first number: "))
n2 = int(input("Enter second number: "))
n3 = int(input("Enter third number: "))
if (n1 >= n2) and (n1 >= n3):
    largest = n1
elif (n2 >= n1) and (n2 >= n3):
    largest = n2
else:
    largest = n3
print(largest, "is the largest number")`,
      },
      {
        text: 'Sample Output:\nEnter first number: 7\nEnter second number: 22\nEnter third number: 15\n22 is the largest number',
      },
    ],
  },
  {
    id: 'cs12-en-l6-5m-3',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write a program to display all 3 digit odd numbers.',
    answerCode: `for i in range(101, 1000, 2):
    print(i, end=" ")`,
    answerPoints: [
      '3-digit odd numbers start from 101 and end at 999.',
      'The step value 2 increments each value by 2, printing 101, 103, 105, ... , 999.',
    ],
  },
  {
    id: 'cs12-en-l6-5m-4',
    lessonId: 6,
    partLabel: '6. Control Structures',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a program to display multiplication table for a given number.',
    answerCode: `n = int(input("Enter the number for multiplication table: "))
x = int(input("Enter the limit: "))
for i in range(1, x + 1):
    print(i, "x", n, "=", i * n)`,
    answerText: 'Sample Output (for n = 5, limit = 5):\n1 x 5 = 5\n2 x 5 = 10\n3 x 5 = 15\n4 x 5 = 20\n5 x 5 = 25',
  },

  // =========================================================================
  // Lesson 7: Python Functions (30 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l7-1m-1',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'A named blocks of code that are designed to do one specific job is called as',
    options: [
      { label: 'a', text: 'Loop' },
      { label: 'b', text: 'Branching' },
      { label: 'c', text: 'Function' },
      { label: 'd', text: 'Block' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l7-1m-2',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'A Function which calls itself is called as',
    options: [
      { label: 'a', text: 'Built-in' },
      { label: 'b', text: 'Recursion' },
      { label: 'c', text: 'Lambda' },
      { label: 'd', text: 'return' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l7-1m-3',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which function is called anonymous un-named function',
    options: [
      { label: 'a', text: 'Lambda' },
      { label: 'b', text: 'Recursion' },
      { label: 'c', text: 'Function' },
      { label: 'd', text: 'define' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l7-1m-4',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which of the following keyword is used to begin the function block?',
    options: [
      { label: 'a', text: 'define' },
      { label: 'b', text: 'for' },
      { label: 'c', text: 'finally' },
      { label: 'd', text: 'def' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l7-1m-5',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which of the following keyword is used to exit a function block?',
    options: [
      { label: 'a', text: 'define' },
      { label: 'b', text: 'return' },
      { label: 'c', text: 'finally' },
      { label: 'd', text: 'def' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l7-1m-6',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'While defining a function which of the following symbol is used.',
    options: [
      { label: 'a', text: '; (semicolon)' },
      { label: 'b', text: '. (dot)' },
      { label: 'c', text: ': (colon)' },
      { label: 'd', text: '$ (dollar)' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l7-1m-7',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'In which arguments the correct positional order is passed to a function?',
    options: [
      { label: 'a', text: 'Required' },
      { label: 'b', text: 'Keyword' },
      { label: 'c', text: 'Default' },
      { label: 'd', text: 'Variable-length' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l7-1m-8',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Read the following statement and choose the correct statement(s).\n(I) In Python, you don’t have to mention the specific data types while defining function.\n(II) Python keywords can be used as function name.',
    options: [
      { label: 'a', text: 'I is correct and II is wrong' },
      { label: 'b', text: 'Both are correct' },
      { label: 'c', text: 'I is wrong and II is correct' },
      { label: 'd', text: 'Both are wrong' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l7-1m-9',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Pick the correct one to execute the given statement successfully.',
    questionCode: `if ____ :
    print(x, "is a leap year")`,
    options: [
      { label: 'a', text: 'x%2=0' },
      { label: 'b', text: 'x%4==0' },
      { label: 'c', text: 'x/4=0' },
      { label: 'd', text: 'x%4=0' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l7-1m-10',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Which of the following keyword is used to define the function testpython(): ?',
    options: [
      { label: 'a', text: 'define' },
      { label: 'b', text: 'pass' },
      { label: 'c', text: 'def' },
      { label: 'd', text: 'while' },
    ],
    correctIndex: 2,
  },
  // Lesson 7 - 2 Marks
  {
    id: 'cs12-en-l7-2m-1',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is function?',
    answerPoints: [
      'Functions are named blocks of code that are designed to do one specific job.',
      'When you want to perform a particular task that you have defined in a function, you call the name of the function responsible for it.',
    ],
  },
  {
    id: 'cs12-en-l7-2m-2',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the different types of function.',
    answerPoints: [
      '1. User-defined functions',
      '2. Built-in functions',
      '3. Lambda functions',
      '4. Recursion functions',
    ],
  },
  {
    id: 'cs12-en-l7-2m-3',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the main advantages of function?',
    answerPoints: [
      'It avoids repetition and makes high degree of code reusing.',
      'It provides better modularity for your application.',
    ],
  },
  {
    id: 'cs12-en-l7-2m-4',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is meant by scope of variable? Mention its types.',
    answerPoints: [
      'Scope of variable refers to the part of the program, where it is accessible, i.e., area where you can refer (use) it.',
      'We can say that scope holds the current set of variables and their values.',
      'Types of scopes: 1. Local Scope, 2. Global Scope.',
    ],
  },
  {
    id: 'cs12-en-l7-2m-5',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Define global scope.',
    answerPoints: [
      'A variable, with global scope can be used anywhere in the program.',
      'It can be created by defining a variable outside the scope of any function/block.',
    ],
  },
  {
    id: 'cs12-en-l7-2m-6',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'What is base condition in recursive function?',
    answerPoints: [
      'A recursive function calls itself. Imagine a process would iterate indefinitely if not stopped by some condition!',
      'Such a condition is known as infinite iteration. The condition that is applied in any recursive function is known as base condition.',
      'A base condition is must in every recursive function otherwise it will continue to execute like an infinite loop.',
    ],
  },
  {
    id: 'cs12-en-l7-2m-7',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 2,
    source: 'book_back',
    numberInSection: 7,
    question: 'How to set the limit for recursive function? Give an example.',
    answerPoints: [
      'Python stops calling recursive function after 1000 calls by default. It also allows you to change the limit using sys.setrecursionlimit(limit_value).',
    ],
    answerCode: `import sys
sys.setrecursionlimit(3000)
def fact(n):
    if n == 0:
        return 1
    else:
        return n * fact(n-1)
print(fact(2000))`,
  },
  // Lesson 7 - 3 Marks
  {
    id: 'cs12-en-l7-3m-1',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write the rules of local variable.',
    answerPoints: [
      'A variable with local scope can be accessed only within the function/block that it is created in.',
      'When a variable is created inside the function/block, the variable becomes local to it.',
      'A local variable only exists while the function is executing.',
      'The formal arguments are also local to function.',
    ],
  },
  {
    id: 'cs12-en-l7-3m-2',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the basic rules for global keyword in python.',
    answerPoints: [
      'When we define a variable outside a function, it’s global by default. You don’t have to use global keyword.',
      'We use global keyword to read and write a global variable inside a function.',
      'Use of global keyword outside a function has no effect.',
    ],
  },
  {
    id: 'cs12-en-l7-3m-3',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What happens when we modify global variable inside the function?',
    answerPoints: [
      'Without using the global keyword we cannot modify the global variable inside the function but we can only access the global variable.',
      'If we try to modify a global variable directly inside a function without the global keyword, Python treats it as a local variable and raises an "UnboundLocalError" (Unbound Local Error).',
    ],
    answerCode: `c = 1  # global variable
def add():
    c = c + 2  # error: UnboundLocalError
    print(c)
add()`,
  },
  {
    id: 'cs12-en-l7-3m-4',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Differentiate ceil() and floor() function?',
    answerTables: [
      {
        headers: ['floor(x)', 'ceil(x)'],
        rows: [
          ['Returns the largest integer less than or equal to x.', 'Returns the smallest integer greater than or equal to x.'],
          ['Syntax: math.floor(x)', 'Syntax: math.ceil(x)'],
          ['Example: math.floor(26.7) -> 26, math.floor(-26.7) -> -27', 'Example: math.ceil(26.7) -> 27, math.ceil(-26.7) -> -26'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l7-3m-5',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a Python code to check whether a given year is leap year or not.',
    answerCode: `y = int(input("Enter the year: "))
if y % 4 == 0:
    print(y, "is a leap year")
else:
    print(y, "is not a leap year")`,
  },
  {
    id: 'cs12-en-l7-3m-6',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 6,
    question: 'What is composition in functions?',
    answerPoints: [
      'The value returned by a function may be used as an argument for another function in a nested manner. This is called composition.',
      'For example, if we wish to take a numeric value or an expression as a input from the user, we take the input string from the user using the function input() and apply eval() function to evaluate its value:',
    ],
    answerCode: `n1 = eval(input("Enter a number: "))`,
  },
  {
    id: 'cs12-en-l7-3m-7',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 7,
    question: 'How recursive function works?',
    answerPoints: [
      '1. Recursive function is called by some external code.',
      '2. If the base condition is met then the program gives meaningful output and exits.',
      '3. Otherwise, function does some required processing and then calls itself to continue recursion.',
    ],
  },
  {
    id: 'cs12-en-l7-3m-8',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 3,
    source: 'book_back',
    numberInSection: 8,
    question: 'What are the points to be noted while defining a function?',
    answerPoints: [
      'Function blocks begin with the keyword "def" followed by function name and parenthesis ().',
      'Any input parameters or arguments should be placed within these parentheses when you define a function.',
      'The code block always comes after a colon (:) and is indented.',
      'The statement "return [expression]" exits a function, optionally passing back an expression to the caller. A "return" with no arguments is the same as return None.',
    ],
  },
  // Lesson 7 - 5 Marks
  {
    id: 'cs12-en-l7-5m-1',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain the different types of function with an example.',
    answerSections: [
      {
        heading: '1. User-defined functions',
        points: ['Functions defined by the users themselves using the def keyword.'],
        code: `def hello():
    print("hello - Python")
    return
hello()  # Output: hello - Python`,
      },
      {
        heading: '2. Built-in functions',
        points: ['Functions that are inbuilt with Python (e.g., abs(), ord(), chr(), print(), len()).'],
        code: `x = -20
print("abs(x) =", abs(x))  # Output: 20`,
      },
      {
        heading: '3. Lambda functions',
        points: ['Functions that are anonymous un-named functions defined using the lambda keyword.'],
        code: `sum = lambda arg1, arg2: arg1 + arg2
print("The Sum is :", sum(30, 40))  # Output: The Sum is : 70`,
      },
      {
        heading: '4. Recursion functions',
        points: ['Functions that call themselves until a base condition is satisfied.'],
        code: `def fact(n):
    if n == 0:
        return 1
    else:
        return n * fact(n - 1)
print(fact(0))  # Output: 1
print(fact(5))  # Output: 120`,
      },
    ],
  },
  {
    id: 'cs12-en-l7-5m-2',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain the scope of variables with an example.',
    answerSections: [
      {
        heading: 'Scope of Variables',
        text: 'Scope of variable refers to the part of the program, where it is accessible, i.e., area where you can refer (use) it. There are two main types of scopes in Python:',
      },
      {
        heading: '1. Local Scope',
        points: [
          'A variable declared inside the function’s body or in the local scope is known as local variable.',
          'Rules: A local variable can be accessed only within the function/block it is created in, exists only while the function executes, and formal arguments are also local.',
        ],
        code: `def loc():
    y = 0  # local scope
    print(y)
loc()  # Output: 0`,
      },
      {
        heading: '2. Global Scope',
        points: [
          'A variable, with global scope can be used anywhere in the program. It can be created by defining a variable outside the scope of any function/block.',
          'To modify a global variable inside a function, the global keyword is used.',
        ],
        code: `c = 1  # global variable
def add():
    global c
    c = c + 2  # increment c by 2
    print(c)
add()  # Output: 3`,
      },
    ],
  },
  {
    id: 'cs12-en-l7-5m-3',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain the following built-in functions.\n(a) id()  (b) chr()  (c) round()  (d) type()  (e) pow()',
    answerSections: [
      {
        heading: '(a) id()',
        points: ['Return the "identity" of an object, i.e., the address of the object in memory.'],
        code: `x = 15
print('address of x is :', id(x))  # e.g., address of x is : 1357486752`,
      },
      {
        heading: '(b) chr()',
        points: ['Returns the Unicode character for the given ASCII value. This function is inverse of ord() function.'],
        code: `c = 65
print(chr(c))  # Output: A`,
      },
      {
        heading: '(c) round()',
        points: ['Returns the nearest integer to its input. First argument (number) specifies the number to be rounded and second argument (ndigits) specifies the number of decimal places to be rounded.'],
        code: `x = 17.9
print(round(x))          # Output: 18
print(round(17.89, 1))   # Output: 17.9`,
      },
      {
        heading: '(d) type()',
        points: ['Returns the type of object for the given single object.'],
        code: `x = 15.2
print(type(x))  # Output: <class 'float'>`,
      },
      {
        heading: '(e) pow()',
        points: ['Returns the computation of ab i.e. (a**b), a raised to the power of b.'],
        code: `a = 5
b = 2
print(pow(a, b))  # Output: 25`,
      },
    ],
  },
  {
    id: 'cs12-en-l7-5m-4',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a Python program to find the L.C.M. of two numbers using function.',
    answerCode: `def lcm(x, y):
    if x > y:
        greater = x
    else:
        greater = y
    while True:
        if (greater % x == 0) and (greater % y == 0):
            lcm_val = greater
            break
        greater += 1
    return lcm_val

num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))
print("The L.C.M. of", num1, "and", num2, "is", lcm(num1, num2))`,
    answerText: 'Sample Output:\nEnter first number: 5\nEnter second number: 3\nThe L.C.M. of 5 and 3 is 15',
  },
  {
    id: 'cs12-en-l7-5m-5',
    lessonId: 7,
    partLabel: '7. Python Functions',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Explain recursive function with an example.',
    answerSections: [
      {
        heading: 'Recursive Function',
        points: [
          'When a function calls itself is known as recursion. Recursion works like loop but sometimes it makes more sense to use recursion than loop.',
          'The condition that is applied in any recursive function is known as base condition. A base condition is must in every recursive function otherwise it will continue to execute like an infinite loop.',
        ],
      },
      {
        heading: 'Overview of how recursive function works',
        points: [
          '1. Recursive function is called by some external code.',
          '2. If the base condition is met then the program gives meaningful output and exits.',
          '3. Otherwise, function does some required processing and then calls itself to continue recursion.',
        ],
      },
      {
        heading: 'Example: Factorial using Recursion',
        code: `def fact(n):
    if n == 0:
        return 1
    else:
        return n * fact(n - 1)

print(fact(0))
print(fact(5))`,
        text: 'Output:\n1\n120',
      },
      {
        heading: 'Setting Recursion Limit',
        text: 'Python stops calling recursive function after 1000 calls by default. It also allows you to change the limit using sys.setrecursionlimit(3000).',
      },
    ],
  },

  // =========================================================================
  // Lesson 8: Strings and String Manipulation (21 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l8-1m-1',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following is the output of the following python code?',
    questionCode: `str1="TamilNadu"
print(str1[::-1])`,
    options: [
      { label: 'a', text: 'Tamilnadu' },
      { label: 'b', text: 'Tmlau' },
      { label: 'c', text: 'udanlimaT' },
      { label: 'd', text: 'udaNlimaT' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l8-1m-2',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'What will be the output of the following code?',
    questionCode: `str1 = "Chennai Schools"
str1[7] = "-"`,
    options: [
      { label: 'a', text: 'Chennai-Schools' },
      { label: 'b', text: 'Chenna-School' },
      { label: 'c', text: 'Type error' },
      { label: 'd', text: 'Chennai' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l8-1m-3',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following operator is used for concatenation?',
    options: [
      { label: 'a', text: '+' },
      { label: 'b', text: '*' },
      { label: 'c', text: 'more' },
      { label: 'd', text: '/*' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l8-1m-4',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Defining strings within triple quotes allows creating:',
    options: [
      { label: 'a', text: 'Single line Strings' },
      { label: 'b', text: 'Multiline Strings' },
      { label: 'c', text: 'Double line Strings' },
      { label: 'd', text: 'Multiple Strings' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l8-1m-5',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Strings in python:',
    options: [
      { label: 'a', text: 'Changeable' },
      { label: 'b', text: 'Mutable' },
      { label: 'c', text: 'Immutable' },
      { label: 'd', text: 'flexible' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l8-1m-6',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following is the slicing operator?',
    options: [
      { label: 'a', text: '{ }' },
      { label: 'b', text: '[ ]' },
      { label: 'c', text: '< >' },
      { label: 'd', text: '( )' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l8-1m-7',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'What is stride?',
    options: [
      { label: 'a', text: 'index value of slide operation' },
      { label: 'b', text: 'first argument of slice operation' },
      { label: 'c', text: 'second argument of slice operation' },
      { label: 'd', text: 'third argument of slice operation' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l8-1m-8',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following formatting character is used to print exponential notation in upper case?',
    options: [
      { label: 'a', text: '%f' },
      { label: 'b', text: '%E' },
      { label: 'c', text: '%g' },
      { label: 'd', text: '%n' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l8-1m-9',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following is used as placeholders or replacement fields which get replaced along with format( ) function?',
    options: [
      { label: 'a', text: '{ }' },
      { label: 'b', text: '< >' },
      { label: 'c', text: '++' },
      { label: 'd', text: '^^' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l8-1m-10',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'The subscript of a string may be:',
    options: [
      { label: 'a', text: 'Positive' },
      { label: 'b', text: 'Negative' },
      { label: 'c', text: 'Both (a) and (b)' },
      { label: 'd', text: 'either a) or b)' },
    ],
    correctIndex: 3,
  },
  // Lesson 8 - 2 Marks
  {
    id: 'cs12-en-l8-2m-1',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is String?',
    answerPoints: [
      'String is a data type in python, which is used to handle array of characters.',
      'String is a sequence of Unicode characters that may be a combination of letters, numbers, or special symbols enclosed within single, double or even triple quotes.',
      'Example: \'Welcome to learning Python\', "Welcome to learning Python", """Welcome to learning Python""".',
    ],
  },
  {
    id: 'cs12-en-l8-2m-2',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Do you modify a string in Python?',
    answerPoints: [
      'No, we cannot modify a string directly in Python because strings in Python are immutable (once we define a string it cannot be changed during execution).',
      'If we want to modify the string, a new string value can be assigned to the existing string variable, or replace() function can be used to create a modified copy.',
    ],
  },
  {
    id: 'cs12-en-l8-2m-3',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'How will you delete a string in Python?',
    answerPoints: [
      'Python will not allow deleting a particular character in a string. Whereas you can remove entire string variable using del command.',
    ],
    answerCode: `>>> str1="How about you"
>>> del str1`,
  },
  {
    id: 'cs12-en-l8-2m-4',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What will be the output of the following python code?',
    questionCode: `str1 = "School"
print(str1*3)`,
    answerCode: 'SchoolSchoolSchool',
  },
  {
    id: 'cs12-en-l8-2m-5',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is slicing?',
    answerPoints: [
      'Slice is a substring of a main string. A substring can be taken from the original string by using [ ] operator and index or subscript values.',
      'Thus, [ ] is also known as slicing operator. Using slice operator, you have to slice one or more substrings from a main string.',
      'General format: str[start:end]',
    ],
  },
  // Lesson 8 - 3 Marks
  {
    id: 'cs12-en-l8-3m-1',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a Python program to display the given pattern',
    questionCode: `C O M P U T E R
C O M P U T E
C O M P U T
C O M P U
C O M P
C O M
C O
C`,
    answerCode: `str1 = "COMPUTER"
index = len(str1)
while index > 0:
    print(" ".join(str1[:index]))
    index -= 1`,
  },
  {
    id: 'cs12-en-l8-3m-2',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a short about the following with suitable example.\n(a) capitalize()  (b) swapcase()',
    answerSections: [
      {
        heading: '(a) capitalize()',
        points: ['Used to capitalize the first character of the string.'],
        code: `>>> city = "chennai"
>>> print(city.capitalize())
Chennai`,
      },
      {
        heading: '(b) swapcase()',
        points: ['It will change case of every character to its opposite case vice-versa.'],
        code: `>>> str1 = "tAmIl NaDu"
>>> print(str1.swapcase())
TaMiL nAdU`,
      },
    ],
  },
  {
    id: 'cs12-en-l8-3m-3',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What will be the output of the given python program?',
    questionCode: `str1 = "welcome"
str2 = "to school"
str3 = str1[:2] + str2[len(str2)-2:]
print(str3)`,
    answerCode: 'weol',
    answerPoints: [
      'str1[:2] gives "we".',
      'str2[len(str2)-2:] gives str2[7:] which is "ol".',
      'Concatenation produces "weol".',
    ],
  },
  {
    id: 'cs12-en-l8-3m-4',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is the use of format( )? Give an example.',
    answerPoints: [
      'The format() function used with strings is very versatile and powerful function used for formatting strings.',
      'The curly braces {} are used as placeholders or replacement fields which get replaced along with format() function.',
    ],
    answerCode: `num1 = int(input("Number 1: "))
num2 = int(input("Number 2: "))
print("The product of {} and {} is {}".format(num1, num2, (num1 * num2)))

# Output (for 2 and 4):
# The product of 2 and 4 is 8`,
  },
  {
    id: 'cs12-en-l8-3m-5',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a note about count() function in python.',
    answerPoints: [
      'count(str, beg, end) returns the number of substrings occurs within the given range.',
      'Remember that substring may be a single character. Range (beg and end) arguments are optional. If it is not given, python searched in whole string. Search is case sensitive.',
    ],
    answerCode: `>>> str1 = "Raja Raja Chozhan"
>>> print(str1.count('Raja'))
2
>>> print(str1.count('a'))
5`,
  },
  // Lesson 8 - 5 Marks
  {
    id: 'cs12-en-l8-5m-1',
    lessonId: 8,
    partLabel: '8. Strings and String Manipulation',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain about string operators in python with suitable example.',
    answerSections: [
      {
        heading: '(i) Concatenation (+)',
        points: ['Joining of two or more strings is called as Concatenation. The plus (+) operator is used to concatenate strings in python.'],
        code: `>>> "welcome" + "Python"
'welcomePython'`,
      },
      {
        heading: '(ii) Append (+=)',
        points: ['Adding more strings at the end of an existing string is known as append. The operator += is used to append a new string with an existing string.'],
        code: `>>> str1 = "Welcome to "
>>> str1 += "Learn Python"
>>> print(str1)
Welcome to Learn Python`,
      },
      {
        heading: '(iii) Repeating (*)',
        points: ['The multiplication operator (*) is used to display a string in multiple number of times.'],
        code: `>>> str1 = "Welcome "
>>> print(str1 * 4)
Welcome Welcome Welcome Welcome `,
      },
      {
        heading: '(iv) String slicing',
        points: ['Slice is a substring of a main string. A substring can be taken from the original string by using [ ] operator and index or subscript values.'],
        code: `>>> str1 = "THIRUKKURAL"
>>> print(str1[0])    # T
>>> print(str1[0:5])  # THIRU`,
      },
      {
        heading: '(v) Stride when slicing string',
        points: ['When the slicing operation, you can specify a third argument as the stride, which refers to the number of characters to move forward after the first character is retrieved from the string. The default value of stride is 1.'],
        code: `>>> str1 = "Welcome to learn Python"
>>> print(str1[10:16])      #  learn
>>> print(str1[10:16:4])    # r
>>> print(str1[10:16:2])    #  er
>>> print(str1[::3])        # WceolrPh`,
      },
    ],
  },
];
