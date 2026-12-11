import { Question } from '../types/cs';

export const CA12_LESSONS_7_TO_12_EN: Question[] = [
  // =========================================================================
  // Lesson 7: Loops in PHP (1M: 10, 2M: 5, 3M: 3, 5M: 3 = 21 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l7-1m-1',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following is NOT a type of loop statement in PHP?',
    options: [
      { label: 'a', text: 'for' },
      { label: 'b', text: 'if ... else' },
      { label: 'c', text: 'while' },
      { label: 'd', text: 'do … while' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l7-1m-2',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'What type of loop is “for loop” in PHP?',
    options: [
      { label: 'a', text: 'Entry-Check Loop' },
      { label: 'b', text: 'Exit-Check Loop' },
      { label: 'c', text: 'Counter Loop' },
      { label: 'd', text: 'Iteration Loop' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l7-1m-3',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'What is the syntax for for loop in PHP?',
    options: [
      { label: 'a', text: 'for(initialization; condition; increment) { // code}' },
      { label: 'b', text: 'foreach(initialization; condition; decrement) { // code}' },
      { label: 'c', text: 'while(condition)' },
      { label: 'd', text: 'do{...}while(condition)' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l7-1m-4',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'What are the three parts of the for-loop syntax in PHP?',
    options: [
      { label: 'a', text: 'initialization, condition, increment' },
      { label: 'b', text: 'initialization, code block, condition' },
      { label: 'c', text: 'code block, condition, increment' },
      { label: 'd', text: 'condition, initialization, code block' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l7-1m-5',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'When is the ‘initialization’ part of a for loop executed?',
    options: [
      { label: 'a', text: 'Before each iteration' },
      { label: 'b', text: 'After each iteration' },
      { label: 'c', text: 'Only once at the beginning of the loop' },
      { label: 'd', text: 'Only once at the end of the loop' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l7-1m-6',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'What is the purpose of the ‘increment’ part of a for loop?',
    options: [
      { label: 'a', text: 'To initialize variables' },
      { label: 'b', text: 'To update variables' },
      { label: 'c', text: 'To check the condition' },
      { label: 'd', text: 'To execute the code block' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l7-1m-7',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'What type of loop is “while loop” in PHP?',
    options: [
      { label: 'a', text: 'Entry-Check Loop' },
      { label: 'b', text: 'Exit-Check Loop' },
      { label: 'c', text: 'Counter Loop' },
      { label: 'd', text: 'Iteration Loop' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l7-1m-8',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'What type of loop is “do...while loop” in PHP?',
    options: [
      { label: 'a', text: 'Entry-Check Loop' },
      { label: 'b', text: 'Exit-Check Loop' },
      { label: 'c', text: 'Counter Loop' },
      { label: 'd', text: 'Iteration Loop' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l7-1m-9',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which looping structure should be used to iterate over elements of an array in PHP?',
    options: [
      { label: 'a', text: 'for loop' },
      { label: 'b', text: 'while loop' },
      { label: 'c', text: 'do...while loop' },
      { label: 'd', text: 'foreach loop' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l7-1m-10',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'What is the output of the following code?',
    questionCode: `$array = array(1, 2, 3, 4, 5);
foreach ($array as $value)
{
  echo $value;
}`,
    options: [
      { label: 'a', text: '1 2 3 4 5' },
      { label: 'b', text: '5 4 3 2 1' },
      { label: 'c', text: '1 1 1 1 1' },
      { label: 'd', text: 'None of the above' },
    ],
    correctIndex: 0,
  },
  // Lesson 7 - Part II (2 Marks)
  {
    id: 'ca12-en-l7-2m-1',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is the purpose of a loop in PHP?',
    answerText:
      'In PHP, a loop executes a set of instructions (a block of code) repeatedly for a certain number of times or until a certain condition is met.',
  },
  {
    id: 'ca12-en-l7-2m-2',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write the syntax for an ‘for’ loop in PHP.',
    answerCode: `for (initialization; condition; increment/decrement)
{
  //code to be executed;
}`,
  },
  {
    id: 'ca12-en-l7-2m-3',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write the syntax for ‘while’ loop in PHP.',
    answerCode: `while (condition)
{
  //code to be executed;
}`,
  },
  {
    id: 'ca12-en-l7-2m-4',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'How is the ‘condition’ in a while loop evaluated?',
    answerText:
      'The condition is evaluated at the beginning of each iteration of the loop. If it is true, the code block is executed. If it is false, the loop is terminated.',
  },
  {
    id: 'ca12-en-l7-2m-5',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is the output of the following code snippet?',
    questionCode: `$i = 1;
while ($i <= 5)
{
  echo $i . "<br>";
  $i++;
}`,
    answerText: 'Output:',
    answerCode: `1
2
3
4
5`,
  },
  // Lesson 7 - Part III (3 Marks)
  {
    id: 'ca12-en-l7-3m-1',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question:
      'Describe the three parts of a for loop in PHP (initialization, condition and increment) and explain their purpose.',
    answerSections: [
      {
        heading: 'Initialization Part:',
        text: 'The initialization part is executed only once at the beginning of the loop. It is used to initialize variables.',
      },
      {
        heading: 'The condition:',
        text: 'The condition is evaluated before each iteration of the loop. If it is true, the code block is executed. If it is false, the loop is terminated.',
      },
      {
        heading: 'The increment/decrement part:',
        text: 'The increment/decrement part is executed after each iteration of the loop. It is used to update variables.',
      },
    ],
  },
  {
    id: 'ca12-en-l7-3m-2',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a PHP code to print 1 to 10 numbers in ascending order using for loop.',
    answerCode: `<?php
for ($i = 1; $i <= 10; $i++)
{
  echo $i . "<br>";
}
?>`,
  },
  {
    id: 'ca12-en-l7-3m-3',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain the difference between while loop and do … while loop in PHP.',
    answerTables: [
      {
        headers: ['While loop', 'Do..while loop'],
        rows: [
          [
            'The while loop first evaluates the condition before executing the code block.',
            'The do...while loop first executes the code block and then evaluates the condition.',
          ],
          [
            'The while loop may not execute the code block at all if the condition is false from the beginning.',
            'The do...while loop, on the other hand, guarantees that the code block will be executed at least once, even if the condition is false.',
          ],
        ],
      },
    ],
  },
  // Lesson 7 - Part IV (5 Marks)
  {
    id: 'ca12-en-l7-5m-1',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain ‘for’ loop with example.',
    answerText:
      '‘for loop’ is called as the entry-check loop. The for loop is used to execute a block of code a specific number of times.',
    answerSections: [
      {
        heading: 'Syntax:',
        code: `for (initialization; condition; increment/decrement)
{
  //code to be executed;
}`,
        points: [
          'The initialization part is executed only once at the beginning of the loop. It is used to initialize variables.',
          'The condition is evaluated before each iteration of the loop. If it is true, the code block is executed. If it is false, the loop is terminated.',
          'The increment/decrement part is executed after each iteration of the loop. It is used to update variables.',
        ],
      },
      {
        heading: 'Example:',
        code: `// To print the numbers from 1 to 5 in ascending order.
for ($i = 1; $i <= 5; $i++)
{
  echo $i . "<br>";
}`,
      },
      {
        heading: 'Output:',
        code: `1
2
3
4
5`,
      },
    ],
  },
  {
    id: 'ca12-en-l7-5m-2',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question:
      'Write a PHP code to print 10 to 20 numbers in ascending order using while loop and do… while loop.',
    answerSections: [
      {
        heading: 'Using while loop:',
        code: `$i = 10;
while ($i <= 20)
{
  echo $i . "<br>";
  $i++;
}`,
      },
      {
        heading: 'Using do … while loop:',
        code: `$i = 10;
do
{
  echo $i . "<br>";
  $i++;
} while ($i <= 20);`,
      },
    ],
  },
  {
    id: 'ca12-en-l7-5m-3',
    lessonId: 7,
    partLabel: '7. Loops in PHP',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain ‘foreach’ loop with examples.',
    answerText: 'The foreach loop is used to iterate over elements of an array.',
    answerSections: [
      {
        heading: 'Syntax:',
        code: `foreach ($array as $value)
{
  //code to be executed;
}`,
      },
      {
        heading: 'Example:',
        text: 'To print the elements of an array:',
        code: `$array = array(1, 2, 3, 4, 5);
foreach ($array as $value)
{
  echo $value . "<br>";
}`,
      },
      {
        heading: 'Output:',
        code: `1
2
3
4
5`,
      },
    ],
  },

  // =========================================================================
  // Lesson 8: Forms and Files (1M: 10, 2M: 5, 3M: 3, 5M: 2 = 20 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l8-1m-1',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'What are HTML forms used for?',
    options: [
      { label: 'a', text: 'To collect input from users' },
      { label: 'b', text: 'To create server-side programming language' },
      { label: 'c', text: 'To create a database' },
      { label: 'd', text: 'To send emails' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l8-1m-2',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which of the following is NOT a form control available in HTML forms?',
    options: [
      { label: 'a', text: 'Text inputs' },
      { label: 'b', text: 'Buttons' },
      { label: 'c', text: 'Checkboxes' },
      { label: 'd', text: 'Cropping Tool' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l8-1m-3',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which tag is used to create an HTML form?',
    options: [
      { label: 'a', text: 'form' },
      { label: 'b', text: 'input' },
      { label: 'c', text: 'textarea' },
      { label: 'd', text: 'select' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l8-1m-4',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'What form control allows the user to select multiple values?',
    options: [
      { label: 'a', text: 'text inputs' },
      { label: 'b', text: 'buttons' },
      { label: 'c', text: 'checkboxes' },
      { label: 'd', text: 'radio buttons' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l8-1m-5',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'What form control allows the user to select only one value at a time?',
    options: [
      { label: 'a', text: 'text inputs' },
      { label: 'b', text: 'buttons' },
      { label: 'c', text: 'checkboxes' },
      { label: 'd', text: 'radio buttons' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l8-1m-6',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'What is the purpose of validation in PHP?',
    options: [
      { label: 'a', text: 'To check the input data submitted by the user from the client machine' },
      { label: 'b', text: 'To display data to users' },
      { label: 'c', text: 'To store data on the server' },
      { label: 'd', text: 'To send data to the client' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l8-1m-7',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'How many types of validation are available in PHP?',
    options: [
      { label: 'a', text: 'One' },
      { label: 'b', text: 'Two' },
      { label: 'c', text: 'Three' },
      { label: 'd', text: 'Four' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l8-1m-8',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which PHP function can be used to open a file?',
    options: [
      { label: 'a', text: 'fopen()' },
      { label: 'b', text: 'fread()' },
      { label: 'c', text: 'fclose()' },
      { label: 'd', text: 'fwrite()' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l8-1m-9',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'What PHP function can be used to read a file?',
    options: [
      { label: 'a', text: 'fopen()' },
      { label: 'b', text: 'fread()' },
      { label: 'c', text: 'fclose()' },
      { label: 'd', text: 'fwrite()' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l8-1m-10',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'What PHP function can be used to close a file?',
    options: [
      { label: 'a', text: 'fopen()' },
      { label: 'b', text: 'fread()' },
      { label: 'c', text: 'fclose()' },
      { label: 'd', text: 'fwrite()' },
    ],
    correctIndex: 2,
  },
  // Lesson 8 - Part II (2 Marks)
  {
    id: 'ca12-en-l8-2m-1',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is the main objective of PHP and HTML form controls?',
    answerText: 'Main objective of PHP and HTML form controls are to collect data from users.',
  },
  {
    id: 'ca12-en-l8-2m-2',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'What are the basic HTML form controls available?',
    answerPoints: [
      'Text inputs',
      'Buttons',
      'Checkbox',
      'Radio box',
      'File Select',
      'Form Tag',
    ],
  },
  {
    id: 'ca12-en-l8-2m-3',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'How are data collected via HTML form controls sent to the server?',
    answerText:
      'All the input values are synchronized and sent to the server via POST method or GET method.',
  },
  {
    id: 'ca12-en-l8-2m-4',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is Validation in PHP?',
    answerText:
      'Validation is a process of checking the input data submitted by the user from client machine.',
  },
  {
    id: 'ca12-en-l8-2m-5',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What are the two types of validation available in PHP?',
    answerPoints: ['Client-Side Validation', 'Server-Side Validation'],
  },
  // Lesson 8 - Part III (3 Marks)
  {
    id: 'ca12-en-l8-3m-1',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain the difference between checkbox and radio button in HTML forms.',
    answerPoints: [
      'Checkbox selects more than one value from the HTML form.',
      'Radio box is similar to checkbox but one value can be chosen at a time.',
    ],
  },
  {
    id: 'ca12-en-l8-3m-2',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question:
      'Explain the difference between the POST method and GET method of sending data to the server in PHP.',
    answerSections: [
      {
        heading: 'Post Method:',
        text: "The input data sent to the server with POST method is stored in the request body of the client's HTTP request.",
      },
      {
        heading: 'Get Method:',
        text: 'The input data sent to the server with GET method via URL address. It is known as query string.',
      },
    ],
  },
  {
    id: 'ca12-en-l8-3m-3',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the different file handling tasks that can be performed using PHP?',
    answerPoints: [
      'PHP Open a File',
      'PHP Read a File',
      'PHP Close a File',
      'PHP Write a File',
      'PHP Appending a File',
      'PHP Uploading a File',
    ],
  },
  // Lesson 8 - Part IV (5 Marks)
  {
    id: 'ca12-en-l8-5m-1',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Discuss in detail about HTML form controls.',
    answerPoints: [
      'Text inputs contain textbox and text area controls.',
      'Buttons may contain Submit button, Reset button and Cancel Button.',
      'Checkbox selects more than one value from the HTML form.',
      'Radio box is similar to checkbox but one value can be chosen at a time.',
      'File select is the best feature to select one file from the local machine to server machine at a time.',
      'Form tag is used to mention a method (POST or GET) and control the entire form controls in the HTML document.',
    ],
  },
  {
    id: 'ca12-en-l8-5m-2',
    lessonId: 8,
    partLabel: '8. Forms and Files',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain in detail of File handling functions in PHP.',
    answerText:
      'File handling is an important activity of all web application development process. Files are processed for different tasks as follows:',
    answerSections: [
      {
        heading: 'PHP Open a File:',
        text: 'fopen() helps to open a file in the server. It contains two parameters: one for the file and the other specifies in which mode the file should be opened (Read/Write).',
        code: `// Syntax:
$file_Object = fopen("FileName", "Read/WriteMode") or die("Error Message!");

// Example:
<?php
$myfile = fopen("Student.txt", "r") or die("Unable to open file!");
?>`,
      },
      {
        heading: 'PHP Read a File:',
        text: 'The fread() function reads from an open file. The file object comes from fopen function.',
        code: `// Syntax:
fread($file_Object, filesize("FileName"));

// Example:
<?php
fread($myfile, filesize("Student.txt"));
?>`,
      },
      {
        heading: 'PHP Close a File:',
        text: 'The fclose() function is used to close an opened file. The file object comes from fopen function.',
        code: `// Syntax:
fclose($file_Object);

// Example:
<?php
$myfile = fopen("student.txt", "r");
// some code to be executed....
fclose($myfile);
?>`,
      },
      {
        heading: 'PHP Write a File:',
        text: 'The fwrite() function is used to write to a file.',
        code: `// Syntax:
fwrite($myfile, $txt);

// Example:
<?php
$myfile = fopen("student.txt", "w");
$txt = "Writing files";
fwrite($myfile, $txt);
?>`,
      },
    ],
  },

  // =========================================================================
  // Lesson 9: Connecting PHP and MySQL (1M: 8, 2M: 6, 3M: 3, 5M: 3 = 20 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l9-1m-1',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which is the correct function to execute the SQL queries in PHP?',
    options: [
      { label: 'a', text: 'mysqli_query("Connection Object","SQL Query")' },
      { label: 'b', text: 'query("Connection Object","SQL Query")' },
      { label: 'c', text: 'mysql_query("Connection Object","SQL Query")' },
      { label: 'd', text: 'mysql_query("SQL Query")' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l9-1m-2',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which is the correct function Closing Connection in PHP?',
    options: [
      { label: 'a', text: 'mysqli_close("Connection Object");' },
      { label: 'b', text: 'close("Connection Object");' },
      { label: 'c', text: 'mysql_close("Connection Object");' },
      { label: 'd', text: 'mysqli_close("Database Object");' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l9-1m-3',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Which is the correct function to establish Connection in PHP?',
    options: [
      { label: 'a', text: 'mysqli_connect("Server Name ","User Name","Password","DB Name");' },
      { label: 'b', text: 'connect("Server Name ","User Name","Password","DB Name");' },
      { label: 'c', text: 'mysql_connect("Server Name ","User Name","Password","DB Name");' },
      { label: 'd', text: 'mysqli_connect ("Database Object");' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l9-1m-4',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which is the not a correct MySQL Function in PHP?',
    options: [
      { label: 'a', text: 'Mysqli_connect() Function' },
      { label: 'b', text: 'Mysqli_close() Function' },
      { label: 'c', text: 'mysqli_select_data() Function' },
      { label: 'd', text: 'mysqli_affected_rows() Function' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l9-1m-5',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'How many parameters are required for MYSQLi connect function in PHP?',
    options: [
      { label: 'a', text: '2' },
      { label: 'b', text: '3' },
      { label: 'c', text: '4' },
      { label: 'd', text: '5' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l9-1m-6',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'How many parameters are required for MYSQLi query function in PHP?',
    options: [
      { label: 'a', text: '2' },
      { label: 'b', text: '3' },
      { label: 'c', text: '4' },
      { label: 'd', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l9-1m-7',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'How many parameters are required for MYSQLi Close function in PHP?',
    options: [
      { label: 'a', text: '1' },
      { label: 'b', text: '2' },
      { label: 'c', text: '3' },
      { label: 'd', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l9-1m-8',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which version of PHP supports MySQLi functions?',
    options: [
      { label: 'a', text: 'Version 2.0' },
      { label: 'b', text: 'Version 3.0' },
      { label: 'c', text: 'Version 4.0' },
      { label: 'd', text: 'Version 5.0' },
    ],
    correctIndex: 3,
  },
  // Lesson 9 - Part II (2 Marks)
  {
    id: 'ca12-en-l9-2m-1',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What are the MySQLi function available PHP?',
    answerPoints: [
      'Mysqli_connect() Function',
      'Mysqli_close() Function',
      'Mysqli_query() Function',
    ],
  },
  {
    id: 'ca12-en-l9-2m-2',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is MySQLi function?',
    answerText:
      'MySQLi is extension in PHP scripting language which gives access to the MYSQL database.',
  },
  {
    id: 'ca12-en-l9-2m-3',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the types MySQLi function available PHP?',
    answerPoints: [
      'Database Connections',
      'Managing Database Connections',
      'Performing Queries',
      'Closing Connection',
    ],
  },
  {
    id: 'ca12-en-l9-2m-4',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Difference between Connection and Close function?',
    answerTables: [
      {
        headers: ['mysqli_connect()', 'mysqli_close()'],
        rows: [
          [
            'Connect to Database Server machine via PHP scripting language using Mysqli_connect() Function.',
            'It is used to close an existing opened database connection between PHP scripting and MySQL Database Server.',
          ],
          [
            'This function requires four parameters.',
            'This function requires only one parameter.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l9-2m-5',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'Give few examples of MySQLi Queries.',
    answerCode: `$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);

$sql_stmt = "SELECT * FROM my_contacts";
$result = mysqli_query($connection, $sql_stmt);`,
  },
  {
    id: 'ca12-en-l9-2m-6',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'What is connection string?',
    answerText: 'A connection string is a sequence of variable that will address the specific database.',
  },
  // Lesson 9 - Part III (3 Marks)
  {
    id: 'ca12-en-l9-3m-1',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write the Syntax for MySQLi Queries.',
    answerCode: 'mysqli_query("Connection Object", "SQL query")',
  },
  {
    id: 'ca12-en-l9-3m-2',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write is the purpose of MySQLi function available.',
    answerSections: [
      {
        heading: 'mysqli_connect() function:',
        text: 'Connect to Database Server machine via PHP scripting language using Mysqli_connect() Function.',
      },
      {
        heading: 'mysqli_query() function:',
        text: '“mysqli_query” is a function, that helps to execute the SQL query statements in PHP scripting language.',
      },
      {
        heading: 'mysqli_close() function:',
        text: 'mysqli_close() Function is used to close an existing opened database connection between PHP scripting and MySQL Database Server.',
      },
    ],
  },
  {
    id: 'ca12-en-l9-3m-3',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write MySQL Connection Syntax with example.',
    answerSections: [
      {
        heading: 'Syntax:',
        code: 'Mysqli_connect("Server Name", "User Name", "Pass Word", "DB Name");',
      },
      {
        heading: 'Example:',
        code: `<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
?>`,
      },
    ],
  },
  // Lesson 9 - Part IV (5 Marks)
  {
    id: 'ca12-en-l9-5m-1',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Discuss in detail about MySQL functions with example.',
    answerText:
      'The MySQLi extension contains the following important functions which are related to MySQL database connectivity and management:',
    answerPoints: [
      'Mysqli_connect() Function',
      'Mysqli_query() Function',
      'Mysqli_close() Function',
    ],
    answerSections: [
      {
        heading: 'mysqli_connect() function:',
        text: 'Connect to Database Server machine via PHP scripting language using Mysqli_connect() Function.',
        code: `// Syntax:
Mysqli_connect("Server Name", "User Name", "Pass Word", "DB Name");

// Example:
<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
?>`,
      },
      {
        heading: 'mysqli_query() function:',
        text: '“mysqli_query” is a function, that helps to execute the SQL query statements in PHP scripting language.',
        code: `// Syntax:
mysqli_query("Connection Object", "SQL query")

// Example:
$con = mysqli_connect("localhost", "my_user", "my_password", "Student_DB");
$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);`,
      },
      {
        heading: 'mysqli_close() function:',
        text: 'mysqli_close() Function is used to close an existing opened database connection between PHP scripting and MySQL Database Server.',
        code: `// Syntax:
mysqli_close("Connection Object");

// Example:
<?php
$con = mysqli_connect("localhost", "$user", "$password", "SCHOOL_DB");
mysqli_close($con);
?>`,
      },
    ],
  },
  {
    id: 'ca12-en-l9-5m-2',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain in details types of MySQL connection method in PHP.',
    answerText:
      'Connect to Database Server machine via PHP scripting language using Mysqli_connect() function.',
    answerSections: [
      {
        heading: 'Syntax:',
        code: 'Mysqli_connect("Server Name", "User Name", "Pass Word", "DB Name");',
      },
      {
        heading: 'Example:',
        code: `<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
?>`,
        points: [
          'The sequence of variables $servername, $username, $password, $DB_Name specified to create Mysql database services is called connection string.',
          'The mysqli_connect function uses these variables to connect Database server to PHP.',
          'If connection gets fail, output will be printed with MySQL error code. Otherwise connection is success.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l9-5m-3',
    lessonId: 9,
    partLabel: '9. Connecting PHP and MySQL',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain MySQLi Queries with examples.',
    answerPoints: [
      'The main goal of MySQL and PHP connectivity is to retrieve and manipulate the data from MySQL database server.',
      'The SQL query statements help in PHP MySQL extension to achieve the objective of MySQL and PHP connection.',
      '“mysqli_query” is a function, that helps to execute the SQL query statements in PHP scripting language.',
    ],
    answerSections: [
      {
        heading: 'Syntax:',
        code: 'mysqli_query("Connection Object", "SQL Query")',
      },
      {
        heading: 'Example:',
        code: `$con = mysqli_connect("localhost", "my_user", "my_password", "Student_DB");
$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);`,
      },
    ],
  },

  // =========================================================================
  // Lesson 10: Introduction to Computer Networks (1M: 7, 2M: 4, 3M: 3, 5M: 2 = 16 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l10-1m-1',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'A set of computers connecting together is called as _____',
    options: [
      { label: 'a', text: 'Network' },
      { label: 'b', text: 'Server' },
      { label: 'c', text: 'Hub' },
      { label: 'd', text: 'Node' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l10-1m-2',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Many discussions in an online forum leads to personal attacks and is called',
    options: [
      { label: 'a', text: 'Hackers' },
      { label: 'b', text: 'Virus' },
      { label: 'c', text: 'Online war' },
      { label: 'd', text: 'Flame war' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l10-1m-3',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Wi-Fi is short name for',
    options: [
      { label: 'a', text: 'Wireless Fidelity' },
      { label: 'b', text: 'Wired fidelity' },
      { label: 'c', text: 'Wired fiber optic' },
      { label: 'd', text: 'Wireless fiber optic' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l10-1m-4',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Which among them was challenging to the business people on computer networking',
    options: [
      { label: 'a', text: 'Hacking' },
      { label: 'b', text: 'Viruses' },
      { label: 'c', text: 'Both a & b' },
      { label: 'd', text: 'none of these' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l10-1m-5',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'Which one of the following is not the social media',
    options: [
      { label: 'a', text: 'Gmail' },
      { label: 'b', text: 'Facebook' },
      { label: 'c', text: 'twitter' },
      { label: 'd', text: 'LinkedIn' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l10-1m-6',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'In mobile network, land areas for network coverage was distributed as',
    options: [
      { label: 'a', text: 'Firmware' },
      { label: 'b', text: 'cells' },
      { label: 'c', text: 'Range' },
      { label: 'd', text: 'Service' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l10-1m-7',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'Which one of the following are harmful to computer?',
    options: [
      { label: 'a', text: 'Bloggers' },
      { label: 'b', text: 'Browser' },
      { label: 'c', text: 'Hackers' },
      { label: 'd', text: 'twitter' },
    ],
    correctIndex: 2,
  },
  // Lesson 10 - Part II (2 Marks)
  {
    id: 'ca12-en-l10-2m-1',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'What is a Computer Network.',
    answerText:
      'A set of computers connected together for the purpose of sharing resources is called as computer networks.',
  },
  {
    id: 'ca12-en-l10-2m-2',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write a short note on Internet.',
    answerPoints: [
      'At present, Internet is the most common resource shared everywhere.',
      'Internet is simply defined as the connection of individual networks.',
    ],
  },
  {
    id: 'ca12-en-l10-2m-3',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the common uses of computer network?',
    answerPoints: ['Communication', 'Resource sharing', 'Information sharing'],
  },
  {
    id: 'ca12-en-l10-2m-4',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'What is node in Computer network?',
    answerText:
      'A Computer which is connected to a network is called as node. The data originates and terminates at these particular nodes is called as a source and destination.',
  },
  // Lesson 10 - Part III (3 Marks)
  {
    id: 'ca12-en-l10-3m-1',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a note on Resource sharing.',
    answerPoints: [
      'It allows all kind of programs, equipments and data to be accessed by anyone via network irrespective of the physical location of the resource.',
      'Simply resource sharing is a sharing of devices like printers, scanner, PDA, fax machine, and modems.',
    ],
  },
  {
    id: 'ca12-en-l10-3m-2',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'List out some benefits of social networks.',
    answerSections: [
      {
        heading: 'Group information sharing over long distances:',
        points: [
          'Although friends and family members can keep in contact via mobile phone calls or by text messages, social nets provide a much richer environment for staying connected.',
          'We can also share photo albums, videos and convey daily wishes through the social network.',
          'Group discussions and Group chats go on in various groups through which people are kept in touch with each other.',
        ],
      },
      {
        heading: 'Broadcast announcements:',
        points: [
          'Quick, easy way to spread information of emergencies and natural calamities. Venues and local shops can advertise upcoming events on social networks.',
          'Business people can market their products through these networks.',
        ],
      },
      {
        heading: 'Fostering diversity of thought:',
        points: [
          'Some critics of social networks say that online communities attract people by similar interests and backgrounds.',
          'Indeed, when the people with different opinions do get together on online, many discussions in an online forum leads to personal attacks and is called “flame wars.”',
          'The arguments go online, healthy debate takes place and some of them become viral also.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l10-3m-3',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'Write a note on Mobile networks.',
    answerPoints: [
      'Mobile network is the network connecting devices without cable (wireless).',
      'Mobile computers, such as laptop, tablet, and hand-held computers, were fastest growing segments.',
      'At land areas network was distributed as cells, each will be served by single-location transceiver, but generally three cell sites or a base transceiver station.',
      'This base station provides the cell with network coverage and other features that can be utilized for transmission of voice, data and other content as well.',
      'Joining together all radio coverage is called as wide geographical area.',
      'This portable transceiver used to communicate with one another with fixed transceivers and moving via more than one cell during transmission.',
    ],
  },
  // Lesson 10 - Part IV (5 Marks)
  {
    id: 'ca12-en-l10-5m-1',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain uses of Computer network.',
    answerSections: [
      {
        heading: 'Communication:',
        text: 'Using computer networks, we can interact with the different people with each other all over the world. People can easily communicate at very low cost via mobile, social media, telephone, e-mail, chatting, video conferencing, SMS, MMS, groupware etc.',
      },
      {
        heading: 'Resource sharing:',
        text: 'It allows all kind of programs, equipment and data to be accessed by anyone via network irrespective of the physical location of the resource. Simply resource sharing is a sharing of devices like printers, scanner, PDA, fax machine, and modems.',
      },
      {
        heading: 'Information sharing:',
        text: 'Using computer network, any application or other software can be stored at a central computer or server. The software can be shared among other computers of the network. It provides high reliability and backup can also be stored at one location for easy availability in case of crash.',
      },
    ],
  },
  {
    id: 'ca12-en-l10-5m-2',
    lessonId: 10,
    partLabel: '10. Introduction to Computer Networks',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain about social applications in Computer network.',
    answerPoints: [
      'The world through social network media, applications like WhatsApp, Facebook, Twitter, Blogs, Pinterest, Classmate and so on are in full fledge use.',
      'Through the social media we share our thoughts, ideas, files and also chats.',
      'Besides being a fun place to meet and relax with people, social networking leads to some extremely useful benefits to individuals and communities:',
    ],
    answerSections: [
      {
        heading: 'Group information sharing over long distances:',
        points: [
          'Although friends and family members can keep in contact via mobile phone calls or by text messages, social nets provide a much richer environment for staying connected.',
          'We can also share photo albums, videos and convey daily wishes through the social network.',
          'Group discussions and Group chats go on in various groups through which people are kept in touch with each other.',
        ],
      },
      {
        heading: 'Broadcast announcements:',
        points: [
          'Quick, easy way to spread information of emergencies and natural calamities. Venues and local shops can advertise upcoming events on social networks.',
          'Business people can market their products through these networks.',
        ],
      },
      {
        heading: 'Fostering diversity of thought:',
        points: [
          'Some critics of social networks say that online communities attract people by similar interests and backgrounds.',
          'Indeed, when the people with different opinions do get together on online, many discussions in an online forum leads to personal attacks and is called “flame wars.”',
          'The arguments go online, healthy debate takes place and some of them become viral also.',
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 11: Network Examples and Protocols (1M: 10, 2M: 4, 3M: 3, 5M: 3 = 20 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l11-1m-1',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question:
      'Which of the following system securely share business’s information with suppliers, vendors, partners and customers.',
    options: [
      { label: 'a', text: 'Extranet' },
      { label: 'b', text: 'Intranet' },
      { label: 'c', text: 'Arpanet' },
      { label: 'd', text: 'arcnet' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l11-1m-2',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: `Match the following and choose the correct answer
i. HTTP - The core protocol of the World Wide Web.
ii. FTP - enables a client to send and receive complete files from a server.
iii. SMTP - Provide e-mail services.
iv. DNS - Refer to other host computers by using names rather than numbers.`,
    options: [
      { label: 'a', text: 'i, ii, iii, iv' },
      { label: 'b', text: 'ii, iii, iv, i' },
      { label: 'c', text: 'iii, iv, i, ii' },
      { label: 'd', text: 'iv, iii, ii, i' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l11-1m-3',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Communication over ________ is be made up of voice, data, images and text messages.',
    options: [
      { label: 'a', text: 'Social media' },
      { label: 'b', text: 'Mobile Network' },
      { label: 'c', text: 'whatsapp' },
      { label: 'd', text: 'software' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l11-1m-4',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Wi-Fi stands for ________',
    options: [
      { label: 'a', text: 'Wireless Fidelity' },
      { label: 'b', text: 'wired fidelity' },
      { label: 'c', text: 'wired optic fibre' },
      { label: 'd', text: 'wireless optic fibre' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l11-1m-5',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'A TCP/IP network with access restricted to members of an organization',
    options: [
      { label: 'a', text: 'LAN' },
      { label: 'b', text: 'MAN' },
      { label: 'c', text: 'WAN' },
      { label: 'd', text: 'Intranet' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l11-1m-6',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'RFID stands for ________',
    options: [
      { label: 'a', text: 'Radio Free identification' },
      { label: 'b', text: 'real Frequency identity' },
      { label: 'c', text: 'Radio Frequency indicators' },
      { label: 'd', text: 'Radio Frequency Identification.' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l11-1m-7',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question:
      'It guarantees the sending of data is successful and which checks error on operation at OSI layer is ________',
    options: [
      { label: 'a', text: 'Application layer' },
      { label: 'b', text: 'Network layer' },
      { label: 'c', text: 'Transport Layer' },
      { label: 'd', text: 'Physical layer' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l11-1m-8',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which one of the following will secure data on transmissions',
    options: [
      { label: 'a', text: 'HTTPS' },
      { label: 'b', text: 'HTTP' },
      { label: 'c', text: 'FTP' },
      { label: 'd', text: 'SMTP' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l11-1m-9',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: '________ provides e-mail service.',
    options: [
      { label: 'a', text: 'DNS' },
      { label: 'b', text: 'TCP' },
      { label: 'c', text: 'FTP' },
      { label: 'd', text: 'SMTP' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l11-1m-10',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: '________ refer to other host computers by using names rather than numbers.',
    options: [
      { label: 'a', text: 'DNS' },
      { label: 'b', text: 'TCP' },
      { label: 'c', text: 'FTP' },
      { label: 'd', text: 'SMTP' },
    ],
    correctIndex: 0,
  },
  // Lesson 11 - Part II (2 Marks)
  {
    id: 'ca12-en-l11-2m-1',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Define Intranet.',
    answerText:
      'It is a private network within an enterprise to share company data and computing resources between the employees.',
  },
  {
    id: 'ca12-en-l11-2m-2',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'What are the uses of mobile networks?',
    answerPoints: [
      'Mobile networking assign to the technology supports voice/data, network connectivity using via radio transmission solution.',
      'Communication over mobile network is made up of voice, data, images and text messages.',
    ],
  },
  {
    id: 'ca12-en-l11-2m-3',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'List out the benefits of WiFi.',
    answerPoints: [
      'It provides mobility.',
      'It provides connection to Internet.',
      'Flexibility of LAN.',
      'Ensures connectivity.',
      'Low cost, high benefits.',
    ],
  },
  {
    id: 'ca12-en-l11-2m-4',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'Expand HTTP, HTTPS, FTP.',
    answerPoints: [
      'HTTP - Hyper Text Transfer Protocol',
      'HTTPS - Hyper Text Transfer Protocol Secure',
      'FTP – File Transfer Protocol',
    ],
  },
  // Lesson 11 - Part III (3 Marks)
  {
    id: 'ca12-en-l11-3m-1',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Compare Internet, Intranet and Extranet.',
    answerSections: [
      {
        heading: 'INTERNET:',
        text: 'The Internet is a network of global connections – comprising private, public, business, academic and government networks.',
      },
      {
        heading: 'INTRANET:',
        text: 'Intranet is a private network within an enterprise to share company data and computing resources between the employees.',
      },
      {
        heading: 'EXTRANET:',
        text: 'Extranet is a private network that uses Internet technology and the public telecommunication system to securely share business information with suppliers, vendors, partners, customers, or other business.',
      },
    ],
  },
  {
    id: 'ca12-en-l11-3m-2',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Write short notes on HTTP, HTTPS, FTP.',
    answerPoints: [
      'HTTP – It is used between a web client and a web server and it guarantees non-secure data transmissions.',
      'HTTPS – It is used between a web client and a web server and ensures secure data transmissions.',
      'FTP – It is used between computers for sending and receiving file.',
    ],
  },
  {
    id: 'ca12-en-l11-3m-3',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the layers available in TCP/IP Reference Model?',
    answerText: 'There are four total layers of TCP/IP protocol:',
    answerPoints: [
      'Network Access Layer - concerned with building packets.',
      'Internet Layer - describes how packets are to be delivered.',
      'Transport Layer - ensure the proper transmission of data.',
      'Application Layer - application network processes. These processes include File Transfer Protocol (FTP), Hypertext Transfer Protocol (HTTP), and Simple Mail Transfer Protocol (SMTP).',
    ],
  },
  // Lesson 11 - Part IV (5 Marks)
  {
    id: 'ca12-en-l11-5m-1',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Explain about Internet, Intranet and Extranet.',
    answerSections: [
      {
        heading: 'INTERNET:',
        points: [
          'The Internet is a network of global connections – comprising private, public, business, academic and government networks.',
          'It was developed by the Advanced Research Projects Agency (ARPA) of the U.S. government in 1969. It was first recognized as the ARPANet.',
        ],
      },
      {
        heading: 'INTRANET:',
        points: [
          'Intranet is a private network within an enterprise to share company data and computing resources between the employees.',
          'It may consist of many interlinked local area networks.',
          'It includes connections through one or more gateway (connects two networks using different protocols together known as protocol convertor) computers to outside Internet.',
        ],
      },
      {
        heading: 'EXTRANET:',
        points: [
          'Extranet is a private network that uses Internet technology and the public telecommunication system to securely share business information with suppliers, vendors, partners, customers, or other business.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l11-5m-2',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Discuss about OSI model with its layers.',
    answerText: 'OSI Layers:',
    answerSections: [
      {
        heading: '1. Physical Layer:',
        points: ['This is the 1st layer; it defines the electrical and physical specifications for devices.'],
      },
      {
        heading: '2. Data Link Layer:',
        points: [
          'It is the 2nd layer and it guarantees that the data transmitted are free of errors.',
          'This layer has simple protocols like “802.3 for Ethernet” and “802.11 for Wi-Fi”.',
        ],
      },
      {
        heading: '3. Network Layer:',
        points: [
          'It is the 3rd layer determining the path of the data packets.',
          'This layer is responsible for routing of data packets using IP Addressing.',
        ],
      },
      {
        heading: '4. Transport Layer:',
        points: [
          'It is the 4th layer that guarantees the transportation/sending of data successfully.',
          'It includes the error checking operation.',
        ],
      },
      {
        heading: '5. Session Layer:',
        points: [
          'It is the 5th layer, identifies the established system session between different network entities.',
          'It controls dialogues between computers.',
        ],
      },
      {
        heading: '6. Presentation Layer:',
        points: [
          'It is the 6th layer that does the translation of data to the next layer.',
          'Encryption and decryption protocols occur in this layer such as, SSL (Secure Socket Layer).',
        ],
      },
      {
        heading: '7. Application Layer:',
        points: [
          'It is the 7th layer, which acts as the user interface platform comprising of software within the system.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l11-5m-3',
    lessonId: 11,
    partLabel: '11. Network Examples and Protocols',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Difference between TCP/IP and OSI Reference Model.',
    answerTables: [
      {
        headers: ['TCP / IP', 'OSI'],
        rows: [
          ['Transmission Control Protocol / Internet protocol', 'Open System Inter Connection'],
          [
            'TCP/IP is a set of protocols which governs communications among all computers on the Internet.',
            'OSI layer is general framework that enables network protocols along with software and systems to be developed based on general set of guidelines.',
          ],
          [
            'TCP/IP protocol tells how information should be packaged, sent, and received, as well as how to get to its destination.',
            'It describes the standards for the inter-computer communication.',
          ],
          ['There are four layers of TCP/IP protocol.', 'There are seven layers of OSI layer.'],
        ],
      },
    ],
  },

  // =========================================================================
  // Lesson 12: Domain Name System (DNS) (1M: 10, 2M: 8, 3M: 4, 5M: 3 = 25 Questions)
  // =========================================================================
  {
    id: 'ca12-en-l12-1m-1',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'Which of the following is used to maintain all the directories of domain names?',
    options: [
      { label: 'a', text: 'Domain name system' },
      { label: 'b', text: 'Domain name space' },
      { label: 'c', text: 'Name space' },
      { label: 'd', text: 'IP address' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l12-1m-2',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'Which of the following notation is used to denote IPv4 addresses?',
    options: [
      { label: 'a', text: 'Binary' },
      { label: 'b', text: 'Dotted-decimal' },
      { label: 'c', text: 'Hexadecimal' },
      { label: 'd', text: 'a and b' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-en-l12-1m-3',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'How many bits are used in the IPv6 addresses?',
    options: [
      { label: 'a', text: '32' },
      { label: 'b', text: '64' },
      { label: 'c', text: '128' },
      { label: 'd', text: '16' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l12-1m-4',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Expansion of URL is',
    options: [
      { label: 'a', text: 'Uniform Resource Location' },
      { label: 'b', text: 'Universal Resource Location' },
      { label: 'c', text: 'Uniform Resource Locator' },
      { label: 'd', text: 'Universal Resource Locator' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l12-1m-5',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'How many types are available in URL?',
    options: [
      { label: 'a', text: '2' },
      { label: 'b', text: '3' },
      { label: 'c', text: '4' },
      { label: 'd', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l12-1m-6',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'Maximum characters used in the label of a node?',
    options: [
      { label: 'a', text: '255' },
      { label: 'b', text: '128' },
      { label: 'c', text: '63' },
      { label: 'd', text: '32' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l12-1m-7',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'In the domain name, the sequence of labels is separated by',
    options: [
      { label: 'a', text: 'semicolon (;)' },
      { label: 'b', text: 'dot (.)' },
      { label: 'c', text: 'colon (:)' },
      { label: 'd', text: 'NULL' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-en-l12-1m-8',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Which of the following initiates the mapping of domain name to IP address?',
    options: [
      { label: 'a', text: 'Zone' },
      { label: 'b', text: 'Domain' },
      { label: 'c', text: 'Resolver' },
      { label: 'd', text: 'Name servers' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-en-l12-1m-9',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'Which is the contiguous area up to which the server has access?',
    options: [
      { label: 'a', text: 'Zone' },
      { label: 'b', text: 'Domain' },
      { label: 'c', text: 'Resolver' },
      { label: 'd', text: 'Name servers' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-en-l12-1m-10',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'Root Name servers are maintained by',
    options: [
      { label: 'a', text: 'IANA' },
      { label: 'b', text: 'ICANN' },
      { label: 'c', text: 'WHOIS' },
      { label: 'd', text: 'DNS' },
    ],
    correctIndex: 1,
  },
  // Lesson 12 - Part II (2 Marks)
  {
    id: 'ca12-en-l12-2m-1',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'List any four domain names.',
    answerPoints: ['google.com', 'annauniv.edu', 'icai.org', 'microsoft.com'],
  },
  {
    id: 'ca12-en-l12-2m-2',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'What is an IP address?',
    answerText:
      'Internet Protocol (IP) address is simply the logical address in the network layer. IP address is also used to find the host system in the whole network.',
  },
  {
    id: 'ca12-en-l12-2m-3',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'What is an URL?',
    answerText: 'URL (Uniform Resource Locator) is the address of a document on the Internet.',
  },
  {
    id: 'ca12-en-l12-2m-4',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'List out four URLs you know.',
    answerPoints: [
      'https://tnschools.gov.in/',
      'https://annauniv.edu/',
      'https://www.icai.org/',
      'https://www.w3schools.com/',
    ],
  },
  {
    id: 'ca12-en-l12-2m-5',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'What is a zone?',
    answerText:
      'Zone is a group of contiguous domains and sub domains. If the zone has a single domain, then zone and domain are the same.',
  },
  {
    id: 'ca12-en-l12-2m-6',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'What is a resolver?',
    answerText:
      'The resolver is a program which is responsible for initiating the translation of a domain name into an IP address.',
  },
  {
    id: 'ca12-en-l12-2m-7',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 7,
    question: 'Write any four generic Top Level Domain.',
    answerPoints: [
      '.com (Commercial Organisation)',
      '.edu (Educational Institutions)',
      '.gov (Government - US)',
      '.org (Non-profit Organization)',
    ],
  },
  {
    id: 'ca12-en-l12-2m-8',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 8,
    question: 'Mention the components of DNS.',
    answerText: 'There are four important components in the Domain Name System. They are:',
    answerPoints: ['Namespace', 'Name server', 'Zone', 'Resolver'],
  },
  // Lesson 12 - Part III (3 Marks)
  {
    id: 'ca12-en-l12-3m-1',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'Write a note on URL and its types.',
    answerPoints: [
      'URL (Uniform Resource Locator) is the address of a document on the Internet.',
      'It is made up four parts: protocols, hostname, folder name and file name.',
      'Example: http://cms.tn.gov.in/sites/default/files/press_release/pr070119a.jpg (Protocol: http://, Domain name/Host name: cms.tn.gov.in, Folders: sites/default/files/press_release, File name: pr070119a.jpg).',
      'Depending on the location of the document, the URL is divided into 2 types:',
    ],
    answerSections: [
      {
        heading: 'Absolute URL:',
        points: [
          'The absolute URL is the complete address of a document on the Internet.',
          'It contains all the information that is required to find the files on the Internet.',
          'If any of the four parts is missing, then the browser will not be able to link to the specific file. So, all the four parts are very important in absolute URL.',
        ],
      },
      {
        heading: 'Relative URL:',
        points: [
          'The relative URL is the partial address of a document on the Internet.',
          'Relative URL contains only a file name or a file name with folder name.',
          'We can use this type of URL when the file is on the same server related to current document.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l12-3m-2',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'Differentiate IPv4 and IPv6.',
    answerTables: [
      {
        headers: ['IPv4', 'IPv6'],
        rows: [
          [
            'The IPv4 address is a 32-bit unique address given to a computer on the network.',
            'The IPv6 address is a 128-bit unique address given to a computer on the network.',
          ],
          [
            'The number of addresses that can be formed in IPv4 is 2^32.',
            'The number of addresses that can be formed in IPv6 is 2^128.',
          ],
          [
            'There are two ways to represent IP addresses: Binary notation (e.g. 00111001 10001001 00111000 00000111) and Dotted-decimal notation (e.g. 128.143.137.144).',
            'In IPv6 address, the 128 bits are divided into eight 16-bit blocks. Each block is changed into 4-digit Hexadecimal numbers separated by colon symbols (e.g. 2001:0000:3231:DFE1:0063:0000:0000:FEFB).',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l12-3m-3',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'What are the differences between Absolute URL and Relative URL?',
    answerTables: [
      {
        headers: ['Absolute URL', 'Relative URL'],
        rows: [
          [
            'The complete address of a document on the Internet.',
            'The relative URL is the partial address of a document on the Internet.',
          ],
          [
            'It contains all the information that is required to find the files on the Internet.',
            'It contains only a file name or a file name with folder name.',
          ],
          [
            'If any of the four parts is missing, then the browser will not be able to link to the specific file. So, all the four parts are very important in absolute URL.',
            'We can use this type of URL when the file is on the same server related to current document.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l12-3m-4',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'Write a note on domain name.',
    answerPoints: [
      'Domain name is the sequence of labels separated by dot (.).',
      'The domain name is always read from the leaf node to root node.',
      'The root node always represents NULL string.',
    ],
  },
  // Lesson 12 - Part IV (5 Marks)
  {
    id: 'ca12-en-l12-5m-1',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'Classify and explain the IP address and its classification.',
    answerPoints: [
      'Internet Protocol (IP) address is simply the logical address in the network layer.',
      'IP address is also used to find the host system in the whole network.',
      'There are two types: IPv4 and IPv6.',
    ],
    answerSections: [
      {
        heading: 'IPv4:',
        points: [
          'The IPv4 address is a 32-bit unique address given to a computer on the network. The number of addresses that can be formed in IPv4 is 2^32.',
          'There are two ways to represent IP addresses: Binary notation (32-bit binary values, e.g., 00111001 10001001 00111000 00000111) and Dotted-decimal notation (written in decimal format separated by dots, e.g., 128.143.137.144).',
        ],
      },
      {
        heading: 'IPv6:',
        points: [
          'The IPv6 address is a 128-bit unique address given to a computer on the network. The number of addresses that can be formed in IPv6 is 2^128.',
          'In IPv6 address, the 128 bits are divided into eight 16-bits blocks. Each block is then changed into 4-digit Hexadecimal numbers separated by colon symbols. Example: 2001:0000:3231:DFE1:0063:0000:0000:FEFB.',
          'Each X is a Hexadecimal number (0–9, A–F), so XXXX ranges from 0000 to FFFF.',
        ],
      },
    ],
    answerDiagram: 'ca12_l12_ip_structure',
  },
  {
    id: 'ca12-en-l12-5m-2',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'Explain the Name server and its types.',
    answerPoints: [
      'It is a software program that run on a physical system.',
      'It has the DNS database consisting of domain names and their corresponding IP addresses. Name Server translates the domain name to IP address.',
      'While you searching for a website, Local Nameserver (provided by ISP) asks the different name servers until one of them finds out the answer. At last, it returns IP address for that domain name. Your computer is now connected to the requested webpage.',
    ],
    answerSections: [
      {
        heading: 'Types of Name Servers:',
        text: 'There are three types of Name Servers which control the entire Domain Name System:',
        points: [
          '1) Root Name Server - top level server which contains entire DNS tree, maintained by ICANN. There are 13 servers.',
          '2) Primary Name Server - contains a zone resource record. These records are updatable by domain name holders.',
          '3) Secondary Name Server – contains a copy of primary server files. This server has no authority to update, but reduce the workload of primary server by sharing the queries.',
        ],
      },
    ],
  },
  {
    id: 'ca12-en-l12-5m-3',
    lessonId: 12,
    partLabel: '12. Domain Name System (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'Explain how the DNS is working?',
    answerPoints: [
      'When the user enters the URL in the browser, the system first checks its DNS cache for the corresponding IP address.',
      'If the IP address is found in the cache, then the information is retrieved from cache. If not, the system needs to query the resolver about the IP address from Internet Service Provider (ISP).',
      'Each resolver has its own cache and if it is found in that then that information is retrieved. If not, then the query is passed to next domain server i.e., TLD (Top Level Domain) which reviews the request and direct the query to name servers associated with that specific domain.',
      'Until the query is solved it is passed to next level domains. Finally, the IP address is detected and the corresponding record is sent to the resolver.',
      'Then the resolver returns the record back to the computer browser. Now the user can view the webpages for the detected IP address.',
    ],
    answerDiagram: 'ca12_l12_dns_workflow',
  },
];
