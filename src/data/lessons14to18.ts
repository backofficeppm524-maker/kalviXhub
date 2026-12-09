import { Question } from '../types/cs';

export const LESSONS_14_TO_18_QUESTIONS: Question[] = [
  // ==========================================
  // பாடம் 14: இனக்குழுக்கள் மற்றும் பொருள்கள்
  // ==========================================
  // --- 1 மதிப்பெண் ---
  {
    id: 'l14-1m-1',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question:
      'ஓர் இனக்குழுவுக்குள் அறிவிக்கப்படும் மாறிகளை தரவு உறுப்புகள் என குறிப்பிடுகின்றோம். செயற்கூறுகளை எவ்வாறு குறிப்பிடுகிறோம்?',
    options: [
      { label: 'அ', text: 'தரவு செயற்கூறுகள்' },
      { label: 'ஆ', text: 'inline செயற்கூறுகள்' },
      { label: 'இ', text: 'உறுப்பு செயற்கூறுகள்' },
      { label: 'ஈ', text: 'பண்புக் கூறுகள்' },
    ],
    correctIndex: 2,
    explanation:
      'ஓர் இனக்குழுவுக்குள் வரையறுக்கப்படும் அல்லது அறிவிக்கப்படும் செயற்கூறுகள் "உறுப்பு செயற்கூறுகள்" (Member Functions) எனப்படும்.',
  },
  {
    id: 'l14-1m-2',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question:
      'பின்வரும் உறுப்புச் செயற்கூறினைப் பற்றிய கூற்றுகளில் எது சரி அல்லது தவறு?\n(i) புள்ளி செயற்குறி மூலம் ஒரு உறுப்புச் செயற்கூறு, இன்னொரு உறுப்புச்செயற்கூறினை நேரடியாக அழைக்கலாம்.\n(ii) இனக்குழுவின் private தரவுகளை உறுப்புச் செயற்கூறு அணுக முடியும்.',
    options: [
      { label: 'அ', text: 'i - சரி, ii - சரி' },
      { label: 'ஆ', text: 'i – தவறு, ii - சரி' },
      { label: 'இ', text: 'i - சரி, ii - தவறு' },
      { label: 'ஈ', text: 'i - தவறு, ii - தவறு' },
    ],
    correctIndex: 1,
    explanation:
      'ஒரு உறுப்பு செயற்கூறு மற்றொரு உறுப்பு செயற்கூறை புள்ளி செயற்குறி (.) இல்லாமல் நேரடியாகவே அழைக்க முடியும் என்பதால் (i) தவறு; உறுப்பு செயற்கூறுகள் private தரவுகளை அணுக முடியும் என்பதால் (ii) சரி.',
  },
  {
    id: 'l14-1m-3',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question:
      'ஒரு உறுப்பு செயற்கூறு, இன்னொரு உறுப்பு செயற்கூறைப் புள்ளி செயற்குறியைப் பயன்படுத்தாமல் நேரடியாக அணுகலாம் என்பதை எவ்வாறு குறிப்பிடலாம்?',
    options: [
      { label: 'அ', text: 'துணைசெயற்கூறு' },
      { label: 'ஆ', text: 'துணை உறுப்பு' },
      { label: 'இ', text: 'பின்னலான உறுப்பு செயற்கூறு' },
      { label: 'ஈ', text: 'துணை உறுப்பு செயற்கூறு' },
    ],
    correctIndex: 2,
    explanation:
      'ஒரு உறுப்பு செயற்கூறு மற்றொரு உறுப்பு செயற்கூறை புள்ளி செயற்குறி இல்லாமல் நேரடியாக அழைப்பது "பின்னலான உறுப்பு செயற்கூறு" (Nesting of Member Functions) எனப்படும்.',
  },
  {
    id: 'l14-1m-4',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question:
      'இனக்குழுவுக்குள் வரையறுக்கப்படும் செயற்கூறுகள் எந்த செயற்கூறுகளைப் போல் இயங்குகின்றன?',
    options: [
      { label: 'அ', text: 'inline செயற்கூறுகள்' },
      { label: 'ஆ', text: 'inline அல்லாத செயற்கூறுகள்' },
      { label: 'இ', text: 'Outline செயற்கூறுகள்' },
      { label: 'ஈ', text: 'தரவு செயற்கூறுகள்' },
    ],
    correctIndex: 0,
    explanation:
      'இனக்குழு உடற்பகுதிக்குள் வரையறுக்கப்படும் உறுப்பு செயற்கூறுகள் தானாகவே inline செயற்கூறுகளாகச் செயல்படும்.',
  },
  {
    id: 'l14-1m-5',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question:
      'பின்வரும் எந்த அணுகியல்பு வரையறுப்பி தவறுதலான மாற்றங்களிலிருந்து தரவைப் பாதுகாக்கிறது?',
    options: [
      { label: 'அ', text: 'private' },
      { label: 'ஆ', text: 'protected' },
      { label: 'இ', text: 'public' },
      { label: 'ஈ', text: 'முழுதளாவிய' },
    ],
    correctIndex: 0,
    explanation:
      'private அணுகியல்பு வரையறுப்பி இனக்குழுவிற்கு வெளியில் இருந்து தரவுகளை அணுகவிடாமல் பாதுகாக்கிறது.',
  },
  {
    id: 'l14-1m-6',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'கீழ்கண்ட நிரலில் எத்தனை பொருள்கள் உருவாக்கப்பட்டுள்ளன?',
    questionCode: `class x
{
  int y;
public:
  x(int z) { y = z; }
} x1[4];

int main()
{
  x x2(10);
  return 0;
}`,
    options: [
      { label: 'அ', text: '10' },
      { label: 'ஆ', text: '14' },
      { label: 'இ', text: '5' },
      { label: 'ஈ', text: '2' },
    ],
    correctIndex: 2,
    explanation:
      'பொருள் அணி x1[4] மூலம் 4 பொருள்களும், main()-ல் உள்ள x x2(10) மூலம் 1 பொருளும் என மொத்தம் 4 + 1 = 5 பொருள்கள் உருவாக்கப்பட்டுள்ளன.',
  },
  {
    id: 'l14-1m-7',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question:
      'ஆக்கி செயற்கூறு பற்றிய பின்வரும் கூற்றுகள் சரியா, தவறா எனக் கூறு.\n(i) ஆக்கிகள் private பகுதியில் அறிவிக்கப்பட வேண்டும்.\n(ii) பொருள்கள் உருவாக்கப்படும் போது, ஆக்கி தானாகவே இயக்கப்படும்.',
    options: [
      { label: 'அ', text: 'சரி, சரி' },
      { label: 'ஆ', text: 'சரி, தவறு' },
      { label: 'இ', text: 'தவறு, சரி' },
      { label: 'ஈ', text: 'தவறு, தவறு' },
    ],
    correctIndex: 2,
    explanation:
      'ஆக்கிகள் public பகுதியில் அறிவிக்கப்பட வேண்டும் என்பதால் கூற்று (i) தவறு; பொருள் உருவாக்கப்படும் போது ஆக்கி தானாகவே இயக்கப்படும் என்பதால் கூற்று (ii) சரி.',
  },
  {
    id: 'l14-1m-8',
    lessonId: 14,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'பின்வரும் முன்வடிவுக்கு கீழ்கண்டவற்றுள் எந்த ஆக்கி இயக்கப்படும்?',
    questionCode: `add display(add &); // add என்பது இனக்குழுவின் பெயர்`,
    options: [
      { label: 'அ', text: 'தானமைவு ஆக்கி' },
      { label: 'ஆ', text: 'அளபுருக்களுடன் கூடிய ஆக்கி' },
      { label: 'இ', text: 'நகல் ஆக்கி' },
      { label: 'ஈ', text: 'அளபுருக்கள் இல்லாத ஆக்கி' },
    ],
    correctIndex: 2,
    explanation:
      'ஒரு பொருள் குறிப்பு மூலம் மற்றொரு பொருளுக்கு அளபுருவாக அனுப்பப்படும் போது நகல் ஆக்கி (Copy Constructor) இயக்கப்படும்.',
  },

  // --- 2 மதிப்பெண் ---
  {
    id: 'l14-2m-1',
    lessonId: 14,
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'உறுப்புகள் என்றால் என்ன?',
    answerPoints: [
      'இனக்குழுவின் உடற்பகுதியில் இடம்பெறும் மாறிகள் மற்றும் செயற்கூறுகள் அவ்வினக்குழுவின் "உறுப்புகள்" (Members) எனப்படும்.',
      'இனக்குழுக்கள் பின்வரும் உறுப்புகளைக் கொண்டுள்ளன: (1) தரவு உறுப்புகள் (Data Members), (2) உறுப்பு செயற்கூறுகள் (Member Functions / வழிமுறைகள்), (3) சிறப்புச் செயற்கூறுகளான ஆக்கி (Constructor) மற்றும் அழிப்பி (Destructor).',
    ],
  },
  {
    id: 'l14-2m-2',
    lessonId: 14,
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'பயனர் வரையறுத்த தரவினம் வகையான கட்டுரு, இனக்குழு – வேறுபடுத்திக் காட்டுக.',
    answerTables: [
      {
        headers: ['கட்டுரு (struct)', 'இனக்குழு (class)'],
        rows: [
          ['இனக்குழுவும் கட்டுருவும் ஒரே மாதிரியானவை; ஆனால் கட்டுருவின் உறுப்புகள் கொடாநிலையாக public அணுகியல்பைக் கொண்டிருக்கும்.', 'இனக்குழுவின் உறுப்புகள் கொடாநிலையாக private அணுகியல்பைக் கொண்டிருக்கும்.'],
          ['struct என்ற சிறப்புச் சொல்லால் அறிவிக்கப்படுகிறது.', 'class என்ற சிறப்புச் சொல்லால் அறிவிக்கப்படுகிறது.'],
        ],
      },
    ],
  },
  {
    id: 'l14-2m-3',
    lessonId: 14,
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question:
      'பொருள் நோக்கு நிரலாக்கு குறிமுறை (OOP) அடிப்படையில் இனக்குழு மற்றும் பொருள் பற்றி வேறுபடுத்திக் காட்டுக.',
    answerTables: [
      {
        headers: ['இனக்குழு (Class)', 'பொருள் (Object)'],
        rows: [
          ['இனக்குழு என்பது பயனர் வரையறுக்கும் தரவினமாகும். இது தரவு மற்றும் செயற்கூறுகளைத் தன்னகத்தே கொண்டுள்ளது.', 'பொருள் என்பது பொருள்நோக்கு நிரலாக்கத்தின் அடிப்படை அலகு மற்றும் இனக்குழுவின் சான்றுரு (Instance) ஆகும்.'],
          ['இனக்குழு அறிவிக்கப்படும் போது நினைவகம் ஒதுக்கப்படுவதில்லை.', 'பொருள் உருவாக்கப்படும் போது மட்டுமே தரவு உறுப்புகளுக்கு நினைவகம் ஒதுக்கப்படுகிறது.'],
        ],
      },
    ],
  },
  {
    id: 'l14-2m-4',
    lessonId: 14,
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question:
      'நிரல்பெயர்ப்பி தாமாகவே ஆக்கியை உருவாக்கிக் கொள்ள முடிந்தாலும், ஆக்கி வரையறுப்பு ஏன் சிறந்த வழக்கம் என்று கருதப்படுகிறது?',
    answerPoints: [
      'நிரல்பெயர்ப்பி தானாகவே உருவாக்கும் ஆக்கியினால் (Default Constructor) ஒரு பொருளின் தரவு உறுப்புகளில் தொடக்க மதிப்புகளை இருத்த முடியாது.',
      'பயனர் வரையறுக்கும் ஆக்கி, பொருளுக்குத் தேவையான நினைவக இடத்தை ஒதுக்குவதோடு மட்டுமல்லாமல், அதன் தரவு உறுப்புகளுக்கு உரிய தொடக்க மதிப்புகளையும் இருத்துவதால் அதுவே சிறந்த வழக்கம் ஆகும்.',
    ],
  },
  {
    id: 'l14-2m-5',
    lessonId: 14,
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'அழிப்பியின் முக்கியத்துவத்தைப் பற்றி எழுதுக.',
    answerPoints: [
      'ஒரு பொருள் தன் வாழ்நாளில் பெற்ற நினைவகம் மற்றும் கணினி வளங்களை விடுவிப்பதே அழிப்பியின் (Destructor) முக்கிய நோக்கமாகும்.',
      'இனக்குழுவின் ஆக்கியால் உருவாக்கப்பட்டு ஒதுக்கப்பட்ட நினைவகப் பகுதியை பொருள் அழியும்போது அழிப்பி விடுவிக்கிறது.',
    ],
  },

  // --- 3 மதிப்பெண் ---
  {
    id: 'l14-3m-1',
    lessonId: 14,
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question:
      'கீழ்காணும் நிரலைப் படித்து பிழைகளைத் திருத்துக. பிழைத் திருத்தத்திற்கான காரணத்தையும் கூறு.',
    questionCode: `class mystud
{
  int studid = 1001;
  char name[20];
public
  mystud()
  {
  }
  void register()
  {
    cin >> stdid;
    gets(name);
  }
  void display()
  {
    cout << studid << ":" << name << endl;
  }
}

int main()
{
  mystud MS;
  register.MS();
  MS.display();
}`,
    answerSections: [
      {
        heading: 'பிழைகள் திருத்தப்பட்ட சரியான நிரல்',
        code: `class mystud
{
  int studid;
  char name[20];
public:
  mystud()
  {
    studid = 1001;
  }
  void register()
  {
    cin >> studid;
    gets(name);
  }
  void display()
  {
    cout << studid << ":" << name << endl;
  }
};

int main()
{
  mystud MS;
  MS.register();
  MS.display();
  return 0;
}`,
      },
      {
        heading: 'பிழைகளும் காரணங்களும்',
        table: {
          headers: ['வரி / பிழை', 'திருத்தமும் காரணமும்'],
          rows: [
            ['int studid = 1001;', 'இனக்குழு அறிவிப்பிற்கு உள்ளேயே தரவு உறுப்புக்குத் தொடக்க மதிப்பிருத்தக் கூடாது; ஆக்கிக்குள் (studid = 1001;) மதிப்பிருத்த வேண்டும்.'],
            ['public', 'அணுகியல்பு வரையறுப்பிக்குப் பிறகு முக்காற்புள்ளி (public:) இட வேண்டும்.'],
            ['cin >> stdid;', 'அறிவிக்கப்பட்ட மாறியின் பெயர் studid; எனவே stdid என்பதை studid என மாற்ற வேண்டும்.'],
            ['}', 'இனக்குழுவின் இறுதி அடைப்புக்குறிக்குப் பிறகு அரைப்புள்ளி (};) இட வேண்டும்.'],
            ['register.MS();', 'பொருள்.செயற்கூறு() என்ற வரிசையில் MS.register(); என அழைக்க வேண்டும்.'],
            ['main() இறுதி', 'int main() என்பதால் return 0; சேர்க்க வேண்டும்.'],
          ],
        },
      },
    ],
  },
  {
    id: 'l14-3m-2',
    lessonId: 14,
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question:
      'நிரலின் இயங்கு நேரத்தில் ஒரு பொருளை எவ்வாறு தொடங்கி வைப்பது என்பதை ஒரு எடுத்துக்காட்டுடன் எழுது.',
    answerSections: [
      {
        text: 'நிரலின் இயக்க நேரத்தில் (Run-time / Dynamic Initialization) உள்ளீடாகப் பெறும் மதிப்புகளை அளபுருவுடன் கூடிய ஆக்கிக்கு அனுப்புவதன் மூலம் பொருள்களைத் தொடங்கி வைக்கலாம்.',
        code: `#include <iostream>
using namespace std;

class addition
{
  int a, b, sum;
public:
  addition(int n1, int n2)
  {
    a = n1;
    b = n2;
    sum = a + b;
  }
  void display()
  {
    cout << "Sum = " << sum;
  }
};

int main()
{
  int p, q;
  cout << "Enter two numbers: ";
  cin >> p >> q;
  addition add(p, q); // இயங்கு நேரத் தொடக்கம்
  add.display();
  return 0;
}`,
      },
    ],
  },
  {
    id: 'l14-3m-3',
    lessonId: 14,
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question:
      'public அணுகுமுறையில் ஆக்கிகள், அழிப்பிகள் அறிவிப்பினால் விளையும் நன்மைகள் யாவை?',
    answerPoints: [
      'ஆக்கிகளை public பகுதியில் வரையறுப்பதால், நிரலின் எந்த ஒரு செயற்கூறுக்குள்ளும் (எ.கா: main()) இனக்குழுவின் பொருளை எளிதாக உருவாக்க முடியும்.',
      'private பகுதியில் ஆக்கியை வரையறுத்தால், அந்த இனக்குழுவின் பொருளை வெளியிலிருந்து உருவாக்க இயலாது.',
      'அழிப்பிகளை public பகுதியில் வரையறுப்பதால், ஆக்கிகளால் உருவாக்கப்பட்ட பொருள்களின் வாழ்நாள் முடிந்ததும் அவற்றைத் தானாகவே அழித்து நினைவகத்தை விடுவிக்க முடியும்.',
    ],
  },
  {
    id: 'l14-3m-4',
    lessonId: 14,
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question:
      'கீழ்கண்ட C++ நிரலைப் படித்து, (i) மற்றும் (ii) வினாக்களுக்கு விடையளி:\n(i) Function 1 என பெயரிடப்பட்ட உறுப்பு செயற்கூறினை எவ்வாறு அழைக்கிறோம்? எப்போது செயல்படுத்தப்படும்?\n(ii) Function 2 என பெயரிடப்பட்ட உறுப்பு செயற்கூறினை எவ்வாறு அழைக்கிறோம்? எப்போது செயல்படுத்தப்படும்?',
    questionCode: `class TestMeOut
{
public:
  ~TestMeOut() // Function 1
  {
    cout << "Leaving the examination hall" << endl;
  }
  TestMeOut() // Function 2
  {
    cout << "Appearing for examination" << endl;
  }
  void MyWork() // Function 3
  {
    cout << "Attempting Questions" << endl;
  }
};`,
    answerPoints: [
      '(i) Function 1 (~TestMeOut) என்பது "அழிப்பி" (Destructor) எனப்படும். பொருளின் பயன்பாடு அல்லது செயற்கூறு முடிவுக்கு வரும்போது இது தானாகவே இயக்கப்படும்.',
      '(ii) Function 2 (TestMeOut) என்பது "ஆக்கி" (Constructor) எனப்படும். TestMeOut இனக்குழுவின் பொருள் (சான்றுரு) உருவாக்கப்படும்போது இது தானாகவே இயக்கப்படும்.',
    ],
  },

  // --- 5 மதிப்பெண் ---
  {
    id: 'l14-5m-1',
    lessonId: 14,
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'ஆக்கி, அழிப்பி – வேறுபாடு தருக.',
    answerTables: [
      {
        headers: ['பண்பு', 'ஆக்கி (Constructor)', 'அழிப்பி (Destructor)'],
        rows: [
          ['பெயர்', 'இனக்குழுவின் பெயரையே பெற்றிருக்கும்.', 'இனக்குழுவின் பெயருக்கு முன் ~ (tilde) குறியுடன் அறிவிக்கப்படும்.'],
          ['எப்போது இயங்கும்?', 'பொருள் உருவாக்கப்படும்போது தானாகவே இயக்கப்படும்.', 'பொருளின் பயன்பாடு/வாழ்நாள் முடிவுக்கு வரும்போது தானாகவே இயக்கப்படும்.'],
          ['அளபுருக்கள்', 'ஆக்கிகளுக்கு அளபுருக்களை அனுப்பலாம்.', 'அழிப்பிகளுக்கு அளபுருக்கள் கிடையாது.'],
          ['பணிமிகுப்பு', 'ஆக்கிகளைப் பணிமிகுப்பு (Overload) செய்ய முடியும்.', 'அழிப்பிகளைப் பணிமிகுப்பு செய்ய முடியாது.'],
          ['எண்ணிக்கை', 'ஒரு இனக்குழுவில் ஒன்றுக்கு மேற்பட்ட ஆக்கிகள் இருக்கலாம்.', 'ஒரு இனக்குழுவில் ஒரே ஒரு அழிப்பி மட்டுமே இருக்க முடியும்.'],
        ],
      },
    ],
  },
  {
    id: 'l14-5m-2',
    lessonId: 14,
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question:
      'கீழ்கண்ட விவரங்களின் அடிப்படையில் Resort என்ற இனக்குழுவை C++ நிரலில் வரையறுக்கவும்:\nprivate உறுப்புகள்: Rno, Name, Charges, Days, Tot, Compute() (Days * Charges கணக்கிட்டு, 11000-க்கு மேல் எனில் 1.02 * Days * Charges திருப்பி அனுப்பவும்).\npublic உறுப்புகள்: getinfo(), dispinfo().',
    answerCode: `#include <iostream>
using namespace std;

class Resort
{
private:
  int Rno;
  char Name[20];
  float Charges;
  int Days;
  float Tot;

  float Compute()
  {
    float total = Days * Charges;
    if (total > 11000)
      return 1.02 * total;
    else
      return total;
  }

public:
  void getinfo()
  {
    cout << "Enter Room Number, Name, Charges, Days: ";
    cin >> Rno >> Name >> Charges >> Days;
  }

  void dispinfo()
  {
    Tot = Compute();
    cout << "Room No: " << Rno << endl;
    cout << "Customer Name: " << Name << endl;
    cout << "Charges per day: " << Charges << endl;
    cout << "Number of Days: " << Days << endl;
    cout << "Total Amount: " << Tot << endl;
  }
};

int main()
{
  Resort r;
  r.getinfo();
  r.dispinfo();
  return 0;
}`,
  },
  {
    id: 'l14-5m-3',
    lessonId: 14,
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'கீழ்காணும் C++ நிரலின் வெளியீட்டை எழுதுக.',
    questionCode: `#include <iostream>
#include <string.h>
using namespace std;

class student
{
  int rno;
  char name[20];
  int marks;
public:
  student(int r, int m, char n[20] = "Bharathi")
  {
    cout << "Constructor" << endl;
    rno = r;
    marks = m;
    strcpy(name, n);
  }
  void printdet();
};

void student::printdet()
{
  marks = marks + 30;
  cout << "Name: " << name << endl;
  cout << "Roll no : " << rno << endl;
  cout << "Marks : " << marks << endl;
}

int main()
{
  student s(14, 70);
  s.printdet();
  cout << "Back to Main";
  return 0;
}`,
    answerSections: [
      {
        heading: 'நிரலின் வெளியீடு (Output)',
        code: `Constructor
Name: Bharathi
Roll no : 14
Marks : 100
Back to Main`,
      },
      {
        heading: 'செயல்பாட்டு விளக்கம்',
        points: [
          'student s(14, 70); என்ற கூற்றில் ஆக்கி இயக்கப்பட்டு "Constructor" அச்சிடப்படுகிறது; கொடாநிலை அளபுருவாக name = "Bharathi" எனவும் rno = 14, marks = 70 எனவும் இருத்தப்படுகிறது.',
          's.printdet(); அழைக்கப்படும்போது marks = 70 + 30 = 100 ஆக மாறி Name, Roll no, Marks ஆகியவை அச்சிடப்படுகின்றன.',
          'இறுதியாக main()-ல் உள்ள "Back to Main" வெளியிடப்படுகிறது.',
        ],
      },
    ],
  },

  // ==========================================
  // பாடம் 15: பல்லுருவாக்கம்
  // ==========================================
  // --- 1 மதிப்பெண் ---
  {
    id: 'l15-1m-1',
    lessonId: 15,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'பின்வருவனவற்றுள் எது செயற்கூறுகளுக்கு வேறுபட்ட பொருள் உள்ளதை குறிக்கிறது?',
    options: [
      { label: 'அ', text: 'செயற்கூறு பணிமிகுப்பு' },
      { label: 'ஆ', text: 'செயற்குறி பணிமிகுப்பு' },
      { label: 'இ', text: 'பொருள் பணிமிகுப்பு' },
      { label: 'ஈ', text: 'உறுப்பு பணிமிகுப்பு' },
    ],
    correctIndex: 0,
    explanation:
      'ஒரே பெயரில் வெவ்வேறு அளபுருப் பட்டியலுடன் பல செயற்கூறுகள் வேறுபட்ட பணிகளைச் செய்வது "செயற்கூறு பணிமிகுப்பு" (Function Overloading) ஆகும்.',
  },
  {
    id: 'l15-1m-2',
    lessonId: 15,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'பின்வருவனவற்றுள், எது நிரலின் ஒப்பீடுகளின் எண்ணிக்கையைக் குறைக்கிறது?',
    options: [
      { label: 'அ', text: 'செயற்கூறு பணிமிகுப்பு' },
      { label: 'ஆ', text: 'உறுப்பு பணிமிகுப்பு' },
      { label: 'இ', text: 'செயற்குறி பணிமிகுப்பு' },
      { label: 'ஈ', text: 'அழிப்பி பணிமிகுப்பு' },
    ],
    correctIndex: 0,
    explanation:
      'செயற்கூறு பணிமிகுப்பு நிரலில் தேவையற்ற ஒப்பீடுகளின் எண்ணிக்கையைக் குறைத்து நிரலை வேகமாகச் செயல்படுத்துகிறது.',
  },
  {
    id: 'l15-1m-3',
    lessonId: 15,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question:
      '$ என்ற குறியீட்டை 10 முறை வெளியிட கீழ்காணும் நிரலில் dispchar() என்ற செயற்கூறை எவ்வாறு அழைப்பாய்?',
    questionCode: `void dispchar(char ch = '$', int size = 10)
{
  for(int i = 1; i <= size; i++)
    cout << ch;
}`,
    options: [
      { label: 'அ', text: 'dispchar();' },
      { label: 'ஆ', text: 'dispchar(ch, size);' },
      { label: 'இ', text: 'dispchar($, 10);' },
      { label: 'ஈ', text: 'dispchar($, 10 முறை);' },
    ],
    correctIndex: 0,
    explanation:
      'ch = \'$\' மற்றும் size = 10 ஆகிய இரண்டும் கொடாநிலை அளபுருக்களாக (Default Arguments) உள்ளதால் dispchar(); என அழைத்தால் போதும்.',
  },
  {
    id: 'l15-1m-4',
    lessonId: 15,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'பின்வருவனவற்றுள் செயற்கூறு பணிமிகுப்பு சார்ந்த எந்த கூற்று சரி கிடையாது?',
    options: [
      {
        label: 'அ',
        text: 'பணிமிகுக்கப்பட்ட செயற்கூறுகள் அளபுருக்களின் எண்ணிக்கையில் வேறுபட்டு இருக்க வேண்டும்.',
      },
      {
        label: 'ஆ',
        text: 'செயற்கூறு பணிமிகுப்பின் போது திருப்பி அனுப்பும் தரவினமும் கருத்தில் கொள்ள வேண்டும்.',
      },
      {
        label: 'இ',
        text: 'செயற்கூறு பணிமிகுப்பு செய்யும்போது, கொடாநிலை அளபுருக்கள் செயற்கூறின் அங்கமாக கருதப்பட மாட்டாது.',
      },
      {
        label: 'ஈ',
        text: 'அழிப்பிகளை பணிமிகுப்பு செய்ய முடியாது.',
      },
    ],
    correctIndex: 1,
    explanation:
      'செயற்கூறு பணிமிகுப்பில் திருப்பி அனுப்பும் தரவினம் (Return Type) மட்டுமே வேறுபட்டிருந்தால் அது பணிமிகுப்பாகக் கருதப்படாது.',
  },
  {
    id: 'l15-1m-5',
    lessonId: 15,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'பின்வருவனவற்றுள் எது பிழையான செயற்கூறு பணிமிகுப்பு முன்வடிவாகும்?',
    options: [
      { label: 'அ', text: 'void fun(int x); void fun(char ch);' },
      { label: 'ஆ', text: 'void fun(int x); void fun(int y);' },
      { label: 'இ', text: 'void fun(double d); void fun(char ch);' },
      { label: 'ஈ', text: 'void fun(double d); void fun(int y);' },
    ],
    correctIndex: 1,
    explanation:
      'void fun(int x); மற்றும் void fun(int y); ஆகிய இரண்டும் ஒரே int தரவினத்தையும் ஒரே அளபுரு எண்ணிக்கையையும் கொண்டிருப்பதால் பிழையான பணிமிகுப்பாகும்.',
  },

  // --- 2 மதிப்பெண் ---
  {
    id: 'l15-2m-1',
    lessonId: 15,
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'செயற்கூறு பணிமிகுப்பு என்றால் என்ன?',
    answerPoints: [
      'ஒரே பெயரைக் கொண்ட ஒன்றுக்கு மேற்பட்ட செயற்கூறுகள், வெவ்வேறு அளபுருப் பட்டியலைக் (எண்ணிக்கை அல்லது தரவினம்) கொண்டு வெவ்வேறு பணிகளைச் செய்யும் திறன் "செயற்கூறு பணிமிகுப்பு" (Function Overloading) எனப்படும்.',
      'இது C++-ல் பல்லுருவாக்கத்தை (Polymorphism) செயல்படுத்தும் ஒரு முக்கிய முறையாகும்.',
    ],
  },
  {
    id: 'l15-2m-2',
    lessonId: 15,
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'பணிமிகுக்க முடியாத செயற்குறிகளைப் பட்டியலிடுக.',
    answerPoints: [
      '1. வரையெல்லை செயற்குறி (::)',
      '2. sizeof செயற்குறி',
      '3. உறுப்பு தேர்வி (.)',
      '4. உறுப்பு சுட்டல் தேர்வி (.*)',
      '5. மும்ம செயற்குறி (?:)',
    ],
  },
  {
    id: 'l15-2m-3',
    lessonId: 15,
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'கீழ்கண்ட இனக்குழுவில் வெளியே ஆக்கி வரையறுப்பை எழுதுக.',
    questionCode: `class add
{
  int x;
public:
  add(int);
};`,
    answerCode: `add::add(int y)
{
  x = y;
}`,
  },

  // --- 3 மதிப்பெண் ---
  {
    id: 'l15-3m-1',
    lessonId: 15,
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'செயற்கூறு பணிமிகுப்பிற்கான விதிமுறைகள் யாவை?',
    answerPoints: [
      'பணிமிகுக்கப்பட்ட செயற்கூறுகள் ஒரே பெயரைப் பெற்றிருந்தாலும், அளபுருக்களின் எண்ணிக்கையிலோ அல்லது அளபுருக்களின் தரவினத்திலோ கண்டிப்பாக வேறுபட்டு இருக்க வேண்டும்.',
      'பணிமிகுக்கப்பட்ட செயற்கூறுகள் திருப்பி அனுப்பும் மதிப்பின் தரவினம் (Return Type) வெவ்வேறாக இருக்க வேண்டிய அவசியமில்லை (திரும்பி அனுப்பும் தரவினம் மட்டும் வேறுபட்டால் பணிமிகுப்பாகாது).',
      'செயற்கூறு பணிமிகுப்பு செய்யும்போது, கொடாநிலை அளபுருக்கள் (Default Arguments) செயற்கூறு கையெழுத்தின் (Signature) அங்கமாகக் கருதப்பட மாட்டாது.',
    ],
  },
  {
    id: 'l15-3m-2',
    lessonId: 15,
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question:
      'பல செயற்கூறுகள் இருக்கும் போது, நிரல்பெயர்ப்பி அவற்றுள் எந்த செயற்கூறினை செயல்படுத்த வேண்டும் என்பதை எப்படி தீர்மானிக்கும்? எ.கா. தருக.',
    answerSections: [
      {
        text: 'செயற்கூறு அழைப்பில் அனுப்பப்படும் மெய் அளபுருக்களின் எண்ணிக்கை மற்றும் தரவினங்களை, வரையறுக்கப்பட்டுள்ள செயற்கூறுகளின் செயலுருபுப் பட்டியலுடன் ஒப்பிட்டுப் பார்த்து நிரல்பெயர்ப்பி சரியான செயற்கூறினைத் தேர்ந்தெடுத்து செயல்படுத்துகிறது.',
        code: `float area(float radius);                    // வட்டத்தின் பரப்பளவு
float area(float half, float base, float h); // முக்கோணத்தின் பரப்பளவு
float area(float length, float breadth);     // செவ்வகத்தின் பரப்பளவு`,
      },
      {
        heading: 'எடுத்துக்காட்டு அழைப்புகள்',
        points: [
          'area(3.1); → ஒரே ஒரு அளபுரு உள்ளதால் வட்டத்தின் பரப்பளவைக் கணக்கிடும் செயற்கூறு இயக்கப்படும்.',
          'area(3.1, 4.7); → இரண்டு அளபுருக்கள் உள்ளதால் செவ்வகத்தின் பரப்பளவைக் கணக்கிடும் செயற்கூறு இயக்கப்படும்.',
          'area(0.5, 3.0, 7.0); → மூன்று அளபுருக்கள் உள்ளதால் முக்கோணத்தின் பரப்பளவைக் கணக்கிடும் செயற்கூறு இயக்கப்படும்.',
        ],
      },
    ],
  },
  {
    id: 'l15-3m-3',
    lessonId: 15,
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question:
      'செயற்குறி பணிமிகுப்பு என்றால் என்ன? பணிமிகுப்பு செய்யக்கூடிய செயற்குறிகளுள் சிலவற்றைக் கூறு.',
    answerPoints: [
      'C++-ல் உள்ள அடிப்படைச் செயற்குறிகளுக்கு (Operators) பயனர் வரையறுத்த தரவினங்களான பொருள்கள் மீது செயல்படுமாறு கூடுதல் பொருளை (செயல்பாட்டை) வழங்குவது "செயற்குறி பணிமிகுப்பு" (Operator Overloading) எனப்படும்.',
      'இதுவும் பல்லுருவாக்கத்தைச் செயல்படுத்தும் ஒரு முறையாகும்; இதற்கு operator என்ற சிறப்புச் சொல் பயன்படுத்தப்படுகிறது.',
      'பணிமிகுப்பு செய்யக்கூடிய சில செயற்குறிகள்: +, ++, -, --, +=, -=, *, <, >, == போன்றவை.',
    ],
  },
  {
    id: 'l15-3m-4',
    lessonId: 15,
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'ஆக்கியை பணிமிகுத்தலால் விளையும் நன்மைகளைப் பற்றி விவாதிக்கவும்.',
    answerPoints: [
      'ஒரே இனக்குழுவின் பொருள்களைப் பல்வேறு வழிகளில் (வெவ்வேறு அளபுரு எண்ணிக்கை மற்றும் தரவினங்களுடன்) தொடங்கி வைக்க (Initialize) முடிகிறது.',
      'பொருள்களுக்கு மதிப்பு இருத்துவதில் நெகிழ்வுத்தன்மை (Flexibility) கிடைக்கிறது.',
      'சில பொருள்களுக்குத் தொடக்க மதிப்பு கொடுத்தும், சில பொருள்களுக்குக் கொடாநிலை மதிப்புகளுடனும் நினைவகம் ஒதுக்க உதவுகிறது.',
    ],
  },
  {
    id: 'l15-3m-5',
    lessonId: 15,
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question:
      'கீழ்காணும் இனக்குழுவில் குறிப்பிடப்பட்டுள்ள செயற்கூறினுக்கு ஒரு inline அல்லாத வரையறுத்தலை எழுதுக.',
    questionCode: `class sale
{
  int cost, discount;
public:
  sale(sale &);
};`,
    answerCode: `sale::sale(sale &s)
{
  cost = s.cost;
  discount = s.discount;
}`,
  },

  // --- 5 மதிப்பெண் ---
  {
    id: 'l15-5m-1',
    lessonId: 15,
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'செயற்குறி பணிமிகுப்பிற்கான விதிமுறைகள் யாவை?',
    answerPoints: [
      'ஒரு செயற்குறியை இனக்குழு உறுப்புச் செயற்கூறு மூலமாகவோ அல்லது முழுதளாவிய செயற்கூறு (அல்லது friend செயற்கூறு) மூலமாகவோ பணிமிகுப்பு செய்யலாம்.',
      'செயற்குறி பணிமிகுப்பிற்கான கட்டளையமைப்பு: ReturnType classname :: operator OperatorSymbol (ArgumentList)',
      'ஒரும (Unary) செயற்குறியை பணிமிகுப்பு செய்யும்போது, எத்தனை செயலுருபுகளும் (Arguments) தேவைப்படாது (உறுப்புச் செயற்கூறில்). இரும (Binary) செயற்குறிக்கு ஒரே ஒரு செயலுருபு மட்டுமே தேவைப்படும்.',
      'செயற்குறிகளின் முன்னுரிமை (Precedence) மற்றும் சேர்ப்புத் தன்மை (Associativity) ஆகியவற்றை மாற்ற முடியாது.',
      'புதிய செயற்குறிகளை உருவாக்க முடியாது; ஏற்கனவே C++-ல் உள்ள செயற்குறிகளை மட்டுமே பணிமிகுப்பு செய்ய முடியும். மேலும் ::, sizeof, ., .*, ?: ஆகிய செயற்குறிகளைப் பணிமிகுப்பு செய்ய முடியாது.',
    ],
  },
  {
    id: 'l15-5m-2',
    lessonId: 15,
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'கீழ்காணும் நிரலைப் படித்து, கொடுக்கப்பட்டுள்ள வினாக்களுக்கு விடையளிக்கவும்:',
    questionCode: `class Book
{
  int BookCode;
  char Bookname[20];
  float fees;
public:
  Book() // Function 1
  {
    fees = 1000;
    BookCode = 1;
    strcpy(Bookname, "C++");
  }
  void display(float C) // Function 2
  {
    cout << BookCode << ":" << Bookname << ":" << fees << endl;
  }
  ~Book() // Function 3
  {
    cout << "End of Book Object" << endl;
  }
  Book(int SC, char S[], float F); // Function 4
};`,
    questionAfter:
      '(i) இந்த நிரலில் Function 1 மற்றும் Function 4 ஆகியவை எந்தப் பொருள் நோக்கு நிரலாக்கக் கருத்தியலைக் குறிக்கின்றன?\n(ii) Function 3 எந்தப் பெயரால் அழைக்கப்படுகிறது? எப்போது இயக்கப்படும்?\n(iii) Function 3-ன் நோக்கம் என்ன?\n(iv) Function 1 மற்றும் Function 2-ஐ இயக்க main()-ல் எழுத வேண்டிய கூற்றுகள் யாவை?\n(v) Function 4-ன் வரையறுப்பை எழுதுக.',
    answerSections: [
      {
        heading: 'விடைகள்',
        points: [
          '(i) Function 1 மற்றும் Function 4 ஆகியவை "ஆக்கி பணிமிகுப்பு" (Constructor Overloading / பல்லுருவாக்கம்) என்ற பொருள் நோக்கு நிரலாக்கக் கருத்தியலைக் குறிக்கின்றன.',
          '(ii) Function 3 என்பது "அழிப்பி" (Destructor) ஆகும். பொருளின் பயன்பாடு அல்லது செயற்கூறு முடிவுக்கு வரும்போது இது தானாகவே இயக்கப்படும்.',
          '(iii) Function 3 (அழிப்பி)-ன் நோக்கம்: பொருளின் வாழ்நாள் முடிவடையும்போது அதற்கு ஒதுக்கப்பட்ட நினைவகப் பகுதியை விடுவித்து அழிப்பதாகும்.',
          '(iv) main()-ல் எழுத வேண்டிய கூற்றுகள்:\nBook B;          // Function 1-ஐ இயக்கும்\nB.display(500);  // Function 2-ஐ இயக்கும்',
        ],
      },
      {
        heading: '(v) Function 4-ன் வரையறுப்பு',
        code: `Book::Book(int SC, char S[], float F)
{
  BookCode = SC;
  strcpy(Bookname, S);
  fees = F;
}`,
      },
    ],
  },
  {
    id: 'l15-5m-3',
    lessonId: 15,
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'கீழ்காணும் C++ நிரலின் வெளியீட்டை எழுதுக.',
    questionCode: `#include <iostream>
using namespace std;

class Seminar
{
  int time;
public:
  Seminar()
  {
    time = 30;
    cout << "Seminar starts now" << endl;
  }
  void Lecture()
  {
    cout << "Lectures in the seminar on" << endl;
  }
  Seminar(int duration)
  {
    time = duration;
    cout << "Welcome to Seminar " << endl;
  }
  Seminar(Seminar &D)
  {
    time = D.time;
    cout << "Recap of Previous Seminar Content " << endl;
  }
  ~Seminar()
  {
    cout << "Vote of thanks" << endl;
  }
};

int main()
{
  Seminar s1, s2(2), s3(s2);
  s1.Lecture();
  return 0;
}`,
    answerSections: [
      {
        heading: 'நிரலின் வெளியீடு (Output)',
        code: `Seminar starts now
Welcome to Seminar 
Recap of Previous Seminar Content 
Lectures in the seminar on
Vote of thanks
Vote of thanks
Vote of thanks`,
      },
      {
        heading: 'செயல்பாட்டு விளக்கம்',
        points: [
          's1 உருவாக்கப்படும்போது தானமைவு ஆக்கி ("Seminar starts now"), s2(2) உருவாக்கப்படும்போது அளபுரு ஆக்கி ("Welcome to Seminar "), s3(s2) உருவாக்கப்படும்போது நகல் ஆக்கி ("Recap of Previous Seminar Content ") ஆகியவை இயக்கப்படும்.',
          's1.Lecture(); அழைப்பு "Lectures in the seminar on" என்பதை அச்சிடும்.',
          'main() முடிவடையும்போது 3 பொருள்களுக்கும் (s3, s2, s1) அழிப்பி 3 முறை இயக்கப்பட்டு "Vote of thanks" மூன்று முறை அச்சிடப்படும்.',
        ],
      },
    ],
  },
  {
    id: 'l15-5m-4',
    lessonId: 15,
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question:
      'கீழ்காணும் C++ நிரலைப் படித்து, (i) முதல் (vi) வரை உள்ள வினாக்களுக்கு விடையளி:',
    questionCode: `#include <iostream>
#include <string.h>
using namespace std;

class comp
{
public:
  char s[10];
  void getstring(char str[10])
  {
    strcpy(s, str);
  }
  void operator==(comp);
};

void comp::operator==(comp ob)
{
  if (strcmp(s, ob.s) == 0)
    cout << "\\nStrings are Equal";
  else
    cout << "\\nStrings are not Equal";
}

int main()
{
  comp ob, ob1;
  char string1[10], string2[10];
  cout << "Enter First String:";
  cin >> string1;
  ob.getstring(string1);
  cout << "\\nEnter Second String:";
  cin >> string2;
  ob1.getstring(string2);
  ob == ob1;
  return 0;
}`,
    questionAfter:
      '(i) இந்த நிரலில் உள்ள முதல் செயலுருபை (Argument) எழுதவும்.\n(ii) இந்த நிரலில் உள்ள இரண்டாம் செயலுருபை எழுதவும்.\n(iii) எந்த செயற்குறி பணிமிகுப்பு செய்யப்பட்டுள்ளது? அதனை இயக்கும் கூற்றினை எழுதுக.\n(iv) பணிமிகுப்பு செய்யப்பட்ட செயற்கூறின் முன்வடிவை எழுதுக.\n(v) எந்த பொருள்கள் செயலுருபாக அனுப்பப்படுகிறது?\n(vi) தானமைவு ஆக்கி கொண்டு இனக்குழுவின் உறுப்பை எவ்வாறு மதிப்பிருத்தலாம்? வெளியீடு 1 (TEXT, BOOK) மற்றும் வெளியீடு 2 (BOOK, BOOK) எழுதுக.',
    answerSections: [
      {
        heading: 'விடைகள் (i – v)',
        points: [
          '(i) முதல் செயலுருபு: ob மற்றும் ob1 (உறுப்புச் செயற்கூறை இயக்கும் பொருள் ob).',
          '(ii) இரண்டாம் செயலுருபு: void operator==(comp ob) என்பதில் அளபுருவாகப் பெறப்படும் ob (ob1-ன் மதிப்பு).',
          '(iii) == (சமநிலைச் செயற்குறி) பணிமிகுப்பு செய்யப்பட்டுள்ளது. அதனை இயக்கும் கூற்று: ob == ob1;',
          '(iv) பணிமிகுப்பு செய்யப்பட்ட செயற்கூறின் முன்வடிவு: void operator==(comp);',
          '(v) comp இனக்குழுவின் பொருள்களான ob, ob1 ஆகியவை செயலுருபாகச் செயல்படுகின்றன.',
        ],
      },
      {
        heading: '(vi) தானமைவு ஆக்கி மற்றும் வெளியீடுகள்',
        code: `// தானமைவு ஆக்கி மூலம் மதிப்பிருத்தல்:
comp()
{
  strcpy(s, "");
}

// வெளியீடு 1 (உள்ளீடு: TEXT, BOOK):
Enter First String: TEXT
Enter Second String: BOOK
Strings are not Equal

// வெளியீடு 2 (உள்ளீடு: BOOK, BOOK):
Enter First String: BOOK
Enter Second String: BOOK
Strings are Equal`,
      },
    ],
  },

  // ==========================================
  // பாடம் 16: மரபுரிமம்
  // ==========================================
  // --- 1 மதிப்பெண் ---
  {
    id: 'l16-1m-1',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question:
      'ஏற்கனவே உள்ள இனக்குழுவின் அடிப்படையில் புதிய இனக்குழுவை உருவாக்கும் செயல்முறை:',
    options: [
      { label: 'அ', text: 'பல்லுருவாக்கம்' },
      { label: 'ஆ', text: 'மரபுரிமம்' },
      { label: 'இ', text: 'செயற்கூறு பணிமிகுப்பு' },
      { label: 'ஈ', text: 'மதிப்பு மூலம் அழைத்தல்' },
    ],
    correctIndex: 1,
    explanation:
      'ஏற்கனவே உள்ள அடிப்படை இனக்குழுவின் பண்புகளைக் கொண்டு புதிய தருவிக்கப்பட்ட இனக்குழுவை உருவாக்குவது "மரபுரிமம்" (Inheritance) எனப்படும்.',
  },
  {
    id: 'l16-1m-2',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'கீழ்கண்டவற்றுள் எது சரியான தருவிக்கப்பட்ட இனக்குழுவின் அறிவிப்பு ஆகும்?',
    options: [
      { label: 'அ', text: 'class student is derived from school' },
      { label: 'ஆ', text: 'class student : public school' },
      { label: 'இ', text: 'class school : public student' },
      { label: 'ஈ', text: 'class student :: public school' },
    ],
    correctIndex: 1,
    explanation:
      'தருவிக்கப்பட்ட இனக்குழுவை அறிவிக்கும் சரியான கட்டளையமைப்பு: class தருவிக்கப்பட்ட_இனக்குழு : காண்புநிலை_பாங்கு அடிப்படை_இனக்குழு.',
  },
  {
    id: 'l16-1m-3',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question:
      'மற்றொரு தருவிக்கப்பட்ட இனக்குழுவிலிருந்து, ஒரு இனக்குழுவை தருவிக்கும் செயல்முறை இவ்வாறு அழைக்கப்படுகிறது:',
    options: [
      { label: 'அ', text: 'பல வழி மரபுரிமம்' },
      { label: 'ஆ', text: 'பன்முக மரபுரிமம்' },
      { label: 'இ', text: 'பலநிலை மரபுரிமம்' },
      { label: 'ஈ', text: 'கலப்பு மரபுரிமம்' },
    ],
    correctIndex: 2,
    explanation:
      'ஒரு தருவிக்கப்பட்ட இனக்குழுவிலிருந்து மற்றொரு இனக்குழு தருவிக்கப்படுவது "பலநிலை மரபுரிமம்" (Multilevel Inheritance) எனப்படும்.',
  },
  {
    id: 'l16-1m-4',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question:
      'காண்புநிலை பாங்கினை குறிப்பிடாமல் இருக்கும்போது, தருவிக்கப்பட்ட இனக்குழுவின் உறுப்புகள் எந்த அணுகியல்பில் இருக்கும்?',
    options: [
      { label: 'அ', text: 'private' },
      { label: 'ஆ', text: 'public' },
      { label: 'இ', text: 'protected' },
      { label: 'ஈ', text: 'shared' },
    ],
    correctIndex: 0,
    explanation:
      'தருவிக்கப்பட்ட இனக்குழுவில் காண்புநிலை பாங்கு (Visibility Mode) குறிப்பிடப்படாவிட்டால், கொடாநிலையாக private அணுகியல்பு எடுத்துக்கொள்ளப்படும்.',
  },
  {
    id: 'l16-1m-5',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question:
      'மரபுரிமம் பெற்ற இனக்குழுவிற்கு முதலில் எப்போது ஆக்கி இயக்கப்படும்?',
    options: [
      { label: 'அ', text: 'அடிப்படை இனக்குழு' },
      { label: 'ஆ', text: 'மரபுரிமம் பெற்ற இனக்குழு' },
      { label: 'இ', text: 'நிரலில் முதலில் குறிப்பிடப்பட்டுள்ள இனக்குழு' },
      { label: 'ஈ', text: 'நிரலில் கடைசியாக குறிப்பிடப்பட்டுள்ள இனக்குழு' },
    ],
    correctIndex: 0,
    explanation:
      'மரபுரிமத்தில் தருவிக்கப்பட்ட இனக்குழுவின் பொருள் உருவாக்கப்படும்போது முதலில் அடிப்படை இனக்குழுவின் ஆக்கியே இயக்கப்படும்.',
  },
  {
    id: 'l16-1m-6',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question:
      'கீழ்காணும் வரைபடத்தைக் கருத்தில் கொண்டு எந்த வகையான மரபுரிமம் காட்டப்பட்டுள்ளது என்பதைக் கண்டறியவும்:',
    questionDiagram: 'inh_multilevel',
    options: [
      { label: 'அ', text: 'பல வழி மரபுரிமம்' },
      { label: 'ஆ', text: 'பலநிலை மரபுரிமம்' },
      { label: 'இ', text: 'பன்முக மரபுரிமம்' },
      { label: 'ஈ', text: 'கலப்பு மரபுரிமம்' },
    ],
    correctIndex: 1,
    explanation:
      'A → B → C என ஒரு தருவிக்கப்பட்ட இனக்குழுவிலிருந்து அடுத்த இனக்குழு சங்கிலித் தொடராகத் தருவிக்கப்படுவது "பலநிலை மரபுரிமம்" ஆகும்.',
  },
  {
    id: 'l16-1m-7',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'கீழ்கண்டவற்றுள் எது அடிப்படை இனக்குழுவிலிருந்து மரபுரிமம் பெறாது?',
    options: [
      { label: 'அ', text: 'உறுப்பு செயற்கூறுகள்' },
      { label: 'ஆ', text: 'தரவு உறுப்புகள்' },
      { label: 'இ', text: 'ஆக்கி' },
      { label: 'ஈ', text: 'தரவு உறுப்புகள் மற்றும் உறுப்பு செயற்கூறுகள்' },
    ],
    correctIndex: 2,
    explanation:
      'அடிப்படை இனக்குழுவின் ஆக்கிகள் (Constructors) மற்றும் அழிப்பிகள் தருவிக்கப்பட்ட இனக்குழுவிற்கு மரபுரிமம் செய்யப்படுவதில்லை.',
  },
  {
    id: 'l16-1m-8',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'கீழ்காணும் கூற்றுகளில் எது சரியானது?',
    options: [
      {
        label: 'அ',
        text: 'அடிப்படை இனக்குழுவின் அனைத்து உறுப்புகளையும் தருவிக்கப்பட்ட இனக்குழுவின் உறுப்புகள் மரபுவழி பெறும்.',
      },
      {
        label: 'ஆ',
        text: 'private அணுகியல்பு கொண்ட தருவிக்கப்பட்ட இனக்குழு அடிப்படை இனக்குழுவின் private உறுப்புகளை மரபுவழி பெறாது.',
      },
      {
        label: 'இ',
        text: 'அடிப்படை இனக்குழு மற்றும் தருவிக்கப்பட்ட இனக்குழுவின் உருவளவு சமம்.',
      },
      {
        label: 'ஈ',
        text: 'தருவிக்கப்பட்ட இனக்குழுவின் பொருள் உருவாக்கும் போது, தருவிக்கப்பட்ட இனக்குழுவின் ஆக்கி முதலில் இயக்கப்படும்.',
      },
    ],
    correctIndex: 1,
    explanation:
      'எந்த காண்புநிலை பாங்கில் தருவித்தாலும் அடிப்படை இனக்குழுவின் private உறுப்புகளைத் தருவிக்கப்பட்ட இனக்குழு மரபுவழி பெற முடியாது.',
  },
  {
    id: 'l16-1m-9',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question:
      '9.1) vehicle என்ற இனக்குழுவின் தரவு உறுப்புகள் ________ இனக்குழுவின் உறுப்பு செயற்கூறுக்கு அணுகும் தன்மை உடையவை ஆகும்.',
    questionCode: `class vehicle
{
  int wheels;
public:
  void inputdata(int, int);
  void outputdata();
protected:
  int passenger;
};

class heavy_vehicle : protected vehicle
{
  int diesel_petrol;
protected:
  int load;
public:
  void readdata(int, int);
  void writedata();
};

class bus : private heavy_vehicle
{
  char make[20];
public:
  void fetchdata(char);
  void displaydata();
};`,
    options: [
      { label: 'அ', text: 'heavy_vehicle' },
      { label: 'ஆ', text: 'bus' },
      { label: 'இ', text: 'vehicle' },
      { label: 'ஈ', text: 'அனைத்தும்' },
    ],
    correctIndex: 2,
    explanation:
      'wheels என்பது vehicle-ன் private உறுப்பு என்பதால் vehicle இனக்குழுவின் உறுப்பு செயற்கூறு மட்டுமே அதனை அணுக முடியும்.',
  },
  {
    id: 'l16-1m-10',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question:
      '9.2) heavy_vehicle என்ற இனக்குழுவின் writedata() என்ற உறுப்பு செயற்கூறு ________ தரவு உறுப்புகளை அணுக முடியும்.',
    questionCode: `class vehicle { int wheels; public: void inputdata(int, int); void outputdata(); protected: int passenger; };
class heavy_vehicle : protected vehicle { int diesel_petrol; protected: int load; public: void readdata(int, int); void writedata(); };
class bus : private heavy_vehicle { char make[20]; public: void fetchdata(char); void displaydata(); };`,
    options: [
      { label: 'அ', text: 'diesel_petrol' },
      { label: 'ஆ', text: 'passenger' },
      { label: 'இ', text: 'load' },
      { label: 'ஈ', text: 'இவை அனைத்தும்' },
    ],
    correctIndex: 3,
    explanation:
      'heavy_vehicle protected பாங்கில் தருவிக்கப்பட்டதால், தன் சொந்த உறுப்புகளான diesel_petrol, load மற்றும் vehicle-ன் protected உறுப்பான passenger அனைத்தையும் அணுக முடியும்.',
  },
  {
    id: 'l16-1m-11',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 11,
    question:
      '9.3) bus என்ற இனக்குழுவின் பொருளின் மூலம் ________ என்ற உறுப்பு செயற்கூறுகளை அணுக முடியும்.',
    questionCode: `class vehicle { int wheels; public: void inputdata(int, int); void outputdata(); protected: int passenger; };
class heavy_vehicle : protected vehicle { int diesel_petrol; protected: int load; public: void readdata(int, int); void writedata(); };
class bus : private heavy_vehicle { char make[20]; public: void fetchdata(char); void displaydata(); };`,
    options: [
      { label: 'அ', text: 'inputdata(), outputdata()' },
      { label: 'ஆ', text: 'readdata(), writedata()' },
      { label: 'இ', text: 'fetchdata(), displaydata()' },
      { label: 'ஈ', text: 'இவை அனைத்தும்' },
    ],
    correctIndex: 2,
    explanation:
      'bus இனக்குழு private பாங்கில் தருவிக்கப்பட்டதால், bus-ன் பொருள் அதன் சொந்த public செயற்கூறுகளான fetchdata(), displaydata() ஆகியவற்றை மட்டுமே அணுக முடியும்.',
  },
  {
    id: 'l16-1m-12',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 12,
    question:
      '9.4) heavy_vehicle என்ற இனக்குழுவின் உறுப்புகள் ________ என்ற உறுப்பு செயற்கூறுக்கு அணுகும் தன்மையுடையவை.',
    questionCode: `class vehicle { int wheels; public: void inputdata(int, int); void outputdata(); protected: int passenger; };
class heavy_vehicle : protected vehicle { int diesel_petrol; protected: int load; public: void readdata(int, int); void writedata(); };
class bus : private heavy_vehicle { char make[20]; public: void fetchdata(char); void displaydata(); };`,
    options: [
      { label: 'அ', text: 'inputdata(), outputdata()' },
      { label: 'ஆ', text: 'readdata(), writedata()' },
      { label: 'இ', text: 'fetchdata(), displaydata()' },
      { label: 'ஈ', text: 'இவை அனைத்தும்' },
    ],
    correctIndex: 2,
    explanation:
      'bus இனக்குழு heavy_vehicle-லிருந்து தருவிக்கப்பட்டுள்ளதால் heavy_vehicle-ன் protected/public உறுப்புகளை bus-ன் fetchdata(), displaydata() ஆகிய செயற்கூறுகள் அணுக முடியும்.',
  },
  {
    id: 'l16-1m-13',
    lessonId: 16,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 13,
    question:
      '9.5) passenger என்ற தரவு உறுப்பு ________ என்ற உறுப்பு செயற்கூறினால் அணுக முடியும்.',
    questionCode: `class vehicle { int wheels; public: void inputdata(int, int); void outputdata(); protected: int passenger; };
class heavy_vehicle : protected vehicle { int diesel_petrol; protected: int load; public: void readdata(int, int); void writedata(); };
class bus : private heavy_vehicle { char make[20]; public: void fetchdata(char); void displaydata(); };`,
    options: [
      { label: 'அ', text: 'void inputdata(int, int);' },
      { label: 'ஆ', text: 'void outputdata();' },
      { label: 'இ', text: 'void readdata(int, int);' },
      { label: 'ஈ', text: 'அ மற்றும் ஆ' },
    ],
    correctIndex: 2,
    explanation:
      'passenger என்பது vehicle-ன் protected உறுப்பு; இது protected பாங்கில் தருவிக்கப்பட்ட heavy_vehicle-க்கு protected ஆக வருவதால் heavy_vehicle-ன் readdata(int, int) மூலம் அணுகப்படும் (மேலும் vehicle, bus உறுப்பு செயற்கூறுகளும் அணுகலாம்).',
  },

  // --- 2 மதிப்பெண் ---
  {
    id: 'l16-2m-1',
    lessonId: 16,
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'மரபுரிமம் என்றால் என்ன?',
    answerPoints: [
      'ஏற்கனவே உள்ள அடிப்படை இனக்குழுவின் (Base Class) பண்புகளைப் பெற்று புதிய தருவிக்கப்பட்ட இனக்குழுவை (Derived Class) உருவாக்கும் செயல்முறை "மரபுரிமம்" (Inheritance) எனப்படும்.',
      'பொருள்நோக்கு நிரலாக்கத்தின் முக்கியச் சிறப்பம்சமான இது குறிமுறையின் மறுபயனாக்கத்திற்கு (Code Reusability) உதவுகிறது.',
    ],
  },
  {
    id: 'l16-2m-2',
    lessonId: 16,
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'அடிப்படை இனக்குழு என்றால் என்ன?',
    answerPoints: [
      'புதிய இனக்குழுக்களுக்குத் தனது பண்புகளையும் (தரவு உறுப்புகள் மற்றும் உறுப்புச் செயற்கூறுகள்) மரபுவழியாகத் தரும் இனக்குழு "அடிப்படை இனக்குழு" (Base Class) எனப்படும்.',
      'இதனைப் "பெற்றோர் இனக்குழு" (Parent Class) அல்லது "சிறப்பு இனக்குழு" (Super Class) என்றும் அழைப்பர்.',
    ],
  },
  {
    id: 'l16-2m-3',
    lessonId: 16,
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question:
      'தருவிக்கப்பட்ட இனக்குழு என்றால் என்ன? தருவிக்கப்பட்ட இனக்குழு ஏன் சக்தி வாய்ந்த இனக்குழு என்று கருதப்படுகிறது?',
    answerPoints: [
      'ஏற்கனவே உள்ள அடிப்படை இனக்குழுவின் பண்புகளை மரபுவழிப் பெற்று புதிதாக உருவாக்கப்படும் இனக்குழு "தருவிக்கப்பட்ட இனக்குழு" (Derived Class) எனப்படும்.',
      'இது அடிப்படை இனக்குழுவின் பண்புகளைக் கொண்டிருப்பதோடு, தன்னகத்தே கூடுதலான தரவு உறுப்புகளையும் உறுப்புச் செயற்கூறுகளையும் சேர்த்துக் கொள்ளும் திறன் கொண்டிருப்பதால் சக்தி வாய்ந்த இனக்குழுவாகக் கருதப்படுகிறது.',
    ],
  },
  {
    id: 'l16-2m-4',
    lessonId: 16,
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question:
      'பல அடிப்படை இனக்குழுக்கள் கொண்ட பலநிலை மற்றும் பலவழி மரபுரிமம் எந்த வகையில் வேறுபடுகிறது?',
    answerTables: [
      {
        headers: ['பலநிலை மரபுரிமம் (Multilevel)', 'பலவழி மரபுரிமம் (Multiple)'],
        rows: [
          ['ஒரு தருவிக்கப்பட்ட இனக்குழுவிலிருந்து மற்றொரு இனக்குழு சங்கிலித் தொடராகத் தருவிக்கப்படுகிறது.', 'ஒன்றுக்கு மேற்பட்ட அடிப்படை இனக்குழுக்களின் பண்புகளைப் பெற்று ஒரே தருவிக்கப்பட்ட இனக்குழு உருவாக்கப்படுகிறது.'],
          ['எ.கா: A → B → C', 'எ.கா: A மற்றும் B → C'],
        ],
      },
    ],
  },
  {
    id: 'l16-2m-5',
    lessonId: 16,
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'public மற்றும் private காண்பு நிலை பாங்கு வேறுபாடு தருக.',
    answerTables: [
      {
        headers: ['public காண்பு நிலை பாங்கு', 'private காண்பு நிலை பாங்கு'],
        rows: [
          ['அடிப்படை இனக்குழுவின் public உறுப்புகள் தருவிக்கப்பட்ட இனக்குழுவில் public-ஆகவே மரபுவழிப் பெறப்படும்.', 'அடிப்படை இனக்குழுவின் public மற்றும் protected உறுப்புகள் தருவிக்கப்பட்ட இனக்குழுவில் private-ஆக மரபுவழிப் பெறப்படும்.'],
          ['protected உறுப்புகள் தருவிக்கப்பட்ட இனக்குழுவில் protected-ஆகவே இருக்கும்.', 'தருவிக்கப்பட்ட இனக்குழுவின் பொருள்கள் மூலம் அடிப்படை இனக்குழுவின் உறுப்புகளை நேரடியாக அணுக முடியாது.'],
        ],
      },
    ],
  },

  // --- 3 மதிப்பெண் ---
  {
    id: 'l16-3m-1',
    lessonId: 16,
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'ஓர் இனக்குழுவை தருவிக்கும்போது, கவனத்தில் கொள்ள வேண்டியவை யாவை?',
    answerSections: [
      {
        heading: 'கட்டளையமைப்பு',
        code: `class derived_class_name : visibility_mode base_class_name
{
  // தருவிக்கப்பட்ட இனக்குழுவின் உறுப்புகள்
};`,
      },
      {
        heading: 'கவனத்தில் கொள்ள வேண்டிய விதிமுறைகள்',
        points: [
          'class என்ற சிறப்புச் சொல்லுடன் தருவிக்கப்பட்ட இனக்குழுவின் பெயர் தொடங்க வேண்டும்.',
          'தருவிக்கப்பட்ட இனக்குழுவின் பெயருக்கும் அடிப்படை இனக்குழுவின் பெயருக்கும் இடையே : (முக்காற்புள்ளி) இட வேண்டும்.',
          'காண்புநிலை பாங்கு (private / protected / public) குறிப்பிடப்பட வேண்டும்; குறிப்பிடப்படாவிட்டால் கொடாநிலையாக private எடுத்துக்கொள்ளப்படும்.',
          'பலவழி மரபுரிமத்தில் ஒன்றுக்கு மேற்பட்ட அடிப்படை இனக்குழுக்கள் காற்புள்ளியால் (,) பிரிக்கப்பட்டு அவற்றின் காண்புநிலை பாங்குடன் குறிப்பிடப்பட வேண்டும்.',
        ],
      },
    ],
  },
  {
    id: 'l16-3m-2',
    lessonId: 16,
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question:
      'private காண்புநிலையில் இருக்கும் உறுப்புகளுக்கும், public காண்புநிலையில் இருக்கும் உறுப்புகளுக்கும் உள்ள வேறுபாடுகள் யாவை?',
    answerTables: [
      {
        headers: ['private காண்பு நிலை உறுப்புகள்', 'public காண்பு நிலை உறுப்புகள்'],
        rows: [
          ['இனக்குழுவிற்கு உள்ளே உள்ள உறுப்புச் செயற்கூறுகள் மட்டுமே அணுக முடியும்.', 'நிரலின் எங்கிருந்தும் (இனக்குழுவின் பொருள்கள் மூலமாகவும்) அணுக முடியும்.'],
          ['தருவிக்கப்பட்ட இனக்குழுவிற்கு மரபுவழியாகச் செல்லாது.', 'தருவிக்கப்பட்ட இனக்குழுவிற்கு மரபுவழியாகச் செல்லும்.'],
          ['இனக்குழுவின் கொடாநிலை அணுகியல்பு private ஆகும்.', 'தரவு உறுப்புகளை விட செயற்கூறுகளே பெரும்பாலும் public பகுதியில் அறிவிக்கப்படுகின்றன.'],
        ],
      },
    ],
  },
  {
    id: 'l16-3m-3',
    lessonId: 16,
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question:
      'நிரல் முறையின் மறுபயனாக்கத்திற்கு உதவுகின்ற பல்லுருவாக்கத்திற்கும் மரபுரிமத்திற்கும் உள்ள வேறுபாடுகள் யாவை?',
    answerTables: [
      {
        headers: ['பல்லுருவாக்கம் (Polymorphism)', 'மரபுரிமம் (Inheritance)'],
        rows: [
          ['ஒரு தரவு அல்லது செய்தியை ஒன்றுக்கு மேற்பட்ட வடிவங்களில் செயல்படுத்தும் திறன் பல்லுருவாக்கம் ஆகும்.', 'ஏற்கனவே உள்ள இனக்குழுவிலிருந்து புதிய இனக்குழுவை உருவாக்கும் செயல்முறை மரபுரிமம் ஆகும்.'],
          ['செயற்கூறு பணிமிகுப்பு மற்றும் செயற்குறி பணிமிகுப்பு மூலம் செயல்படுத்தப்படுகிறது.', 'காண்புநிலை பாங்குகள் (private, protected, public) மூலம் செயல்படுத்தப்படுகிறது.'],
          ['ஒரே பெயர் கொண்ட செயற்கூறுகள் வெவ்வேறு சூழலுக்கு ஏற்ப இயங்க உதவுகிறது.', 'குறிமுறை மறுபயனாக்கத்திற்கும், நிரலின் அளவைக் குறைக்கவும் உதவுகிறது.'],
        ],
      },
    ],
  },
  {
    id: 'l16-3m-4',
    lessonId: 16,
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'மேலிடல் என்றால் என்ன?',
    answerSections: [
      {
        text: 'அடிப்படை இனக்குழுவில் உள்ள அதே பெயர், அளபுருக்கள் மற்றும் திருப்பி அனுப்பும் தரவினத்தைக் கொண்ட உறுப்பு செயற்கூறைத் தருவிக்கப்பட்ட இனக்குழுவில் மறுவரையறை செய்வது "செயற்கூறு மேலிடல்" (Function Overriding) எனப்படும்.',
        points: [
          'தருவிக்கப்பட்ட இனக்குழுவின் பொருள் மூலம் அந்த செயற்கூறை அழைக்கும்போது, அடிப்படை இனக்குழுவின் செயற்கூறு மறைக்கப்பட்டு தருவிக்கப்பட்ட இனக்குழுவின் செயற்கூறே செயல்படும்.',
          'இவ்வாறு அடிப்படை இனக்குழுவின் செயற்கூறு செயல்பாட்டைத் தருவிக்கப்பட்ட இனக்குழு மேலிடுகிறது.',
        ],
      },
    ],
  },
  {
    id: 'l16-3m-5',
    lessonId: 16,
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'மரபுரிமத்தில் இயக்கப்படும் ஆக்கிகள் மற்றும் அழிப்பிகள் பற்றி சிறுகுறிப்பு வரைக.',
    answerPoints: [
      'தருவிக்கப்பட்ட இனக்குழுவின் பொருள் உருவாக்கப்படும்போது, அடிப்படை இனக்குழுவின் ஆக்கியே முதலில் இயக்கப்படும்; அதன்பிறகு தருவிக்கப்பட்ட இனக்குழுவின் ஆக்கி இயக்கப்படும்.',
      'பொருளின் பயன்பாடு முடிந்து அழிக்கப்படும்போது, ஆக்கிகள் இயங்கியதற்கு நேர்மாறான வரிசையில் அழிப்பிகள் இயக்கப்படும் — அதாவது முதலில் தருவிக்கப்பட்ட இனக்குழுவின் அழிப்பியும், இறுதியாக அடிப்படை இனக்குழுவின் அழிப்பியும் இயக்கப்படும்.',
      'பலநிலை மரபுரிமத்திலும் (A → B → C) ஆக்கிகள் மேலிருந்து கீழாகவும் (A, B, C), அழிப்பிகள் கீழிருந்து மேலாகவும் (C, B, A) இயக்கப்படும்.',
    ],
  },

  // --- 5 மதிப்பெண் ---
  {
    id: 'l16-5m-1',
    lessonId: 16,
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'மரபுரிமத்தின் பல்வேறு வகைகளை விவரி.',
    answerSections: [
      {
        heading: '1. ஒரு வழி மரபுரிமம் (Single Inheritance)',
        text: 'ஒரே ஒரு அடிப்படை இனக்குழுவிலிருந்து ஒரே ஒரு தருவிக்கப்பட்ட இனக்குழு உருவாக்கப்படுவது ஒரு வழி மரபுரிமம் ஆகும்.',
        diagram: 'inh_single',
      },
      {
        heading: '2. பல வழி மரபுரிமம் (Multiple Inheritance)',
        text: 'ஒன்றுக்கு மேற்பட்ட அடிப்படை இனக்குழுக்களின் பண்புகளைப் பெற்று ஒரே ஒரு தருவிக்கப்பட்ட இனக்குழு உருவாக்கப்படுவது பல வழி மரபுரிமம் ஆகும்.',
        diagram: 'inh_multiple',
      },
      {
        heading: '3. பலநிலை மரபுரிமம் (Multilevel Inheritance)',
        text: 'ஒரு தருவிக்கப்பட்ட இனக்குழுவிலிருந்து மற்றொரு இனக்குழு தருவிக்கப்படுவது (சங்கிலித் தொடர் போல்) பலநிலை மரபுரிமம் ஆகும்.',
        diagram: 'inh_multilevel',
      },
      {
        heading: '4. பன்முக மரபுரிமம் (Hierarchical Inheritance)',
        text: 'ஒரே ஒரு அடிப்படை இனக்குழுவிலிருந்து இரண்டு அல்லது அதற்கு மேற்பட்ட தருவிக்கப்பட்ட இனக்குழுக்கள் உருவாக்கப்படுவது பன்முக மரபுரிமம் ஆகும்.',
        diagram: 'inh_hierarchical',
      },
      {
        heading: '5. கலப்பு மரபுரிமம் (Hybrid Inheritance)',
        text: 'ஒன்றுக்கு மேற்பட்ட மரபுரிம வகைகள் (எ.கா: பன்முக + பல வழி) ஒன்றிணைந்து உருவாக்கப்படும் அமைப்பு கலப்பு மரபுரிமம் ஆகும்.',
        diagram: 'inh_hybrid',
      },
    ],
  },
  {
    id: 'l16-5m-2',
    lessonId: 16,
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'பல்வேறு காண்புநிலை பாங்கினை வரைபடத்தைக் கொண்டு விளக்குக.',
    answerSections: [
      {
        text: 'அடிப்படை இனக்குழுவின் உறுப்புகள் தருவிக்கப்பட்ட இனக்குழுவில் எந்த அணுகியல்பில் மரபுரிமம் செய்யப்படுகின்றன என்பதைக் காண்புநிலை பாங்கு (Visibility Mode) தீர்மானிக்கிறது. இதில் 3 வகைகள் உள்ளன:',
      },
      {
        heading: '1. private காண்புநிலை பாங்கு',
        text: 'அடிப்படை இனக்குழுவின் public மற்றும் protected உறுப்புகள் இரண்டும் தருவிக்கப்பட்ட இனக்குழுவிற்குள் private உறுப்புகளாக மாற்றப்படுகின்றன. private உறுப்புகள் மரபுரிமம் பெறாது.',
        diagram: 'vis_private',
      },
      {
        heading: '2. protected காண்புநிலை பாங்கு',
        text: 'அடிப்படை இனக்குழுவின் public மற்றும் protected உறுப்புகள் இரண்டும் தருவிக்கப்பட்ட இனக்குழுவில் protected உறுப்புகளாக மரபுரிமம் செய்யப்படுகின்றன.',
        diagram: 'vis_protected',
      },
      {
        heading: '3. public காண்புநிலை பாங்கு',
        text: 'அடிப்படை இனக்குழுவின் public உறுப்புகள் public ஆகவும், protected உறுப்புகள் protected ஆகவும் அதே அணுகியல்பில் தருவிக்கப்பட்ட இனக்குழுவிற்கு வரும்.',
        diagram: 'vis_public',
      },
    ],
  },
  {
    id: 'l16-5m-3',
    lessonId: 16,
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'கீழ்காணும் நிரலைப் படித்து, 3.1 முதல் 3.8 வரை உள்ள வினாக்களுக்கு விடையளி:',
    questionCode: `class Personal
{
  int Class, Rno;
  char Section;
protected:
  char Name[20];
public:
  Personal();
  void Pentry();
  void Pdisplay();
};

class Marks : private Personal
{
  float M[5];
protected:
  char Grade[5];
public:
  Marks();
  void Mentry();
  void Mdisplay();
};

class Result : public Marks
{
  float Total, Avg;
public:
  char FinalGrade, Commence[20];
  Result();
  void Rcalculate();
  void Rdisplay();
};`,
    questionAfter:
      '3.1. எந்த வகை மரபுரிமம் இந்த நிரலில் குறிப்பிடப்பட்டுள்ளது?\n3.2. Result என்ற இனக்குழுவிற்கு எந்த காண்புநிலை பாங்கு குறிப்பிடப்பட்டுள்ளது?\n3.3. Personal மற்றும் Result இனக்குழுக்களின் ஆக்கி, அழிப்பி இயங்கும் வரிசை என்ன?\n3.4. அடிப்படை இனக்குழு(க்கள்) மற்றும் தருவிக்கப்பட்ட இனக்குழு(க்கள்) யாவை?\n3.5. Personal, Marks, Result இனக்குழுக்களின் பொருள்களுக்கு எத்தனை பைட்டுகள் தேவை?\n3.6. Result இனக்குழுவின் பொருள்கள் மூலம் அணுகக்கூடிய உறுப்புகள் எவை?\n3.7. Marks இனக்குழுவின் பொருள்கள் மூலம் அணுகக்கூடிய உறுப்புகள் எவை?\n3.8. Rcalculate() செயற்கூறினால் அணுகக்கூடிய தரவு உறுப்புகள் எவை?',
    answerSections: [
      {
        heading: 'விடைகள்',
        points: [
          '3.1. பலநிலை மரபுரிமம் (Multilevel Inheritance: Personal → Marks → Result).',
          '3.2. public காண்புநிலை பாங்கு.',
          '3.3. ஆக்கி இயங்கும் வரிசை: Personal → Marks → Result. அழிப்பி இயங்கும் வரிசை: Result → Marks → Personal.',
          '3.4. Personal என்பது அடிப்படை இனக்குழு; Marks என்பது Personal-ன் தருவிக்கப்பட்ட இனக்குழு மற்றும் Result-க்கு அடிப்படை இனக்குழு; Result என்பது தருவிக்கப்பட்ட இனக்குழு.',
          '3.6. Result இனக்குழுவின் பொருள் அணுகக்கூடியவை: FinalGrade, Commence[20], Rcalculate(), Rdisplay(), Mentry(), Mdisplay().',
          '3.7. Marks இனக்குழுவின் பொருள் அணுகக்கூடியவை: Mentry(), Mdisplay().',
          '3.8. Rcalculate() அணுகக்கூடிய தரவு உறுப்புகள்: Total, Avg, FinalGrade, Commence[20], Grade[5].',
        ],
      },
      {
        heading: '3.5. பொருள்களின் நினைவக அளவு (Turbo C++ / Dev C++)',
        table: {
          headers: ['இனக்குழு பொருள்', 'Turbo C++ (16-bit int = 2 B)', 'Dev C++ (32-bit int = 4 B)'],
          rows: [
            ['Personal', '25 பைட்டுகள் (4+1+20)', '29 பைட்டுகள் (8+1+20)'],
            ['Marks', '50 பைட்டுகள் (25+20+5)', '54 பைட்டுகள் (29+20+5)'],
            ['Result', '79 பைட்டுகள் (50+8+1+20)', '83 பைட்டுகள் (54+8+1+20)'],
          ],
        },
      },
    ],
  },
  {
    id: 'l16-5m-4',
    lessonId: 16,
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'கீழ்காணும் C++ நிரலின் வெளியீட்டை எழுதுக.',
    questionCode: `#include <iostream>
using namespace std;

class A
{
protected:
  int x;
public:
  void show() { cout << "x = " << x << endl; }
  A() { cout << endl << "I am class A " << endl; }
  ~A() { cout << endl << "Bye"; }
};

class B : public A
{
protected:
  int y;
public:
  B(int x, int y)
  {
    this->x = x;
    this->y = y;
  }
  B() { cout << endl << "I am class B" << endl; }
  ~B() { cout << endl << "Bye"; }
  void show()
  {
    cout << "x = " << x << endl;
    cout << "y = " << y << endl;
  }
};

int main()
{
  A objA;
  B objB(30, 20);
  objB.show();
  return 0;
}`,
    answerSections: [
      {
        heading: 'நிரலின் வெளியீடு (Output)',
        code: `I am class A 

I am class A 
x = 30
y = 20

Bye
Bye
Bye`,
      },
      {
        heading: 'செயல்பாட்டு விளக்கம்',
        points: [
          'A objA; இயக்கப்படும்போது "I am class A " அச்சிடப்படும்.',
          'B objB(30, 20); இயக்கப்படும்போது முதலில் அடிப்படை இனக்குழு ஆக்கி A() இயக்கப்பட்டு "I am class A " அச்சிடப்படும்; பின் x=30, y=20 என மதிப்பிருத்தப்படும்.',
          'objB.show(); அழைக்கப்படும்போது B-ன் show() மேலிடல் செய்யப்பட்டு x = 30 மற்றும் y = 20 வெளியிடப்படும்.',
          'main() முடிவில் objB (~B மற்றும் ~A) மற்றும் objA (~A) அழிப்பிகள் இயக்கப்பட்டு மூன்று முறை "Bye" அச்சிடப்படும்.',
        ],
      },
    ],
  },
  {
    id: 'l16-5m-5',
    lessonId: 16,
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'கீழ்கண்ட நிரலின் பிழைகளைத் திருத்துக.',
    questionCode: `class A
{
private:
  int a1;
public:
  int a2;
protected:
  int a3;
};

class B : public A
{
public:
  void func()
  {
    int b1, b2, b3;
    b1 = a1;
    b2 = a2;
    b3 = a3;
  }
};

int main()
{
  B der;
  der.a3 = 0;
  der.func();
  return 0;
}`,
    answerSections: [
      {
        heading: 'பிழைகளும் திருத்தங்களும்',
        table: {
          headers: ['பிழையான கூற்று', 'விளக்கம் / திருத்தம்'],
          rows: [
            ['b1 = a1;', 'a1 என்பது அடிப்படை இனக்குழு A-ன் private உறுப்பு; எனவே தருவிக்கப்பட்ட இனக்குழு B-ல் a1-ஐ அணுக முடியாது. a1-ஐ protected அல்லது public-ஆக மாற்ற வேண்டும் அல்லது b1 = a1; கூற்றை நீக்க வேண்டும்.'],
            ['der.a3 = 0;', 'a3 என்பது protected உறுப்பு; main() செயற்கூறில் பொருள் der மூலம் நேரடியாக அணுக முடியாது. எனவே இக்கூற்றை நீக்க வேண்டும் அல்லது public செயற்கூறு மூலம் மதிப்பளிக்க வேண்டும்.'],
          ],
        },
      },
      {
        heading: 'பிழைகள் திருத்தப்பட்ட நிரல்',
        code: `class A
{
protected:
  int a1;
  int a3;
public:
  int a2;
};

class B : public A
{
public:
  void func()
  {
    int b1, b2, b3;
    b1 = a1;
    b2 = a2;
    b3 = a3;
  }
};

int main()
{
  B der;
  der.a2 = 0;
  der.func();
  return 0;
}`,
      },
    ],
  },

  // ==========================================
  // பாடம் 17: கணிப்பொறி நன்னெறி மற்றும் இணையப் பாதுகாப்பு
  // ==========================================
  // --- 1 மதிப்பெண் ---
  {
    id: 'l17-1m-1',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question:
      'சரி அல்லது தவறு எது என நிர்ணயிப்பதற்கான தார்மீக மதிப்பீடுகள் அல்லது நெறிமுறைகளின் தொகுப்பு எது?',
    options: [
      { label: 'அ', text: 'மின்னணு வங்கி' },
      { label: 'ஆ', text: 'மின்னணு வணிகம்' },
      { label: 'இ', text: 'கணிப்பொறி குற்றம்' },
      { label: 'ஈ', text: 'கணிப்பொறி நன்னெறி' },
    ],
    correctIndex: 3,
    explanation:
      'சரி எது தவறு எது எனத் தீர்மானிக்க உதவும் தார்மீக நெறிமுறைகளின் தொகுப்பு "கணிப்பொறி நன்னெறி" (Computer Ethics) எனப்படும்.',
  },
  {
    id: 'l17-1m-2',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question:
      'வணிக ரீதியான மென்பொருளை சட்ட விரோதமாகப் பதிவிறக்கம் செய்து பயன்படுத்துவது எவ்வாறு அழைக்கப்படுகிறது?',
    options: [
      { label: 'அ', text: 'இலவச மென்பொருள்' },
      { label: 'ஆ', text: 'வேர்ஸ் (Warez)' },
      { label: 'இ', text: 'பொதுப் பதிப்புரிமை' },
      { label: 'ஈ', text: 'மென்பொருள்' },
    ],
    correctIndex: 1,
    explanation:
      'வணிக மென்பொருளை அனுமதியின்றிச் சட்டவிரோதமாக நகலெடுத்துப் பயன்படுத்துவது "வேர்ஸ்" (Warez) எனப்படும்.',
  },
  {
    id: 'l17-1m-3',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'கீழ்காணும் எது நகல்கள் எடுப்பதைத் தானே தொடர்ந்து செய்து கொண்டே இருக்கும்?',
    options: [
      { label: 'அ', text: 'பயர்வால்' },
      { label: 'ஆ', text: 'வார்ம்ஸ் (Worms)' },
      { label: 'இ', text: 'நச்சுநிரல்' },
      { label: 'ஈ', text: 'இவையனைத்தும்' },
    ],
    correctIndex: 1,
    explanation:
      'வார்ம்ஸ் (Worms) என்பவை மனிதத் தலையீடின்றித் தங்களைத் தாங்களே நகலெடுத்துப் பிணையம் வழியே பரவும் தீங்கான நிரல்களாகும்.',
  },
  {
    id: 'l17-1m-4',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question:
      'பயனர் அறிந்து அல்லது அறியாமல் ஒரு வலைத்தளத்தைப் பார்க்கும்போது அவருடைய கணினியில் சேமிக்கப்படும் சிறிய கோப்புகள் எவ்வாறு அழைக்கப்படுகின்றன?',
    options: [
      { label: 'அ', text: 'மால்வேர்' },
      { label: 'ஆ', text: 'குக்கிகள் (Cookies)' },
      { label: 'இ', text: 'வார்ம்ஸ்' },
      { label: 'ஈ', text: 'ஹேக்கிங்' },
    ],
    correctIndex: 1,
    explanation:
      'வலைத்தள உலாவல் தகவல்களைப் பயனரின் கணினியில் சேமிக்கும் சிறிய உரைக் கோப்புகள் "குக்கிகள்" (Cookies) எனப்படும்.',
  },
  {
    id: 'l17-1m-5',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'கீழ்கண்டவற்றில் எது தீங்கிழைக்காத நிரல்கள்?',
    options: [
      { label: 'அ', text: 'நச்சுநிரல்கள்' },
      { label: 'ஆ', text: 'வார்ம்ஸ்' },
      { label: 'இ', text: 'வேர்ஸ்' },
      { label: 'ஈ', text: 'குக்கிகள் (Cookies)' },
    ],
    correctIndex: 3,
    explanation:
      'குக்கிகள் (Cookies) கணினியில் தீங்கிழைக்கும் நிரல்கள் அல்ல; அவை வலைத்தள அமர்வுத் தகவல்களைச் சேமிக்கும் சிறிய தரவுக் கோப்புகளாகும்.',
  },
  {
    id: 'l17-1m-6',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question:
      'கீழ்காணும் எது பயனருக்கும் வலைத்தளத்திற்கும் இடையில் உள்ள பாதுகாப்பற்ற தகவல்தொடர்பைக் கண்காணித்துத் தடுக்கிறது?',
    options: [
      { label: 'அ', text: 'நச்சுநிரல்' },
      { label: 'ஆ', text: 'ஹேக்கிங்' },
      { label: 'இ', text: 'பயர்வால் (Firewall)' },
      { label: 'ஈ', text: 'ஆண்டிவைரஸ்' },
    ],
    correctIndex: 2,
    explanation:
      'பயர்வால் (Firewall) என்பது பிணையத்தின் வழியே வரும் பாதுகாப்பற்ற உள்வரும்/வெளிச்செல்லும் தரவுகளைக் கண்காணித்துத் தடுக்கும் பாதுகாப்புச் சுவராகும்.',
  },
  {
    id: 'l17-1m-7',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'மறைகுறியிடப்பட்ட சங்கேத எழுத்துக்களை சாதாரண உரையாக மாற்றும் செயல்முறை எது?',
    options: [
      { label: 'அ', text: 'குறியாக்கம்' },
      { label: 'ஆ', text: 'மறை குறியாக்கம் (Decryption)' },
      { label: 'இ', text: 'வேர்ஸ்' },
      { label: 'ஈ', text: 'பயர்வால்' },
    ],
    correctIndex: 1,
    explanation:
      'மறைகுறியாக்கம் செய்யப்பட்ட (Cipher text) தரவை மீண்டும் படிக்கக்கூடிய சாதாரண உரையாக (Plain text) மாற்றும் செயல்முறை "மறை குறியாக்கம்" (Decryption) எனப்படும்.',
  },
  {
    id: 'l17-1m-8',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question:
      'மின்னணு முறையில் விற்பனை செய்யவும் வாங்கவும் அனுமதிக்கும் வணிக வகை எது?',
    options: [
      { label: 'அ', text: 'மின்னணு வணிகம்' },
      { label: 'ஆ', text: 'பயர்வால்' },
      { label: 'இ', text: 'நச்சுநிரல்' },
      { label: 'ஈ', text: 'இவற்றில் ஏதுமில்லை' },
    ],
    correctIndex: 0,
    explanation:
      'இணையம் வழியாகப் பொருள்களையும் சேவைகளையும் வாங்கவும் விற்கவும் பயன்படுவது "மின்னணு வணிகம்" (E-Commerce) ஆகும்.',
  },
  {
    id: 'l17-1m-9',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'மறைகுறியிடப்பட்ட தரவு பரிமாற்றத்திற்கு பயன்படும் மின்னஞ்சல் குப்பைகள் (விரும்பத்தகாதவை) என அழைக்கப்படுவது எது?',
    options: [
      { label: 'அ', text: 'ஹேக்கிங்' },
      { label: 'ஆ', text: 'ஸ்பேம்-மின்னஞ்சல் குப்பைகள்' },
      { label: 'இ', text: 'சட்டம்' },
      { label: 'ஈ', text: 'களவாடல்' },
    ],
    correctIndex: 1,
    explanation:
      'அதிக அளவில் அனுப்பப்படும் விரும்பத்தகாத மின்னஞ்சல்கள் "ஸ்பேம்" (Spam / மின்னஞ்சல் குப்பைகள்) எனப்படும்.',
  },
  {
    id: 'l17-1m-10',
    lessonId: 17,
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'வணிக பரிமாற்றத்தை ஒரு அமைப்பிலிருந்து மற்றொரு அமைப்பிற்கு மாற்றுவது எது?',
    options: [
      { label: 'அ', text: 'மின்னணு வணிகம்' },
      { label: 'ஆ', text: 'மின்னணு தரவு பரிமாற்றம் (EDI)' },
      { label: 'இ', text: 'ஹேக்கிங்' },
      { label: 'ஈ', text: 'கிராக்கிங்' },
    ],
    correctIndex: 1,
    explanation:
      'ஒரு கணினி அமைப்பிலிருந்து மற்றொரு கணினி அமைப்பிற்கு வணிக ஆவணங்களை மின்னணு முறையில் பரிமாற்றம் செய்வது "மின்னணு தரவு பரிமாற்றம்" (EDI) ஆகும்.',
  },

  // --- 2 மதிப்பெண் ---
  {
    id: 'l17-2m-1',
    lessonId: 17,
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'ஹார்வஸ்டிங் என்றால் என்ன?',
    answerPoints: [
      'ஒரு நபர் அல்லது நிரல், அனுமதியின்றி மற்றவரின் கணிப்பொறியிலிருந்து தகவல்கள் அல்லது கடவுச்சொல் போன்ற தரவுகளைத் திருடுவதே "ஹார்வஸ்டிங்" (Harvesting) எனப்படும்.',
      'பின்னர் அந்தத் தகவல்கள் சட்டவிரோத செயல்களுக்காகப் பயன்படுத்தப்படுகின்றன.',
    ],
  },
  {
    id: 'l17-2m-2',
    lessonId: 17,
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'வார்ஸ் என்றால் என்ன?',
    answerPoints: [
      'வணிக ரீதியான மென்பொருள்களைப் பதிப்புரிமை மீறி சட்டவிரோதமாக நகலெடுத்து, பதிவிறக்கம் செய்து பயன்படுத்துவது "வேர்ஸ்" (Warez) எனப்படும்.',
    ],
  },
  {
    id: 'l17-2m-3',
    lessonId: 17,
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'கிராக்கிங் சிறு குறிப்பு வரைக.',
    answerPoints: [
      'ஒரு கணினி அமைப்பிற்குள் சட்டவிரோதமாக நுழைந்து, அதிலுள்ள தரவுகளை அழிக்கவோ, திருடவோ அல்லது மாற்றவோ முயற்சி செய்யும் தீய செயல் "கிராக்கிங்" (Cracking) எனப்படும்.',
      'இதில் ஈடுபடுபவர் "கிராக்கர்" (Cracker) என அழைக்கப்படுகிறார். இவர் பணம் பறிப்பது போன்ற தீய நோக்கங்களுக்காகச் செயல்படுவார்.',
    ],
  },
  {
    id: 'l17-2m-4',
    lessonId: 17,
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'இரண்டு வகையான இணையதள தாக்குதல் பற்றி எழுதுக.',
    answerPoints: [
      '1. நச்சுநிரல் (Virus): பிற நிரல்களுடன் தன்னை இணைத்துக்கொண்டு கணினி கோப்புகளைப் பாதிக்கும் மற்றும் அழிக்கும் தீங்கான நிரலாகும்.',
      '2. ஸ்பைவேர் (Spyware): பயனர் அறியாமலேயே கணினியில் நிறுவப்பட்டு, பயனரின் செயல்பாடுகள் மற்றும் தரவுகளை ரகசியமாகத் திருடி அனுப்பும் மென்பொருளாகும்.',
    ],
  },
  {
    id: 'l17-2m-5',
    lessonId: 17,
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'குக்கி என்றால் என்ன?',
    answerPoints: [
      'ஒரு பயனர் வலைத்தளத்தைப் பார்வையிடும்போது, அவரின் கணினி அல்லது உலாவியில் வலைச்சேவையகத்தால் சேமிக்கப்படும் சிறிய கோப்பு "குக்கி" (Cookie) எனப்படும்.',
      'பயனர் மீண்டும் அந்த வலைத்தளத்திற்குச் செல்லும்போது அவரின் விருப்பங்கள் மற்றும் உள்நுழைவுத் தகவல்களை அடையாளம் காண இவை உதவுகின்றன.',
    ],
  },

  // --- 3 மதிப்பெண் ---
  {
    id: 'l17-3m-1',
    lessonId: 17,
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'பயர்வாலின் பங்கு பற்றி எழுதுக.',
    answerPoints: [
      'பயர்வால் (Firewall) என்பது இணையத்தில் பயனருக்கும் வலைத்தளத்திற்கும் இடையிலான தகவல் தொடர்பைக் கண்காணித்துத் தடுக்கும் பிணையப் பாதுகாப்பு அமைப்பாகும்.',
      'அங்கீகரிக்கப்படாத பயனர்கள் அல்லது தீங்கான தரவுப் பொட்டலங்கள் தனிப்பட்ட பிணையத்திற்குள் நுழைவதைத் தடுக்கிறது.',
      'பாதுகாப்பு விதிமுறைகளின் அடிப்படையில் உள்வரும் மற்றும் வெளிச்செல்லும் பிணையப் போக்குவரத்தை வடிகட்டி அனுமதிக்கிறது அல்லது நிராகரிக்கிறது.',
    ],
  },
  {
    id: 'l17-3m-2',
    lessonId: 17,
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'குறியாக்கம் மற்றும் மறைகுறியாக்கம் பற்றி எழுதுக.',
    answerPoints: [
      'குறியாக்கம் (Encryption): சாதாரண உரையை (Plain Text) மற்றவர்கள் படிக்க முடியாத ரகசியக் குறியீட்டு உரையாக (Cipher Text) மாற்றும் செயல்முறையாகும். இது தரவுப் பரிமாற்றத்தில் பாதுகாப்பை வழங்குகிறது.',
      'மறைகுறியாக்கம் (Decryption): குறியாக்கம் செய்யப்பட்ட ரகசிய உரையை (Cipher Text) உரிய திறவுகோலைக் (Key) கொண்டு மீண்டும் படிக்கக்கூடிய சாதாரண உரையாக (Plain Text) மாற்றும் எதிர்ச் செயல்முறையாகும்.',
    ],
  },
  {
    id: 'l17-3m-3',
    lessonId: 17,
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'மறைமுக (proxy) சேவையகம் – விவரி.',
    answerPoints: [
      'மறைமுகச் சேவையகம் (Proxy Server) என்பது பயனர் மற்றும் இணைய சேவையகத்திற்கு இடையே ஒரு இடைத்தரகராகச் செயல்படும் கணினி அல்லது மென்பொருளாகும்.',
      'பயனரின் கோரிக்கையைப் பெற்று இணைய சேவையகத்திற்கு அனுப்பி, பதிலைப் பெற்றுப் பயனருக்கு வழங்குகிறது; இதன் மூலம் பயனரின் உண்மையான IP முகவரி மறைக்கப்படுகிறது.',
      'அடிக்கடிப் பயன்படுத்தப்படும் வலைப்பக்கங்களைத் தேக்ககத்தில் (Cache) சேமித்து விரைவாக வழங்கவும், தேவையற்ற வலைத்தளங்களைத் தடுக்கவும் இது பயன்படுகிறது.',
    ],
  },
  {
    id: 'l17-3m-4',
    lessonId: 17,
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'கணினி பயனர் பின்பற்றும் வழிகாட்டுதல்கள் பற்றி எழுதுக.',
    answerPoints: [
      'நேர்மை (Honesty): கணினி வளங்களைப் பயன்படுத்தும்போது உண்மையாகவும் நேர்மையாகவும் நடந்து கொள்ளுதல்.',
      'நம்பகத்தன்மை (Confidentiality): முக்கியத் தகவல்களையும் கடவுச்சொற்களையும் பிறரிடம் பகிராமல் ரகசியமாகப் பாதுகாத்தல்.',
      'மரியாதை (Respect): பிற பயனர்களின் தனியுரிமை, தரவுகள் மற்றும் பதிப்புரிமைகளுக்கு மதிப்பளித்தல்.',
      'தொழில்முறை (Professionalism): பணித்தளத்தில் நெறிமுறைகளைப் பின்பற்றித் திறம்படச் செயல்படுதல்.',
      'சைபர் சட்டத்தைப் பின்பற்றுதல் (Obey the Law) மற்றும் பொறுப்புணர்வுடன் (Responsibility) செயல்படுதல்.',
    ],
  },
  {
    id: 'l17-3m-5',
    lessonId: 17,
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'நெறிமுறை சிக்கல் என்றால் என்ன? பெயர்களை எழுதுக.',
    answerPoints: [
      'சட்டத்திற்கும் தார்மீக ஒழுக்கத்திற்கும் எதிராகக் கணினி அல்லது இணையத்தைப் பயன்படுத்தும்போது ஏற்படும் சிக்கல்கள் "நெறிமுறை சிக்கல்கள்" (Ethical Issues) எனப்படும்.',
      'முக்கிய நெறிமுறை சிக்கல்கள்: (1) கணிப்பொறி குற்றம் (Cyber Crime), (2) மென்பொருள் களவாடல் (Software Piracy), (3) அங்கீகரிக்கப்படாத அணுகல் (Unauthorized Access), (4) ஊடுருவல் (Hacking), (5) கணிப்பொறி தகவல்களைப் பகிர்ந்து வெளியிடுதல் (Data Leaks / Sabotage).',
    ],
  },

  // --- 5 மதிப்பெண் ---
  {
    id: 'l17-5m-1',
    lessonId: 17,
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'கணிப்பொறி பயன்படுத்தும் போது ஏற்படும் பல்வேறு குற்றங்கள் யாவை?',
    answerPoints: [
      '1. சைபர் தீவிரவாதம் (Cyber Terrorism): இணையத்தின் மூலம் அரசாங்கம் அல்லது நிறுவனங்களின் மீது தாக்குதல் நடத்திப் பீதி ஏற்படுத்துதல்.',
      '2. இணையத் தொந்தரவு (Cyber Stalking): மின்னஞ்சல் அல்லது சமூக வலைத்தளங்கள் மூலம் ஒருவரைத் தொடர்ந்து அச்சுறுத்துதல் மற்றும் துன்புறுத்துதல்.',
      '3. தீம்பொருள் (Malware): கணினி அமைப்பைச் சேதப்படுத்தும் நச்சுநிரல், வார்ம்ஸ் போன்ற தீங்கான நிரல்களைப் பரப்புதல்.',
      '4. சேவை தாக்குதல்களின் மறுப்பு (DoS): ஒரு சேவையகத்திற்கு அதிகப்படியான போலி கோரிக்கைகளை அனுப்பி அதன் சேவையை முடக்குதல்.',
      '5. மோசடி (Fraud): போலி வலைத்தளங்கள் மற்றும் கவர்ச்சி மின்னஞ்சல்கள் மூலம் பணம் பறித்தல்.',
      '6. அரண் உடைத்தல் / தகவல் திருட்டு (Harvesting / Data Theft): கணினியிலிருந்து கடவுச்சொல், வங்கி அட்டைத் தகவல்களைத் திருடுதல்.',
      '7. அடையாளத் திருட்டு (Identity Theft) மற்றும் அறிவுசார் சொத்து திருட்டு (Intellectual Property Theft).',
      '8. சலாமி ஸ்லைசிங் (Salami Slicing): வங்கிக் கணக்குகளிலிருந்து மிகச் சிறிய தொகைகளை யாருக்கும் தெரியாமல் திருடுதல்.',
      '9. ஸ்பேம் (Spam): விரும்பத்தகாத விளம்பர மற்றும் மோசடி மின்னஞ்சல்களைக் குவியலாக அனுப்புதல்.',
    ],
  },
  {
    id: 'l17-5m-2',
    lessonId: 17,
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'களவாடல் என்றால் என்ன? களவாடலின் வகைகள் யாவை? மேலும் அதை எவ்வாறு தடுக்கலாம்?',
    answerSections: [
      {
        heading: 'களவாடல் (Piracy)',
        text: 'பதிப்புரிமைச் சட்டத்தை மீறி, மென்பொருள், இசை, திரைப்படம் போன்றவற்றை உருவாக்கியவரின் அனுமதியின்றிச் சட்டவிரோதமாக நகலெடுத்துப் பயன்படுத்துவது அல்லது விற்பனை செய்வது "களவாடல்" எனப்படும்.',
      },
      {
        heading: 'களவாடலின் வகைகள்',
        points: [
          'மென்பொருள்களைப் போலி குறுவட்டுகளாக நகலெடுத்து விற்பனை செய்தல் (Counterfeiting).',
          'இணையத்திலிருந்து அனுமதியின்றிப் பதிவிறக்கம் செய்தல் (Internet Piracy / Warez).',
          'அலுவலகங்களில் ஒரு உரிமம் பெற்ற மென்பொருளைப் பல கணினிகளில் நிறுவுதல் (Softlifting).',
          'வன்வட்டுகளில் உரிமமற்ற மென்பொருள்களை ஏற்றி விற்பனை செய்தல் (Hard-disk Loading).',
        ],
      },
      {
        heading: 'தடுக்கும் வழிமுறைகள்',
        points: [
          'எப்போதும் அங்கீகரிக்கப்பட்ட மற்றும் உரிமம் பெற்ற மென்பொருள்களை மட்டுமே பயன்படுத்துதல்.',
          'இலவச மற்றும் திறந்த மூல மென்பொருள்களைப் (Open Source Software) பயன்படுத்துதல்.',
          'கடுமையான பதிப்புரிமைச் சட்டங்கள் மற்றும் டிஜிட்டல் உரிமை மேலாண்மை (DRM) தொழில்நுட்பத்தைப் பயன்படுத்துதல்.',
        ],
      },
    ],
  },
  {
    id: 'l17-5m-3',
    lessonId: 17,
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'இணையதள தாக்குதலின் வகைகளை விவரி.',
    answerPoints: [
      '1. நச்சுநிரல் (Virus): பிற இயக்கக் கோப்புகளுடன் ஒட்டிக்கொண்டு, கணினிக்குள் பரவி கோப்புகளைச் சிதைக்கும் அல்லது அழிக்கும் தீங்கான நிரலாகும்.',
      '2. வார்ம்ஸ் (Worms): தனித்து இயங்கித் தன்னைத் தானே நகலெடுத்து, கணினி பிணையங்களின் அலைவரிசை மற்றும் நினைவகத்தை முழுவதுமாக நிரப்பி முடக்கும் நிரலாகும்.',
      '3. ஸ்பைவேர் (Spyware): பயனருக்குத் தெரியாமல் கணினியில் தங்கி, விசைப்பலகை அழுத்தங்கள், கடவுச்சொற்கள் மற்றும் உலாவல் தகவல்களைத் திருடும் நிரலாகும்.',
      '4. ரேன்சம்வேர் (Ransomware): கணினியில் உள்ள முக்கியக் கோப்புகளை மறையாக்கம் செய்து பூட்டிவிட்டு, அவற்றைத் திறக்கப் பணம் (Ransom) கேட்டு மிரட்டும் தீம்பொருளாகும்.',
      '5. ஃபீஷிங் (Phishing): வங்கிகள் அல்லது நம்பகமான நிறுவனங்கள் அனுப்புவது போல் போலி மின்னஞ்சல்கள் மற்றும் வலைத்தளங்களை உருவாக்கிப் பயனரின் இரகசியத் தகவல்களைத் திருடும் மோசடியாகும்.',
    ],
  },

  // ==========================================
  // பாடம் 18: கணிப்பொறியில் தமிழ்
  // ==========================================
  // --- 2 மதிப்பெண் (இப்பாடத்தில் பகுதி ஆ வினாக்கள் மட்டுமே உள்ளன) ---
  {
    id: 'l18-2m-1',
    lessonId: 18,
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'தமிழில் சேவைகளை வழங்கி வரும் தேடுபொறிகளைப் பட்டியலிடுக.',
    answerPoints: [
      '1. கூகுள் (Google - google.co.in / tamil)',
      '2. பிங் (Bing)',
      'இவை தமிழ் எழுத்துருவில் தகவல்களைத் தேடவும், விடைகளைத் தமிழில் பெறவும் சேவைகளை வழங்குகின்றன.',
    ],
  },
  {
    id: 'l18-2m-2',
    lessonId: 18,
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'ஆண்ட்ராய்டு பயன்பாடு விசைப்பலகை என்றால் என்ன?',
    answerPoints: [
      'ஸ்மார்ட்போன் மற்றும் டேப்லெட்களில் உள்ள ஆண்ட்ராய்டு இயக்க அமைப்பில் தமிழ் மொழியில் தட்டச்சு செய்ய உதவும் மென்பொருள்கள் "ஆண்ட்ராய்டு தமிழ் விசைப்பலகை" செயலிகள் எனப்படும்.',
      'எடுத்துக்காட்டு: செல்லினம் (Sellinam), பொன்மடல் (Ponmadal).',
    ],
  },
  {
    id: 'l18-2m-3',
    lessonId: 18,
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'தமிழ் நிரலாக்க மொழி – சிறு குறிப்பு வரைக.',
    answerPoints: [
      'பள்ளி மாணவர்கள் மற்றும் தமிழ் வழியில் கற்பவர்கள் நிரலாக்கத்தை எளிதாகக் கற்றுக்கொள்ள உருவாக்கப்பட்ட முதல் தமிழ் நிரலாக்க மொழி "எழில்" (Ezhil) ஆகும்.',
      'இது பைத்தான் (Python) நிரலாக்க மொழியை அடிப்படையாகக் கொண்டு, தமிழ் சொற்களையே நிரல் கட்டளைகளாகப் பயன்படுத்தும் வகையில் வடிவமைக்கப்பட்டுள்ளது.',
    ],
  },
  {
    id: 'l18-2m-4',
    lessonId: 18,
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'TSCII என்றால் என்ன?',
    answerPoints: [
      'TSCII என்பதன் விரிவாக்கம் "Tamil Script Code for Information Interchange" ஆகும்.',
      'தமிழ் எழுத்துகளைக் கணிப்பொறியில் எண் குறியீடுகளாகப் பதிவு செய்ய 2007ஆம் ஆண்டு IANA-வால் அங்கீகரிக்கப்பட்ட தரநிலை குறியீட்டு முறையாகும் (தற்போது யூனிகோட் - Unicode பரவலாகப் பயன்படுத்தப்படுகிறது).',
    ],
  },
  {
    id: 'l18-2m-5',
    lessonId: 18,
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'தமிழ் இணையக் கல்விக் கழகம் சிறு குறிப்பு வரைக.',
    answerPoints: [
      'உலகம் முழுவதும் வாழும் தமிழ் மக்களுக்கும் தமிழ் ஆர்வலர்களுக்கும் இணையம் வழியாகத் தமிழ் கல்வி வழங்க 2001ஆம் ஆண்டு பிப்ரவரி 17ஆம் நாள் "தமிழ் இணையப் பல்கலைக்கழகம்" தொடங்கப்பட்டது.',
      'தற்போது இது "தமிழ் இணையக் கல்விக் கழகம்" (Tamil Virtual Academy - TVA) என்ற பெயரில் செயல்பட்டு, தமிழ் மின்-நூலகம் மற்றும் இணைய வகுப்புகளை நடத்தி வருகிறது.',
    ],
  },
];
