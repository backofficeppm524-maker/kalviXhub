import { CustomPublicAnswer } from './publicExamShared';

export const PUBLIC_CA12_CUSTOM_ANSWERS_EN: Record<string, CustomPublicAnswer> = {
  // ==================== CUSTOM 1-MARK EXPLANATIONS ====================
  ca12_pub_1m_midi: {
    explanation: 'According to the TN 12th Computer Applications textbook (Chapter 1), MIDI stands for Musical Instrument Digital Identifier (option d).',
  },
  ca12_pub_1m_pagemaker_open: {
    explanation: 'Ctrl + N opens a new document in Adobe PageMaker (File → New). Ctrl + Q quits, Ctrl + M opens Character Specifications, and Ctrl + X cuts.',
  },
  ca12_pub_1m_tuple_row: {
    explanation: 'The horizontal entity (row/tuple) in a database table represents a single Record; the vertical entity is a Column/Field.',
  },
  ca12_pub_1m_ddl_insert: {
    explanation: 'INSERT is a DML (Data Manipulation Language) command. CREATE, ALTER, and DROP are DDL (Data Definition Language) commands.',
  },
  ca12_pub_1m_php_comment_single: {
    explanation: 'In PHP, single-line comments begin with // (or #). Multi-line comments are enclosed in /* ... */.',
  },
  ca12_pub_1m_php_func_types: {
    explanation: 'In PHP (TN textbook Chapter 5), functions are broadly classified into 2 types: Built-in (Pre-defined) functions and User-defined functions (or 3 counting Parameterized functions; standard TN key for Mar 2020 is 2).',
  },
  ca12_pub_1m_php_x_eq_0: {
    explanation: 'Uninitialized variable $x evaluates as NULL. In PHP loose comparison (==), NULL == 0 is true, so the if branch executes and prints "hi".',
  },
  ca12_pub_1m_for_complicated: {
    explanation: 'The for loop is known as the most complicated looping structure in PHP because it combines initialization, condition checking, and increment/decrement in its header.',
  },
  ca12_pub_1m_query_request: {
    explanation: 'A Query is a request for data or information from a database table or combination of tables.',
  },
  ca12_pub_1m_node_network: {
    explanation: 'Each computer connected to a computer network is called a Node.',
  },
  ca12_pub_1m_tcp_expansion: {
    explanation: 'TCP stands for Transmission Control Protocol.',
  },
  ca12_pub_1m_anim_frame_rate: {
    explanation: 'Multimedia animation requires a minimum frame rate of at least 16 frames per second to create the illusion of smooth continuous movement (24 fps for natural motion).',
  },
  ca12_pub_1m_non_image_aiff: {
    explanation: 'AIFF (Audio Interchange File Format) is an audio file format developed by Apple, whereas GIF, TIFF, and JPEG are image formats.',
  },
  ca12_pub_1m_pointer_shortcut: {
    explanation: 'In Adobe PageMaker, pressing F9 selects the Pointer tool.',
  },
  ca12_pub_1m_show_rulers: {
    explanation: 'Choosing View → Show Rulers displays (or hides) the horizontal and vertical rulers in the PageMaker window.',
  },
  ca12_pub_1m_primary_key_row: {
    explanation: 'A Primary key uniquely identifies each row (record) in a relational database table and cannot contain NULL values.',
  },
  ca12_pub_1m_indexed_pos_0: {
    explanation: 'PHP numerically indexed arrays begin at index position 0.',
  },
  ca12_pub_1m_do_while_end: {
    explanation: 'The do-while loop is an exit-check loop that evaluates its condition at the end of each iteration, so it executes at least once.',
  },
  ca12_pub_1m_osi_layers: {
    explanation: 'The OSI (Open Systems Interconnection) reference model consists of 7 layers.',
  },
  ca12_pub_1m_get_post_vars: {
    explanation: 'In PHP, the superglobal variables $_GET and $_POST collect form data submitted by the client and prepare the server response accordingly.',
  },
  ca12_pub_1m_nonprofit_org: {
    explanation: 'The top-level domain .org stands for non-profit organization.',
  },
  ca12_pub_1m_match_media_ext: {
    explanation: 'Text → RTF (.rtf), Image → TGA (.tga), Audio → OGG (.ogg), Video → MPEG (.mpeg). Hence (1)-(iv), (2)-(i), (3)-(ii), (4)-(iii).',
  },
  ca12_pub_1m_if_else_choice: {
    explanation: 'The if else statement makes a choice between two mutually exclusive options and executes only one block.',
  },
  ca12_pub_1m_php_loops_all: {
    explanation: 'PHP supports while, do...while, for, and foreach looping structures (all the above).',
  },
  ca12_pub_1m_php_array_var: {
    explanation: 'An Array is a composite data type that stores multiple values in a single variable.',
  },
  ca12_pub_1m_foreach_array: {
    explanation: 'The foreach loop in PHP is designed exclusively to iterate over arrays.',
  },
  ca12_pub_1m_sql_expansion: {
    explanation: 'SQL stands for Structured Query Language.',
  },
  ca12_pub_1m_echo_hello: {
    explanation: 'echo("Hello World"); outputs Hello World directly to the browser screen in PHP.',
  },
  ca12_pub_1m_post_body: {
    explanation: 'The HTTP POST method sends input data inside the request body rather than appending it to the URL.',
  },
  ca12_pub_1m_php_or_1: {
    explanation: 'In PHP, && has higher precedence than ||: ($x > $y && 1) is (10 > 20 && 1) = false, then false || 1 evaluates to true, printing "hi".',
  },
  ca12_pub_1m_webcasting: {
    explanation: 'Live telecasting of real-time programs over the Internet is called Web casting.',
  },
  ca12_pub_1m_assoc_key_value: {
    explanation: 'Associative arrays store elements as Key-Value pairs.',
  },
  ca12_pub_1m_bounded_loops: {
    explanation: 'Loops that execute a block of code a fixed/specified number of times (such as for loops) are called Bounded loops.',
  },
  ca12_pub_1m_radio_button_one: {
    explanation: 'Radio buttons allow the user to choose only one option from a mutually exclusive group.',
  },
  ca12_pub_1m_new_fibre_optics: {
    explanation: 'During the NEW FIBRE OPTICS period, network speeds expanded toward gigabit capacities.',
  },
  ca12_pub_1m_for_desc_54321: {
    explanation: 'The loop counts down from $i = 5 to 1 inclusive, echoing 5, 4, 3, 2, 1 separated by <br>, producing 54321.',
  },
  ca12_pub_1m_echo_screen: {
    explanation: 'In PHP, the echo statement displays strings and variable output on the screen.',
  },
  ca12_pub_1m_do_while_4: {
    explanation: 'Because do-while checks the condition at the exit, $i = 4 is printed once and then incremented to 5; 5 <= 3 is false, so output is 4 (None of the above).',
  },
  ca12_pub_1m_for_1_to_5: {
    explanation: 'The for loop iterates $i from 1 to 5 and echoes each digit without spaces, outputting 12345.',
  },
  ca12_pub_1m_if_x_gt_5: {
    explanation: 'Since $x = 10 > 5 is true, echo prints the string without quotes: x is greater than 5.',
  },
  ca12_pub_1m_insert_row: {
    explanation: 'The SQL INSERT command adds new rows (records) into a database table.',
  },

  // ==================== CUSTOM 2-MARK ANSWERS ====================
  ca12_pub_2m_delete_text: {
    answerPoints: [
      'Select the Text tool (T) from the Toolbox and highlight (drag across) the text to be deleted, then press the Delete or Backspace key.',
      'Alternatively, select the text using the Text tool and choose Edit → Clear from the menu bar.',
      'To delete an entire text block at once, select it with the Pointer tool and press the Delete key.',
    ],
  },
  ca12_pub_2m_primary_key: {
    answerText:
      'A Primary Key is an attribute (or set of attributes) in a relational database table that uniquely identifies every record (row) in that table. A primary key column cannot contain duplicate values or NULL values.',
  },
  ca12_pub_2m_types_url: {
    answerPoints: [
      'Absolute URL: The complete address of a document on the Internet containing protocol, hostname, and path (e.g., https://www.tn.gov.in/index.html).',
      'Relative URL: The partial address of a document relative to the current page location (e.g., /images/logo.png).',
    ],
  },
  ca12_pub_2m_foreach_syntax: {
    answerText: 'The foreach loop in PHP iterates over every element of an array without needing a counter variable.',
    answerCode: `foreach ($array as $value) {\n    // code to be executed;\n}\n// Or with key => value:\nforeach ($array as $key => $value) {\n    // code to be executed;\n}`,
  },
  ca12_pub_2m_free_vs_open: {
    answerTables: [
      {
        headers: ['Freeware (Free Source Software)', 'Open Source Software'],
        rows: [
          ['Software available free of cost to users, usually without access to source code.', 'Source code is freely available for users to inspect, modify, and redistribute.'],
          ['Users cannot modify or customize the internal code.', 'Users can modify, improve, and share changes under an open-source license.'],
        ],
      },
    ],
  },
  ca12_pub_2m_short_php: {
    answerPoints: [
      'PHP stands for Hypertext Preprocessor (originally Personal Home Page), created by Rasmus Lerdorf in 1994.',
      'It is a widely used, open-source, server-side scripting language especially suited for web development and embedded directly into HTML.',
      'PHP scripts execute on the server, interact easily with databases such as MySQL, and return plain HTML to the browser.',
    ],
  },
  ca12_pub_2m_php_syntax_types: {
    answerPoints: [
      'PHP supports 3 types of syntax (tags):',
      '1. Default Syntax: <?php ... ?>',
      '2. Short Open Tags: <? ... ?>',
      '3. HTML Script Embed Tags: <script language="php"> ... </script>',
    ],
  },
  ca12_pub_2m_ifelse_short: {
    answerText:
      'The if...else statement executes one block of statements when a condition evaluates to true, and an alternate block when the condition evaluates to false.',
    answerCode: `if (condition) {\n    // code executed if condition is true\n} else {\n    // code executed if condition is false\n}`,
  },
  ca12_pub_2m_mobile_features: {
    answerPoints: [
      'Supports mobility and roaming across cells without interrupting active communication.',
      'Provides less consumption of power and easy portability for handheld devices.',
      'Supports voice calls, SMS, multimedia messaging, and high-speed wireless Internet access.',
      'Uses wireless radio spectrum divided into geographical cells with base stations (cell towers).',
    ],
  },
  ca12_pub_2m_3d_secure: {
    answerText:
      '3D-Secure is an XML-based authentication protocol (e.g., Verified by Visa, MasterCard SecureCode) that adds an extra layer of security for online credit and debit card transactions across three domains: Acquirer Domain, Issuer Domain, and Interoperability Domain.',
  },
  ca12_pub_2m_image_formats: {
    answerPoints: [
      'TIFF (Tagged Image File Format)',
      'BMP (Bitmap)',
      'DIB (Device Independent Bitmap)',
      'GIF (Graphics Interchange Format)',
      'JPEG (Joint Photographic Experts Group)',
      'TGA (Targa) and PNG (Portable Network Graphics)',
    ],
  },
  ca12_pub_2m_text_block: {
    answerText:
      'A Text Block in Adobe PageMaker contains text that is typed, pasted, or imported. It is bounded by horizontal windowshade handles at the top and bottom (with + / ▼ indicators) and can be resized or moved using the Pointer tool.',
  },
  ca12_pub_2m_declare_var_php: {
    answerPoints: [
      'A variable in PHP is declared by prefixing its name with a dollar sign ($), followed by a letter or underscore.',
      'PHP is loosely typed, so no explicit data type keyword is needed when declaring a variable.',
    ],
    answerCode: `$name = "Arun";\n$age = 17;\n$_total = 95.5;`,
  },
  ca12_pub_2m_looping_define: {
    answerText:
      'Looping structures (iteration statements) in PHP execute a block of code repeatedly as long as a specified condition remains true or for each item in an array (for, while, do...while, foreach).',
  },
  ca12_pub_2m_video_formats: {
    answerPoints: [
      'AVI (Audio/Video Interleave)',
      'MPEG (Moving Picture Experts Group)',
      'WMV (Windows Media Video), MOV (QuickTime Movie), FLV (Flash Video)',
    ],
  },
  ca12_pub_2m_switch_syntax: {
    answerCode: `switch (expression) {\n    case label1:\n        // code to execute if expression == label1\n        break;\n    case label2:\n        // code to execute if expression == label2\n        break;\n    default:\n        // code to execute if no case matches\n}`,
  },
  ca12_pub_2m_looping_list: {
    answerPoints: [
      '1. for loop',
      '2. while loop',
      '3. do...while loop',
      '4. foreach loop',
    ],
  },
  ca12_pub_2m_param_functions: {
    answerText:
      'Parameterized functions in PHP accept information through arguments (parameters) listed inside parentheses after the function name, allowing the same function to operate on different input values.',
    answerCode: `function add($a, $b) {\n    echo $a + $b;\n}\nadd(10, 20);`,
  },
  ca12_pub_2m_wired_vs_wireless: {
    answerTables: [
      {
        headers: ['Wired Networks', 'Wireless Networks'],
        rows: [
          ['Uses physical cables (Twisted Pair, Coaxial, Fibre Optic) to connect devices.', 'Uses radio waves, Wi-Fi, or cellular signals without physical cables.'],
          ['Higher stability, faster bandwidth, and greater physical security; limited mobility.', 'Offers high mobility and easy expansion, but subject to interference and signal range limits.'],
        ],
      },
    ],
  },
  ca12_pub_2m_php_case_sensitive: {
    answerPoints: [
      'Variable names in PHP are strictly case-sensitive ($color and $COLOR are two different variables).',
      'PHP keywords (if, else, echo, while) and user-defined/built-in function names are case-insensitive.',
    ],
  },
  ca12_pub_2m_pagemaker_cut_paste: {
    answerTables: [
      {
        headers: ['Action', 'Menu Command', 'Keyboard Shortcut'],
        rows: [
          ['Cut selected text/block', 'Edit → Cut', 'Ctrl + X'],
          ['Paste at desired place', 'Edit → Paste', 'Ctrl + V'],
        ],
      },
    ],
  },
  ca12_pub_2m_multimedia_prod: {
    answerText:
      'Multimedia production is the structured process of planning, designing, integrating (text, images, audio, video, animation), testing, and delivering a complete multimedia project through coordinated phases and a multidisciplinary production team.',
  },
  ca12_pub_2m_associative_array: {
    answerText:
      'An Associative Array in PHP is an array that uses named string keys assigned by the programmer instead of automatic numeric indices.',
    answerCode: `$marks = array("Tamil" => 95, "English" => 92, "CA" => 99);`,
  },
  ca12_pub_2m_foreach_php: {
    answerText:
      'The foreach loop is a specialized PHP loop structure used to traverse all elements of an indexed or associative array one by one, assigning each element value (and optionally key) to a loop variable.',
  },
  ca12_pub_2m_multimedia_features: {
    answerPoints: [
      'Multimedia integrates five key media elements: Text, Images, Audio, Video, and Animation.',
      'It enables interactive, engaging, and rich visual communication across education, entertainment, business, and the web.',
    ],
  },
  ca12_pub_2m_home_networks: {
    answerPoints: [
      'Wired Connection: Connecting desktop computers, routers, and modems using Ethernet cables (LAN/DSL).',
      'Wireless Connection: Connecting laptops, smartphones, and smart TVs via a Wi-Fi router / wireless access point.',
    ],
  },
  ca12_pub_2m_animation_features: {
    answerPoints: [
      'Animation displays a sequence of still images (frames) rapidly (at least 16–24 fps) to produce the illusion of continuous motion.',
      'Supports both 2D (X and Y axes) and 3D (X, Y, and Z axes) animated graphics using cel or path animation techniques.',
    ],
  },
  ca12_pub_2m_client_server: {
    answerText:
      'Client–Server architecture is a distributed computing model in which powerful Server computers host resources, files, and databases, while Client computers request and receive services over a network.',
  },
  ca12_pub_2m_boss_os: {
    answerText:
      'BOSS (Bharat Operating System Solutions) is a free and open-source GNU/Linux operating system distribution developed by C-DAC (India) to support Indian languages and promote open-source adoption in education and government.',
  },
  ca12_pub_2m_audio_formats: {
    answerPoints: [
      'WAV (Waveform Audio File Format)',
      'MP3 (MPEG Layer-3 Format)',
      'OGG, AIFF (Audio Interchange File Format), WMA (Windows Media Audio), RA (Real Audio)',
    ],
  },
  ca12_pub_2m_cardinality: {
    answerText:
      'Cardinality in DBMS defines the number of entities in one entity set that can be associated with the number of entities in another entity set via a relationship (e.g., One-to-One, One-to-Many, Many-to-Many).',
  },
  ca12_pub_2m_call_function: {
    answerText:
      'A function in PHP is called (invoked) by writing its name followed by parentheses containing any required arguments.',
    answerCode: `function greet() {\n    echo "Welcome!";\n}\ngreet(); // Function call`,
  },
  ca12_pub_2m_tcpip_layers: {
    answerPoints: [
      '1. Network Access Layer (Link Layer)',
      '2. Internet Layer',
      '3. Transport Layer',
      '4. Application Layer',
    ],
  },
  ca12_pub_2m_while_vs_dowhile: {
    answerTables: [
      {
        headers: ['while Loop', 'do...while Loop'],
        rows: [
          ['Entry-check loop: condition is tested before executing the loop body.', 'Exit-check loop: condition is tested after executing the loop body.'],
          ['If the condition is initially false, the body never executes.', 'The loop body executes at least once even if the condition is false.'],
        ],
      },
    ],
  },
  ca12_pub_2m_fopen_syntax: {
    answerCode: `$file_Object = fopen("filename", "mode") or die("Unable to open file!");\n\n// Example:\n$myfile = fopen("student.txt", "r") or die("Unable to open file!");`,
  },
  ca12_pub_2m_hackers: {
    answerText:
      'Hackers are skilled programmers who explore computer systems and networks. While ethical hackers (white hats) test security for protection, malicious hackers (black hats/crackers) exploit vulnerabilities to steal data or disrupt services.',
  },
  ca12_pub_2m_fclose_syntax: {
    answerCode: `fclose($file_Object);\n\n// Example:\n$myfile = fopen("student.txt", "r");\nfclose($myfile);`,
  },
  ca12_pub_2m_mar25_q90: {
    answerText:
      'PHP function names are case-insensitive, so Greeting("world") invokes greeting($name) and prints:',
    answerCode: `Hello, world!`,
  },
  ca12_pub_2m_tampering: {
    answerText:
      'Tampering (Data Tampering) is an E-Commerce security threat in which an unauthorized attacker intercepts and alters or corrupts data, prices, or transaction messages in transit over the network.',
  },
  ca12_pub_2m_expand_gprs_gsm: {
    answerPoints: [
      '(i) GPRS — General Packet Radio Service',
      '(ii) TCP — Transmission Control Protocol',
      '(iii) GSM — Global System for Mobile Communications',
      '(iv) IP — Internet Protocol',
    ],
  },
  ca12_pub_2m_mar26_q108: {
    answerText:
      'Because $x is 1 and neither case 2 nor case 3 matches, the default block executes (even though "Case" is case-insensitive in PHP):',
    answerCode: `x is not equal to 2, 3`,
  },
  ca12_pub_2m_if_syntax: {
    answerCode: `if (condition) {\n    // code to execute if condition is true;\n}`,
  },
  ca12_pub_2m_jun26_q117: {
    answerText: 'The function addNumbers(10, 40) adds $x = 10 and $y = 40 and prints:',
    answerCode: `50`,
  },

  // ==================== CUSTOM 3-MARK ANSWERS ====================
  ca12_pub_3m_animation_types: {
    answerText:
      'Animation is the process of displaying still images rapidly in sequence (16+ frames/sec) to create an illusion of continuous movement.',
    answerPoints: [
      '1. Path Animation: Moves an object along a predetermined path across a fixed background.',
      '2. Frame Animation (Cel Animation): Changes multiple objects simultaneously across consecutive frames where each frame differs slightly.',
      'Can be built in 2D (X and Y coordinates) or 3D (X, Y, and Z coordinates).',
    ],
  },
  ca12_pub_3m_web_server_browser: {
    answerPoints: [
      'Web Server: A computer program and hardware system that stores website files (HTML, PHP, images, databases), processes HTTP requests from clients, and delivers web pages.',
      'Web Browser: A client application (e.g., Chrome, Firefox, Edge) that sends HTTP requests to web servers, interprets HTML/CSS/JS responses, and renders pages for the user.',
    ],
  },
  ca12_pub_3m_edi_components: {
    answerPoints: [
      '1. Standard Document Format (e.g., EDIFACT / ANSI X12)',
      '2. Translator Software (converts internal data to/from EDI format)',
      '3. Communication Software & Network (VAN, Internet, or direct link)',
      '4. Trading Partners (sender and receiver organizations)',
    ],
  },
  ca12_pub_3m_loop_features: {
    answerPoints: [
      'Initialization: Sets the initial value of the loop counter variable once.',
      'Condition Checking: Evaluates a Boolean expression to decide whether the loop continues or stops.',
      'Increment / Decrement: Updates the loop variable after each pass so the loop terminates cleanly.',
      'Eliminates code duplication and automates repetitive array/data processing.',
    ],
  },
  ca12_pub_3m_crypto_mining: {
    answerText:
      'Cryptocurrency mining is the computational process of verifying blockchain transactions using cryptographic hash puzzles and adding verified transaction blocks to the distributed ledger, rewarding miners with new coins.',
  },
  ca12_pub_3m_sql_commands_types: {
    answerPoints: [
      '1. DDL (Data Definition Language): CREATE, ALTER, DROP — defines or modifies database structure.',
      '2. DML (Data Manipulation Language): INSERT, UPDATE, DELETE — manipulates table records.',
      '3. DQL (Data Query Language): SELECT — retrieves records from tables.',
      '4. DCL (Data Control Language): GRANT, REVOKE — manages user access permissions.',
      '5. TCL (Transaction Control Language): COMMIT, ROLLBACK, SAVEPOINT — manages transactions.',
    ],
  },
  ca12_pub_3m_resize_text_block: {
    answerPoints: [
      '1. Select the Pointer tool from the PageMaker Toolbox and click the text block to display its windowshade handles and corner handles.',
      '2. Drag a corner or side handle inward/outward to change the width or height of the text block.',
      '3. Drag the bottom windowshade handle upward to hide text (creating an overflow red triangle ▼) or downward to reveal more text.',
    ],
  },
  ca12_pub_3m_php_func_types: {
    answerText: 'PHP functions are divided into two main categories:',
    answerPoints: [
      '1. Built-in (Pre-defined) Functions: Ready-to-use functions built into PHP such as echo(), strlen(), count(), and date().',
      '2. User-defined Functions: Custom blocks of reusable code created by the programmer using the function keyword.',
      '3. Parameterized Functions: Functions that accept input arguments to process dynamic values.',
    ],
  },
  ca12_pub_3m_ecom_models_class: {
    answerPoints: [
      'B2B (Business-to-Business), B2C (Business-to-Consumer), B2G (Business-to-Government)',
      'C2B (Consumer-to-Business), C2C (Consumer-to-Consumer), C2G (Consumer-to-Government)',
      'G2B (Government-to-Business), G2C (Government-to-Consumer), G2G (Government-to-Government)',
    ],
  },
  ca12_pub_3m_edi_types: {
    answerText: 'EDI (Electronic Data Interchange) is the computer-to-computer exchange of business documents in a standard electronic format.',
    answerPoints: [
      '1. Direct EDI (Point-to-Point)',
      '2. EDI via VAN (Value Added Network)',
      '3. EDI via FTP/VPN, SFTP, FTPS',
      '4. Web EDI (browser-based)',
      '5. Mobile EDI',
    ],
  },
  ca12_pub_3m_array_notes: {
    answerText:
      'An Array in PHP is a single variable capable of holding multiple values at the same time. PHP provides three types of arrays:',
    answerPoints: [
      '1. Indexed Array: Elements are stored with numeric indices starting at 0.',
      '2. Associative Array: Elements are stored as named Key => Value pairs.',
      '3. Multi-dimensional Array: An array containing one or more nested arrays.',
    ],
  },
  ca12_pub_3m_switch_notes: {
    answerText:
      'The switch statement evaluates an expression once and matches its value against multiple case blocks, executing the matching block until a break statement is reached (or default if no case matches).',
    answerCode: `switch ($day) {\n    case 1: echo "Monday"; break;\n    case 2: echo "Tuesday"; break;\n    default: echo "Other day";\n}`,
  },
  ca12_pub_3m_fibre_types: {
    answerPoints: [
      '1. Single-mode Fibre Optic Cable: Uses a narrow core (~9 microns) and laser light source for long-distance, high-bandwidth communication.',
      '2. Multi-mode Fibre Optic Cable: Uses a wider core (~50–62.5 microns) and LED light source for shorter LAN/building connections.',
    ],
  },
  ca12_pub_3m_php_operators: {
    answerText: 'PHP operators perform operations on variables and values. Main categories:',
    answerPoints: [
      'Arithmetic (+, -, *, /, %)',
      'Assignment (=, +=, -=, *=)',
      'Comparison (==, ===, !=, <, >)',
      'Increment/Decrement (++, --), Logical (&&, ||, !), and String (., .=) operators.',
    ],
  },
  ca12_pub_3m_if_vs_ifelseif: {
    answerTables: [
      {
        headers: ['if Statement', 'if...elseif...else Statement'],
        rows: [
          ['Tests only a single condition.', 'Tests multiple conditions sequentially in a ladder.'],
          ['Executes the block if true; does nothing if false.', 'Executes the first true branch, or the else block if all conditions fail.'],
        ],
      },
    ],
  },
  ca12_pub_3m_arpanet_stp_usb: {
    answerPoints: [
      'ARPANET — Advanced Research Projects Agency Network',
      'STP — Shielded Twisted Pair',
      'USB — Universal Serial Bus',
    ],
  },
  ca12_pub_3m_may22_q36: {
    answerText: 'The foreach loop iterates through array $S (after correcting PHP tag typos <?php and ?>) and outputs each element on a new line:',
    answerCode: `11\n333\n7777`,
  },
  ca12_pub_3m_multimedia_formats: {
    answerPoints: [
      'Text Formats: RTF (Rich Text Format), Plain Text (.txt).',
      'Image Formats: TIFF, BMP, GIF, JPEG, TGA, PNG.',
      'Audio Formats: WAV, MP3, OGG, AIFF, WMA.',
      'Video Formats: AVI, MPEG.',
    ],
  },
  ca12_pub_3m_comparison_op: {
    answerText:
      'Comparison operators in PHP compare two values (number or string) and return a Boolean result (true or false). Examples: == (equal), === (identical value & type), != (not equal), < (less than), > (greater than), <=, >=.',
  },
  ca12_pub_3m_attributes_types: {
    answerPoints: [
      '1. Key Attribute: Uniquely identifies an entity.',
      '2. Simple Attribute: Cannot be subdivided (e.g., Age).',
      '3. Composite Attribute: Can be divided into sub-parts (e.g., Name → First Name, Last Name).',
      '4. Single-Valued vs Multi-Valued Attributes: Holds one value (DOB) vs multiple values (Phone Numbers).',
    ],
  },
  ca12_pub_3m_3d_secure_3m: {
    answerPoints: [
      '3D-Secure is an XML-based authentication protocol designed to protect online credit/debit card transactions.',
      'It operates across three domains: (1) Acquirer Domain (merchant & bank), (2) Issuer Domain (card-issuing bank), and (3) Interoperability Domain (card network infrastructure).',
      'Examples include Verified by Visa and MasterCard SecureCode using OTP/password verification.',
    ],
  },
  ca12_pub_3m_jul22_q45: {
    answerText: '$x[2] is 30, which is assigned to $y[1] and then to $z. Output:',
    answerCode: `sum30Rupees`,
  },
  ca12_pub_3m_file_handling_short: {
    answerPoints: [
      'fopen(): Opens a file in a specified mode (r, w, a, etc.) and returns a file handle.',
      'fread() / fgets(): Reads content from an opened file.',
      'fwrite(): Writes string content into an opened file.',
      'fclose(): Closes an active file handle to release system resources.',
    ],
  },
  ca12_pub_3m_internet_disadv: {
    answerPoints: [
      'Spread of malware, viruses, phishing, and cybercrime attacks.',
      'Wastage of time, distraction, and addiction among students and employees.',
      'Loss of personal privacy and risk of identity theft or unverified misinformation.',
    ],
  },
  ca12_pub_3m_b2c_module: {
    answerText:
      'B2C (Business-to-Consumer) is an E-Commerce model in which businesses sell products or digital services directly to individual consumers over the Internet (e.g., Amazon, Flipkart), acting as an online storefront.',
  },
  ca12_pub_3m_mar23_q54: {
    answerText: '$c = (5 + 10) * 5 = 15 * 5 = 75. Output:',
    answerCode: `75`,
  },
  ca12_pub_3m_ai_meaning: {
    answerText:
      'Artificial Intelligence (AI) is a branch of computer science that enables computer systems and networks to simulate human intelligence — learning from data, recognizing patterns, reasoning, predicting network behaviour, and automating security or routing decisions.',
  },
  ca12_pub_3m_jun23_q63: {
    answerText: 'Calling welcome() executes the three echo statements separated by <br>:',
    answerCode: `Welcome to PHP programming!\nDear students \nGive your best in your exams. `,
  },
  ca12_pub_3m_mar24_q72: {
    answerText: 'The foreach loop prints each key and value separated by "=>" on a new line:',
    answerCode: `a=>10\nb=>20\nc=>30`,
  },
  ca12_pub_3m_mar25_q86: {
    answerText: 'Since $x = 5 matches case 5, it executes and stops at break:',
    answerCode: `x is equal to 5`,
  },
  ca12_pub_3m_mysqli_query_syntax: {
    answerCode: `mysqli_query($connection, $sql_query);\n\n// Example:\n$conn = mysqli_connect("localhost", "root", "", "school");\n$result = mysqli_query($conn, "SELECT * FROM student");`,
  },
  ca12_pub_3m_image_types: {
    answerPoints: [
      '1. Raster (Bitmap) Images: Composed of a grid of tiny colored dots called pixels (e.g., JPEG, PNG, GIF, BMP, TIFF).',
      '2. Vector Images: Composed of mathematical geometric shapes such as lines, curves, and polygons that scale without losing quality (e.g., SVG, EPS, CDR).',
    ],
  },
  ca12_pub_3m_jun25_q99: {
    answerText: 'Adding $x = 20 and $y = 30 produces (assuming standard semicolons):',
    answerCode: `50`,
  },
  ca12_pub_3m_mar26_q103: {
    answerText: 'String concatenation ($a . $b) joins "Hello" and "World" in $c (note: no echo statement is included, so $c holds "HelloWorld" / displayed output if echoed would be HelloWorld):',
    answerCode: `HelloWorld`,
  },
  ca12_pub_3m_mar26_q108: {
    answerText: 'The for loop prints $i from 5 down to 2 (stops when $i is 1 because condition is $i > 1):',
    answerCode: `5\n4\n3\n2`,
  },
  ca12_pub_3m_jun26_q117: {
    answerCode: `<?php\n$arr = array("a" => 1, "b" => 1, "c" => 1);\nforeach ($arr as $key => $val) {\n    echo $key . " => " . $val . "<br>";\n}\n?>`,
  },

  // ==================== CUSTOM 5-MARK ANSWERS ====================
  ca12_pub_5m_array_multidim: {
    answerText:
      'An Array in PHP is a composite variable that stores multiple values under one name. A Multi-dimensional Array is an array containing one or more nested arrays.',
    answerPoints: [
      'Each inner array holds related fields such as a student row (Name, Tamil, English).',
      'Elements are accessed using two or more indices: $array[row][column].',
    ],
    answerCode: `<?php\n$students = array(\n    array("Iniyan", 95, 98),\n    array("Kavin", 88, 92),\n    array("Malar", 94, 96)\n);\necho $students[0][0] . " - " . $students[0][2]; // Output: Iniyan - 98\n?>`,
  },
  ca12_pub_5m_file_handling: {
    answerText: 'PHP provides built-in functions to create, open, read, write, and close files on the web server:',
    answerSections: [
      {
        heading: '1. Opening a File — fopen()',
        text: 'Opens a file in a specific mode ("r" read, "w" write, "a" append) and returns a file handle.',
        code: `$myfile = fopen("student.txt", "r") or die("Unable to open file!");`,
      },
      {
        heading: '2. Reading a File — fread() / fgets()',
        text: 'fread() reads a specified number of bytes; filesize() supplies the total file size.',
        code: `echo fread($myfile, filesize("student.txt"));`,
      },
      {
        heading: '3. Writing to a File — fwrite()',
        text: 'Writes text data to an opened file.',
        code: `$f = fopen("newfile.txt", "w");\nfwrite($f, "Hello PHP");`,
      },
      {
        heading: '4. Closing a File — fclose()',
        text: 'Closes an open file handle and frees resources.',
        code: `fclose($myfile);`,
      },
    ],
  },
  ca12_pub_5m_ecom_adv_disadv: {
    answerSections: [
      {
        heading: 'Advantages to Consumers',
        points: [
          '24×7 shopping convenience from anywhere without visiting physical stores.',
          'Wide choice of products and easy price comparison across multiple vendors.',
          'Time and travel savings with home delivery and digital payment options.',
          'Access to instant customer reviews, discounts, and digital goods.',
        ],
      },
      {
        heading: 'Disadvantages to Consumers',
        points: [
          'Inability to physically inspect, touch, or try products before buying.',
          'Security risks such as phishing, card fraud, and data breaches.',
          'Delivery delays, shipping charges, or difficulty returning damaged goods.',
        ],
      },
    ],
  },
  ca12_pub_5m_digsig_vs_cert: {
    answerTables: [
      {
        headers: ['Feature', 'Digital Signature', 'Digital Certificate'],
        rows: [
          ['Purpose', 'Verifies authenticity and integrity of an electronic document/message.', 'Verifies identity of a user, website, or organization using public key binding.'],
          ['Created By', 'Generated by the sender using their private key.', 'Issued and digitally signed by a trusted Certificate Authority (CA).'],
          ['Mechanism', 'Encrypts message hash with sender private key.', 'Binds subject name, public key, validity period, and CA signature.'],
          ['Primary Role', 'Ensures non-repudiation and tamper detection.', 'Establishes trust for SSL/TLS websites and public keys.'],
        ],
      },
    ],
  },
  ca12_pub_5m_multimedia_steps: {
    answerPoints: [
      '1. Conceptual Analysis and Planning: Define goals, target audience, budget, and theme.',
      '2. Project Design: Create structure, navigation flow, and storyboard layout.',
      '3. Pre-production: Gather hardware, software, script, and raw media elements.',
      '4. Budgeting & Production: Assemble text, graphics, audio, video, and animation.',
      '5. Testing (Alpha & Beta): Verify navigation, links, and media playback on target systems.',
      '6. Documentation & Delivery: Prepare user manual and distribute via CD/DVD/Web.',
    ],
  },
  ca12_pub_5m_form_handling_php: {
    answerSections: [
      {
        heading: 'Basic Form Handling in PHP',
        text: 'HTML forms collect user input via controls (<input>, <select>, <textarea>) and submit it to a PHP script specified in the action attribute using GET or POST methods.',
        points: [
          '$_GET: Collects data sent in URL query strings (visible in URL, suitable for non-sensitive searches).',
          '$_POST: Collects data sent in HTTP request body (secure for passwords and large data).',
          'Server-side validation uses isset(), empty(), htmlspecialchars(), and filter_var() before processing.',
        ],
        code: `<form method="post" action="process.php">\n  Name: <input type="text" name="uname">\n  <input type="submit">\n</form>\n\n<?php\n$name = $_POST["uname"];\necho "Welcome " . $name;\n?>`,
      },
    ],
  },
  ca12_pub_5m_account_transfer: {
    answerText:
      'Electronic Account Transfer (EFT) is the digital transfer of funds directly from one bank account to another without paper checks.',
    answerPoints: [
      '1. ECS (Electronic Clearing Services): Automated bulk credit/debit transfers (salaries, utility bills, EMIs).',
      '2. EFT / NEFT (National Electronic Funds Transfer): Batch-wise bank-to-bank online funds transfer across India.',
      '3. RTGS (Real Time Gross Settlement): Instant high-value fund transfer settled individually in real time.',
      '4. IMPS (Immediate Payment Service): 24×7 instant inter-bank mobile/online transfer.',
    ],
  },
  ca12_pub_5m_ecom_growth: {
    answerPoints: [
      '1. First Wave (1995–2003): Dominated by large US dotcom firms; websites mostly in English; limited dial-up Internet access and dotcom bubble/burst (2000–2002).',
      '2. Second Wave (2004–2009): Global expansion in multiple languages; broadband growth, B2B/B2C maturity, and secure online payments.',
      '3. Third Wave (2010–Present): Driven by mobile devices (smartphones/apps), social commerce, cloud computing, UPI/e-wallets, and Web 3.0.',
    ],
  },
  ca12_pub_5m_conditional_funcs: {
    answerText:
      'Conditional statements in PHP alter program flow by choosing which block of code to execute based on Boolean conditions:',
    answerPoints: [
      '1. if statement: Executes a block only if the condition is true.',
      '2. if...else statement: Executes one block when true and another when false.',
      '3. if...elseif...else statement: Evaluates multiple conditions sequentially until one matches.',
      '4. switch statement: Selects one among many fixed case blocks based on a variable or expression.',
    ],
  },
  ca12_pub_5m_card_compare: {
    answerTables: [
      {
        headers: ['Feature', 'Credit Card', 'Debit Card', 'Stored Value Card'],
        rows: [
          ['Payment Timing', 'Pay Later (monthly bill).', 'Pay Now (immediate deduction).', 'Pay Before (prepaid balance).'],
          ['Source of Funds', 'Bank credit limit / loan.', 'Linked bank savings/current account.', 'Pre-loaded monetary value on the card.'],
          ['Interest / Fee', 'Interest charged on unpaid balance.', 'No interest; spending limited to balance.', 'No interest; stops working when balance reaches zero.'],
        ],
      },
    ],
  },
  ca12_pub_5m_may22_q18a: {
    answerCode: `<?php\n$n = 15;\nif ($n % 3 == 0) {\n    echo "DIVISIBLE BY 3";\n} else {\n    if ($n % 2 == 0) {\n        echo "EVEN NUMBER";\n    } else {\n        echo "ODD NUMBER";\n    }\n}\n?>`,
  },
  ca12_pub_5m_domain_namespace: {
    answerText:
      'Domain Name Space is a hierarchical tree structure used by DNS to organize all domain names on the Internet.',
    answerPoints: [
      'Root (.) sits at the top of the inverted tree.',
      'Top-Level Domains (TLDs) branch under root (e.g., .com, .edu, .org, .in).',
      'Second-Level Domains and Subdomains branch further down (e.g., tn.gov.in, school.edu.in).',
      'Each node has a label up to 63 characters; full path separated by dots (.).',
    ],
  },
  ca12_pub_5m_db_keys: {
    answerText: 'A Key in DBMS is an attribute or group of attributes that uniquely identifies tuples (rows) or connects tables.',
    answerPoints: [
      '1. Super Key: Any set of attributes that uniquely identifies a row.',
      '2. Candidate Key: A minimal super key with no redundant attributes.',
      '3. Primary Key: The selected candidate key used to uniquely identify each record (NOT NULL, unique).',
      '4. Foreign Key: An attribute referencing the Primary Key of another table to link tables.',
      '5. Composite Key: A primary key composed of two or more attributes.',
    ],
  },
  ca12_pub_5m_may22_q20b: {
    answerCode: `<?php\n$nums = range(3, 15, 2);\nforeach ($nums as $n) {\n    echo $n . "<br>";\n}\n?>`,
  },
  ca12_pub_5m_ssl_explain: {
    answerText:
      'SSL (Secure Sockets Layer) is a cryptographic security protocol that creates an encrypted link between a web server and a client browser, ensuring confidential data transmission.',
    answerPoints: [
      'Developed by Netscape; websites using SSL start with https:// and show a padlock icon.',
      'Uses asymmetric cryptography (handshake) to exchange a symmetric session key securely.',
      'Protects passwords, credit card numbers, and personal data against eavesdropping and tampering.',
    ],
  },
  ca12_pub_5m_smart_card: {
    answerText:
      'A Smart Card is a plastic card embedded with an integrated microprocessor chip or memory chip that securely stores and processes data.',
    answerPoints: [
      '1. Contact Smart Card: Requires physical insertion into a card reader so electrical contact pads touch the chip.',
      '2. Contactless Smart Card: Communicates wirelessly using RFID / NFC radio waves when tapped near a reader (e.g., metro cards, tap-to-pay cards).',
    ],
  },
  ca12_pub_5m_network_uses_bhm: {
    answerSections: [
      {
        heading: '1. Business Networks',
        text: 'Enables rapid resource sharing (printers, servers), B2B communication, VoIP/video conferencing, and centralized databases.',
      },
      {
        heading: '2. Home Networks',
        text: 'Connects laptops, smartphones, and smart TVs to share broadband Internet, media streaming, online learning, and e-commerce.',
      },
      {
        heading: '3. Mobile Networks',
        text: 'Allows wireless roaming across cell towers for voice calls, messaging, GPS navigation, mobile banking, and anytime data access.',
      },
    ],
  },
  ca12_pub_5m_block_to_frame: {
    answerPoints: [
      '1. Draw a frame of the desired shape using a Frame tool (Rectangle/Ellipse/Polygon frame tool).',
      '2. Select the existing text block using the Pointer tool.',
      '3. Hold Shift and click the empty frame so both the text block and frame are selected.',
      '4. Choose Element → Frame → Attach Content from the menu bar to move the text into the frame.',
    ],
  },
  ca12_pub_5m_loops_in_array: {
    answerText:
      'Loops allow PHP scripts to traverse every element of an indexed, associative, or multidimensional array automatically:',
    answerCode: `<?php\n$fruits = array("Apple", "Mango", "Banana");\n// Using for loop (indexed)\nfor ($i = 0; $i < count($fruits); $i++) {\n    echo $fruits[$i] . "<br>";\n}\n// Using foreach loop\nforeach ($fruits as $f) {\n    echo $f . "<br>";\n}\n?>`,
  },
  ca12_pub_5m_mar23_q30a: {
    answerText: 'Since $Student_Mark (70) >= $Pass_Mark (35) is true, the if block executes and displays:',
    answerCode: `The Student is eligible for promotion`,
  },
  ca12_pub_5m_multimedia_process: {
    answerPoints: [
      '1. Conceptual Analysis & Planning: Identify theme, audience, and budget.',
      '2. Project Design & Storyboarding: Map navigation and screen layouts.',
      '3. Pre-production & Media Acquisition: Prepare text, images, audio, and video assets.',
      '4. Authoring & Integration: Combine building blocks with interactive controls.',
      '5. Testing & Delivery: Conduct alpha/beta testing and deploy final product.',
    ],
  },
  ca12_pub_5m_mobile_dev_merits: {
    answerSections: [
      {
        heading: 'Development of Mobile Networks',
        text: 'Evolved from 1G (analog voice) → 2G (GSM digital voice/SMS) → 3G (mobile broadband) → 4G (LTE high-speed video/VoIP) → 5G (ultra-low latency IoT).',
      },
      {
        heading: 'Merits & Demerits',
        points: [
          'Merits: Anytime-anywhere connectivity, rapid emergency communication, mobile banking, and GPS services.',
          'Demerits: Signal interference, battery dependency, cybersecurity/privacy threats, and tower installation costs.',
        ],
      },
    ],
  },
  ca12_pub_5m_mar25_q50b: {
    answerCode: `<?php\nfor ($i = 10; $i >= 1; $i--) {\n    echo $i . "<br>";\n}\n?>`,
  },
  ca12_pub_5m_mar26_q60b: {
    answerPoints: [
      '(i) $a % $b (5 % 2) → 1',
      '(ii) 5 == 5.0 → true (1) — equal in value',
      '(iii) 5 === 5.0 → false (empty/0) — different data types (int vs float)',
      '(iv) (5 > 3) && (5 > 7) → false (true && false)',
      '(v) !(5 > 3) → false (!(true))',
    ],
  },
  ca12_pub_5m_ethernet_wiring_colors: {
    answerText:
      'Ethernet RJ-45 cables follow two TIA/EIA-568 wiring standards (T-568A and T-568B). Straight-through cables use T-568B on both ends; crossover cables use T-568A on one end and T-568B on the other.',
    answerTables: [
      {
        headers: ['Pin', 'T-568A Colour', 'T-568B Colour'],
        rows: [
          ['Pin 1', 'White / Green', 'White / Orange'],
          ['Pin 2', 'Green', 'Orange'],
          ['Pin 3', 'White / Orange', 'White / Green'],
          ['Pin 4', 'Blue', 'Blue'],
          ['Pin 5', 'White / Blue', 'White / Blue'],
          ['Pin 6', 'Orange', 'Green'],
          ['Pin 7', 'White / Brown', 'White / Brown'],
          ['Pin 8', 'Brown', 'Brown'],
        ],
      },
    ],
  },
  ca12_pub_5m_ecom_models_5: {
    answerPoints: [
      '(1) C2B (Consumer-to-Business): Consumers name prices or provide services/products to businesses (e.g., freelance portals, reverse auctions).',
      '(2) C2C (Consumer-to-Consumer): Individual consumers buy and sell directly with each other online (e.g., OLX, eBay).',
      '(3) B2G (Business-to-Government): Businesses supply products, software, or services to government agencies (e.g., GeM portal).',
      '(4) B2C (Business-to-Consumer): Businesses sell goods directly to individual customers via online stores (e.g., Amazon, Flipkart).',
      '(5) G2B (Government-to-Business): Governments provide online tenders, tax filing, and licensing portals to businesses.',
    ],
  },
  ca12_pub_2m_flame_wars: {
    answerText:
      'Flame wars are heated, hostile arguments or personal attacks exchanged between users in an online discussion forum, chat room, or social network thread when differing viewpoints escalate beyond constructive debate.',
  },
  ca12_pub_5m_text_block_create_move: {
    answerSections: [
      {
        heading: 'Text Block',
        text: 'A Text Block in Adobe PageMaker holds typed, pasted, or imported text bounded by top and bottom horizontal windowshade handles.',
      },
      {
        heading: 'Creating a Text Block',
        points: [
          '1. Select the Text tool (T) from the Toolbox (cursor changes to an I-beam).',
          '2. Click anywhere on the page or pasteboard, or drag to define the block width, and type the text.',
        ],
      },
      {
        heading: 'Moving a Text Block',
        points: [
          '1. Select the Pointer tool from the Toolbox and click the text block to display its windowshade handles.',
          '2. Position the pointer inside the text block (not on the handles), press and hold the mouse button until the cursor turns into a four-headed arrow, and drag the block to the desired location.',
        ],
      },
    ],
  },
  ca12_pub_5m_php_func_types: {
    answerSections: [
      {
        heading: '1. Built-in (Pre-defined) Functions',
        text: 'Ready-made functions built into the PHP core library for strings, math, arrays, dates, and files (e.g., strlen(), count(), date(), fopen()).',
      },
      {
        heading: '2. User-defined Functions',
        text: 'Custom reusable code blocks created by the programmer using the function keyword to perform specific tasks.',
        code: `function greet() {\n    echo "Welcome to PHP!";\n}\ngreet();`,
      },
      {
        heading: '3. Parameterized Functions',
        text: 'User-defined functions that accept input arguments inside parentheses so the same logic works dynamically on different values.',
        code: `function add($a, $b) {\n    return $a + $b;\n}\necho add(15, 25); // Output: 40`,
      },
    ],
  },
  ca12_pub_5m_while_loop: {
    answerText:
      'The while loop in PHP is an entry-check looping structure that evaluates a Boolean condition before each iteration and repeatedly executes the loop body as long as the condition remains true.',
    answerCode: `// Syntax:\nwhile (condition) {\n    // code to be executed;\n}\n\n// Example: Print numbers 1 to 5\n<?php\n$i = 1;\nwhile ($i <= 5) {\n    echo $i . "<br>";\n    $i++;\n}\n?>`,
  },
};
