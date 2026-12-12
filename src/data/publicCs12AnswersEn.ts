import { CustomPublicAnswer } from './publicExamShared';

export const PUBLIC_CS12_CUSTOM_ANSWERS_EN: Record<string, CustomPublicAnswer> = {
  // ===== 1-MARK EXPLANATIONS =====
  'cs12_pub_1m_range_2_10_2': {
    explanation: 'range(2, 10, 2) starts at 2 and increments by 2 up to (excluding) 10, generating 2, 4, 6, 8.',
  },
  'cs12_pub_1m_floor_14_4': {
    explanation: 'math.floor(14.4) returns the largest integer less than or equal to 14.4, which is 14.',
  },
  'cs12_pub_1m_new_delhi': {
    explanation:
      'In Python, strings are immutable, so str[3]="-" raises TypeError at runtime (grace marks awarded in March 2020 board exam). If character modification were allowed at index 3, the output would be "NEW-DELHI".',
  },
  'cs12_pub_1m_marks_neg2': {
    explanation: 'Negative index -2 refers to the second element from the end of Marks = [20, 40, 60, 80, 100], which is 80.',
  },
  'cs12_pub_1m_list_neg2': {
    explanation: 'Negative index -2 accesses the second element from the right of List = [2, 4, 6, 8, 10], which is 8.',
  },
  'cs12_pub_1m_chennai_type_error': {
    explanation: 'Strings in Python are immutable; attempting to reassign str1[7] = "-" raises a TypeError.',
  },
  'cs12_pub_1m_append_32': {
    explanation: 'append(32) adds the single element 32 to the end of the list: [17, 23, 41, 10, 32].',
  },
  'cs12_pub_1m_comp_sq5': {
    explanation: 'List comprehension [x ** 2 for x in range(5)] computes squares for x = 0, 1, 2, 3, 4 giving [0, 1, 4, 9, 16].',
  },
  'cs12_pub_1m_set_union_ab': {
    explanation: 'The union operator (|) combines all unique elements from set A={3,6,9} and set B={1,3,9}, producing {1, 3, 6, 9}.',
  },
  'cs12_pub_1m_leap_if': {
    explanation: 'The equality operator == checks if x % 4 == 0 (divisible by 4).',
  },
  'cs12_pub_1m_list_update_35': {
    explanation: 'List[2] = 35 replaces the element at index 2 (30) with 35, resulting in [10, 20, 35, 40, 50].',
  },
  'cs12_pub_1m_loop_continue_2': {
    explanation: 'When x == 2, continue skips printing 2 and proceeds to the next iteration, printing 0 1 3 4.',
  },
  'cs12_pub_1m_slice_step1': {
    explanation: 'str1[::1] slices the entire string from start to end with step +1, printing "Computer Science".',
  },
  'cs12_pub_1m_ceil_neg3_6': {
    explanation: 'math.ceil(-3.6) returns the smallest integer greater than or equal to -3.6, which is -3.',
  },
  'cs12_pub_1m_set_diff_ab': {
    explanation: 'A - B returns elements present only in A and not in B: {1, 2, 3, 4} - {2, 3, 4, 5} = {1}.',
  },
  'cs12_pub_1m_ternary_x52': {
    explanation: 'Python identifiers are case-sensitive: assigning to X (uppercase) and calling print(x) (lowercase) causes NameError (error). Note: if lowercase x is used on both lines, the result is "even".',
  },
  'cs12_pub_1m_append_35': {
    explanation: 'append(35) adds 35 at the end of mylist = [10, 20, 30, 40], giving [10, 20, 30, 40, 35].',
  },
  'cs12_pub_1m_invalid_id': {
    explanation: 'Identifiers cannot contain special characters like $. Only letters, digits, and underscore (_) are allowed, so name$ is invalid.',
  },
  'cs12_pub_1m_range_2_15_3': {
    explanation: 'range(2, 15, 3) generates numbers starting at 2 with step 3 below 15: 2, 5, 8, 11, 14.',
  },
  'cs12_pub_1m_ord_b': {
    explanation: "ord('B') returns the ASCII/Unicode code point of uppercase letter 'B', which is 66.",
  },
  'cs12_pub_1m_union_2456': {
    explanation: 'A.union(B) returns a set containing all distinct elements from A={2,4,6} and B={2,5,6}, which is {2, 4, 5, 6}.',
  },
  'cs12_pub_1m_idle': {
    explanation: 'IDLE stands for Integrated Development Learning Environment, the standard IDE bundled with Python.',
  },
  'cs12_pub_1m_infographics': {
    explanation: 'An infographic (information graphic) is a visual representation of information in a graphic format designed to make data understandable at a glance.',
  },

  // ===== 2-MARK ANSWERS =====
  'cs12_pub_2m_mar20_5': {
    answerText: 'SQL commands are classified into five main categories:',
    answerPoints: [
      '1. DML (Data Manipulation Language) – INSERT, UPDATE, DELETE',
      '2. DDL (Data Definition Language) – CREATE, ALTER, DROP, TRUNCATE',
      '3. DCL (Data Control Language) – GRANT, REVOKE',
      '4. TCL (Transaction Control Language) – COMMIT, ROLLBACK, SAVEPOINT',
      '5. DQL (Data Query Language) – SELECT',
    ],
  },
  'cs12_pub_2m_sep20_15': {
    answerPoints: [
      '1. Segregation of application program and data.',
      '2. Minimal data duplication (Redundancy reduction).',
      '3. Easy retrieval of data using query languages.',
      '4. Reduced development time and maintenance.',
    ],
  },
  'cs12_pub_2m_may22_36': {
    answerText: 'The getopt.getopt() method parses command-line options and parameter list.',
    answerCode: 'Syntax:\nopts, args = getopt.getopt(argv, options, [long_options])',
  },
  'cs12_pub_2m_mar23_51': {
    answerText: 'Data Manipulation Language (DML) is a SQL language subset used for adding (inserting), deleting, and modifying (updating) data in a database.',
    answerPoints: [
      'Commands: INSERT, UPDATE, DELETE.',
    ],
  },
  'cs12_pub_2m_mar26_108': {
    answerText: 's = [x**2 for x in range(1, 5)] creates [1, 4, 9, 16]. sum(s) calculates 1 + 4 + 9 + 16 = 30.',
    answerCode: 'Output:\n[1, 4, 9, 16]\n30',
  },
  'cs12_pub_2m_jun26_117': {
    answerText: 'The continue statement skips printing whenever word == "e", printing the rest without newlines.',
    answerCode: 'Output:\nWarm Wlcom',
  },
  'cs12_pub_2m_mar20_9': {
    answerPoints: [
      '(a) print(str * 2) → COMPUTER SCIENCECOMPUTER SCIENCE',
      '(b) print(str[0:7]) → COMPUTE',
    ],
    answerText: 'Note: In the exam question paper, str2 represents str*2 and str(0:7) represents slice str[0:7].',
  },
  'cs12_pub_2m_sep20_13': {
    answerText: 'Python strings are immutable (cannot be modified in place). The replace() function returns a new string with all occurrences of a specified substring replaced by another substring.',
    answerCode: 'Syntax:\nstr1.replace("char1", "char2")\n\nExample:\nstr1 = "How are you"\nprint(str1.replace("o", "e"))  # Hew are yeu',
  },
  'cs12_pub_2m_sep20_14': {
    answerText: 'A list in Python is created by placing comma-separated elements inside square brackets [ ].',
    answerCode: 'Syntax:\nVariable = [Element-1, Element-2, Element-3, ..., Element-n]\n\nExample:\nMarks = [10, 23, 41, 75]\nFruits = ["Apple", "Orange", "Mango"]',
  },
  'cs12_pub_2m_jul22_45': {
    answerText: 'The * operator repeats the string the specified number of times.',
    answerCode: 'Output:\nSchoolSchoolSchool',
  },
  'cs12_pub_2m_mar23_54': {
    answerText: 'List comprehension computes x**2 for each integer x from 1 to 10.',
    answerCode: 'Output:\n[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]',
  },
  'cs12_pub_2m_jun23_62': {
    answerPoints: [
      '(i) MAX() function: Returns the largest value of the selected column in SQL. Example: SELECT MAX(Age) FROM Student;',
      '(ii) MIN() function: Returns the smallest value of the selected column in SQL. Example: SELECT MIN(Age) FROM Student;',
    ],
  },
  'cs12_pub_2m_mar24_72': {
    answerPoints: [
      'The pop() function removes and returns an element at the given index from a list.',
      'If no index is specified, pop() deletes and returns the last element of the list.',
      'Syntax: List.pop(index)',
    ],
  },
  'cs12_pub_2m_mar25_84': {
    answerText: 'range(5, 20, 5) produces 5, 10, 15. With end=\'\', they print side by side without spaces.',
    answerCode: 'Output:\n51015',
  },
  'cs12_pub_2m_mar25_90': {
    answerText: 'islower() checks if all characters are lowercase (returns False for "WELCOME"), and lower() converts all characters to lowercase.',
    answerCode: 'Output:\nFalse\nwelcome',
  },
  'cs12_pub_2m_jun25_94': {
    answerText: 'The loop iterates 3 times over the tuple (10, 20, 30) and prints "Hello World" once in each iteration.',
    answerCode: 'Output:\nHello World\nHello World\nHello World',
  },
  'cs12_pub_2m_jun25_99': {
    answerText: 'isupper() checks if all characters are uppercase (returns False for "Welcome"), and upper() converts all characters to uppercase.',
    answerCode: 'Output:\nFalse\nWELCOME',
  },
  'cs12_pub_2m_mar26_102': {
    answerCode: 'Output:\n3.3333333333333335\n1\n1000\n3',
    answerPoints: [
      'a/b = 10 / 3 = 3.3333333333333335 (Floating-point division)',
      'a%b = 10 % 3 = 1 (Remainder / Modulus)',
      'a**b = 10 ** 3 = 1000 (Exponentiation)',
      'a//b = 10 // 3 = 3 (Floor / Integer division)',
    ],
  },
  'cs12_pub_2m_mar26_103': {
    answerCode: 'Output:\n26\n27\n8.0\n26.7',
    answerPoints: [
      'math.floor(26.72) → 26',
      'math.ceil(26.72) → 27',
      'math.sqrt(64) → 8.0',
      'round(26.72, 1) → 26.7',
    ],
  },
  'cs12_pub_2m_mar26_104': {
    answerText: 'The list l contains 5 top-level elements: 1, 2, 3, 4, and the nested list [5, 6, 7] (counted as one element). Therefore, x = 5.',
  },
  'cs12_pub_2m_jun26_111': {
    answerCode: 'Output:\na > b= True\na!= b= True',
  },
  'cs12_pub_2m_jun26_113': {
    answerText: 'str[:4] slices indices 0 to 3 ("TRIG") and str[6:] slices from index 6 to the end ("RING").',
    answerCode: 'Output:\nTRIG\nRING',
  },
  'cs12_pub_2m_jun26_114': {
    answerPoints: [
      'Constructor is a special function (__init__()) in a Python class that is automatically executed when an object of the class is created.',
      'It is used to initialize the class variables. It begins and ends with double underscores.',
    ],
  },
  'cs12_pub_2m_jun26_116': {
    answerPoints: [
      'A scripting language is a programming language designed for integrating and communicating with other programming languages.',
      'It is normally interpreted at runtime rather than compiled into machine code beforehand. Examples: Python, JavaScript, VBScript, PHP, Perl, Ruby.',
    ],
  },

  // ===== 3-MARK ANSWERS =====
  'cs12_pub_3m_mar20_5': {
    answerText: 'List comprehension computes 3**x for x = 0, 1, 2, 3, 4.',
    answerCode: 'Output:\n[1, 3, 9, 27, 81]',
  },
  'cs12_pub_3m_mar20_6': {
    answerText: 'Transaction Control Language (TCL) commands manage database transactions in SQL:',
    answerPoints: [
      'COMMIT: Saves any transaction permanently into the database.',
      'ROLLBACK: Restores the database to the last committed state.',
      'SAVEPOINT: Temporarily saves a transaction so that you can rollback to that point whenever necessary.',
    ],
  },
  'cs12_pub_3m_mar20_9': {
    answerText: 'When obj = Hosting("Python Programming") is created, __init__ stores the string in self._name. Calling obj.display() prints:',
    answerCode: 'Output:\nWelcome to Python Programming',
  },
  'cs12_pub_3m_sep20_10': {
    answerPoints: [
      '(a) Selector: Selectors are functions that retrieve information from the data type (without revealing internal implementation).',
      '(b) Parts of a program: Every program using data abstraction consists of two parts — (1) Abstract Data Representation (Data) and (2) Interface & Implementation functions.',
    ],
  },
  'cs12_pub_3m_sep20_17': {
    answerPoints: [
      '(a) GROUP BY clause: Used with SELECT statement to group students or records having identical values into summary rows, often combined with aggregate functions (COUNT, SUM, MAX, MIN, AVG).',
      '(b) ORDER BY clause: Used to sort the query result in either ascending (ASC, default) or descending (DESC) order based on one or more columns.',
    ],
  },
  'cs12_pub_3m_sep20_18': {
    answerText: 'a[:4] gives "Comp", len(b) is 7 so b[7-3:] = b[4:] gives "nce". Concatenating both gives "Compnce".',
    answerCode: 'Output:\nCompnce',
  },
  'cs12_pub_3m_may22_36': {
    answerCode: 'for i in range(65, 70):\n    for j in range(65, i + 1):\n        print(chr(j), end=" ")\n    print()',
  },
  'cs12_pub_3m_mar23_54': {
    answerPoints: [
      'Step 1: Type the C++ program with control statements and save it with .cpp extension (e.g., demo.cpp).',
      'Step 2: Type a Python script using sys, os, and getopt modules to accept the C++ file name via command line and invoke g++ compiler via os.system().',
      'Step 3: Execute the Python script from the terminal using: python <pyfile.py> -i <cpp_filename_without_extension>.',
      'Step 4: Python compiles the C++ source into an executable and runs it inside the command prompt.',
    ],
  },
  'cs12_pub_3m_mar25_86': {
    answerPoints: [
      '(i) remove(): Deletes a specified element from the list. Syntax: List.remove(element)',
      '(ii) pop(): Deletes and returns the element at a given index (last element if omitted). Syntax: List.pop(index)',
      '(iii) clear(): Removes all elements from the list, leaving an empty list. Syntax: List.clear()',
    ],
  },
  'cs12_pub_3m_mar25_90': {
    answerText: 'The loop appends squares of x from 1 to 5 into squares.',
    answerCode: 'Output:\n[1, 4, 9, 16, 25]',
  },
  'cs12_pub_3m_jun25_95': {
    answerPoints: [
      '(i) append(): Adds a single element to the end of the list. Syntax: List.append(element)',
      '(ii) extend(): Adds multiple elements from another list to the end of the list. Syntax: List.extend([elements])',
      '(iii) insert(): Inserts an element at a specific index position. Syntax: List.insert(position, element)',
    ],
  },
  'cs12_pub_3m_jun25_99': {
    answerText: 'List comprehension computes 2**x for x = 0, 1, 2, 3, 4.',
    answerCode: 'Output:\n[1, 2, 4, 8, 16]',
  },
  'cs12_pub_3m_mar26_107': {
    answerTables: [
      {
        headers: ['Histogram', 'Bar Graph'],
        rows: [
          ['Shows frequency distribution of continuous variables.', 'Compares different categorical variables.'],
          ['Bars touch each other with no gaps between them.', 'Bars have equal space (gaps) between them.'],
          ['Numerical data ranges (bins) are plotted on X-axis.', 'Categories/labels are plotted on X-axis.'],
        ],
      },
    ],
  },
  'cs12_pub_3m_mar26_108': {
    answerText: 'a[:3] = "Com", len(b) = 7 so b[7-2:] = b[5:] = "ce". Concatenation gives "Comce", and .upper() prints "COMCE".',
    answerCode: 'Output:\nCOMCE',
  },
  'cs12_pub_3m_jun26_113': {
    answerCode: 'cubes = []\nfor x in range(1, 6):\n    cubes.append(x ** 3)\nprint(cubes)\n\n# Output:\n# [1, 8, 27, 64, 125]',
  },
  'cs12_pub_3m_jun26_115': {
    answerText: 'The csv.writer() function returns a writer object that converts user data into delimited strings on a file-like object.',
    answerCode: 'Syntax:\ncsv.writer(fileobject, delimiter, fmtparams)\n\n# fileobject: path and mode of the CSV file\n# delimiter: optional separating character (default ",")\n# fmtparams: optional formatting parameters (quoting, lineterminator)',
  },
  'cs12_pub_3m_jun26_117': {
    answerCode: 'square = [x**2 for x in range(1, 6)]\nprint(square)\n\n# Output: [1, 4, 9, 16, 25]',
  },

  // ===== 5-MARK ANSWERS =====
  'cs12_pub_5m_mar20_2a': {
    answerSections: [
      {
        heading: '(i) Program to display all 3-digit even numbers:',
        code: 'for i in range(100, 1000, 2):\n    print(i, end="\\t")',
      },
      {
        heading: '(ii) Output of the given nested loop program:',
        code: '1\n1\t2\n1\t2\t3\n1\t2\t3\t4\n1\t2\t3\t4\t5',
      },
    ],
  },
  'cs12_pub_5m_mar20_3a': {
    answerText: 'Given str1 = "Welcome to Python" (length = 17, indices 0 to 16):',
    answerPoints: [
      '(i) print(str1) → Welcome to Python',
      '(ii) print(str1[11 : 17]) → Python',
      '(iii) print(str1[11 : 17 : 2]) → Pto',
      '(iv) print(str1[: : 4]) → Wotyn',
      '(v) print(str1[: : -4]) → nhy e',
    ],
  },
  'cs12_pub_5m_sep20_7a': {
    answerSections: [
      {
        heading: '(i) Output for loop (assuming j = j - 1; note j = i - 1 in printed paper causes NameError if i is undefined):',
        code: '15\t14\t13\t12\t11\t10\t\n End of the loop',
      },
      {
        heading: '(ii) Output for second loop:',
        code: '1\t2\t3\t4\t\n1\t2\t3\t4\t5\t\n1\t2\t3\t4\t5\t6\t\n1\t2\t3\t4\t5\t6\t7\t\n1\t2\t3\t4\t5\t6\t7\t8',
      },
    ],
  },
  'cs12_pub_5m_sep20_7b': {
    answerPoints: [
      '(i) capitalize(): Capitalizes only the first character of the string. Example: "chennai".capitalize() → "Chennai".',
      '(ii) swapcase(): Converts uppercase letters to lowercase and vice versa. Example: "tAmIl".swapcase() → "TaMiL".',
      '(iii) center(width, fillchar): Centers the string within the given total width, padded with fillchar. Example: "Welcome".center(11, "*") → "**Welcome**".',
      '(iv) islower(): Returns True if all alphabetic characters in the string are lowercase, otherwise False. Example: "welcome".islower() → True.',
      '(v) title(): Converts the first character of every word to uppercase. Example: "computer science".title() → "Computer Science".',
    ],
  },
  'cs12_pub_5m_sep20_8a': {
    answerText: 'Corrected Python program to produce the required output:',
    answerCode: 'x = 0\ndef add():\n    global x\n    x = x + 10\n    print("Inside add() function x value is :", x)\n\nadd()\nprint("In main x value is :", x)',
    answerPoints: [
      'Replaced "define add:" with "def add():".',
      'Replaced "globally x:" with "global x".',
      'Fixed print statement syntax, closing quote, and variable x.',
      'Changed "add" to function call "add()".',
    ],
  },
  'cs12_pub_5m_sep21_13a': {
    answerSections: [
      {
        heading: '(i) Slicing:',
        text: 'Slice is a substring of a main string. Extracting a portion of a string using the slicing operator [start:end:stride] is called slicing.',
      },
      {
        heading: '(ii) Output for str = "Thinking with Python":',
        points: [
          '(i) print(str[::3]) → Tnnwhyo',
          '(ii) print(str[::-3]) → nt igkh',
          '(iii) print(str[9:13]) → with',
        ],
      },
    ],
  },
  'cs12_pub_5m_mar25_50a': {
    answerText: 'Given A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7, 8}:',
    answerCode: 'Output:\n{1, 2, 3, 4, 5, 6, 7, 8}   # Union (A | B)\n{4, 5}                     # Intersection (A & B)\n{1, 2, 3}                  # Difference (A - B)\n{6, 7, 8}                  # Difference (B - A)\n{1, 2, 3, 6, 7, 8}         # Symmetric Difference (A ^ B)',
  },
  'cs12_pub_5m_mar25_50b': {
    answerPoints: [
      '(i) AVG(): Returns the average value of a numeric column. Python: cursor.execute("SELECT AVG(Marks) FROM Student")',
      '(ii) COUNT(): Returns the total number of rows matching criteria. Python: cursor.execute("SELECT COUNT(*) FROM Student")',
      '(iii) SUM(): Returns the total sum of a numeric column. Python: cursor.execute("SELECT SUM(Marks) FROM Student")',
      '(iv) MAX(): Returns the largest value in the selected column. Python: cursor.execute("SELECT MAX(Marks) FROM Student")',
      '(v) MIN(): Returns the smallest value in the selected column. Python: cursor.execute("SELECT MIN(Marks) FROM Student")',
    ],
  },
  'cs12_pub_5m_jun25_53a': {
    answerText: 'Jump statements unconditionally transfer control to another part of a program. Python provides three jump statements:',
    answerSections: [
      {
        heading: '1. break statement',
        text: 'Terminates the loop containing it immediately and transfers control to the statement after the loop.',
        code: 'for word in "Jump Statement":\n    if word == "e":\n        break\n    print(word, end="")  # Output: Jump Stat',
      },
      {
        heading: '2. continue statement',
        text: 'Skips the remaining statements in the current iteration and jumps to the next iteration of the loop.',
        code: 'for word in "Jump Statement":\n    if word == "e":\n        continue\n    print(word, end="")  # Output: Jump Statmnt',
      },
      {
        heading: '3. pass statement',
        text: 'Acts as a null operation / placeholder when a statement is syntactically required but no action is needed.',
        code: 'for a in range(3):\n    pass  # Loop body intentionally empty',
      },
    ],
  },
  'cs12_pub_5m_jun25_55b': {
    answerPoints: [
      '(i) len(str): Returns the length (number of characters) of the string. Example: len("Python") → 6.',
      '(ii) capitalize(): Capitalizes the first character of the string. Example: "chennai".capitalize() → "Chennai".',
      '(iii) isalpha(): Returns True if all characters in the string are alphabets, else False. Example: "Python".isalpha() → True.',
      '(iv) title(): Capitalizes the first letter of each word in a string. Example: "python coding".title() → "Python Coding".',
      '(v) swapcase(): Toggles case of every alphabet character. Example: "PyThOn".swapcase() → "pYtHoN".',
    ],
  },
  'cs12_pub_5m_mar26_57b': {
    answerCode: 'n = int(input("Enter a number: "))\nfact = 1\nfor i in range(1, n + 1):\n    fact = fact * i\nprint("Factorial of", n, "is", fact)',
  },
  'cs12_pub_5m_mar26_59a': {
    answerText: 'Given str1 = "Welcome to Python Programming":',
    answerCode: 'Output:\nPytho\nPython Programming\nWelcome\nWceoynPgmn\ngaPttc',
  },
  'cs12_pub_5m_mar26_60a': {
    answerPoints: [
      '(i) SELECT * FROM student ORDER BY Name DESC;',
      "(ii) INSERT INTO student VALUES (106, 'ARUN', 'Male', 91);",
      '(iii) SELECT * FROM student WHERE Average BETWEEN 70 AND 90;',
      '(iv) DELETE FROM student WHERE Rollno = 103;',
      "(v) SELECT * FROM student WHERE Gender = 'Female';",
    ],
  },
  'cs12_pub_5m_mar26_60b': {
    answerPoints: [
      '(i) To label the x axis: plt.xlabel("X-Axis Label")',
      '(ii) To label the y axis: plt.ylabel("Y-Axis Label")',
      '(iii) To assign the plot\'s title: plt.title("Chart Title")',
      '(iv) To display the plot: plt.show()',
      '(v) To invoke the default legend: plt.legend()',
    ],
  },
  'cs12_pub_5m_jun26_62b': {
    answerCode: 'class Circle:\n    pi = 3.14\n    def __init__(self, radius):\n        self.radius = radius\n    def area(self):\n        return Circle.pi * self.radius * self.radius\n    def circumference(self):\n        return 2 * Circle.pi * self.radius\n\nr = float(input("Enter radius: "))\nc = Circle(r)\nprint("Area =", c.area())\nprint("Circumference =", c.circumference())',
  },
  'cs12_pub_5m_jun26_63a': {
    answerPoints: [
      '(i) len(): Returns total number of characters in a string. Example: len("India") → 5.',
      '(ii) capitalize(): Capitalizes the first character of the string. Example: "india".capitalize() → "India".',
      '(iii) title(): Capitalizes the first character of every word. Example: "tamil nadu".title() → "Tamil Nadu".',
      '(iv) ord(): Returns the ASCII/Unicode integer value of a character. Example: ord("A") → 65.',
      '(v) chr(): Returns the character corresponding to an ASCII/Unicode code. Example: chr(65) → "A".',
    ],
  },
  'cs12_pub_5m_jun26_64b': {
    answerPoints: [
      '(i) DISTINCT: Eliminates duplicate rows from the SELECT result. Example: SELECT DISTINCT City FROM Student;',
      '(ii) WHERE: Filters records based on a specified condition. Example: SELECT * FROM Student WHERE Age >= 18;',
      '(iii) GROUP BY: Groups rows with identical column values for aggregate calculations. Example: SELECT Gender, COUNT(*) FROM Student GROUP BY Gender;',
      '(iv) ORDER BY: Sorts result rows in ascending (ASC) or descending (DESC) order. Example: SELECT * FROM Student ORDER BY Name ASC;',
      '(v) HAVING: Filters grouped records produced by GROUP BY based on an aggregate condition. Example: SELECT Gender, COUNT(*) FROM Student GROUP BY Gender HAVING COUNT(*) > 2;',
    ],
  },
  'cs12_pub_5m_jun26_65a': {
    answerCode: 'm1 = int(input("Enter Mark 1: "))\nm2 = int(input("Enter Mark 2: "))\navg = (m1 + m2) / 2\nif avg >= 80:\n    print("Grade: A")\nelse:\n    if avg >= 60:\n        print("Grade: B")\n    else:\n        if avg >= 50:\n            print("Grade: C")\n        else:\n            if avg >= 40:\n                print("Grade: D")\n            else:\n                print("Grade: E")',
  },
  'cs12_pub_5m_jun26_65b': {
    answerPoints: [
      "(i) INSERT INTO STUDENT VALUES (1009, 'PARI', 42);",
      '(ii) DELETE FROM STUDENT WHERE "ADM NO." = 1005;',
      '(iii) ALTER TABLE STUDENT ADD ADDRESS VARCHAR(50);',
      '(iv) TRUNCATE TABLE STUDENT;  (or DELETE FROM STUDENT;)',
      '(v) DROP TABLE STUDENT;',
    ],
  },
  'cs12_pub_3m_sep20_12': {
    answerText: 'The nested if..elif..else statement allows checking multiple conditions sequentially.',
    answerCode: 'Syntax:\nif <condition-1>:\n    statements-block 1\nelif <condition-2>:\n    statements-block 2\nelse:\n    statements-block n\n\n# Example:\nm = 75\nif m >= 80:\n    print("Grade A")\nelif m >= 60:\n    print("Grade B")\nelse:\n    print("Grade C")',
  },
  'cs12_pub_3m_sep20_13': {
    answerPoints: [
      'Public data members: Variables defined inside a class without underscore prefixes are public by default and can be accessed anywhere inside or outside the class (e.g., self.name).',
      'Private data members: Variables prefixed with double underscores (__) become private and can be accessed only from within the class (e.g., self.__num).',
    ],
  },
  'cs12_pub_3m_sep20_15': {
    answerPoints: [
      '(i) DELETE: Removes specific rows from a table based on a WHERE condition (can be rolled back; structure remains).',
      '(ii) TRUNCATE: Removes all rows from a table quickly and frees space, while retaining the table structure.',
      '(iii) DROP: Permanently removes the entire table structure along with all its data from the database.',
    ],
  },
  'cs12_pub_3m_sep21_19': {
    answerPoints: [
      'Abstraction: The process of providing only essential details to the outside world while hiding background implementation details.',
      'Abstract Data Type (ADT): A type (or class) for objects whose behavior is defined by a set of values and a set of operations, without specifying how those operations are implemented.',
    ],
  },
  'cs12_pub_3m_sep21_21': {
    answerText: 'An algorithm is a finite set of instructions to accomplish a particular task. Three key characteristics:',
    answerPoints: [
      '1. Input: Zero or more quantities are externally supplied.',
      '2. Output: At least one quantity is produced.',
      '3. Finiteness: An algorithm must terminate after a finite number of steps.',
    ],
  },
  'cs12_pub_3m_jun26_114': {
    answerPoints: [
      '1. Reduced Data Redundancy: Eliminates duplicate storage using relational tables.',
      '2. Data Integrity & Consistency: Maintains accuracy via Primary Key and Foreign Key constraints.',
      '3. Data Security & Access Control: Protects sensitive data using permissions and roles.',
      '4. Easy Querying: Supports powerful SQL queries for searching, filtering, and reporting.',
    ],
  },
  'cs12_pub_5m_sep20_6b': {
    answerText: 'Python has five built-in / fundamental data types:',
    answerPoints: [
      '1. Number Data Type: Represents numeric values — Integers (102), Floating point numbers (3.14), and Complex numbers (5+3j).',
      '2. Boolean Data Type: Holds either True or False.',
      '3. String Data Type: Sequence of characters enclosed within single, double, or triple quotes (e.g., "Python").',
      '4. List & Tuple: Ordered collections enclosed in [ ] (mutable List) or ( ) (immutable Tuple).',
      '5. Set & Dictionary: Unordered unique collection {1, 2, 3} (Set) and key-value pairs {"a": 1} (Dictionary).',
    ],
  },
  'cs12_pub_5m_sep21_15b': {
    answerTables: [
      {
        headers: ['S.No', 'Histogram', 'Bar Graph'],
        rows: [
          ['1', 'Shows frequency distribution of continuous variables.', 'Compares different categorical variables.'],
          ['2', 'Bars touch each other with no gaps between them.', 'Bars have equal gaps separating each category.'],
          ['3', 'X-axis plots continuous numerical class intervals (bins).', 'X-axis plots discrete categorical labels.'],
          ['4', 'Width of bars corresponds to class interval width.', 'Width of all bars is always equal.'],
          ['5', 'Bars cannot be reordered arbitrarily.', 'Bars can be reordered (e.g., ascending/descending).'],
        ],
      },
    ],
  },
  'cs12_pub_5m_jul22_23b': {
    answerText: 'Operators in Python are special symbols used to perform computations and logical operations:',
    answerPoints: [
      '1. Arithmetic Operators (+, -, *, /, %, **, //): Perform mathematical calculations (e.g., 10 + 3 = 13, 10 // 3 = 3).',
      '2. Relational / Comparative Operators (==, !=, >, <, >=, <=): Compare two operands and return True or False.',
      '3. Logical Operators (and, or, not): Combine conditional expressions.',
      '4. Assignment Operators (=, +=, -=, *=, /=, %=, **=, //=): Assign and update variable values (e.g., a += 5).',
      '5. Conditional (Ternary) Operator: Evaluates a condition in a single line (e.g., min = a if a < b else b).',
    ],
  },
  'cs12_pub_5m_mar23_30b': {
    answerText: 'The continue statement skips the remaining statements inside the current loop iteration and jumps directly to the next iteration of the loop.',
    answerCode: 'Syntax:\ncontinue\n\n# Example:\nfor word in "Jump Statement":\n    if word == "e":\n        continue\n    print(word, end="")\n\n# Output:\n# Jump Statmnt',
  },
  'cs12_pub_5m_mar25_48a': {
    answerText: 'The while loop executes a block of statements repeatedly as long as the test condition remains True. An optional else block executes when the condition becomes False.',
    answerCode: 'Syntax:\nwhile <condition>:\n    statements block 1\n[else:\n    statements block 2]\n\n# Example:\ni = 10\nwhile i <= 15:\n    print(i, end="\\t")\n    i = i + 1\n\n# Output:\n# 10\t11\t12\t13\t14\t15',
  },
  'cs12_pub_5m_mar26_56b': {
    answerText: 'Python provides four ways to remove elements from a list:',
    answerPoints: [
      '1. del statement: Deletes a known index or slice, or deletes the entire list. Example: del MyList[1]',
      '2. remove(element): Removes the first matching element by value (when index is unknown). Example: MyList.remove(40)',
      '3. pop(index): Removes and returns the element at the specified index (removes last item if no index given). Example: MyList.pop(2)',
      '4. clear(): Removes all elements from the list and leaves an empty list [ ]. Example: MyList.clear()',
    ],
  },
  'cs12_pub_5m_jun26_62a': {
    answerText: 'A module is a file containing Python definitions, statements, functions, and classes that can be imported and reused in other programs.',
    answerPoints: [
      '1. Modules contain instructions, processing logic, and data.',
      '2. Modules can be separately compiled and stored in a library.',
      '3. Modules can be included directly inside larger programs.',
      '4. Module segments can be reused by specifying a module name and parameters.',
      '5. Module segments can be invoked easily by other modules.',
    ],
  },
};
