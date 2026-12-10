import { Question } from '../types/cs';

export const CS12_LESSONS_13_TO_16_EN: Question[] = [
  // =========================================================================
  // Lesson 13: Python and CSV Files (25 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l13-1m-1',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'A CSV file is also known as a ….',
    options: [
      { label: 'a', text: 'Flat File' },
      { label: 'b', text: '3D File' },
      { label: 'c', text: 'String File' },
      { label: 'd', text: 'Random File' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l13-1m-2',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'The expansion of CRLF is',
    options: [
      { label: 'a', text: 'Control Return and Line Feed' },
      { label: 'b', text: 'Carriage Return and Form Feed' },
      { label: 'c', text: 'Control Router and Line Feed' },
      { label: 'd', text: 'Carriage Return and Line Feed' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l13-1m-3',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following module is provided by Python to do several operations on the CSV files?',
    options: [
      { label: 'a', text: 'py' },
      { label: 'b', text: 'xls' },
      { label: 'c', text: 'csv' },
      { label: 'd', text: 'os' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l13-1m-4',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which of the following mode is used when dealing with non-text files like image or exe files?',
    options: [
      { label: 'a', text: 'Text mode' },
      { label: 'b', text: 'Binary mode' },
      { label: 'c', text: 'xls mode' },
      { label: 'd', text: 'csv mode' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l13-1m-5',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'The command used to skip a row in a CSV file is',
    options: [
      { label: 'a', text: 'next()' },
      { label: 'b', text: 'skip()' },
      { label: 'c', text: 'omit()' },
      { label: 'd', text: 'bounce()' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l13-1m-6',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following is a string used to terminate lines produced by writer() method of csv module?',
    options: [
      { label: 'a', text: 'Line Terminator' },
      { label: 'b', text: 'Enter key' },
      { label: 'c', text: 'Form feed' },
      { label: 'd', text: 'Data Terminator' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l13-1m-7',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'What is the output of the following program?',
    questionCode: `import csv
d=csv.reader(open('c:\\PYPRG\\ch13\\city.csv'))
next(d)
for row in d:
    print(row)

# if the file called "city.csv" contain the following details
# chennai,mylapore
# mumbai,andheri`,
    options: [
      { label: 'a', text: 'chennai,mylapore' },
      { label: 'b', text: 'mumbai,andheri' },
      { label: 'c', text: 'chennai\nmumbai' },
      { label: 'd', text: 'chennai,mylapore\nmumbai,andheri' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l13-1m-8',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following creates an object which maps data to a dictionary?',
    options: [
      { label: 'a', text: 'listreader()' },
      { label: 'b', text: 'reader()' },
      { label: 'c', text: 'tuplereader()' },
      { label: 'd', text: 'DictReader()' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l13-1m-9',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Making some changes in the data of the existing file or adding more data is called',
    options: [
      { label: 'a', text: 'Editing' },
      { label: 'b', text: 'Appending' },
      { label: 'c', text: 'Modification' },
      { label: 'd', text: 'Alteration' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l13-1m-10',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'What will be written inside the file test.csv using the following python program',
    questionCode: `import csv
D = [['Exam'],['Quarterly'],['Halfyearly']]
csv.register_dialect('M',lineterminator = '\\n')
with open('c:\\pyprg\\ch13\\line2.csv', 'w') as f:
    wr = csv.writer(f,dialect='M')
    wr.writerows(D)
f.close()`,
    options: [
      { label: 'a', text: 'Exam Quarterly Halfyearly' },
      { label: 'b', text: 'Exam Quarterly\nHalfyearly' },
      { label: 'c', text: 'E\nQ\nH' },
      { label: 'd', text: 'Exam,\nQuarterly,\nHalfyearly' },
    ],
    correctIndex: 3,
  },
  // Lesson 13 - 2 Marks
  {
    id: 'cs12-en-l13-2m-1',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is CSV File?',
    answerPoints: [
      'A CSV (Comma Separated Values) file is a human readable text file where each line has a number of fields, separated by commas or some other delimiter.',
      'A CSV file is also known as a Flat File. Files in the CSV format can be imported to and exported from programs that store data in tables, such as Microsoft Excel or OpenOffice Calc.',
    ],
  },
  {
    id: 'cs12-en-l13-2m-2',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Mention the two ways to read a CSV file using Python.',
    answerPoints: [
      '1. Use the csv module’s reader() function.',
      '2. Use the DictReader class.',
    ],
  },
  {
    id: 'cs12-en-l13-2m-3',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Mention the default modes of the File.',
    answerPoints: [
      '1. The default is reading in text mode.',
      '2. In this mode, while reading from the file the data would be in the format of strings.',
      'Default mode flags: \'r\' (read mode) and \'t\' (text mode).',
    ],
  },
  {
    id: 'cs12-en-l13-2m-4',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is use of next() function?',
    answerPoints: [
      'The next() function returns the next item from the iterator.',
      'While reading a CSV file, next(reader) is commonly used to skip the header row (first row) so that sorting or processing acts only on data rows.',
    ],
  },
  {
    id: 'cs12-en-l13-2m-5',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'How will you sort more than one column from a csv file? Give an example statement.',
    answerPoints: [
      'To sort by more than one column, we can use itemgetter with multiple indices from the operator module: operator.itemgetter(col_no_1, col_no_2).',
    ],
    answerCode: `import csv, operator
data = csv.reader(open('test.csv'))
sortedlist = sorted(data, key=operator.itemgetter(0, 1))`,
  },
  // Lesson 13 - 3 Marks
  {
    id: 'cs12-en-l13-3m-1',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a note on open() function of python. What is the difference between the two methods?',
    answerPoints: [
      'Python has a built-in function open() to open a file. This function returns a file object, also called a handle, as it is used to read or modify the file accordingly.',
      'Method 1 — Using open() and close(): When a file is opened using f = open("sample.txt"), it is not automatically closed if an exception occurs, so f.close() must be called explicitly.',
      'Method 2 — Using with open(): `with open("test.txt", "r") as f:` ensures that the file is automatically closed when the block inside `with` is exited, even if an exception occurs.',
    ],
  },
  {
    id: 'cs12-en-l13-3m-2',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a Python program to modify an existing file.',
    answerText: 'Suppose "student.csv" has columns RollNo, Name, City and we want to modify the 3rd row:',
    answerCode: `import csv
row = ['3', 'Meena', 'Bangalore']
with open('student.csv', 'r') as readFile:
    reader = csv.reader(readFile)
    lines = list(reader)
    lines[3] = row
with open('student.csv', 'w') as writeFile:
    writer = csv.writer(writeFile)
    writer.writerows(lines)
readFile.close()
writeFile.close()`,
  },
  {
    id: 'cs12-en-l13-3m-3',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write a Python program to read a CSV file with default delimiter comma (,).',
    answerCode: `import csv
with open('c:\\pyprg\\sample1.csv', 'r') as F:
    reader = csv.reader(F)
    for row in reader:
        print(row)
F.close()`,
  },
  {
    id: 'cs12-en-l13-3m-4',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is the difference between the write mode and append mode.',
    answerTables: [
      {
        headers: ['Write Mode (\'w\')', 'Append Mode (\'a\')'],
        rows: [
          ['Opens a file for writing.', 'Opens a file for appending at the end of the file without truncating it.'],
          ['Creates a new file if it does not exist or truncates (overwrites) the file if it exists.', 'Creates a new file if it does not exist, and preserves existing content if it exists.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l13-3m-5',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is the difference between reader() and DictReader() function?',
    answerTables: [
      {
        headers: ['csv.reader()', 'csv.DictReader()'],
        rows: [
          ['csv.reader works with list/tuple.', 'csv.DictReader works with dictionary.'],
          ['It takes additional argument fieldnames that are used as dictionary keys? No — reader() returns each row as a list of strings without keys.', 'It takes additional argument fieldnames that are used as dictionary keys, or uses first row as keys by default.'],
          ['Rows are accessed by numeric index (e.g., row[0], row[1]).', 'Rows are accessed by column header names (OrderedDict / dict).'],
        ],
      },
    ],
  },
  // Lesson 13 - 5 Marks
  {
    id: 'cs12-en-l13-5m-1',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Differentiate Excel file and CSV file.',
    answerTables: [
      {
        headers: ['Excel', 'CSV'],
        rows: [
          ['Excel is a binary file that holds information about all the worksheets in a file, including both content and formatting.', 'CSV format is a plain text format with a series of values separated by commas.'],
          ['XLS files can only be read by applications that have been especially written to read their format, and can only be written in the same way.', 'CSV can be opened with any text editor in Windows like notepad, MS Excel, OpenOffice, etc.'],
          ['Excel is a spreadsheet that saves files into its own proprietary format viz. xls or xlsx.', 'CSV is a format for saving tabular information into a delimited text file with extension .csv.'],
          ['Excel consumes more memory while importing data.', 'Importing CSV files can be much faster, and it also consumes less memory.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l13-5m-2',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Tabulate the different mode with its meaning.',
    answerTables: [
      {
        headers: ['Mode', 'Description'],
        rows: [
          ['\'r\'', 'Open a file for reading. (default)'],
          ['\'w\'', 'Open a file for writing. Creates a new file if it does not exist or truncates the file if it exists.'],
          ['\'x\'', 'Open a file for exclusive creation. If the file already exists, the operation fails.'],
          ['\'a\'', 'Open for appending at the end of the file without truncating it. Creates a new file if it does not exist.'],
          ['\'t\'', 'Open in text mode. (default)'],
          ['\'b\'', 'Open in binary mode.'],
          ['\'+\'', 'Open a file for updating (reading and writing).'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l13-5m-3',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the different methods to read a File in Python.',
    answerSections: [
      {
        heading: 'Two Ways to Read a CSV File in Python',
        points: [
          '1. Using csv module’s reader() function',
          '2. Using DictReader class',
        ],
      },
      {
        heading: '1. Using csv.reader()',
        points: ['The csv.reader() method reads each row of a CSV file and returns it as a list of strings.'],
        code: `import csv
with open('c:\\pyprg\\sample1.csv', 'r') as F:
    reader = csv.reader(F)
    for row in reader:
        print(row)
F.close()`,
      },
      {
        heading: '2. Using csv.DictReader()',
        points: ['DictReader creates an object which maps data to a dictionary. It uses the first row of the file as dictionary keys by default.'],
        code: `import csv
filename = 'c:\\pyprg\\sample8.csv'
input_file = csv.DictReader(open(filename))
for row in input_file:
    print(dict(row))`,
      },
    ],
  },
  {
    id: 'cs12-en-l13-5m-4',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a Python program to write a CSV File with custom quotes.',
    answerCode: `import csv
info = [['SNO', 'Person', 'DOB'],
        ['1', 'Madhu', '18/12/2001'],
        ['2', 'Sowmya', '19/2/1998'],
        ['3', 'Sangeetha', '20/3/1999'],
        ['4', 'Eshwar', '21/4/2000'],
        ['5', 'Anand', '22/5/2001']]
csv.register_dialect('myDialect', quoting=csv.QUOTE_ALL)
with open('c:\\pyprg\\ch13\\person.csv', 'w') as f:
    writer = csv.writer(f, dialect='myDialect')
    for row in info:
        writer.writerow(row)
print("writing completed")
f.close()`,
    answerText: 'When opened in a text editor, person.csv will contain all fields enclosed in double quotes ("1","Madhu","18/12/2001", etc.).',
  },
  {
    id: 'cs12-en-l13-5m-5',
    lessonId: 13,
    partLabel: '13. Python and CSV Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write the rules to be followed to format the data in a CSV file.',
    answerPoints: [
      '1. Each record (row of data) is to be located on a separate line, delimited by a line break by pressing enter key.',
      '2. The last record in the file may or may not have an ending line break.',
      '3. There may be an optional header line appearing as the first line of the file with the same format as normal record lines. The header will contain names corresponding to the fields in the file and should contain the same number of fields as the records in the rest of the file.',
      '4. Within the header and each record, there may be one or more fields, separated by commas. Spaces are considered part of a field and should not be ignored. The last field in the record must not be followed by a comma.',
      '5. Each field may or may not be enclosed in double quotes. If fields are not enclosed with double quotes, then double quotes may not appear inside the fields.',
      '6. Fields containing line breaks (CRLF), double quotes, and commas should be enclosed in double-quotes.',
      '7. If double-quotes are used to enclose fields, then a double-quote appearing inside a field must be preceded with another double quote.',
    ],
  },

  // =========================================================================
  // Lesson 14: Importing C++ Programs in Python (25 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l14-1m-1',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following is not a scripting language?',
    options: [
      { label: 'a', text: 'JavaScript' },
      { label: 'b', text: 'PHP' },
      { label: 'c', text: 'Perl' },
      { label: 'd', text: 'HTML' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l14-1m-2',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Importing C++ program in a Python program is called',
    options: [
      { label: 'a', text: 'wrapping' },
      { label: 'b', text: 'Downloading' },
      { label: 'c', text: 'Interconnecting' },
      { label: 'd', text: 'Parsing' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l14-1m-3',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'The expansion of API is',
    options: [
      { label: 'a', text: 'Application Programming Interpreter' },
      { label: 'b', text: 'Application Programming Interface' },
      { label: 'c', text: 'Application Performing Interface' },
      { label: 'd', text: 'Application Programming Interlink' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l14-1m-4',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'A framework for interfacing Python and C++ is',
    options: [
      { label: 'a', text: 'Ctypes' },
      { label: 'b', text: 'SWIG' },
      { label: 'c', text: 'Cython' },
      { label: 'd', text: 'Boost' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l14-1m-5',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which of the following is a software design technique to split your code into separate parts?',
    options: [
      { label: 'a', text: 'Object oriented Programming' },
      { label: 'b', text: 'Modular programming' },
      { label: 'c', text: 'Low Level Programming' },
      { label: 'd', text: 'Procedure oriented Programming' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l14-1m-6',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'The module which allows you to interface with the Windows operating system is',
    options: [
      { label: 'a', text: 'OS module' },
      { label: 'b', text: 'sys module' },
      { label: 'c', text: 'csv module' },
      { label: 'd', text: 'getopt module' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l14-1m-7',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'getopt() will return an empty array if there is no error in splitting strings to',
    options: [
      { label: 'a', text: 'argv variable' },
      { label: 'b', text: 'opt variable' },
      { label: 'c', text: 'args variable' },
      { label: 'd', text: 'ifile variable' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l14-1m-8',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Identify the function call statement in the following snippet.',
    questionCode: `if __name__ =='__main__':
    main(sys.argv[1:])`,
    options: [
      { label: 'a', text: 'main(sys.argv[1:])' },
      { label: 'b', text: '__name__' },
      { label: 'c', text: '__main__' },
      { label: 'd', text: 'argv' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l14-1m-9',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which of the following can be used for processing text, numbers, images, and scientific data?',
    options: [
      { label: 'a', text: 'HTML' },
      { label: 'b', text: 'C' },
      { label: 'c', text: 'C++' },
      { label: 'd', text: 'PYTHON' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l14-1m-10',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'What does __name__ contains ?',
    options: [
      { label: 'a', text: 'c++ filename' },
      { label: 'b', text: 'main() name' },
      { label: 'c', text: 'python filename' },
      { label: 'd', text: 'os module name' },
    ],
    correctIndex: 2,
  },
  // Lesson 14 - 2 Marks
  {
    id: 'cs12-en-l14-2m-1',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is the theoretical difference between Scripting language and other programming language?',
    answerPoints: [
      'A scripting language requires an interpreter while a programming language requires a compiler.',
      'A given program in a scripting language generally does not require compilation step and is rather interpreted directly at runtime.',
    ],
  },
  {
    id: 'cs12-en-l14-2m-2',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Differentiate compiler and interpreter.',
    answerTables: [
      {
        headers: ['Compiler', 'Interpreter'],
        rows: [
          ['Scans the entire program and translates it as a whole into machine code.', 'Translates program one statement at a time.'],
          ['It generates intermediate object code which further requires linking.', 'No intermediate object code is generated, hence are memory efficient.'],
          ['Debugging is comparatively hard.', 'Debugging is easy because it stops at the first error.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l14-2m-3',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the expansion of (i) SWIG  (ii) MinGW',
    answerPoints: [
      '(i) SWIG: Simplified Wrapper Interface Generator',
      '(ii) MinGW: Minimalist GNU for Windows',
    ],
  },
  {
    id: 'cs12-en-l14-2m-4',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is the use of modules?',
    answerPoints: [
      'We use modules to break down large programs into small manageable and organized files.',
      'Furthermore, modules provide reusability of code. We can define our most used functions in a module and import it, instead of copying their definitions into different programs.',
    ],
  },
  {
    id: 'cs12-en-l14-2m-5',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is the use of cd command. Give an example.',
    answerPoints: [
      'cd command refers to "Change Directory", used to change the current working directory to the folder where our Python/C++ files are located.',
      'Example: `cd c:\\pyprg` or `cd pyprg`',
    ],
  },
  // Lesson 14 - 3 Marks
  {
    id: 'cs12-en-l14-3m-1',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Differentiate PYTHON and C++',
    answerTables: [
      {
        headers: ['PYTHON', 'C++'],
        rows: [
          ['Python is typically an "interpreted" language.', 'C++ is typically a "compiled" language.'],
          ['Python is a dynamic-typed language.', 'C++ is compiled statically typed language.'],
          ['Data type is not required while declaring variable.', 'Data type is required while declaring variable.'],
          ['It can act both as scripting and general purpose language.', 'It is a general purpose language.'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l14-3m-2',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'What are the applications of scripting language?',
    answerPoints: [
      '1. To automate certain tasks in a program.',
      '2. Extracting information from a data set.',
      '3. Less code intensive as compared to traditional programming language.',
      '4. Can bring new functions to applications and glue complex systems together.',
    ],
  },
  {
    id: 'cs12-en-l14-3m-3',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is MinGW? What is its use?',
    answerPoints: [
      'MinGW refers to a set of runtime header files, used in compiling and linking the code of C, C++ and FORTRAN to be run on Windows Operating System.',
      'MinGW-W64 (version of MinGW) is the best compiler for C++ on Windows.',
      'MinGW allows to compile and execute C++ program dynamically through Python program using g++.',
    ],
  },
  {
    id: 'cs12-en-l14-3m-4',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Identify the module ,operator, definition name for the following\nwelcome.display()',
    answerPoints: [
      'welcome -> Module name',
      '. (dot) -> Dot operator (used to access members of the module)',
      'display() -> Definition name (function name)',
    ],
  },
  {
    id: 'cs12-en-l14-3m-5',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is sys.argv? What does it contain?',
    answerPoints: [
      'sys.argv is the list of command-line arguments passed to the Python program.',
      'argv contains all the items that come along via the command-line input; it is basically an array holding the command-line arguments of the program.',
      'sys.argv[0] is always the name of the program itself (Python script file), and sys.argv[1:] contains the remaining command-line arguments (e.g., C++ file path).',
    ],
  },
  // Lesson 14 - 5 Marks
  {
    id: 'cs12-en-l14-5m-1',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write any 5 features of Python.',
    answerPoints: [
      '1. Python uses Automatic Garbage Collection.',
      '2. Python is a dynamically typed language.',
      '3. Python runs through an interpreter.',
      '4. Python code tends to be 5 to 10 times shorter than that written in C++.',
      '5. In Python, there is no need to declare types explicitly.',
      '6. In Python, a function may accept an argument of any type, and return multiple values without any kind of declaration beforehand.',
    ],
  },
  {
    id: 'cs12-en-l14-5m-2',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain each word of the following command.\npython <filename.py> -<i> <C++ filename without cpp extension>',
    answerPoints: [
      'python -> keyword to execute the Python program from command-line.',
      '<filename.py> -> Name of the Python program to be executed.',
      '-i -> input mode option.',
      '<C++ filename without cpp extension> -> Name of C++ file to be compiled and executed (without .cpp extension).',
    ],
  },
  {
    id: 'cs12-en-l14-5m-3',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the purpose of sys, os, getopt module in Python. Explain',
    answerSections: [
      {
        heading: '1. Python’s sys module',
        points: [
          'This module provides access to some variables used by the interpreter and to functions that interact strongly with the interpreter.',
          'sys.argv is the list of command-line arguments passed to the Python program. To use sys.argv, you will first have to import sys.',
        ],
      },
      {
        heading: '2. Python’s OS module',
        points: [
          'The OS module in Python provides a way of using operating system dependent functionality.',
          'The functions that the OS module allows you to interface with the Windows operating system where Python is running on.',
          'os.system() executes the system command (string) in a subshell (e.g., running g++ to compile a C++ file and run the resulting .exe).',
        ],
      },
      {
        heading: '3. Python getopt module',
        points: [
          'The getopt module of Python helps you to parse (split) command-line options and arguments.',
          'This module provides getopt() method to enable command-line argument parsing.',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l14-5m-4',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write the syntax for getopt() and explain its arguments and return values',
    answerCode: `Syntax:
<opts>, <args> = getopt.getopt(argv, options, [long_options])`,
    answerSections: [
      {
        heading: 'Arguments',
        points: [
          '1. argv: This is the argument list of values to be parsed (split). In our program the complete command will be passed as a list (typically sys.argv[1:]).',
          '2. options: This is string of option letters that the Python program recognize as, for input or for output, with options (like ‘i’ or ‘o’) that followed by a colon (:). Here colon is used to denote the mode.',
          '3. long_options: This parameter is passed with a list of strings. Argument of Long options should be followed by an equal sign (=).',
        ],
      },
      {
        heading: 'Return Values',
        points: [
          'getopt() method returns value consisting of two elements. Each of these values are stored separately in two different list (arrays) opts and args.',
          'opts contains list of splitted strings like mode, path.',
          'args contains any string if at all not splitted because of wrong path or mode. args will be an empty array if there is no error in splitting strings by getopt().',
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l14-5m-5',
    lessonId: 14,
    partLabel: '14. Importing C++ Programs in Python',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write a Python program to execute the following c++ coding',
    questionCode: `#include <iostream>
using namespace std;
int main()
{
    cout<<"WELCOME";
    return(0);
}`,
    questionAfter: 'The above C++ program is saved in a file welcome.cpp',
    answerCode: `# Save this Python script as myprg.py and run:
# python myprg.py -i welcome

import sys, os, getopt

def main(argv):
    cpp_file = ''
    exe_file = ''
    opts, args = getopt.getopt(argv, "i:", ['ifile='])
    for o, a in opts:
        if o in ("-i", "--ifile"):
            cpp_file = a + '.cpp'
            exe_file = a + '.exe'
            run(cpp_file, exe_file)

def run(cpp_file, exe_file):
    print("Compiling " + cpp_file)
    os.system('g++ ' + cpp_file + ' -o ' + exe_file)
    print("Running " + exe_file)
    print("-------------------")
    os.system(exe_file)

if __name__ == '__main__':
    main(sys.argv[1:])`,
    answerText: 'Output:\nCompiling welcome.cpp\nRunning welcome.exe\n-------------------\nWELCOME',
  },

  // =========================================================================
  // Lesson 15: Data Manipulation Through SQL (25 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l15-1m-1',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following is an organized collection of data?',
    options: [
      { label: 'a', text: 'Database' },
      { label: 'b', text: 'DBMS' },
      { label: 'c', text: 'Information' },
      { label: 'd', text: 'Records' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l15-1m-2',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'SQLite falls under which database system?',
    options: [
      { label: 'a', text: 'Flat file database system' },
      { label: 'b', text: 'Relational Database system' },
      { label: 'c', text: 'Hierarchical database system' },
      { label: 'd', text: 'Object oriented Database system' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l15-1m-3',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following is a control structure used to traverse and fetch the records of the database?',
    options: [
      { label: 'a', text: 'Pointer' },
      { label: 'b', text: 'Key' },
      { label: 'c', text: 'Cursor' },
      { label: 'd', text: 'Insertion point' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l15-1m-4',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Any changes made in the values of the record should be saved by the command',
    options: [
      { label: 'a', text: 'Save' },
      { label: 'b', text: 'Save As' },
      { label: 'c', text: 'Commit' },
      { label: 'd', text: 'Oblige' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l15-1m-5',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which of the following executes the SQL command to perform some action?',
    options: [
      { label: 'a', text: 'execute()' },
      { label: 'b', text: 'key()' },
      { label: 'c', text: 'cursor()' },
      { label: 'd', text: 'run()' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l15-1m-6',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Which of the following function retrieves the average of a selected column of rows in a table?',
    options: [
      { label: 'a', text: 'Add()' },
      { label: 'b', text: 'SUM()' },
      { label: 'c', text: 'AVG()' },
      { label: 'd', text: 'AVERAGE()' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l15-1m-7',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'The function that returns the largest value of the selected column is',
    options: [
      { label: 'a', text: 'MAX()' },
      { label: 'b', text: 'LARGE()' },
      { label: 'c', text: 'HIGH()' },
      { label: 'd', text: 'MAXIMUM()' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l15-1m-8',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following is called the master table?',
    options: [
      { label: 'a', text: 'sqlite_master' },
      { label: 'b', text: 'sql_master' },
      { label: 'c', text: 'main_master' },
      { label: 'd', text: 'master_db' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l15-1m-9',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'The most commonly used statement in SQL is',
    options: [
      { label: 'a', text: 'cursor' },
      { label: 'b', text: 'select' },
      { label: 'c', text: 'execute' },
      { label: 'd', text: 'commit' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l15-1m-10',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Which of the following keyword avoid the duplicate?',
    options: [
      { label: 'a', text: 'Distinct' },
      { label: 'b', text: 'Remove' },
      { label: 'c', text: 'Where' },
      { label: 'd', text: 'GroupBy' },
    ],
    correctIndex: 0,
  },
  // Lesson 15 - 2 Marks
  {
    id: 'cs12-en-l15-2m-1',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Mention the users who uses the Database.',
    answerPoints: [
      'Users of database can be human users, other programs or applications.',
    ],
  },
  {
    id: 'cs12-en-l15-2m-2',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Which method is used to connect a database? Give an example.',
    answerPoints: [
      'The connect() method of sqlite3 module is used to create a connection object to the database.',
      'Passing the name of the database connects to it (or creates it if it does not exist).',
    ],
    answerCode: `import sqlite3
connection = sqlite3.connect("Academy.db")
cursor = connection.cursor()`,
  },
  {
    id: 'cs12-en-l15-2m-3',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the advantage of declaring a column as "INTEGER PRIMARY KEY"?',
    answerPoints: [
      'If a column of a table is declared to be an INTEGER PRIMARY KEY, then whenever a NULL will be used as an input for this column, the NULL will be automatically converted into an integer which will one larger than the highest value so far used in that column.',
      'If the table is empty, the value 1 will be used.',
    ],
  },
  {
    id: 'cs12-en-l15-2m-4',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write the command to populate record in a table. Give an example.',
    answerPoints: [
      'To populate (add record) the table "INSERT" command is passed to SQLite.',
      'The execute() method executes the SQL command to perform some action.',
    ],
    answerCode: `sql_command = """INSERT INTO Student (Rollno, Sname, Grade, gender, Average, birth_date)
VALUES (NULL, "Akshay", "B", "M", "87.8", "2001-12-12");"""
cursor.execute(sql_command)`,
  },
  {
    id: 'cs12-en-l15-2m-5',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Which method is used to fetch all rows from the database table?',
    answerPoints: [
      'The fetchall() method is used to fetch all rows from the database table.',
    ],
    answerCode: 'result = cursor.fetchall()',
  },
  // Lesson 15 - 3 Marks
  {
    id: 'cs12-en-l15-3m-1',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is SQLite? What is it advantage?',
    answerPoints: [
      'SQLite is a simple relational database system, which saves its data in regular data files or even in the internal memory of the computer.',
      'It is designed to be embedded in applications, instead of using a separate database server program such as MySQL or Oracle.',
      'Advantages: SQLite is fast, rigorously tested, and flexible, making it easier to work with. Python has a native library for SQLite.',
    ],
  },
  {
    id: 'cs12-en-l15-3m-2',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Mention the difference between fetchone() and fetchmany()',
    answerTables: [
      {
        headers: ['fetchone()', 'fetchmany()'],
        rows: [
          ['The fetchone() method returns the next row of a query result set or None in case there is no row left.', 'The fetchmany() method returns the next number of rows (n) of the result set.'],
          ['Returns a single tuple/record at a time.', 'Takes an integer argument n and returns a list of n tuples/records.'],
          ['Example: res = cursor.fetchone()', 'Example: res = cursor.fetchmany(3)'],
        ],
      },
    ],
  },
  {
    id: 'cs12-en-l15-3m-3',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the use of Where Clause. Give a python statement Using the where clause.',
    answerPoints: [
      'The WHERE clause is used to extract only those records that fulfill a specified condition.',
    ],
    answerCode: `import sqlite3
connection = sqlite3.connect("Academy.db")
cursor = connection.cursor()
cursor.execute("SELECT DISTINCT (Grade) FROM student WHERE gender='M'")
result = cursor.fetchall()
print(*result, sep="\\n")`,
  },
  {
    id: 'cs12-en-l15-3m-4',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Read the following details. Based on that write a python script to display department wise records.',
    questionCode: `Database name  :- organization.db
Table name     :- Employee
Columns in the table :- Eno, EmpName, Esal, Dept`,
    answerCode: `import sqlite3
connection = sqlite3.connect("organization.db")
c = connection.cursor()
c.execute("SELECT * FROM Employee GROUP BY Dept")
result = c.fetchall()
for r in result:
    print(r)`,
  },
  {
    id: 'cs12-en-l15-3m-5',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'Read the following details. Based on that write a python script to display records in descending order of Eno.',
    questionCode: `Database name  :- organization.db
Table name     :- Employee
Columns in the table :- Eno, EmpName, Esal, Dept`,
    answerCode: `import sqlite3
connection = sqlite3.connect("organization.db")
cursor = connection.cursor()
cursor.execute("SELECT * FROM Employee ORDER BY Eno DESC")
result = cursor.fetchall()
for r in result:
    print(r)`,
  },
  // Lesson 15 - 5 Marks
  {
    id: 'cs12-en-l15-5m-1',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write in brief about SQLite and the steps used to use it.',
    answerSections: [
      {
        heading: 'SQLite',
        points: [
          'SQLite is a simple relational database system, which saves its data in regular data files or even in the internal memory of the computer.',
          'It is designed to be embedded in applications, instead of using a separate database server program such as MySQL or Oracle.',
          'SQLite is fast, rigorously tested, and flexible, making it easier to work. Python has a native library for SQLite.',
        ],
      },
      {
        heading: 'Steps to use SQLite in Python',
        points: [
          'Step 1: import sqlite3',
          'Step 2: Create a connection using connect() method and pass the name of the database File.',
          'Step 3: Set the cursor object: cursor = connection.cursor(). Cursor is a control structure used to traverse and fetch the records of the database. It has a major role in working with Python because all commands will be executed using cursor object only.',
        ],
        code: `import sqlite3
connection = sqlite3.connect("Academy.db")
cursor = connection.cursor()`,
      },
    ],
  },
  {
    id: 'cs12-en-l15-5m-2',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the Python script to display all the records of the following table using fetchmany()',
    questionTables: [
      {
        headers: ['Icode', 'Item_Name', 'Rate'],
        rows: [
          ['1003', 'Scanner', '10500'],
          ['1004', 'Speaker', '3000'],
          ['1005', 'Printer', '8000'],
          ['1008', 'Monitor', '15000'],
          ['1010', 'Mouse', '700'],
        ],
      },
    ],
    answerCode: `import sqlite3
connection = sqlite3.connect("inventory.db")
cursor = connection.cursor()
cursor.execute("SELECT * FROM item")
print("Displaying first 5 records using fetchmany:")
result = cursor.fetchmany(5)
print(*result, sep="\\n")`,
    answerText: 'Output:\n(1003, \'Scanner\', 10500)\n(1004, \'Speaker\', 3000)\n(1005, \'Printer\', 8000)\n(1008, \'Monitor\', 15000)\n(1010, \'Mouse\', 700)',
  },
  {
    id: 'cs12-en-l15-5m-3',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is the use of HAVING clause. Give an example python script',
    answerPoints: [
      'Having clause is used to filter data based on the group functions. This is similar to WHERE condition but can be used only with group functions.',
      'Group functions cannot be used in WHERE Clause but can be used in HAVING clause.',
    ],
    answerCode: `import sqlite3
connection = sqlite3.connect("Academy.db")
cursor = connection.cursor()
cursor.execute("SELECT GENDER, COUNT(GENDER) FROM Student GROUP BY GENDER HAVING COUNT(GENDER) > 3")
result = cursor.fetchall()
co = [i[0] for i in cursor.description]
print(co)
print(result)`,
    answerText: 'Output:\n[\'gender\', \'COUNT(GENDER)\']\n[(\'M\', 5)]',
  },
  {
    id: 'cs12-en-l15-5m-4',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a Python script to create a table called ITEM with following specification. Add one record to the table.',
    questionTables: [
      {
        headers: ['Specification', 'Value'],
        rows: [
          ['Name of the database', 'ABC'],
          ['Name of the table', 'Item'],
          ['Column name and specification', 'Icode :- integer and act as primary key\nItem Name :- Character with length 25\nRate :- Integer'],
          ['Record to be added', '1008, Monitor, 15000'],
        ],
      },
    ],
    answerCode: `import sqlite3
connection = sqlite3.connect("ABC.db")
cursor = connection.cursor()

sql_cmd = """
CREATE TABLE Item (
    Icode INTEGER PRIMARY KEY,
    Item_Name VARCHAR(25),
    Rate INTEGER
);"""
cursor.execute(sql_cmd)

sql_insert = """
INSERT INTO Item (Icode, Item_Name, Rate)
VALUES (1008, "Monitor", 15000);"""
cursor.execute(sql_insert)

connection.commit()
connection.close()
print("Table created and record inserted successfully")`,
  },
  {
    id: 'cs12-en-l15-5m-5',
    lessonId: 15,
    partLabel: '15. Data Manipulation Through SQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'Consider the following table Supplier and item. Write a python script for (i) and (ii)',
    questionTables: [
      {
        caption: 'SUPPLIER',
        headers: ['Suppno', 'Name', 'City', 'Icode', 'SuppQty'],
        rows: [
          ['S001', 'Prasad', 'Delhi', '1008', '100'],
          ['S002', 'Anu', 'Bangalore', '1010', '200'],
          ['S003', 'Shahid', 'Bangalore', '1008', '175'],
          ['S004', 'Akila', 'Hydrabad', '1005', '195'],
          ['S005', 'Girish', 'Hydrabad', '1003', '25'],
          ['S006', 'Shylaja', 'Chennai', '1008', '180'],
          ['S007', 'Lavanya', 'Mumbai', '1005', '325'],
        ],
      },
    ],
    questionAfter: 'i) Display Name, City and Itemname of suppliers who do not reside in Delhi.\nii) Increment the SuppQty of Akila by 40',
    answerCode: `import sqlite3
connection = sqlite3.connect("ABC.db")
cursor = connection.cursor()

# (i) Display Name, City and Itemname of suppliers who do not reside in Delhi
cursor.execute("""
SELECT Supplier.Name, Supplier.City, Item.Item_Name
FROM Supplier, Item
WHERE Supplier.Icode = Item.Icode AND Supplier.City <> 'Delhi'
""")
s = [i[0] for i in cursor.description]
print(s)
for i in cursor.fetchall():
    print(i)

# (ii) Increment the SuppQty of Akila by 40
cursor.execute("UPDATE Supplier SET SuppQty = SuppQty + 40 WHERE Name = 'Akila'")
connection.commit()
print("Updated records:", cursor.rowcount)
connection.close()`,
  },

  // =========================================================================
  // Lesson 16: Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart (20 Questions)
  // =========================================================================
  {
    id: 'cs12-en-l16-1m-1',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which is a python package used for 2D graphics?',
    options: [
      { label: 'a', text: 'matplotlib.pyplot' },
      { label: 'b', text: 'matplotlib.pip' },
      { label: 'c', text: 'matplotlib.numpy' },
      { label: 'd', text: 'matplotlib.plt' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l16-1m-2',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Identify the package manager for Python packages, or modules.',
    options: [
      { label: 'a', text: 'Matplotlib' },
      { label: 'b', text: 'PIP' },
      { label: 'c', text: 'plt.show()' },
      { label: 'd', text: 'python package' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l16-1m-3',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which of the following feature is used to represent data and information graphically?',
    options: [
      { label: 'a', text: 'Data List' },
      { label: 'b', text: 'Data Tuple' },
      { label: 'c', text: 'Classes and Objects' },
      { label: 'd', text: 'Data Visualization' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l16-1m-4',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: '______ is a collection of resources assembled to create a single unified visual display.',
    options: [
      { label: 'a', text: 'Interface' },
      { label: 'b', text: 'Dashboard' },
      { label: 'c', text: 'Objects' },
      { label: 'd', text: 'Graphics' },
    ],
    correctIndex: 1,
  },
  {
    id: 'cs12-en-l16-1m-5',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which of the following module should be imported to visualize data and information in Python?',
    options: [
      { label: 'a', text: 'csv' },
      { label: 'b', text: 'getopt' },
      { label: 'c', text: 'mysql' },
      { label: 'd', text: 'matplotlib' },
    ],
    correctIndex: 3,
  },
  {
    id: 'cs12-en-l16-1m-6',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: '______ is a type of plot which displays the data as a collection of points along a straight line segment.',
    options: [
      { label: 'a', text: 'Line Chart' },
      { label: 'b', text: 'Pie chart' },
      { label: 'c', text: 'Bar Chart' },
      { label: 'd', text: 'All the above' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l16-1m-7',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Read the code and identify the correct output from the following:',
    questionCode: `import matplotlib.pyplot as plt
plt.plot(3,2)
plt.show()`,
    questionDiagram: 'cs12_l16_matplotlib_opts',
    options: [
      { label: 'a', text: 'Figure (a)' },
      { label: 'b', text: 'Figure (b)' },
      { label: 'c', text: 'Figure (c)' },
      { label: 'd', text: 'Figure (d)' },
    ],
    correctIndex: 2,
  },
  {
    id: 'cs12-en-l16-1m-8',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Identify the right type of chart using the following hints.\nHint 1: This chart is often used to visualize a trend in data over intervals of time.\nHint 2: The line in this type of chart is often drawn chronologically.',
    options: [
      { label: 'a', text: 'Line chart' },
      { label: 'b', text: 'Bar chart' },
      { label: 'c', text: 'Pie chart' },
      { label: 'd', text: 'Scatter plot' },
    ],
    correctIndex: 0,
  },
  {
    id: 'cs12-en-l16-1m-9',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Read the statements given below. Identify the right option from the following for pie chart.\nStatement A: To make a pie chart with Matplotlib, we can use the plt.pie() function.\nStatement B: The autopct parameter allows us to display the percentage value using the Python string formatting.',
    options: [
      { label: 'a', text: 'Statement A is correct' },
      { label: 'b', text: 'Statement B is correct' },
      { label: 'c', text: 'Both the statements are correct' },
      { label: 'd', text: 'Both the statements are wrong' },
    ],
    correctIndex: 2,
  },
  // Lesson 16 - 2 Marks
  {
    id: 'cs12-en-l16-2m-1',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Define: Data Visualization.',
    answerPoints: [
      'Data Visualization is the graphical representation of information and data.',
      'The objective of Data Visualization is to communicate information visually to users using statistical graphics like plots, charts, and graphs.',
    ],
  },
  {
    id: 'cs12-en-l16-2m-2',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'List the general types of data visualization.',
    answerPoints: [
      '1. Charts',
      '2. Tables',
      '3. Graphs',
      '4. Maps',
      '5. Infographics',
      '6. Dashboards',
    ],
  },
  {
    id: 'cs12-en-l16-2m-3',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'List the types of Visualizations in Matplotlib.',
    answerPoints: [
      '1. Line plot',
      '2. Scatter plot',
      '3. Histogram',
      '4. Box plot',
      '5. Bar chart',
      '6. Pie chart',
    ],
  },
  {
    id: 'cs12-en-l16-2m-4',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'How will you install Matplotlib?',
    answerPoints: [
      'Matplotlib can be installed using pip package manager from the command prompt:',
    ],
    answerCode: 'python -m pip install -U matplotlib',
  },
  {
    id: 'cs12-en-l16-2m-5',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Write the difference between the following functions:\nplt.plot([1,2,3,4]), plt.plot([1,2,3,4], [1,4,9,16])',
    answerTables: [
      {
        headers: ['plt.plot([1,2,3,4])', 'plt.plot([1,2,3,4], [1,4,9,16])'],
        rows: [
          ['Takes a single list as y-values [1, 2, 3, 4].', 'Takes two lists: first list [1, 2, 3, 4] as x-values and second list [1, 4, 9, 16] as y-values.'],
          ['Matplotlib automatically generates x-values [0, 1, 2, 3] starting from 0.', 'Plots exact pairs (1,1), (2,4), (3,9), (4,16).'],
        ],
      },
    ],
  },
  // Lesson 16 - 3 Marks
  {
    id: 'cs12-en-l16-3m-1',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Draw the output for the following data visualization plot.',
    questionCode: `import matplotlib.pyplot as plt
plt.bar([1,3,5,7,9],[5,2,7,8,2], label="Example one")
plt.bar([2,4,6,8,10],[8,6,2,5,6], label="Example two", color='g')
plt.legend()
plt.xlabel('bar number')
plt.ylabel('bar height')
plt.title('Epic Graph\\nAnother Line! Whoa')
plt.show()`,
    answerDiagram: 'cs12_l16_bar_chart',
    answerPoints: [
      'The output is a Bar Chart titled "Epic Graph / Another Line! Whoa" with x-axis "bar number", y-axis "bar height", and two bar series ("Example one" and "Example two").',
    ],
  },
  {
    id: 'cs12-en-l16-3m-2',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write any three uses of data visualization.',
    answerPoints: [
      '1. Data Visualization help users to analyze and interpret the data easily.',
      '2. It makes complex data understandable and usable.',
      '3. Various Charts in Data Visualization helps to show relationship in the data for one or more variables.',
    ],
  },
  {
    id: 'cs12-en-l16-3m-3',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the coding for the following:',
    questionDiagram: 'cs12_l16_pie_chart',
    answerCode: `import matplotlib.pyplot as plt
sizes = [29.2, 8.3, 8.3, 54.2]
labels = ['Sleeping', 'Playing', 'Working', 'Eating']
plt.pie(sizes, labels=labels, autopct="%.1f%%")
plt.title("Interesting Graph\\nCheck it out")
plt.show()`,
  },
  // Lesson 16 - 5 Marks
  {
    id: 'cs12-en-l16-5m-1',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain in detail the types of pyplots using Matplotlib.',
    answerSections: [
      {
        heading: '1. Line Chart',
        points: [
          'A Line Chart or Line Graph is a type of chart which displays information as a series of data points called ‘markers’ connected by straight line segments.',
          'A Line Chart is often used to visualize a trend in data over intervals of time – a time series – thus the line is often drawn chronologically.',
        ],
        code: `import matplotlib.pyplot as plt
years = [2014, 2015, 2016, 2017, 2018]
total_populations = [8939007, 8954518, 8960387, 8956741, 8943721]
plt.plot(years, total_populations)
plt.title("Year vs Population in India")
plt.xlabel("Year")
plt.ylabel("Total Population")
plt.show()`,
        diagram: 'cs12_l16_line_chart',
      },
      {
        heading: '2. Bar Chart',
        points: [
          'A BarPlot (or BarChart) is one of the most common type of plot. It shows the relationship between a numerical variable and a categorical variable.',
          'Bar chart represents categorical data with rectangular bars. Each bar has a height corresponds to the value it represents. The bars can be plotted vertically or horizontally. We use plt.bar() function.',
        ],
        code: `import matplotlib.pyplot as plt
labels = ["TAMIL", "ENGLISH", "MATHS", "PHYSICS", "CHEMISTRY", "CS"]
usage = [79.8, 67.3, 77.8, 68.4, 70.2, 88.5]
y_positions = range(len(labels))
plt.bar(y_positions, usage)
plt.xticks(y_positions, labels)
plt.ylabel("RANGE")
plt.title("MARKS")
plt.show()`,
        diagram: 'cs12_l16_bar_chart',
      },
      {
        heading: '3. Pie Chart',
        points: [
          'Pie Chart is probably one of the most common type of chart. It is a circular graphic which is divided into slices to illustrate numerical proportion.',
          'The point of a pie chart is to show the relationship of parts out of a whole. To make a Pie Chart with Matplotlib, we can use the plt.pie() function.',
        ],
        code: `import matplotlib.pyplot as plt
sizes = [89, 80, 90, 100, 75]
labels = ["Tamil", "English", "Maths", "Science", "Social"]
plt.pie(sizes, labels=labels, autopct="%.2f")
plt.axes().set_aspect("equal")
plt.show()`,
        diagram: 'cs12_l16_pie_chart',
      },
    ],
  },
  {
    id: 'cs12-en-l16-5m-2',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain the various buttons in a matplotlib window.',
    answerDiagram: 'cs12_l16_toolbar',
    answerPoints: [
      '1. Home Button: The Home Button will help once you have begun navigating your chart. If you ever want to return back to the original view, you can click on this.',
      '2. Forward/Back buttons: These buttons can be used like the Forward and Back buttons in your browser. You can click these to move back to the previous point you were at, or forward again.',
      '3. Pan Axis: This cross-looking button allows you to click it, and then click and drag your graph around.',
      '4. Zoom: The Zoom button lets you click on it, then click and drag a square that you would like to zoom into specifically. Zooming in will require a left click and drag. You can alternatively zoom out with a right click and drag.',
      '5. Configure Subplots: This button allows you to configure various spacing options with your figure and plot.',
      '6. Save Figure: This button will allow you to save your figure in various forms.',
    ],
  },
  {
    id: 'cs12-en-l16-5m-3',
    lessonId: 16,
    partLabel: '16. Data Visualization Using Pyplot: Line Chart, Pie Chart and Bar Chart',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain the purpose of the following functions:\na. plt.xlabel\nb. plt.ylabel\nc. plt.title\nd. plt.legend()\ne. plt.show()',
    answerPoints: [
      'a. plt.xlabel(): Specifies the label for X-axis.',
      'b. plt.ylabel(): Specifies the label for Y-axis.',
      'c. plt.title(): Specifies the title to the graph.',
      'd. plt.legend(): Invokes the default legend with the plot, identifying different series or lines in the chart.',
      'e. plt.show(): Displays the plot window on the screen.',
    ],
  },
];
