import { Question } from '../types/cs';

export const CS12_LESSONS_9_TO_12_EN: Question[] = [
  // =========================================================================
  // Lesson 9: Lists, Tuples, Sets and Dictionary (28 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l9-1m-1',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Pick odd one in connection with collection data type',
    options: [
      { label: 'a', text: 'List' },
      { label: 'b', text: 'Tuple' },
      { label: 'c', text: 'Dictionary' },
      { label: 'd', text: 'Loop' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l9-1m-2',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Let list1=[2,4,6,8,10], then print(List1[-2]) will result in',
    options: [
      { label: 'a', text: '10' },
      { label: 'b', text: '8' },
      { label: 'c', text: '4' },
      { label: 'd', text: '6' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l9-1m-3',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following function is used to count the number of elements in a list?',
    options: [
      { label: 'a', text: 'count()' },
      { label: 'b', text: 'find()' },
      { label: 'c', text: 'len()' },
      { label: 'd', text: 'index()' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l9-1m-4',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'If List=[10,20,30,40,50] then List[2]=35 will result',
    options: [
      { label: 'a', text: '[35,10,20,30,40,50]' },
      { label: 'b', text: '[10,20,30,40,50,35]' },
      { label: 'c', text: '[10,20,35,40,50]' },
      { label: 'd', text: '[10,35,30,40,50]' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l9-1m-5',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'If List=[17,23,41,10] then List.append(32) will result',
    options: [
      { label: 'a', text: '[32,17,23,41,10]' },
      { label: 'b', text: '[17,23,41,10,32]' },
      { label: 'c', text: '[10,17,23,32,41]' },
      { label: 'd', text: '[41,32,23,17,10]' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l9-1m-6',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following Python function can be used to add more than one element within an existing list?',
    options: [
      { label: 'a', text: 'append()' },
      { label: 'b', text: 'append_more()' },
      { label: 'c', text: 'extend()' },
      { label: 'd', text: 'more()' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l9-1m-7',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'What will be the result of the following Python code?',
    questionCode: `S=[x**2 for x in range(5)]
print(S)`,
    options: [
      { label: 'a', text: '[0,1,2,4,5]' },
      { label: 'b', text: '[0,1,4,9,16]' },
      { label: 'c', text: '[0,1,4,9,16,25]' },
      { label: 'd', text: '[1,4,9,16,25]' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l9-1m-8',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'What is the use of type() function in python?',
    options: [
      { label: 'a', text: 'To create a Tuple' },
      { label: 'b', text: 'To know the type of an element in tuple.' },
      { label: 'c', text: 'To know the data type of python object.' },
      { label: 'd', text: 'To create a list.' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l9-1m-9',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following statement is not correct?',
    options: [
      { label: 'a', text: 'A list is mutable' },
      { label: 'b', text: 'A tuple is immutable.' },
      { label: 'c', text: 'The append() function is used to add an element.' },
      { label: 'd', text: 'The extend() function is used in tuple to add elements in a list.' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l9-1m-10',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Let setA={3,6,9}, setB={1,3,9}. What will be the result of the following snippet?',
    questionCode: 'print(setA|setB)',
    options: [
      { label: 'a', text: '{3,6,9,1,3,9}' },
      { label: 'b', text: '{3,9}' },
      { label: 'c', text: '{1}' },
      { label: 'd', text: '{1,3,6,9}' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l9-1m-11',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 11,
    question: 'Which of the following set operation includes all the elements that are in two sets but not the one that are common to two sets?',
    options: [
      { label: 'a', text: 'Symmetric difference' },
      { label: 'b', text: 'Difference' },
      { label: 'c', text: 'Intersection' },
      { label: 'd', text: 'Union' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l9-1m-12',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 12,
    question: 'The keys in Python, dictionary is specified by',
    options: [
      { label: 'a', text: '=' },
      { label: 'b', text: ';' },
      { label: 'c', text: '+' },
      { label: 'd', text: ':' },
    ],
    correctIndex: 3,
  },
  // Lesson 9 - 2 Marks
  {
    id: 'cs12-en-l9-2m-1',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is List in Python?',
    answerPoints: [
      'A list in Python is known as a "sequence data type" like strings. It is an ordered collection of values enclosed within square brackets [ ].',
      'Each value of a list is called as element. It can be of any type such as numbers, characters, strings and even the nested lists as well.',
      'Lists are mutable (changeable). Example: Marks = [10, 20, 30, 40]',
    ],
  },
  {
    id: 'cs12-en-l9-2m-2',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'How will you access the list elements in reverse order?',
    answerPoints: [
      'Python enables reverse or negative indexing for the list elements. Thus, Python lists index in opposite order.',
      'The Python sets -1 as the index value for the last element in list and -2 for the preceding element and so on. This is called as Reverse Indexing.',
    ],
    answerCode: `Marks = [10, 23, 41, 75]
i = -1
while i >= -4:
    print(Marks[i], end=" ")
    i = i - 1

# Output: 75 41 23 10`,
  },
  {
    id: 'cs12-en-l9-2m-3',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What will be the value of x in following python code?',
    questionCode: `List1=[2,4,6,[1,3,5]]
x=len(List1)`,
    answerPoints: [
      'The value of x will be 4.',
      'Reason: List1 contains 4 elements (2, 4, 6, and the nested list [1,3,5] counted as one element).',
    ],
  },
  {
    id: 'cs12-en-l9-2m-4',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Differentiate del with remove( ) function of List.',
    answerTables: [
      {
        headers: ['del statement', 'remove( ) function'],
        rows: [
          ['del statement is used to delete known elements (by index or slice), or to delete the entire list.', 'remove() function is used to delete elements of a list if its index is unknown (deletes by value).'],
          ['Syntax: del List[index]', 'Syntax: List.remove(element)'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l9-2m-5',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write the syntax of creating a Tuple with n number of elements.',
    answerCode: `# Syntax:
Tuple_Name = (E1, E2, E3 ...... En)

# Tuple elements without parenthesis:
Tuple_Name = E1, E2, E3 ...... En`,
  },
  {
    id: 'cs12-en-l9-2m-6',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'What is set in Python?',
    answerPoints: [
      'In Python, a Set is another type of collection data type. A Set is a mutable and an unordered collection of elements without duplicates.',
      'A set is created by placing all the elements separated by comma within a pair of curly brackets { }.',
      'Example: S1 = {1, 2, 3, "A"}',
    ],
  },
  // Lesson 9 - 3 Marks
  {
    id: 'cs12-en-l9-3m-1',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'What are the advantages of Tuples over a list? / What are the differences between List and Tuples?',
    answerTables: [
      {
        headers: ['List', 'Tuples'],
        rows: [
          ['The elements of a list are changeable (mutable).', 'The elements of a tuple are unchangeable (immutable).'],
          ['The elements of a list are enclosed within square brackets [ ].', 'The elements of a tuple are enclosed by parentheses ( ).'],
          ['Iterating list is slower compared to tuple.', 'Iterating tuples is faster than list.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l9-3m-2',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a short note about sort( ).',
    answerPoints: [
      'The sort() function sorts the elements in a list in ascending or descending order.',
      'Syntax: List.sort(reverse=True|False, key=myFunc)',
      'Both arguments are optional: reverse=True sorts in descending order; default (reverse=False) sorts in ascending order. key specifies a custom sorting criteria function.',
    ],
    answerCode: `MyList = [5, 2, 4, 1, 3]
MyList.sort()
print(MyList)             # Output: [1, 2, 3, 4, 5]
MyList.sort(reverse=True)
print(MyList)             # Output: [5, 4, 3, 2, 1]`,
  },
  {
    id: 'cs12-en-l9-3m-3',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What will be the output of the following code?',
    questionCode: `list = [2**x for x in range(5)]
print(list)`,
    answerCode: '[1, 2, 4, 8, 16]',
    answerPoints: [
      'range(5) generates values 0, 1, 2, 3, 4.',
      '2**0 = 1, 2**1 = 2, 2**2 = 4, 2**3 = 8, 2**4 = 16.',
    ],
  },
  {
    id: 'cs12-en-l9-3m-4',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain the difference between del and clear() in dictionary with an example.',
    answerPoints: [
      'In a Python dictionary, del keyword is used to delete a particular element (key) or to delete the entire dictionary object from memory.',
      'The clear() function is used to delete all the elements in a dictionary, leaving an empty dictionary {}.',
    ],
    answerCode: `Dict = {'RollNo': 1234, 'Name': 'Murali', 'Mark1': 98, 'Mark2': 99}
del Dict['Mark1']  # Deletes the key 'Mark1'
Dict.clear()       # Deletes all elements -> Dict becomes {}
del Dict           # Deletes entire dictionary Dict`,
  },
  {
    id: 'cs12-en-l9-3m-5',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'List out the set operations supported by python.',
    answerPoints: [
      '1. Union ( | or union() ): It includes all elements from two or more sets.',
      '2. Intersection ( & or intersection() ): It includes the common elements in two sets.',
      '3. Difference ( - or difference() ): It includes all elements that are in first set (say set A) but not in the second set (say set B).',
      '4. Symmetric difference ( ^ or symmetric_difference() ): It includes all the elements that are in two sets (say sets A and B) but not the one that are common to two sets.',
    ],
  },
  {
    id: 'cs12-en-l9-3m-6',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 3,
    source: 'book_back',
    numberInSection: 6,
    question: 'What are the difference between List and Dictionary?',
    answerTables: [
      {
        headers: ['List', 'Dictionary'],
        rows: [
          ['List is an ordered set of elements.', 'Dictionary is a data structure that is used for matching one element (Key) with another (Value).'],
          ['The index values can be used to access a particular element.', 'The key represents index. Remember that, key may be a number or a string.'],
          ['Lists are used to look up a value.', 'Dictionary is used to take one value and look up another value.'],
        ],
      },
    ],
  },
  // Lesson 9 - 5 Marks
  {
    id: 'cs12-en-l9-5m-1',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'What the different ways to insert an element in a list. Explain with suitable example.',
    answerSections: [
      {
        heading: '1. append() function',
        points: ['In Python, append() function is used to add a single element at the end of an existing list.'],
        code: `>>> Mylist = [34, 45, 48]
>>> Mylist.append(90)
>>> print(Mylist)
[34, 45, 48, 90]`,
      },
      {
        heading: '2. extend() function',
        points: ['The extend() function is used to add more than one element to an existing list. Elements should be specified within square brackets as arguments of the function.'],
        code: `>>> Mylist.extend([71, 32, 29])
>>> print(Mylist)
[34, 45, 48, 90, 71, 32, 29]`,
      },
      {
        heading: '3. insert() function',
        points: ['The insert() function is used to insert an element at any desired position of a list.'],
        code: `>>> MyList = [34, 98, 47, 'Kannan', 'Gowrisankar', 'Lenin', 'Sreenivasan']
>>> MyList.insert(3, 'Ramakrishnan')
>>> print(MyList)
[34, 98, 47, 'Ramakrishnan', 'Kannan', 'Gowrisankar', 'Lenin', 'Sreenivasan']`,
      },
    ],
  },
  {
    id: 'cs12-en-l9-5m-2',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is the purpose of range( )? Explain with an example.',
    answerSections: [
      {
        heading: 'Purpose of range() function',
        points: [
          'The range() is a function used to generate a series of values in Python.',
          'Using range() function, you can create list with series of values.',
          'The range() function has three arguments: range(start value, end value, step value).',
          'start value: beginning value of series (zero is default). end value: upper limit of series (Python takes ending value as upper limit - 1). step value: optional argument used to generate different interval of values.',
        ],
      },
      {
        heading: 'Creating a list with series of values using range()',
        code: `Even_List = list(range(2, 11, 2))
print(Even_List)
# Output: [2, 4, 6, 8, 10]`,
      },
      {
        heading: 'List Comprehension with range()',
        text: 'Syntax: List_Variable = [ expression for variable in range ]',
        code: `squares = [x ** 2 for x in range(1, 11)]
print(squares)
# Output: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]`,
      },
    ],
  },
  {
    id: 'cs12-en-l9-5m-3',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is nested tuple? Explain with an example.',
    answerPoints: [
      'In Python, a tuple can be defined inside another tuple; called Nested tuple.',
      'In a nested tuple, each tuple is considered as an element. The for loop will be useful to access all the elements in a nested tuple.',
    ],
    answerCode: `Toppers = (("Vinodini", "XII-F", 98.7), ("Soundarya", "XII-H", 97.5), ("Tharani", "XII-F", 95.3), ("Saisri", "XII-G", 93.8))
for i in Toppers:
    print(i)

# Output:
# ('Vinodini', 'XII-F', 98.7)
# ('Soundarya', 'XII-H', 97.5)
# ('Tharani', 'XII-F', 95.3)
# ('Saisri', 'XII-G', 93.8)`,
  },
  {
    id: 'cs12-en-l9-5m-4',
    lessonId: 9,
    partLabel: '9. Lists, Tuples, Sets and Dictionary',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain the different set operations supported by python with suitable example.',
    answerSections: [
      {
        heading: '1. Union',
        points: ['It includes all elements from two or more sets. In python, the operator | or union() function is used.'],
        code: `set_A = {2, 4, 6, 8}
set_B = {'A', 'B', 'C', 'D'}
U_set = set_A | set_B
print(U_set)  # {2, 4, 6, 8, 'A', 'B', 'C', 'D'}`,
      },
      {
        heading: '2. Intersection',
        points: ['It includes the common elements in two sets. The operator & or intersection() function is used.'],
        code: `set_A = {'A', 2, 4, 'D'}
set_B = {'A', 'B', 'C', 'D'}
print(set_A & set_B)  # {'A', 'D'}`,
      },
      {
        heading: '3. Difference',
        points: ['It includes all elements that are in first set (set_A) but not in the second set (set_B). The minus (-) operator or difference() function is used.'],
        code: `set_A = {'A', 2, 4, 'D'}
set_B = {'A', 'B', 'C', 'D'}
print(set_A - set_B)  # {2, 4}`,
      },
      {
        heading: '4. Symmetric difference',
        points: ['It includes all the elements that are in two sets (set_A and set_B) but not the one that are common to two sets. The caret (^) operator or symmetric_difference() function is used.'],
        code: `set_A = {'A', 2, 4, 'D'}
set_B = {'A', 'B', 'C', 'D'}
print(set_A ^ set_B)  # {2, 4, 'B', 'C'}`,
      },
    ],
  },

  // =========================================================================
  // Lesson 10: Python Classes and Objects (21 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l10-1m-1',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following are the key features of an Object Oriented Programming language?',
    options: [
      { label: 'a', text: 'Constructor and Classes' },
      { label: 'b', text: 'Constructor and Object' },
      { label: 'c', text: 'Classes and Objects' },
      { label: 'd', text: 'Constructor and Destructor' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l10-1m-2',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Functions defined inside a class:',
    options: [
      { label: 'a', text: 'Functions' },
      { label: 'b', text: 'Module' },
      { label: 'c', text: 'Methods' },
      { label: 'd', text: 'section' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l10-1m-3',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Class members are accessed through which operator?',
    options: [
      { label: 'a', text: '&' },
      { label: 'b', text: '.' },
      { label: 'c', text: '#' },
      { label: 'd', text: '%' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l10-1m-4',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which of the following method is automatically executed when an object is created?',
    options: [
      { label: 'a', text: '__object__( )' },
      { label: 'b', text: '__del__( )' },
      { label: 'c', text: '__func__( )' },
      { label: 'd', text: '__init__( )' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l10-1m-5',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'A private class variable is prefixed with',
    options: [
      { label: 'a', text: '__' },
      { label: 'b', text: '&&' },
      { label: 'c', text: '##' },
      { label: 'd', text: '**' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l10-1m-6',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following method is used as destructor?',
    options: [
      { label: 'a', text: '__init__( )' },
      { label: 'b', text: '__dest__( )' },
      { label: 'c', text: '__rem__( )' },
      { label: 'd', text: '__del__( )' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l10-1m-7',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following class declaration is correct?',
    options: [
      { label: 'a', text: 'class class_name' },
      { label: 'b', text: 'class class_name<>' },
      { label: 'c', text: 'class class_name:' },
      { label: 'd', text: 'class class_name[ ]' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l10-1m-8',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following is the output of the following program?',
    questionCode: `class Student:
    def __init__(self, name):
        self.name=name
        print(self.name)
S=Student("Tamil")`,
    options: [
      { label: 'a', text: 'Error' },
      { label: 'b', text: 'Tamil' },
      { label: 'c', text: 'name' },
      { label: 'd', text: 'self' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l10-1m-9',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following is the private class variable?',
    options: [
      { label: 'a', text: '__num' },
      { label: 'b', text: '##num' },
      { label: 'c', text: '$$num' },
      { label: 'd', text: '&&num' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l10-1m-10',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'The process of creating an object is called as:',
    options: [
      { label: 'a', text: 'Constructor' },
      { label: 'b', text: 'Destructor' },
      { label: 'c', text: 'Initialize' },
      { label: 'd', text: 'Instantiation' },
    ],
    correctIndex: 3,
  },
  // Lesson 10 - 2 Marks
  {
    id: 'cs12-en-l10-2m-1',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is class?',
    answerPoints: [
      'Class is the main building block in Python. Object is a collection of data and function that act on those data.',
      'Class is a template for the object.',
      'In Python, a class is defined by using the keyword class followed by class_name and colon (:).',
    ],
  },
  {
    id: 'cs12-en-l10-2m-2',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is instantiation?',
    answerPoints: [
      'Once a class is created, next you should create an object or instance of that class.',
      'The process of creating object is called as "Instantiation".',
      'Syntax: Object_name = class_name()',
    ],
  },
  {
    id: 'cs12-en-l10-2m-3',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the output of the following program?',
    questionCode: `class Sample:
    __num=10
    def disp(self):
        print(self.__num)
S=Sample()
S.disp()
print(S.__num)`,
    answerCode: `10
AttributeError: 'Sample' object has no attribute '__num'`,
    answerPoints: [
      'S.disp() prints 10 because private variable __num can be accessed inside the class method.',
      'print(S.__num) raises AttributeError because private variables cannot be accessed directly from outside the class.',
    ],
  },
  {
    id: 'cs12-en-l10-2m-4',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'How will you create constructor in Python?',
    answerPoints: [
      'Constructor is the special function that is automatically executed when an object of a class is created.',
      'In Python, there is a special function called "init" which act as a Constructor. It must begin and end with double underscore (__init__).',
    ],
    answerCode: `def __init__(self, [args ........]):
    <statements>`,
  },
  {
    id: 'cs12-en-l10-2m-5',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is the purpose of Destructor?',
    answerPoints: [
      'Destructor is also a special method gets executed automatically when an object exit from the scope.',
      'It is just opposite to constructor. In Python, __del__() method is used as destructor to clean up and destroy objects.',
    ],
  },
  // Lesson 10 - 3 Marks
  {
    id: 'cs12-en-l10-3m-1',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'What are class members? How do you define it?',
    answerPoints: [
      'Variables defined inside a class are called as "Class Variable" and functions are called as "Methods".',
      'Class variable and methods are together known as members of the class.',
      'The class members should be accessed through objects or instance of class.',
    ],
    answerCode: `class Sample:
    x, y = 10, 20   # class variables
S = Sample()        # class instantiation
print("Value of x =", S.x)
print("Value of y =", S.y)`,
  },
  {
    id: 'cs12-en-l10-3m-2',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a class with two private class variables and print the sum using a method.',
    answerCode: `class Sample:
    def __init__(self, a, b):
        self.__a = a
        self.__b = b
    def sum(self):
        print("Sum =", self.__a + self.__b)

S = Sample(12, 14)
S.sum()

# Output:
# Sum = 26`,
  },
  {
    id: 'cs12-en-l10-3m-3',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Find the error in the following program to get the given output?',
    questionCode: `class Fruits:
    def __init__(self, f1, f2):
        self.f1=f1
        self.f2=f2
    def display(self):
        print("Fruit 1 = %s, Fruit 2 = %s" %(self.f1, self.f2))
F = Fruits ('Apple', 'Mango')
del F.display
F.display()

Output:
Fruit 1 = Apple, Fruit 2 = Mango`,
    answerPoints: [
      'Error: The statement `del F.display` raises an AttributeError because it tries to delete/access the method before calling it.',
      'Correction: Remove the line `del F.display` from the program so that `F.display()` executes properly and prints `Fruit 1 = Apple, Fruit 2 = Mango`.',
    ],
  },
  {
    id: 'cs12-en-l10-3m-4',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is the output of the following program?',
    questionCode: `class Greeting:
    def __init__(self, name):
        self.__name = name
    def display(self):
        print("Good Morning ", self.__name)
obj=Greeting('Bindu Madhavan')
obj.display()`,
    answerCode: 'Good Morning  Bindu Madhavan',
  },
  {
    id: 'cs12-en-l10-3m-5',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'How do define constructor and destructor in Python?',
    answerPoints: [
      'Constructor is defined using `def __init__(self, [args]):` which executes automatically when an object is created.',
      'Destructor is defined using `def __del__(self):` which executes automatically when an object exits from scope.',
    ],
    answerCode: `class Sample:
    def __init__(self, num):
        self.num = num
        print("Constructor called, num =", self.num)
    def __del__(self):
        print("Destructor called")
S = Sample(5)`,
  },
  // Lesson 10 - 5 Marks
  {
    id: 'cs12-en-l10-5m-1',
    lessonId: 10,
    partLabel: '10. Python Classes and Objects',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain about constructor and destructor with suitable example.',
    answerSections: [
      {
        heading: 'Constructor (__init__)',
        points: [
          'Constructor is the special function that is automatically executed when an object of a class is created.',
          'In Python, there is a special function called "init" which act as a Constructor. It must begin and end with double underscore (__init__).',
          'This method can be defined with or without arguments and is used to initialize class variables.',
        ],
      },
      {
        heading: 'Destructor (__del__)',
        points: [
          'Destructor is also a special method gets executed automatically when an object exit from the scope. It is just opposite to constructor.',
          'In Python, __del__() method is used as destructor.',
        ],
      },
      {
        heading: 'Example Program',
        code: `class Sample:
    def __init__(self, num):
        print("Constructor of class Sample...")
        self.num = num
        print("The value is :", num)

    def __del__(self):
        print("Destructor of class Sample...")

S = Sample(10)
del S`,
        text: 'Output:\nConstructor of class Sample...\nThe value is : 10\nDestructor of class Sample...',
      },
    ],
  },

  // =========================================================================
  // Lesson 11: Database Concepts (25 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l11-1m-1',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'What is the acronym of DBMS?',
    options: [
      { label: 'a', text: 'DataBase Management Symbol' },
      { label: 'b', text: 'Database Managing System' },
      { label: 'c', text: 'DataBase Management System' },
      { label: 'd', text: 'DataBasic Management System' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l11-1m-2',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'A table is known as',
    options: [
      { label: 'a', text: 'tuple' },
      { label: 'b', text: 'attribute' },
      { label: 'c', text: 'relation' },
      { label: 'd', text: 'entity' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l11-1m-3',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which database model represents parent-child relationship?',
    options: [
      { label: 'a', text: 'Relational' },
      { label: 'b', text: 'Network' },
      { label: 'c', text: 'Hierarchical' },
      { label: 'd', text: 'Object' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l11-1m-4',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Relational database model was first proposed by',
    options: [
      { label: 'a', text: 'E F Codd' },
      { label: 'b', text: 'E E Codd' },
      { label: 'c', text: 'E F Cadd' },
      { label: 'd', text: 'E F Codder' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l11-1m-5',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'What type of relationship does hierarchical model represents?',
    options: [
      { label: 'a', text: 'one-to-one' },
      { label: 'b', text: 'one-to-many' },
      { label: 'c', text: 'many-to-one' },
      { label: 'd', text: 'many-to-many' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l11-1m-6',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Who is called Father of Relational Database from the following?',
    options: [
      { label: 'a', text: 'Chris Date' },
      { label: 'b', text: 'Hugh Darween' },
      { label: 'c', text: 'Edgar Frank Codd' },
      { label: 'd', text: 'Edgar Frank Cadd' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l11-1m-7',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which of the following is an RDBMS?',
    options: [
      { label: 'a', text: 'Dbase' },
      { label: 'b', text: 'Foxpro' },
      { label: 'c', text: 'Microsoft Access' },
      { label: 'd', text: 'SQLite' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l11-1m-8',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'What symbol is used for SELECT statement?',
    options: [
      { label: 'a', text: 'σ' },
      { label: 'b', text: 'Π' },
      { label: 'c', text: 'X' },
      { label: 'd', text: 'Ω' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l11-1m-9',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'A tuple is also known as',
    options: [
      { label: 'a', text: 'table' },
      { label: 'b', text: 'row' },
      { label: 'c', text: 'attribute' },
      { label: 'd', text: 'field' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l11-1m-10',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Who developed ER model?',
    options: [
      { label: 'a', text: 'Chen' },
      { label: 'b', text: 'EF Codd' },
      { label: 'c', text: 'Chend' },
      { label: 'd', text: 'Chand' },
    ],
    correctIndex: 0,
  },
  // Lesson 11 - 2 Marks
  {
    id: 'cs12-en-l11-2m-1',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Mention few examples of a database.',
    answerPoints: [
      '1. Foxpro',
      '2. dBase',
      '3. IBM DB2',
      '4. Microsoft Access',
      '5. MySQL',
      '6. Oracle',
    ],
  },
  {
    id: 'cs12-en-l11-2m-2',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'List some examples of RDBMS.',
    answerPoints: [
      '1. SQL Server',
      '2. Oracle',
      '3. MySQL',
      '4. MariaDB',
      '5. SQLite',
      '6. Microsoft Access',
      '7. PostgreSQL',
    ],
  },
  {
    id: 'cs12-en-l11-2m-3',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is data consistency?',
    answerPoints: [
      'Data Consistency means that data values are the same at all instances of a database.',
      'On live data, it is being continuously updated and added, maintaining the consistency of data can become a challenge. But DBMS handles it by itself.',
    ],
  },
  {
    id: 'cs12-en-l11-2m-4',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is the difference between Hierarchical and Network data model?',
    answerTables: [
      {
        headers: ['Hierarchical Data Model', 'Network Data Model'],
        rows: [
          ['Data is represented as a simple tree like structure form.', 'It is similar to Hierarchical model, except that a child node may have more than one parent node.'],
          ['This model represents a one-to-many relationship i.e., parent-child relationship. One child can have only one parent.', 'It represents the data in many-to-many relationships. This model is easier and faster to access the data.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-2m-5',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is normalization?',
    answerPoints: [
      'Normalization reduces data redundancy and improves data integrity.',
      'It is the process of organizing data into related tables to minimize duplication and ensure consistent dependencies.',
    ],
  },
  // Lesson 11 - 3 Marks
  {
    id: 'cs12-en-l11-3m-1',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is the difference between Select and Project command?',
    answerTables: [
      {
        headers: ['SELECT (Symbol : σ)', 'PROJECT (Symbol : Π)'],
        rows: [
          ['The SELECT operation is used for selecting a subset with tuples according to a given condition.', 'The projection eliminates all attributes of the input relation but those mentioned in the projection list.'],
          ['Select filters out all tuples that do not satisfy C.', 'The projection method defines a relation that contains a vertical subset of Relation.'],
          ['General form: σc(R)', 'General form: Π attribute_list(R)'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-3m-2',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is the role of DBA?',
    answerPoints: [
      'Database Administrator or DBA is the one who manages the complete database management system.',
      'DBA takes care of the security of the DBMS, managing the license keys, managing user accounts and access etc.',
    ],
  },
  {
    id: 'cs12-en-l11-3m-3',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain Cartesian Product with a suitable example.',
    answerPoints: [
      'Cross product (×) is a way of combining two relations. The resulting relation contains, both relations being combined.',
      'A × B means A times B, where the relation A and B have different attributes. This type of operation is helpful to merge columns from two relations.',
    ],
    answerTables: [
      {
        caption: 'Table A',
        headers: ['Studno', 'Name'],
        rows: [['1', 'Kannan'], ['2', 'Gowri']],
      },
      {
        caption: 'Table B',
        headers: ['Course'],
        rows: [['CS'], ['CA']],
      },
      {
        caption: 'Table A × Table B',
        headers: ['Studno', 'Name', 'Course'],
        rows: [
          ['1', 'Kannan', 'CS'],
          ['1', 'Kannan', 'CA'],
          ['2', 'Gowri', 'CS'],
          ['2', 'Gowri', 'CA'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-3m-4',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain Object Model with example.',
    answerPoints: [
      'Object model stores the data in the form of objects, attributes and methods, classes and Inheritance.',
      'This model handles more complex applications, such as Geographic information System (GIS), scientific experiments, engineering design and manufacturing.',
      'It is used in file Management System. It represents real world objects, attributes and behaviors. It provides a clear modular structure and is easy to maintain and modify the existing code.',
      'Example: Shape class with get_area() and get_perimeter() inherited by Circle, Rectangle, Triangle.',
    ],
  },
  {
    id: 'cs12-en-l11-3m-5',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a note on different types of DBMS users.',
    answerPoints: [
      '1. Database Administrators (DBA): Manages the complete database management system, security, license keys, user accounts and access.',
      '2. Application Programmers or Software Developers: This user group is involved in developing and designing the parts of DBMS.',
      '3. End User: End users are the one who store, retrieve, update and delete data.',
      '4. Database designers: They are responsible for identifying the data to be stored in the database for choosing appropriate structures to represent and store the data.',
    ],
  },
  // Lesson 11 - 5 Marks
  {
    id: 'cs12-en-l11-5m-1',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain the different types of data model.',
    answerDiagram: 'cs12_l11_data_models',
    answerSections: [
      {
        heading: '1. Hierarchical Model',
        points: [
          'Developed by IBM as Information Management System (IMS).',
          'Data is represented as a simple tree like structure form. This model represents a one-to-many relationship i.e., parent-child relationship. One child can have only one parent but one parent can have many children.',
        ],
      },
      {
        heading: '2. Relational Model',
        points: [
          'First proposed by E.F. Codd in 1970. It is the most widespread data model used for database applications around the world.',
          'The basic structure of data in relational model is tables (relations). All the information’s related to a particular type is stored in rows of that table. A relation key is an attribute which uniquely identifies a particular tuple (row).',
        ],
      },
      {
        heading: '3. Network Model',
        points: [
          'Network database model is an extended form of hierarchical data model. In a Network model, a child may have many parent nodes.',
          'It represents the data in many-to-many relationships. This model is easier and faster to access the data.',
        ],
      },
      {
        heading: '4. Entity Relationship Model (ER Model)',
        points: [
          'Developed by Chen in 1976. Relationships are created by dividing object into entity and its characteristics into attributes.',
          'ER model representation: Rectangle represents the entities, Ellipse represents the attributes, and Diamond represents the relationship.',
        ],
      },
      {
        heading: '5. Object Model',
        points: [
          'Object model stores the data in the form of objects, attributes and methods, classes and Inheritance.',
          'Used in complex applications such as GIS, scientific experiments, engineering design (e.g., Shape -> Circle, Rectangle, Triangle).',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-5m-2',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain the different types of relationship mapping.',
    answerDiagram: 'cs12_l11_relationships',
    answerSections: [
      {
        heading: '1. One-to-One Relationship (1:1)',
        points: [
          'In One-to-One Relationship, one entity is related with only one other entity. One row in a table is linked with only one row in another table and vice versa.',
          'Example: A student can have only one exam number.',
        ],
      },
      {
        heading: '2. One-to-Many Relationship (1:N)',
        points: [
          'In One-to-Many relationship, one entity is related to many other entities. One row in a table A is linked to many rows in a table B, but one row in a table B is linked to only one row in table A.',
          'Example: One Department has many Staff members.',
        ],
      },
      {
        heading: '3. Many-to-One Relationship (N:1)',
        points: [
          'In Many-to-One Relationship, many entities can be related with only one in the other entity.',
          'Example: A number of staff members working in one Department. Multiple rows in staff members table is related with only one row in Department table.',
        ],
      },
      {
        heading: '4. Many-to-Many Relationship (M:N)',
        points: [
          'A many-to-many relationship occurs when multiple records in a table are associated with multiple records in another table.',
          'Example: Customers and Product (Customers can purchase various products and Products can be purchased by many customers).',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-5m-3',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Differentiate DBMS and RDBMS.',
    answerTables: [
      {
        headers: ['Basis of Comparison', 'DBMS', 'RDBMS'],
        rows: [
          ['Expansion', 'Database Management System', 'Relational DataBase Management System'],
          ['Data storage', 'Navigational model i.e., data by linked records', 'Relational model (in tables), i.e., data in tables as row and column'],
          ['Data redundancy', 'Exhibit', 'Not Present'],
          ['Normalization', 'Not performed', 'RDBMS uses normalization to reduce redundancy'],
          ['Data access', 'Consumes more time', 'Faster, compared to DBMS'],
          ['Keys and indexes', 'Does not use', 'Used to establish relationship. Keys are used in RDBMS.'],
          ['Transaction management', 'Inefficient, Error prone and insecure', 'Efficient and secure'],
          ['Distributed Databases', 'Not supported', 'Supported by RDBMS'],
          ['Example', 'Dbase, FoxPro', 'SQL server, Oracle, mysql, MariaDB, SQLite'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l11-5m-4',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Explain the different operators in Relational algebra with suitable examples.',
    answerSections: [
      {
        heading: 'STUDENT Table (Sample Relation)',
        table: {
          headers: ['Studno', 'Name', 'Course', 'Year'],
          rows: [
            ['cs1', 'Kannan', 'Big Data', 'II'],
            ['cs2', 'Gowri Shankar', 'R language', 'I'],
            ['cs3', 'Lenin', 'Big Data', 'I'],
            ['cs4', 'Padmaja', 'Python Programming', 'I'],
          ],
        },
      },
      {
        heading: '1. SELECT (Symbol : σ)',
        text: 'General form: σc(R). Selects a subset of tuples satisfying condition c. Example: σ course = "Big Data" (STUDENT):',
        table: {
          headers: ['Studno', 'Name', 'Course', 'Year'],
          rows: [
            ['cs1', 'Kannan', 'Big Data', 'II'],
            ['cs3', 'Lenin', 'Big Data', 'I'],
          ],
        },
      },
      {
        heading: '2. PROJECT (Symbol : Π)',
        text: 'Eliminates all attributes except those in the projection list. Example: Π course (STUDENT):',
        table: {
          headers: ['Course'],
          rows: [['Big Data'], ['R language'], ['Python Programming']],
        },
      },
      {
        heading: '3. UNION (Symbol : ∪)',
        text: 'Includes all tuples in Table A or in Table B, eliminating duplicates (A ∪ B):',
        table: {
          headers: ['Studno', 'Name'],
          rows: [
            ['cs1', 'Kannan'],
            ['cs2', 'Gowri Shankar'],
            ['cs3', 'Lenin'],
            ['cs4', 'Padmaja'],
          ],
        },
      },
      {
        heading: '4. SET DIFFERENCE (Symbol : –)',
        text: 'Result contains tuples in A but not in B (A – B).',
      },
      {
        heading: '5. INTERSECTION (Symbol : ∩)',
        text: 'Result contains all tuples common to both A and B (A ∩ B).',
      },
      {
        heading: '6. CARTESIAN PRODUCT (Symbol : ×)',
        text: 'Combines columns from two relations A and B (A × B) by pairing every tuple of A with every tuple of B.',
      },
    ],
  },
  {
    id: 'cs12-en-l11-5m-5',
    lessonId: 11,
    partLabel: '11. Database Concepts',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Explain the characteristics of RDBMS.',
    answerTables: [
      {
        headers: ['Characteristics', 'Description'],
        rows: [
          ['1. Ability to manipulate data', 'RDBMS provides the facility to manipulate data (store, modify and delete) in a database.'],
          ['2. Reduced Redundancy', 'In the modern world hard drives are very cheap, but earlier when hard drives were too expensive, unnecessary repetition of data in database was a big problem. But RDBMS follows Normalisation which divides the data in such a way that repetition is minimum.'],
          ['3. Data Consistency', 'On live data, it is being continuously updated and added, maintaining the consistency of data can become a challenge. But RDBMS handles it by itself.'],
          ['4. Support Multiple user and Concurrent Access', 'RDBMS allows multiple users to work on it (update, insert, delete data) at the same time and still manages to maintain the data consistency.'],
          ['5. Query Language', 'RDBMS provides users with a simple query language, using which data can be easily fetched, inserted, deleted and updated in a database.'],
          ['6. Security', 'The RDBMS also takes care of the security of data, protecting the data from unauthorized access. In a typical RDBMS, we can create user accounts with different access permissions, using which we can easily secure our data by restricting user access.'],
          ['7. DBMS Supports Transactions', 'It allows us to better handle and manage data integrity in real world applications where multi-threading is extensively used.'],
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 12: Structured Query Language (SQL) (20 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l12-1m-1',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which commands provide definitions for creating table structure, deleting relations, and modifying relation schemas.',
    options: [
      { label: 'a', text: 'DDL' },
      { label: 'b', text: 'DML' },
      { label: 'c', text: 'DCL' },
      { label: 'd', text: 'DQL' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l12-1m-2',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which command lets to change the structure of the table?',
    options: [
      { label: 'a', text: 'SELECT' },
      { label: 'b', text: 'ORDER BY' },
      { label: 'c', text: 'MODIFY' },
      { label: 'd', text: 'ALTER' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l12-1m-3',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'The command to delete a table is',
    options: [
      { label: 'a', text: 'DROP' },
      { label: 'b', text: 'DELETE' },
      { label: 'c', text: 'DELETE ALL' },
      { label: 'd', text: 'ALTER TABLE' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l12-1m-4',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Queries can be generated using',
    options: [
      { label: 'a', text: 'SELECT' },
      { label: 'b', text: 'ORDER BY' },
      { label: 'c', text: 'MODIFY' },
      { label: 'd', text: 'ALTER' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l12-1m-5',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'The clause used to sort data in a database',
    options: [
      { label: 'a', text: 'SORT BY' },
      { label: 'b', text: 'ORDER BY' },
      { label: 'c', text: 'GROUP BY' },
      { label: 'd', text: 'SELECT' },
    ],
    correctIndex: 1,
  },
  // Lesson 12 - 2 Marks
  {
    id: 'cs12-en-l12-2m-1',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a query that selects all students whose age is less than 18 in order wise.',
    answerCode: 'SELECT * FROM student WHERE age < 18 ORDER BY name;',
  },
  {
    id: 'cs12-en-l12-2m-2',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Differentiate Unique and Primary Key constraint.',
    answerTables: [
      {
        headers: ['Unique Constraint', 'Primary Key Constraint'],
        rows: [
          ['This constraint ensures that no two rows have the same value in the specified columns.', 'This constraint declares a field as a Primary key which helps to uniquely identify a record.'],
          ['The UNIQUE constraint can be applied only to fields that have also been declared as NOT NULL.', 'It is similar to unique constraint except that only one field of a table can be set as primary key.'],
          ['Multiple columns in a table can have UNIQUE constraint.', 'The primary key does not allow NULL values and therefore a field declared as primary key must have the NOT NULL constraint.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l12-2m-3',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the difference between table constraint and column constraint?',
    answerTables: [
      {
        headers: ['Table Constraint', 'Column Constraint'],
        rows: [
          ['Table constraint apply to a group of one or more columns.', 'Column constraint apply only to individual column.'],
          ['Specified at the end of the CREATE TABLE command after all columns.', 'Specified immediately along with the column definition.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l12-2m-4',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Which component of SQL lets insert values in tables and which lets to create a table?',
    answerPoints: [
      'DML (Data Manipulation Language) — INSERT command lets insert values in tables.',
      'DDL (Data Definition Language) — CREATE command lets create a table.',
    ],
  },
  {
    id: 'cs12-en-l12-2m-5',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is the difference between SQL and MySQL?',
    answerTables: [
      {
        headers: ['SQL', 'MySQL'],
        rows: [
          ['SQL (Structured Query Language) is a language used for accessing and managing databases.', 'MySQL is a Relational Database Management System (RDBMS) software like SQL Server, Oracle, Informix, Postgres, etc.'],
          ['SQL is a query language standard.', 'MySQL facilitates data storage, management and retrieval using SQL queries.'],
        ],
      },
    ],
  },
  // Lesson 12 - 3 Marks
  {
    id: 'cs12-en-l12-3m-1',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is a constraint? Write short note on Primary key constraint.',
    answerPoints: [
      'Constraint is a condition applicable on a field or set of fields to ensure accuracy and reliability of the data in a table.',
      'Primary Key Constraint: This constraint declares a field as a Primary key which helps to uniquely identify a record.',
      'It is similar to unique constraint except that only one field of a table can be set as primary key. The primary key does not allow NULL values and therefore a field declared as primary key must have the NOT NULL constraint.',
    ],
    answerCode: `CREATE TABLE Student (
    Admno integer NOT NULL PRIMARY KEY,
    Name char(20) NOT NULL,
    Age integer
);`,
  },
  {
    id: 'cs12-en-l12-3m-2',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a SQL statement to modify the student table structure by adding a new field.',
    answerPoints: [
      'The ALTER command is used to alter the table structure like adding a column, renaming the existing column, change the data type of any column or size of the column or delete the column from the table.',
    ],
    answerCode: `Syntax:
ALTER TABLE <table-name> ADD <column-name> <data type> <size>;

Example:
ALTER TABLE student ADD address char(50);`,
  },
  {
    id: 'cs12-en-l12-3m-3',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write any three DDL commands.',
    answerPoints: [
      '1. CREATE: To create tables in the database (e.g., CREATE TABLE Student (...);).',
      '2. ALTER: Alters the structure of the database (e.g., ALTER TABLE Student ADD Address char(30);).',
      '3. DROP: Delete tables from database (e.g., DROP TABLE Student;).',
      '4. TRUNCATE: Remove all records from a table, also release the space occupied by those records.',
    ],
  },
  {
    id: 'cs12-en-l12-3m-4',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write the use of Savepoint command with an example.',
    answerPoints: [
      'The SAVEPOINT command is used to temporarily save a transaction so that you can rollback to that point whenever required.',
      'The different states of our table can be saved at anytime using different names and the rollback to that state can be done using the ROLLBACK command.',
      'Syntax: SAVEPOINT savepoint_name;',
    ],
    answerCode: `INSERT INTO Student VALUES (105, 'Mini', 'F', 18, 'Delhi');
SAVEPOINT A;
INSERT INTO Student VALUES (106, 'Jaya', 'F', 17, 'Madurai');
SAVEPOINT B;
ROLLBACK TO A;`,
  },
  {
    id: 'cs12-en-l12-3m-5',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a SQL statement using DISTINCT keyword.',
    answerPoints: [
      'The DISTINCT keyword is used along with the SELECT command to eliminate duplicate rows in the table. This helps to eliminate redundant data.',
    ],
    answerCode: 'SELECT DISTINCT Place FROM Student;',
    answerTables: [
      {
        caption: 'Result',
        headers: ['Place'],
        rows: [['Chennai'], ['Bangalore'], ['Delhi']],
      },
    ],
  },
  // Lesson 12 - 5 Marks
  {
    id: 'cs12-en-l12-5m-1',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write the different types of constraints and their functions.',
    answerSections: [
      {
        heading: '1. Unique Constraint',
        points: ['This constraint ensures that no two rows have the same value in the specified columns.'],
      },
      {
        heading: '2. Primary Key Constraint',
        points: ['This constraint declares a field as a Primary key which helps to uniquely identify a record. Only one field of a table can be set as primary key and it does not allow NULL values.'],
      },
      {
        heading: '3. DEFAULT Constraint',
        points: ['The DEFAULT constraint is used to assign a default value for the field. When no value is given for the specified field having DEFAULT constraint, automatically the default value will be assigned to the field.'],
      },
      {
        heading: '4. Check Constraint',
        points: ['This constraint helps to set a limit value placed for a field. When we define a check constraint on a single column, it allows only the restricted values on that field.'],
      },
      {
        heading: '5. Table Constraint',
        points: ['When the constraint is applied to a group of fields of the table, it is known as Table constraint. It is normally given at the end of the table definition.'],
      },
      {
        heading: 'Example',
        code: `CREATE TABLE Student (
    Admno integer NOT NULL PRIMARY KEY,
    Name char(20) NOT NULL,
    Gender char(1),
    Age integer DEFAULT 17 CHECK (Age <= 19),
    Place char(10),
    PRIMARY KEY (Admno)
);`,
      },
    ],
  },
  {
    id: 'cs12-en-l12-5m-2',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Consider the following employee table. Write SQL commands for the questions.(i) to (v).',
    questionTables: [
      {
        headers: ['EMP CODE', 'NAME', 'DESIG', 'PAY', 'ALLOWANCE'],
        rows: [
          ['S1001', 'Hariharan', 'Supervisor', '29000', '12000'],
          ['P1002', 'Shaji', 'Operator', '10000', '5500'],
          ['P1003', 'Prasad', 'Operator', '12000', '6500'],
          ['C1004', 'Manjima', 'Clerk', '8000', '4500'],
          ['M1005', 'Ratheesh', 'Mechanic', '20000', '7000'],
        ],
      },
    ],
    questionAfter: '(i) To display the details of all employees in descending order of pay.\n(ii) To display all employees whose allowance is between 5000 and 7000.\n(iii) To remove the employees who are mechanic.\n(iv) To add a new row.\n(v) To display the details of all employees who are operators.',
    answerCode: `(i) SELECT * FROM employee ORDER BY PAY DESC;

(ii) SELECT * FROM employee WHERE ALLOWANCE BETWEEN 5000 AND 7000;

(iii) DELETE FROM employee WHERE DESIG = 'Mechanic';

(iv) INSERT INTO employee VALUES ('M1006', 'Ramesh', 'Clerk', 9000, 4000);

(v) SELECT * FROM employee WHERE DESIG = 'Operator';`,
  },
  {
    id: 'cs12-en-l12-5m-3',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the components of SQL? Write the commands in each.',
    answerSections: [
      {
        heading: '1. DDL – Data Definition Language',
        points: ['Consists of SQL statements used to define the database structure or schema.'],
        code: 'Commands: CREATE, ALTER, DROP, TRUNCATE',
      },
      {
        heading: '2. DML – Data Manipulation Language',
        points: ['SQL statements used for adding, updating and deleting data in the database.'],
        code: 'Commands: INSERT, UPDATE, DELETE',
      },
      {
        heading: '3. DCL – Data Control Language',
        points: ['Controls the access to data stored in a database.'],
        code: 'Commands: GRANT, REVOKE',
      },
      {
        heading: '4. TCL – Transaction Control Language',
        points: ['Manages transactions in the database and saves changes made by DML statements.'],
        code: 'Commands: COMMIT, ROLLBACK, SAVEPOINT',
      },
      {
        heading: '5. DQL – Data Query Language',
        points: ['Consists of commands used to query or retrieve data from a database.'],
        code: 'Command: SELECT',
      },
    ],
  },
  {
    id: 'cs12-en-l12-5m-4',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Construct the following SQL statements in the student table-\n(i) SELECT statement using GROUP BY clause.\n(ii) SELECT statement using ORDER BY clause.',
    questionTables: [
      {
        caption: 'Student Table',
        headers: ['Admno', 'Name', 'Gender', 'Age', 'Place'],
        rows: [
          ['100', 'Ashish', 'M', '17', 'Chennai'],
          ['101', 'Adarsh', 'M', '18', 'Delhi'],
          ['102', 'Akshith', 'M', '17', 'Bangalore'],
          ['103', 'Ayush', 'M', '18', 'Delhi'],
          ['104', 'Abinandh', 'M', '18', 'Chennai'],
          ['105', 'Revathi', 'F', '19', 'Chennai'],
          ['106', 'Devika', 'F', '19', 'Bangalore'],
          ['107', 'Hema', 'F', '17', 'Chennai'],
        ],
      },
    ],
    answerSections: [
      {
        heading: '(i) SELECT statement using GROUP BY clause',
        text: 'The GROUP BY clause is used with the SELECT statement to group the students on rows or columns having identical values or divide the table in to groups:',
        code: 'SELECT Gender, count(*) FROM Student GROUP BY Gender;',
        table: {
          headers: ['Gender', 'count(*)'],
          rows: [['M', '5'], ['F', '3']],
        },
      },
      {
        heading: '(ii) SELECT statement using ORDER BY clause',
        text: 'The ORDER BY clause in SQL is used to sort the data in either ascending or descending based on one or more columns:',
        code: 'SELECT * FROM Student ORDER BY Name;',
      },
    ],
  },
  {
    id: 'cs12-en-l12-5m-5',
    lessonId: 12,
    partLabel: '12. Structured Query Language (SQL)',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a SQL statement to create a table for employee having any five fields and create a table constraint for the employee table.',
    answerCode: `CREATE TABLE EMPLOYEE (
    EMPCODE integer NOT NULL,
    EMPNAME char(25) NOT NULL,
    DESIG char(20),
    PAY integer,
    ALLOWANCE integer,
    PRIMARY KEY (EMPCODE)
);`,
    answerPoints: [
      'Here EMPCODE, EMPNAME, DESIG, PAY, and ALLOWANCE are the five fields of the EMPLOYEE table.',
      'PRIMARY KEY (EMPCODE) is specified at the end of the table definition as a table constraint.',
    ],
  },
];
