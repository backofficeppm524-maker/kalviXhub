import { LessonQuickRevision } from '../types/cs';
import { REVISION_11_CS } from './revision11Cs';

const SHARED_CA_LESSONS = new Set([1, 2, 3, 4, 5, 17, 18]);

export const REVISION_11_CA: LessonQuickRevision[] = [
  ...REVISION_11_CS.filter((item) => SHARED_CA_LESSONS.has(item.lessonId)),
  {
    lessonId: 6,
    keyConceptsTa: [
      'OpenOffice Writer என்பது திறந்த மூல சொற்செயலி (Word Processor) மென்பொருள்; கோப்பு நீட்டிப்பு .odt.',
      'உரை வடிவூட்டல்: Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), எழுத்துரு வகை மற்றும் அளவு.',
      'பத்தி இசைவுகள் (Alignments): Left (Ctrl+L), Right (Ctrl+R), Center (Ctrl+E), Justify (Ctrl+J).',
      'Find & Replace (Ctrl+F / Ctrl+H) சொற்களை விரைந்து தேடி மாற்றப் பயன்படுகிறது.',
    ],
    keyConceptsEn: [
      'OpenOffice Writer is an open-source word processor saving documents in .odt format.',
      'Text Formatting includes Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), font face & size.',
      '4 Paragraph Alignments: Left (Ctrl+L), Center (Ctrl+E), Right (Ctrl+R), Justified (Ctrl+J).',
      'Find & Replace (Ctrl+H) locates and substitutes text across the entire document.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Writer குறுக்குவழி விசைகள்',
        labelEn: 'OpenOffice Writer Shortcuts',
        code: 'Ctrl + B : Bold      | Ctrl + I : Italic    | Ctrl + U : Underline\nCtrl + L : Left      | Ctrl + E : Center    | Ctrl + R : Right\nCtrl + J : Justify   | Ctrl + F : Find/Replace | Ctrl + F12 : Table',
      },
    ],
  },
  {
    lessonId: 7,
    keyConceptsTa: [
      'OpenOffice Calc என்பது மின்னணு அட்டவணைத்தாள் (Spreadsheet); கோப்பு நீட்டிப்பு .ods.',
      'ஒவ்வொரு சூத்திரமும் = (சமக்குறி) உடன் தொடங்க வேண்டும்; எ.கா: =SUM(A1:A5).',
      'செல் முகவரிகள்: தொடர்புடைய (Relative: A1) மற்றும் முழுமையான (Absolute: $A$1).',
      'தரவு வரிசைப்படுத்தல் (Sort Ascending/Descending), AutoFilter மற்றும் 10 வகை விளக்கப்படங்கள் (Charts).',
    ],
    keyConceptsEn: [
      'OpenOffice Calc is an electronic spreadsheet application storing workbooks as .ods files.',
      'Every Calc formula or function must begin with an equals sign (=), e.g., =SUM(B2:B6).',
      'Cell Referencing: Relative (A1 adjusts on copy) vs Absolute ($A$1 stays fixed on copy).',
      'Features include AutoFill, Sorting, Filtering, and Charts (Column, Bar, Pie, Line).',
    ],
    syntaxReminders: [
      {
        labelTa: 'முக்கிய Calc சூத்திரங்கள் & சார்புகள்',
        labelEn: 'Essential Calc Formulas & Functions',
        code: '=SUM(A1:A5)          // Adds range A1 to A5\n=AVERAGE(B1:B5)      // Mean of B1 to B5\n=POWER(2, 3)         // Returns 8\n=$C$1 * D2           // Absolute + Relative reference',
      },
    ],
  },
  {
    lessonId: 8,
    keyConceptsTa: [
      'OpenOffice Impress நிகழ்த்துதல் (Presentation) உருவாக்கப் பயன்படுகிறது; கோப்பு நீட்டிப்பு .odp.',
      '5 பணியிடப் பார்வைகள் (Views): Normal, Outline, Notes, Handout, Slide Sorter.',
      'Master Slide அனைத்து சில்லுகளுக்கும் ஒரே சீரான பின்னணி, லோகோ மற்றும் வடிவமைப்பை அளிக்கிறது.',
      'Slide Transition சில்லு மாறும்போது நிகழும் அசைவு; Custom Animation சில்லுவின் பொருள்களுக்கு அசைவு தரும்.',
    ],
    keyConceptsEn: [
      'OpenOffice Impress creates multimedia slide presentations saved in .odp format.',
      '5 Workspace Views: Normal, Outline, Notes, Handout, and Slide Sorter.',
      'Slide Master applies a uniform theme, header/footer, and logo across all slides.',
      'F5 starts the Slide Show; Slide Transition animates between slides.',
    ],
    syntaxReminders: [
      {
        labelTa: 'Impress பார்வைகள் & குறுக்குவழிகள்',
        labelEn: 'Impress Views & Presentation Shortcuts',
        code: 'F5       : Start Slide Show from Slide 1\nEsc      : Exit Slide Show\nViews    : Normal | Outline | Notes | Handout | Slide Sorter',
      },
    ],
  },
  {
    lessonId: 9,
    keyConceptsTa: [
      'இணையம் (Internet) என்பது உலகளாவிய கணினி வலைப்பின்னல்களின் வலையமைப்பு (TCP/IP நெறிமுறை).',
      'URL (Uniform Resource Locator) வலைப்பக்க முகவரி; DNS டொமைன் பெயரை IP முகவரியாக மாற்றும்.',
      'HTTP / HTTPS வலைப்பக்கப் பரிமாற்றத்திற்கும், SMTP / POP3 / IMAP மின்னஞ்சலுக்கும் பயன்படுகின்றன.',
      'பயணச் சான்றுகள் & இணையப் பாதுகாப்பு: வலுவான கடவுச்சொல், Antivirus, HTTPS பூட்டு சின்னம்.',
    ],
    keyConceptsEn: [
      'Internet is a global network of networks communicating via TCP/IP protocols.',
      'URL specifies a web address; DNS translates domain names (e.g., tnschools.gov.in) to IP addresses.',
      'Email protocols: SMTP (sending), POP3 / IMAP (receiving); Web protocols: HTTP / HTTPS.',
      'Safe browsing: verify HTTPS padlock, avoid suspicious links/phishing, use strong passwords.',
    ],
    syntaxReminders: [
      {
        labelTa: 'URL கட்டமைப்பு & நெறிமுறைகள்',
        labelEn: 'URL Anatomy & Key Protocols',
        code: 'https://www.example.edu/lessons/unit1.html\n│       │               └── Path / Resource\n│       └── Domain Name (resolved by DNS → IP)\n└── Protocol (HTTPS = Encrypted Web)',
      },
    ],
  },
  {
    lessonId: 10,
    keyConceptsTa: [
      'HTML (HyperText Markup Language) வலைப்பக்கங்களின் கட்டமைப்பை உருவாக்கப் பயன்படும் குறிப்பு மொழி.',
      'கட்டமைப்பு ஒட்டுகள்: <html>, <head>, <title>, <body> (பண்புக்கூறுகள்: bgcolor, text, background, leftmargin).',
      'தலைப்பு ஒட்டுகள்: <h1> (மிகப் பெரியது) முதல் <h6> (மிகச் சிறியது) வரை 6 நிலைகள்.',
      'கட்டுப்பாட்டு ஒட்டுகள்: Container tags (<p>...</p>) vs Empty tags (<br>, <hr>).',
    ],
    keyConceptsEn: [
      'HTML (HyperText Markup Language) defines the structure of web pages using tags.',
      'Core structure tags: <html>, <head>, <title>, and <body> (attributes: bgcolor, text, background).',
      'Heading tags span <h1> (largest) down to <h6> (smallest).',
      'Container tags require closing tags (<p>...</p>); Empty tags do not (<br>, <hr>).',
    ],
    syntaxReminders: [
      {
        labelTa: 'அடிப்படை HTML ஆவண கட்டமைப்பு',
        labelEn: 'Standard HTML Document Skeleton',
        code: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My Web Page</title>\n  </head>\n  <body bgcolor="lightyellow" text="navy">\n    <h1>Main Heading</h1>\n    <p>Paragraph text.<br>Next line.</p>\n  </body>\n</html>',
      },
    ],
  },
  {
    lessonId: 11,
    keyConceptsTa: [
      'உரை வடிவூட்டல் ஒட்டுகள்: <b>, <i>, <u>, <sub>, <sup>, <font face size color>.',
      'அட்டவணை (<table>): <tr> (வரிசை), <th> (தலைப்பு அறை), <td> (தரவு அறை); பண்புக்கூறுகள்: rowspan, colspan, cellpadding, cellspacing.',
      'பட்டியல்கள்: எண்வரிசை (<ol>), புள்ளிவரிசை (<ul>), விளக்கப் பட்டியல் (<dl>, <dt>, <dd>).',
      'மீத்தொடுப்பு (Hyperlink): <a href="URL">இணைப்பு உரை</a> — வெளி மற்றும் உள் இணைப்புகள்.',
    ],
    keyConceptsEn: [
      'Formatting tags: <b>, <i>, <u>, <strong>, <em>, <sub>, <sup>, <del>, <ins>.',
      'HTML Tables: <table>, <tr> (row), <th> (header cell), <td> (data cell), rowspan, colspan.',
      'Lists: Ordered (<ol type="A/1/i">), Unordered (<ul type="disc/circle/square">), Definition (<dl>/<dt>/<dd>).',
      'Hyperlinks use <a href="target">link text</a> for external, internal, or email links.',
    ],
    syntaxReminders: [
      {
        labelTa: 'HTML அட்டவணை, பட்டியல் & இணைப்பு',
        labelEn: 'HTML Table, List & Hyperlink Syntax',
        code: '<table border="1" cellspacing="0" cellpadding="6">\n  <tr><th colspan="2">Student Marks</th></tr>\n  <tr><td>CS</td><td>98</td></tr>\n</table>\n<ol type="1"><li>First</li></ol>\n<a href="https://example.com">Visit Site</a>',
      },
    ],
  },
  {
    lessonId: 12,
    keyConceptsTa: [
      '<img> ஒட்டு (Empty tag): src, alt, width, height, align ஆகியவை முக்கிய பண்புக்கூறுகள்.',
      '<marquee>: நகரும் உரை/படம் உருவாக்கப் பயன்படுகிறது (direction, behavior, scrollamount).',
      '<audio> மற்றும் <video> ஒட்டுகள் பல்லூடகக் கோப்புகளை இயக்க (controls பண்புக்கூறுடன்) உதவுகின்றன.',
      'HTML படிவம் (<form action method>): text, password, radio, checkbox, submit, reset, <select>, <textarea>.',
    ],
    keyConceptsEn: [
      '<img> is an empty tag using attributes src, alt, width, and height to embed images.',
      '<audio controls> and <video controls> embed multimedia directly in modern HTML pages.',
      '<marquee> creates scrolling text/images (attributes: direction, behavior, loop).',
      '<form action="..." method="post"> collects input via <input>, <select>, and <textarea>.',
    ],
    syntaxReminders: [
      {
        labelTa: 'படம் & படிவக் கட்டுப்பாடுகள் தொடரியல்',
        labelEn: 'Image & HTML Form Controls Syntax',
        code: '<img src="logo.png" alt="Logo" width="120" height="120">\n<form action="save.php" method="post">\n  Name: <input type="text" name="uname">\n  <input type="radio" name="gender" value="M"> Male\n  <input type="submit" value="Register">\n</form>',
      },
    ],
  },
  {
    lessonId: 13,
    keyConceptsTa: [
      'CSS (Cascading Style Sheets): HTML ஆவணங்களின் வண்ணம், எழுத்துரு மற்றும் வடிவமைப்பைக் கட்டுப்படுத்துகிறது (.css கோப்பு).',
      'CSS விதி அமைப்பு: Selector { property: value; } — எ.கா: p { color: blue; font-size: 16px; }.',
      'CSS இணைக்கும் 3 முறைகள்: Inline (style="..."), Internal (<style> in <head>), External (<link rel="stylesheet" href="...">).',
      'முக்கிய பண்புகள்: color, background-color, font-family, text-align, border, margin, padding.',
    ],
    keyConceptsEn: [
      'CSS (Cascading Style Sheets) separates visual presentation from HTML document structure.',
      'CSS Rule Syntax: Selector { property: value; } — declarations separated by semicolons.',
      '3 Stylesheet Types: Inline (style attribute), Internal (<style> tag), External (<link> .css file).',
      'Core properties: color, background-color, font-family, font-size, text-align, border, margin.',
    ],
    syntaxReminders: [
      {
        labelTa: 'CSS விதி & வெளி இணைப்பு தொடரியல்',
        labelEn: 'CSS Rule & External Link Syntax',
        code: '/* External link inside <head> */\n<link rel="stylesheet" type="text/css" href="style.css">\n\n/* CSS Rule */\nh1 {\n  color: #1e3a8a;\n  font-family: Arial, sans-serif;\n  text-align: center;\n}',
      },
    ],
  },
  {
    lessonId: 14,
    keyConceptsTa: [
      'ஜாவாஸ்கிரிப்ட் (JavaScript) வலைப்பக்கங்களை ஊடாடும் (Interactive) தன்மையுடையதாக மாற்றும் கிளையண்ட் பக்க மொழி.',
      '<script language="javascript">...</script> ஒட்டு <head> அல்லது <body> பகுதியில் எழுதப்படும்.',
      'மாறிகள் var மூலம் அறிவிக்கப்படும்; தரவினங்கள்: Number, String, Boolean.',
      'உரையாடல் பெட்டிகள்: alert() (செய்தி), confirm() (OK/Cancel), prompt() (பயனர் உள்ளீடு பெற).',
    ],
    keyConceptsEn: [
      'JavaScript adds client-side interactivity and dynamic validation to HTML pages.',
      'Embedded using <script>...</script> tags inside <head> or <body>.',
      'Variables declared via var hold dynamic types: Number, String, Boolean.',
      '3 Built-in Popup Dialogs: alert(msg), confirm(msg), prompt(msg, default).',
    ],
    syntaxReminders: [
      {
        labelTa: 'JavaScript மாறிகள் & உரையாடல் பெட்டிகள்',
        labelEn: 'JavaScript Variables & Dialog Boxes',
        code: '<script type="text/javascript">\n  var name = prompt("Enter your name:", "Student");\n  var ok = confirm("Proceed to submit?");\n  alert("Welcome, " + name);\n  document.write("<h2>Hello " + name + "</h2>");\n</script>',
      },
    ],
  },
  {
    lessonId: 15,
    keyConceptsTa: [
      'கிளைப்பிரிப்பு (Branching): if, if...else, else if, switch...case.',
      'switch கூற்றில் ஒவ்வொரு case முடிவிலும் break எழுதுவது அவசியம்.',
      'மடக்கு கூற்றுகள்: for (நிச்சய எண்ணிக்கை), while (நுழைவு சோதிப்பு), do...while (குறைந்தது 1 முறை இயங்கும்).',
      'break மடக்கிலிருந்து வெளியேறும்; continue நடப்பு சுற்றைத் தவிர்த்து அடுத்த சுற்றுக்குச் செல்லும்.',
    ],
    keyConceptsEn: [
      'Branching statements in JS: if, if...else, else if ladder, switch...case.',
      'Looping statements: for loop, while loop (entry-controlled), do...while (exit-controlled).',
      'break exits the current loop/switch immediately; continue skips the current iteration.',
    ],
    syntaxReminders: [
      {
        labelTa: 'JS switch & for / while மடக்குகள்',
        labelEn: 'JS switch & Loop Syntax',
        code: 'switch (day) {\n  case 1: document.write("Monday"); break;\n  default: document.write("Other Day");\n}\n\nfor (var i = 1; i <= 5; i++) {\n  document.write(i + "<br>");\n}',
      },
    ],
  },
  {
    lessonId: 16,
    keyConceptsTa: [
      'செயற்கூறு என்பது தேவைப்படும்போது அழைத்துப் பயன்படுத்தும் மறுபயன்பாட்டு நிரல் தொகுதி.',
      'பயனர் வரையறுத்த செயற்கூறு function எனும் சிறப்புச் சொல்லுடன் தொடங்கும்; return மதிப்பைத் திருப்பி அனுப்பும்.',
      'முன் வரையறுக்கப்பட்ட செயற்கூறுகள்: isNaN(), parseInt(), parseFloat(), toUpperCase(), toLowerCase(), length.',
      'நிகழ்வு கையாளுதல்: onclick, onmouseover, onchange மூலம் JS செயற்கூறுகளை அழைக்கலாம்.',
    ],
    keyConceptsEn: [
      'Functions encapsulate reusable logic and are declared with the function keyword.',
      'Pre-defined JS functions: isNaN(), parseInt(), parseFloat(), toUpperCase(), toLowerCase(), .length.',
      'Parameters pass inputs into a function; return sends a computed value back to the caller.',
    ],
    syntaxReminders: [
      {
        labelTa: 'JS செயற்கூறு வரையறை & நூலகச் செயற்கூறுகள்',
        labelEn: 'JS Function Definition & Built-ins',
        code: 'function add(a, b) {\n  return a + b;\n}\nvar sum = add(10, 20);          // 30\nisNaN("abc");                   // true\n"kalvix".toUpperCase().length;  // 6',
      },
    ],
  },
];
