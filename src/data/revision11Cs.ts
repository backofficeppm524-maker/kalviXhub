import { LessonQuickRevision } from '../types/cs';

export const REVISION_11_CS: LessonQuickRevision[] = [
  {
    lessonId: 1,
    keyConceptsTa: [
      'கணிப்பொறியின் 6 தலைமுறைகள்: 1. வெற்றிடக் குழாய் (ENIAC), 2. திரிதடையம் (IBM 1401), 3. ஒருங்கிணைந்த சுற்று (IC), 4. நுண்செயலி (VLSI), 5. மீப்பெரு அளவு ஒருங்கிணைப்பு (ULSI / AI), 6. நரம்பியல் வலைப்பின்னல்.',
      'CPU-வின் முக்கியப் பகுதிகள்: கட்டுப்பாட்டகம் (CU), கணித ஏரணச் செயலகம் (ALU) மற்றும் பதிவேடுகள் (Registers).',
      'தரவு (Data) என்பது மூலச் செய்திகள்; தகவல் (Information) என்பது செயல்படுத்தப்பட்ட அர்த்தமுள்ள வெளியீடு.',
      'Cold Booting (மின்சாரம் நிறுத்தி மறுதொடக்கம்) vs Warm Booting (Ctrl + Alt + Del மூலம் மறுதொடக்கம்).',
    ],
    keyConceptsEn: [
      'Six Generations: 1st Vacuum Tubes, 2nd Transistors, 3rd Integrated Circuits (IC), 4th Microprocessors (VLSI), 5th ULSI & AI, 6th Neural Networks.',
      'CPU consists of Control Unit (CU), Arithmetic and Logic Unit (ALU), and internal Registers.',
      'Data is raw facts/figures; Information is processed, meaningful output used for decisions.',
      'Cold Booting starts from power-off (runs POST); Warm Booting restarts an already running system.',
    ],
    syntaxReminders: [
      {
        labelTa: 'IPO சுழற்சி (கணிப்பொறி செயல்பாடு)',
        labelEn: 'IPO Cycle (Computer Operation)',
        code: 'Input (தரவு) ──▶ Process (CPU: CU + ALU + Memory) ──▶ Output (தகவல்)',
        noteTa: 'POST (Power-On Self Test) ROM-ல் உள்ள BIOS மூலம் இயங்கும்.',
        noteEn: 'POST runs automatically via BIOS stored in ROM during booting.',
      },
      {
        labelTa: 'நினைவக அலகுகள்',
        labelEn: 'Memory Units Quick Scale',
        code: '1 Bit (0 or 1) | 4 Bits = 1 Nibble | 8 Bits = 1 Byte\n1 KB = 1024 Bytes | 1 MB = 1024 KB | 1 GB = 1024 MB',
      },
    ],
    examTipsTa: '6 தலைமுறைகளின் முதன்மைக் கூறுகள் மற்றும் Cold vs Warm Booting 3/5 மதிப்பெண்ணுக்கு மிகவும் முக்கியம்.',
    examTipsEn: 'Memorize primary components of all 6 generations and Cold vs Warm booting differences.',
  },
  {
    lessonId: 2,
    keyConceptsTa: [
      'எண்முறை அடிமானங்கள் (Radix): இருநிலை (Base 2), எண்ணிலை (Base 8), பதின்மம் (Base 10), பதினாறு நிலை (Base 16: 0–9, A–F).',
      '1-ன் நிரப்பி (1s Complement): 0-ஐ 1-ஆகவும், 1-ஐ 0-ஆகவும் மாற்றுதல். 2-ன் நிரப்பி = 1-ன் நிரப்பி + 1.',
      'குறியீடு முறைகள்: BCD, ASCII (7-bit), EBCDIC (8-bit), ISCII, Unicode (உலக மொழிகள் & தமிழ்).',
      'அடிப்படை தருக்க வாயில்கள்: AND, OR, NOT; தருவிக்கப்பட்ட & பொதுமை வாயில்கள்: NAND, NOR, XOR, XNOR.',
    ],
    keyConceptsEn: [
      'Number System Bases: Binary (2), Octal (8), Decimal (10), Hexadecimal (16: digits 0–9 & A–F).',
      "1's Complement flips every bit (0→1, 1→0); 2's Complement adds 1 to the 1's Complement.",
      'Character Encodings: BCD, ASCII (7-bit), EBCDIC (8-bit), ISCII (Indian scripts), Unicode.',
      'Basic Logic Gates: AND, OR, NOT. Universal Gates: NAND, NOR. Derived: XOR, XNOR.',
    ],
    syntaxReminders: [
      {
        labelTa: '2-ன் நிரப்பி & எண் மாற்ற சூத்திரம்',
        labelEn: "2's Complement & Conversion Rules",
        code: "1's Complement(x) = Invert bits of x\n2's Complement(x) = 1's Complement(x) + 1\nBinary → Octal: Group by 3 bits | Binary → Hex: Group by 4 bits",
      },
      {
        labelTa: 'தருக்க வாயில்களின் பூலியன் சமன்பாடுகள்',
        labelEn: 'Boolean Expressions of Logic Gates',
        code: "AND: Y = A · B       | NAND: Y = (A · B)'\nOR : Y = A + B       | NOR : Y = (A + B)'\nNOT: Y = A'          | XOR : Y = A ⊕ B = A'B + AB'",
      },
    ],
  },
  {
    lessonId: 3,
    keyConceptsTa: [
      'நுண்செயலி (Microprocessor): கடிகார வேகம் (Clock Speed), சொல் அளவு (Word Size), கட்டளைத் தொகுதி (Instruction Set) ஆகியவை முக்கிய பண்புகள்.',
      'RISC (குறைந்த கட்டளைகள், வேகமானது) vs CISC (பல்வகை சிக்கலான கட்டளைகள்).',
      'நினைவகப் படிநிலை (வேகம் அதிகம் → குறைவு): பதிவேடு → கேஷ் (Cache) → முதன்மை நினைவகம் (RAM) → துணை நினைவகம் (SSD/HDD).',
      'ROM வகைகள்: PROM (ஒருமுறை எழுத), EPROM (UV ஒளியால் அழிக்க), EEPROM (மின்சாரத்தால் அழிக்க).',
    ],
    keyConceptsEn: [
      'Microprocessor metrics: Clock Speed (GHz), Instruction Set, and Word Size (bits processed at once).',
      'RISC uses fewer, fixed-length fast instructions; CISC uses complex multi-cycle instructions.',
      'Memory Hierarchy (fastest to slowest): Registers → Cache → Main Memory (RAM) → Secondary Storage.',
      'ROM variants: PROM (programmable once), EPROM (UV erasable), EEPROM (electrically erasable).',
    ],
    syntaxReminders: [
      {
        labelTa: 'பஸ் வகைகள் & தொடர்பு முகங்கள்',
        labelEn: 'System Buses & Ports Overview',
        code: 'Address Bus (Unidirectional) ─▶ Selects memory location\nData Bus    (Bidirectional)  ─▶ Transfers actual data\nControl Bus                  ─▶ Carries read/write control signals',
      },
      {
        labelTa: 'முதன்மை நினைவக வகைகள்',
        labelEn: 'RAM & Storage Ports',
        code: 'RAM: SRAM (Faster, Cache) vs DRAM (Needs refresh, Main RAM)\nPorts: USB, HDMI (Audio+Video), VGA (Video), RJ45 (Ethernet)',
      },
    ],
  },
  {
    lessonId: 4,
    keyConceptsTa: [
      'இயக்க அமைப்பு (OS) என்பது பயனருக்கும் வன்பொருளுக்கும் இடையே இடைமுகமாகச் செயல்படும் அமைப்பு மென்பொருள்.',
      'செயல் மேலாண்மை நெறிமுறைகள்: FIFO (முதலில் வந்தது முதலில்), SJF (சிறிய பணி முதலில்), Round Robin (நேரப் பகிர்வு), Priority (முன்னுரிமை).',
      'நினைவக மேலாண்மை, கோப்பு மேலாண்மை (FAT / NTFS / ext4), சாதன மேலாண்மை மற்றும் பாதுகாப்பு மேலாண்மை.',
      'பரவல் இயக்க அமைப்பு (Distributed OS) பல இடங்களில் உள்ள தரவுகளை ஒரே தொகுப்பாகக் கையாள உதவுகிறது.',
    ],
    keyConceptsEn: [
      'Operating System (OS) is system software acting as an interface between user and hardware.',
      'CPU Scheduling Algorithms: FIFO (First In First Out), SJF (Shortest Job First), Round Robin (time quantum), Priority.',
      'Core OS Functions: Process, Memory, File, Device, and Security Management.',
      'Distributed OS shares resources across multiple networked nodes transparently.',
    ],
    syntaxReminders: [
      {
        labelTa: 'செயல் மேலாண்மை ஒப்பீடு',
        labelEn: 'Scheduling Policy Summary',
        code: 'FIFO        : Executed in exact arrival queue order\nSJF         : Shortest burst-time process runs first\nRound Robin : Fixed time slice (Quantum) rotated fairly\nPriority    : Highest-priority job preempts lower ones',
      },
    ],
  },
  {
    lessonId: 5,
    keyConceptsTa: [
      'விண்டோஸ் பதிப்புகள்: Windows 95 (Start Menu), XP (ஸ்திரத்தன்மை), Vista (Aero), 7, 8, 10 (Cortana & Edge), 11.',
      'Cut (Ctrl + X) கோப்பை நகர்த்தும்; Copy (Ctrl + C) கோப்பின் நகலை உருவாக்கும்; Paste (Ctrl + V) ஒட்டும்.',
      'Save மாற்றங்களை அதே கோப்பில் சேமிக்கும்; Save As புதிய பெயர்/இடத்தில் சேமிக்க உதவும்.',
      'மறுசுழற்சி பெட்டி (Recycle Bin) நீக்கப்பட்ட கோப்புகளைத் தற்காலிகமாகச் சேமிக்கும் (Shift + Del நிரந்தரமாக நீக்கும்).',
    ],
    keyConceptsEn: [
      'Windows evolution: 95 (Start button), XP, Vista, 7, 8, 10 (Cortana/Edge), and 11.',
      'Cut (Move) removes the source after Paste; Copy creates a duplicate while preserving source.',
      'Save updates the active file; Save As saves under a new filename, path, or format.',
      'Recycle Bin holds deleted files temporarily; Shift + Delete bypasses Recycle Bin permanently.',
    ],
    syntaxReminders: [
      {
        labelTa: 'அத்தியாவசிய விசைப்பலகை குறுக்குவழிகள்',
        labelEn: 'Essential Windows Keyboard Shortcuts',
        code: 'Ctrl + C : Copy   | Ctrl + X : Cut    | Ctrl + V : Paste\nCtrl + Z : Undo   | Ctrl + S : Save   | Ctrl + A : Select All\nF2       : Rename | Del : Recycle Bin | Shift + Del : Permanent Delete',
      },
    ],
  },
  {
    lessonId: 6,
    keyConceptsTa: [
      'நெறிமுறை (Algorithm) என்பது கொடுக்கப்பட்ட உள்ளீட்டிலிருந்து வெளியீட்டைப் பெறும் படிப்படியான வரையறுக்கப்பட்ட வழிமுறை.',
      'விவரக்குறிப்பு (Specification): உள்ளீடு, வெளியீடு மற்றும் உள்ளீடு–வெளியீட்டு உறவைத் தெளிவாகக் குறிப்பிடும் ஒப்பந்தம்.',
      'அருவமாக்கம் (Abstraction): தேவையற்ற விவரங்களை மறைத்து, அத்தியாவசியமான பண்புகளை மட்டும் வெளிப்படுத்துதல்.',
      'மதிப்பிருத்தல் (:=) மாறியின் மதிப்பை மாற்றும்; சமநிலை (==) இரு மதிப்புகள் சமமா எனச் சோதிக்கும்.',
    ],
    keyConceptsEn: [
      'An Algorithm is a finite step-by-step procedure transforming valid inputs into desired outputs.',
      'Specification defines the formal contract between inputs (precondition) and outputs (postcondition).',
      'Abstraction hides implementation complexity and exposes only essential behavioral details.',
      'Assignment (:=) updates state of a variable; Equality (==) checks whether two expressions are equal.',
    ],
    syntaxReminders: [
      {
        labelTa: 'நெறிமுறை விவரக்குறிப்பு வடிவம்',
        labelEn: 'Formal Algorithm Specification Format',
        code: 'algorithm_name (inputs)\n-- inputs : <input condition / domain>\n-- outputs: <required relationship with inputs>',
      },
      {
        labelTa: 'மதிப்பிருத்தல் vs சமநிலை',
        labelEn: 'Assignment vs Equality',
        code: 'x := 5        // Sets variable x to value 5 (changes state)\nx == 5        // Evaluates to True or False (no state change)',
      },
    ],
  },
  {
    lessonId: 7,
    keyConceptsTa: [
      'போலிக் குறிமுறை (Pseudocode): நிரலாக்க மொழி விதிகளின்றி எளிய ஆங்கிலம் & கணிதக் குறியீடுகளில் நெறிமுறையை எழுதும் முறை.',
      'பாய்வுப் படம் (Flowchart): செயல்முறைகளைப் பட வடிவ குறியீடுகளால் (Oval, Parallelogram, Rectangle, Diamond) காட்டும் வரைபடம்.',
      'Case பகுப்பாய்வு பல நிபந்தனைகளுக்கு ஏற்ப வெவ்வேறு பாதைகளைத் தேர்ந்தெடுக்க உதவுகிறது.',
      'மாறி பரிமாற்றம் (Swap) மற்றும் சுழற்சி (Circulate a, b, c) தற்காலிக மாறி (temp) மூலம் செய்யப்படுகிறது.',
    ],
    keyConceptsEn: [
      'Pseudocode mixes natural language and mathematical notation to express algorithms clearly.',
      'Flowchart symbols: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), Diamond (Decision).',
      'Composition combines sequential, conditional (if/else, case), and iterative control flows.',
      'Decomposition breaks a large problem into manageable sub-problems or functions.',
    ],
    syntaxReminders: [
      {
        labelTa: 'பிரிப்பு மற்றும் தேர்வு போலிக் குறிமுறை',
        labelEn: 'Conditional & Case Pseudocode Syntax',
        code: 'if <condition> then\n    S1\nelse\n    S2\n\ncase <expression>\n    c1 : S1\n    c2 : S2\n    else : S3',
      },
      {
        labelTa: 'மதிப்பு பரிமாற்றம் (Swap) & சுழற்சி (Circulate)',
        labelEn: 'Swap & Circulate State Trace',
        code: '-- Swap (a, b):       temp := a; a := b; b := temp\n-- Circulate(a,b,c):  temp := c; c := b; b := a; a := temp',
      },
    ],
  },
  {
    lessonId: 8,
    keyConceptsTa: [
      'மாற்றமிலி (Invariant): ஒரு செயலைச் செய்யும்போதும் மாறாமல் உண்மையாக இருக்கும் பண்பு.',
      'மடக்கு மாற்றமிலி (Loop Invariant): மடக்கின் ஒவ்வொரு சுற்றின் தொடக்கத்திலும் முடிவிலும் உண்மையாக இருக்கும் கூற்று.',
      'தற்சுழற்சி (Recursion): ஒரு செயற்கூறு தன்னைத்தானே மீண்டும் மீண்டும் அழைத்துத் தீர்வு காணும் நுட்பம் (Base Case + Recursive Step).',
      'சதுரங்கப் பலகை & மூலை மூடப்பட்ட கட்டம்: 2^n × 2^n கட்டத்தை L-வடிவ triomino மூலம் நிரப்பத் தற்சுழற்சி பயன்படுகிறது.',
    ],
    keyConceptsEn: [
      'Invariant: A property that remains unchanged throughout execution of an algorithm.',
      'Loop Invariant: Holds true before the loop begins, after each iteration, and upon loop termination.',
      'Recursion solves a problem by reducing it to smaller instances of itself until reaching a Base Case.',
      'Fibonacci F(4) triggers 9 recursive calls; Power(a, n) splits even exponents as a^(n/2) * a^(n/2).',
    ],
    syntaxReminders: [
      {
        labelTa: 'மடக்கு & தற்சுழற்சி வடிவம்',
        labelEn: 'Loop Invariant & Recursive Template',
        code: 'while <condition>\n    -- Loop Invariant holds here\n    <loop body>\n\nfactorial(n):\n    if n == 0 then return 1         // Base Case\n    else return n * factorial(n-1)  // Recursive Step',
      },
    ],
  },
  {
    lessonId: 9,
    keyConceptsTa: [
      'C++ வில்லைகள் (Tokens): சிறப்புச் சொற்கள் (Keywords), குறும்பெயர்கள் (Identifiers), மாறிலிகள் (Literals), நிறுத்தற்குறிகள் (Punctuators), செயற்குறிகள் (Operators).',
      'செயற்குறிகள்: ஒரும (Unary: ++, --), இரும (Binary: +, -, *, /, %, &&, ||), மும்ம (Ternary: ?:).',
      'அடிப்படைத் தரவினங்கள்: int, float, double, char, void, bool.',
      'இனமாற்றம் (Type Conversion): தானியங்கி (Implicit) மற்றும் வெளிப்படை (Explicit: (type) expr).',
    ],
    keyConceptsEn: [
      'C++ Tokens (smallest lexical units): Keywords, Identifiers, Literals/Constants, Punctuators, Operators.',
      'Operators by operand count: Unary (++, --), Binary (+, -, *, /, %), Ternary (?:).',
      'Fundamental Data Types: int, char, float, double, void (plus bool).',
      'Program Errors: Syntax error, Semantic (logic) error, and Run-time error.',
    ],
    syntaxReminders: [
      {
        labelTa: 'அடிப்படை C++ நிரல் & I/O',
        labelEn: 'Standard C++ Skeleton & I/O',
        code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a;\n    cin >> a;\n    cout << "Value = " << a << endl;\n    return 0;\n}',
      },
      {
        labelTa: 'வெளிப்படை இனமாற்றம் & மும்ம செயற்குறி',
        labelEn: 'Type Casting & Ternary Operator',
        code: 'float avg = (float) total / count;   // Explicit Type Casting\nint max = (a > b) ? a : b;           // Conditional Operator ?:',
      },
    ],
  },
  {
    lessonId: 10,
    keyConceptsTa: [
      'தேர்ந்தெடுப்பு கூற்றுகள்: if, if...else, nested if, else-if ladder, switch...case, மும்ம செயற்குறி (?:).',
      'switch கூற்றில் int அல்லது char மதிப்புகள் மட்டுமே அனுமதிக்கப்படும்; break இல்லாவிட்டால் Fall-through ஏற்படும்.',
      'நுழைவு சோதிப்பு மடக்குகள் (Entry-controlled): for, while. வெளியேறல் சோதிப்பு மடக்கு (Exit-controlled): do...while (குறைந்தது 1 முறை இயங்கும்).',
      'தாவல் கூற்றுகள் (Jump statements): break, continue, goto, return.',
    ],
    keyConceptsEn: [
      'Selection statements: if, if...else, else-if ladder, switch...case, ternary operator (?:).',
      'switch accepts only integer/character constants; missing break causes fall-through execution.',
      'Entry-controlled loops (for, while) test condition first; Exit-controlled (do...while) runs at least once.',
      'Jump statements: break (exits loop/switch), continue (skips to next iteration), return, goto.',
    ],
    syntaxReminders: [
      {
        labelTa: 'switch & for / while / do...while தொடரியல்',
        labelEn: 'switch & Loop Statements Syntax',
        code: 'switch (ch) {\n    case 1: stmt1; break;\n    default: stmtDefault;\n}\nfor (init; test; update) { ... }\ndo { /* runs >= 1 time */ } while (condition);',
      },
    ],
  },
  {
    lessonId: 11,
    keyConceptsTa: [
      'செயற்கூறு என்பது ஒரு குறிப்பிட்ட பணியைச் செய்யும் பெயரிடப்பட்ட நிரல் தொகுதி.',
      'உள்ளிணைந்த செயற்கூறுகள்: <cstring> (strlen, strcpy, strcmp), <cmath> (pow, sqrt), <cctype> (isupper, toupper).',
      'மதிப்பு மூலம் அழைத்தல் (Call by Value) நகலை அனுப்பும்; குறிப்பு மூலம் அழைத்தல் (Call by Reference &) அசல் மாறியை மாற்றும்.',
      'மாறியின் 4 வரையெல்லைகள்: உள்ளமை (Local), செயற்கூறு (Function), கோப்பு (File), இனக்குழு (Class).',
    ],
    keyConceptsEn: [
      'Functions break code into reusable named blocks with declaration (prototype), definition, and call.',
      'Library functions: <cstring> (strlen, strcmp, strcpy), <cmath> (pow, sqrt), <cctype> (isupper, tolower).',
      'Call by Value passes a copy (original unchanged); Call by Reference (&) shares actual memory.',
      'Four Scope Rules in C++: Local scope, Function scope, File (Global) scope, and Class scope.',
    ],
    syntaxReminders: [
      {
        labelTa: 'செயற்கூறு முன்வடிவம் & குறிப்பு அழைப்பு',
        labelEn: 'Function Prototype & Call by Reference',
        code: 'return_type func_name(data_type param1, data_type &refParam);\n\nvoid swap(int &x, int &y) {\n    int t = x; x = y; y = t;\n}',
      },
      {
        labelTa: 'முக்கிய நூலக செயற்கூறுகள்',
        labelEn: 'Key Standard Library Calls',
        code: 'strlen(s) | strcmp(s1, s2) | strcpy(dest, src) // <cstring>\npow(base, exp) | sqrt(n) | abs(x)             // <cmath>',
      },
    ],
  },
  {
    lessonId: 12,
    keyConceptsTa: [
      'அணி (Array) என்பது ஒரே தரவினத்தைச் சேர்ந்த உறுப்புகளைத் தொடர்ச்சியான நினைவகத்தில் சேமிக்கும் தொகுப்பு (Index 0 முதல் n-1 வரை).',
      'இரு பரிமாண அணி (2D Array): matrix[row][col] — வரிசை (Row-major) முறையில் நினைவகத்தில் சேமிக்கப்படும்.',
      'சரங்களின் அணி (Array of Strings): char names[5][20]; போன்ற இரு பரிமாண எழுத்து அணி.',
      'கட்டுரு (struct): வெவ்வேறு தரவினங்களின் தொகுப்பை ஒரே பெயரில் இணைக்கும் பயனர் வரையறுத்த தரவினம்.',
    ],
    keyConceptsEn: [
      'Arrays store homogeneous elements in contiguous memory locations indexed from 0 to size - 1.',
      '2D Arrays represent tables/matrices in row-major order: total bytes = rows * cols * sizeof(type).',
      'Array of strings is declared as a 2D character array: char names[N][LEN];',
      'struct groups heterogeneous data members under one user-defined composite name.',
    ],
    syntaxReminders: [
      {
        labelTa: '1D / 2D அணி & கட்டுரு (struct) அறிவிப்பு',
        labelEn: '1D/2D Array & struct Syntax',
        code: 'int marks[5] = {90, 85, 92, 88, 95};\nint mat[3][3];\n\nstruct Student {\n    int rno;\n    char name[30];\n    float avg;\n} s1;',
      },
    ],
  },
  {
    lessonId: 13,
    keyConceptsTa: [
      'நடைமுறை நிரலாக்கம் (Procedural) செயற்கூறுகளுக்கு முக்கியத்துவம் தரும்; OOP தரவுக்கும் பொருளுக்கும் (Objects) முக்கியத்துவம் தரும்.',
      'உறைபொதியாக்கம் (Encapsulation): தரவையும் செயற்கூறுகளையும் ஒரே அலகில் (Class) பிணைத்தல்.',
      'தரவு மறைப்பு (Data Hiding) மற்றும் அருவமாக்கம் (Abstraction): முக்கிய விவரங்களை மட்டும் காட்டி உள்ளமைப்பை மறைத்தல்.',
      'மரபுரிமம் (Inheritance): குறியீடு மறுபயன்பாடு (Reusability); பல்லுருவாக்கம் (Polymorphism): ஒரே பெயர் பல வடிவங்கள்.',
    ],
    keyConceptsEn: [
      'Procedural programming emphasizes algorithms/functions; OOP centers on Data and Objects.',
      'Encapsulation binds data and member functions together inside a class; enables Data Hiding.',
      'Abstraction exposes essential interfaces while hiding background implementation details.',
      'Inheritance promotes code reusability; Polymorphism allows one interface to take many forms.',
    ],
    syntaxReminders: [
      {
        labelTa: 'OOP-ன் 4 தூண்கள் சுருக்கம்',
        labelEn: '4 Pillars of OOP Quick Map',
        code: '1. Encapsulation : Data + Functions inside a Class\n2. Abstraction   : Essential features without implementation detail\n3. Inheritance   : Child class acquires Parent class properties\n4. Polymorphism  : Same function/operator behaves differently',
      },
    ],
  },
  {
    lessonId: 14,
    keyConceptsTa: [
      'இனக்குழு (Class) என்பது தரவு உறுப்புகள் & உறுப்பு செயற்கூறுகளைக் கொண்ட பயனர் வரையறுத்த அச்சு (Blueprint).',
      'அணுகியல்பு வரையறுப்பிகள்: private (கொடாநிலை, வகுப்பிற்குள் மட்டும்), protected (மரபுரிம வகுப்புகளுக்கும்), public (எங்கிருந்தும்).',
      'ஆக்கி (Constructor): இனக்குழுப் பெயரிலேயே இருக்கும், return type இல்லை, பொருள் உருவாகும்போது தானாக இயங்கும்.',
      'அழிப்பி (Destructor): ~ClassName() எனும் பெயரில் அளவுருக்களின்றி இருக்கும்; பொருள் அழியும்போது நினைவகத்தை விடுவிக்கும்.',
    ],
    keyConceptsEn: [
      'A Class is a blueprint combining data members and member functions; an Object is its instance.',
      'Access Specifiers: private (default, class-only), protected (class + derived), public (everywhere).',
      'Constructor shares the class name, has no return type, and initializes objects automatically.',
      'Destructor (~ClassName) takes no arguments, cannot be overloaded, and frees resources.',
    ],
    syntaxReminders: [
      {
        labelTa: 'class, ஆக்கி & அழிப்பி தொடரியல்',
        labelEn: 'Class, Constructor & Destructor Syntax',
        code: 'class Box {\nprivate:\n    int side;\npublic:\n    Box(int s = 1) { side = s; } // Constructor\n    ~Box() {}                    // Destructor\n    void show();\n};',
      },
    ],
  },
  {
    lessonId: 15,
    keyConceptsTa: [
      'செயற்கூறு பணிமிகுப்பு (Function Overloading): ஒரே பெயரில் வேறுபட்ட அளவுருக்களின் எண்ணிக்கை அல்லது தரவினத்துடன் பல செயற்கூறுகள்.',
      'ஆக்கி பணிமிகுப்பு (Constructor Overloading): ஒரே இனக்குழுவில் பல ஆக்கிகளைக் கொண்டிருத்தல் (அழிப்பியைப் பணிமிகுக்க முடியாது).',
      'செயற்குறி பணிமிகுப்பு (Operator Overloading): operator எனும் சிறப்புச் சொல்லால் C++ செயற்குறிகளுக்குப் புதிய பொருள் தருதல்.',
      'பணிமிகுக்க முடியாத 5 செயற்குறிகள்: . (Dot), .* , :: (Scope Resolution), ?: (Ternary), sizeof.',
    ],
    keyConceptsEn: [
      'Function Overloading: Same function name with different parameter count, type, or sequence.',
      'Constructor Overloading allows multiple constructors per class; Destructors cannot be overloaded.',
      'Operator Overloading gives extended meaning to existing C++ operators using the operator keyword.',
      '5 Operators that CANNOT be overloaded: . (member), .* , :: (scope), ?: (ternary), sizeof.',
    ],
    syntaxReminders: [
      {
        labelTa: 'செயற்குறி & செயற்கூறு பணிமிகுப்பு வடிவம்',
        labelEn: 'Function & Operator Overloading Syntax',
        code: 'int area(int a);                // Overloaded by signature\ndouble area(double r);\n\nReturnType operator + (ClassName obj) { ... }',
      },
    ],
  },
  {
    lessonId: 16,
    keyConceptsTa: [
      'மரபுரிமம் (Inheritance): அடிப்படை இனக்குழுவின் (Base) பண்புகளைத் தருவிக்கப்பட்ட இனக்குழு (Derived) பெறுவது.',
      '5 வகைகள்: ஒற்றை (Single), பல (Multiple), பலநிலை (Multilevel), படிநிலை (Hierarchical), கலப்பு (Hybrid).',
      'காண்புநிலை பாங்குகள் (Visibility Modes): private, protected, public (private உறுப்புகள் ஒருபோதும் மரபுரிமம் ஆகாது).',
      'ஆக்கி அழைப்பு வரிசை: முதலில் Base ஆக்கி, பின் Derived ஆக்கி. அழிப்பி வரிசை: நேர்மாறாக (Derived பிறகு Base).',
    ],
    keyConceptsEn: [
      'Inheritance allows a Derived class to acquire properties of a Base class for code reuse.',
      '5 Types: Single, Multiple, Multilevel, Hierarchical, and Hybrid inheritance.',
      'Visibility Modes (public, protected, private) control inherited access; private members are never inherited.',
      'Execution Order: Base Constructor runs first → Derived Constructor; Destructors run in reverse order.',
    ],
    syntaxReminders: [
      {
        labelTa: 'மரபுரிமம் & காண்புநிலை பாங்கு',
        labelEn: 'Inheritance Declaration Syntax',
        code: 'class Derived : public Base {\n    // public/protected members of Base stay public/protected\n};\nclass Multi : public Base1, protected Base2 { };',
      },
    ],
  },
  {
    lessonId: 17,
    keyConceptsTa: [
      'கணிப்பொறி நன்னெறி (Computer Ethics): வன்பொருள், மென்பொருள் மற்றும் இணையத்தைப் பயன்படுத்தும் அறநெறி விதிகள்.',
      'மென்பொருள் திருட்டு (Software Piracy): உரிமமின்றி வணிக மென்பொருளை நகலெடுத்துப் பயன்படுத்துதல்.',
      'சைபர் தாக்குதல்கள்: Phishing, Malware/Virus, Trojan, Worm, Hacking, Denial of Service (DoS).',
      'பாதுகாப்பு முறைகள்: பயர்வால் (Firewall), பதிலி சேவையகம் (Proxy Server), குறியாக்கம் (Encryption) & மறைகுறியாக்கம் (Decryption), குக்கிகள் (Cookies).',
    ],
    keyConceptsEn: [
      'Computer Ethics governs moral principles of software copyright, privacy, and responsible computing.',
      'Software Piracy is unauthorized copying or distribution of copyrighted commercial software.',
      'Common Cyber Threats: Phishing, Virus, Worm, Trojan, Ransomware, Hacking, DoS attacks.',
      'Defenses: Firewall (filters traffic), Proxy Server, Encryption/Decryption, Digital Signatures.',
    ],
    syntaxReminders: [
      {
        labelTa: 'குறியாக்க அடிப்படை ஓட்டம்',
        labelEn: 'Encryption & Firewall Flow',
        code: 'Plain Text ──[Encryption + Key]──▶ Cipher Text ──[Decryption + Key]──▶ Plain Text\nInternet ◀──▶ [Firewall / Proxy Filter] ◀──▶ Local Network',
      },
    ],
  },
  {
    lessonId: 18,
    keyConceptsTa: [
      'தமிழ் தேடுபொறிகள்: Google, Bing, Yahoo போன்றவை தமிழ் இடைமுகத்தையும் தமிழ் விசைப்பலகையையும் வழங்குகின்றன.',
      'தமிழ் எழுத்துரு குறியீடுகள்: TSCII (Tamil Standard Code for Information Interchange - 8-bit), TACE-16, Unicode (16-bit உலகளாவிய தரநிலை).',
      'எழில் (Ezhil): தமிழில் நிரல் எழுத உதவும் திறந்த மூல தமிழ் நிரலாக்க மொழி.',
      'தமிழ் இணையக் கல்விக் கழகம் (Tamil Virtual Academy - TVA): உலகத் தமிழர்களுக்கு இணையம் வழி தமிழ் கற்பிக்கிறது.',
    ],
    keyConceptsEn: [
      'Tamil Computing enables Tamil typing, web search, localization, and software in Tamil.',
      'Encodings: TSCII (8-bit Tamil Standard Code for Information Interchange) vs Unicode (universal 16-bit standard).',
      'Ezhil is the first open-source Tamil programming language designed for native-language coding.',
      'Tamil Virtual Academy (TVA) provides online Tamil education and digital Tamil library archives.',
    ],
    syntaxReminders: [
      {
        labelTa: 'எழில் தமிழ் நிரல் எடுத்துக்காட்டு & சுருக்கங்கள்',
        labelEn: 'Ezhil Tamil Program & Key Acronyms',
        code: 'பதிப்பி "வணக்கம்!"\n\nTSCII   = Tamil Standard Code for Information Interchange\nISCII   = Indian Script Code for Information Interchange\nUnicode = Universal Character Encoding (UTF-8 / UTF-16)',
      },
    ],
  },
];
