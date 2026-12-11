import { Question } from '../types/cs';

export const CA12_LESSONS_7_TO_12_TA: Question[] = [
  // =========================================================================
  // பாடம் 7: PHPஇல் மடக்குகள் (1M: 10, 2M: 5, 3M: 3, 5M: 3 = 21 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l7-1m-1',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'கீழ்க்கண்டவற்றில் எது PHP-இல் உள்ள மடக்கு அல்ல?',
    options: [
      { label: 'அ', text: 'FOR' },
      { label: 'ஆ', text: 'IF...ELSE' },
      { label: 'இ', text: 'WHILE' },
      { label: 'ஈ', text: 'DO...WHILE' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l7-1m-2',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'PHP-இல் உள்ள FOR மடக்கு எந்த வகையைச் சார்ந்தது?',
    options: [
      { label: 'அ', text: 'நுழைவு சோதிப்பு மடக்கு' },
      { label: 'ஆ', text: 'வெளியேறல் சோதிப்பு மடக்கு' },
      { label: 'இ', text: 'எண்ணிக்கை மடக்கு' },
      { label: 'ஈ', text: 'சுழற்சி மடக்கு' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l7-1m-3',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'PHP-இல் FOR மடக்கிற்கான கட்டளை அமைப்பு என்ன?',
    options: [
      { label: 'அ', text: 'FOR(INITIALIZATION;CONDITION;INCREMENT){//CODE}' },
      { label: 'ஆ', text: 'FOREACH(INITIALIZATION;CONDITION;DECREMENT){//CODE}' },
      { label: 'இ', text: 'WHILE(CONDITION)' },
      { label: 'ஈ', text: 'DO{...}WHILE(CONDITION)' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l7-1m-4',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'FOR மடக்கின் கட்டளை அமைப்பில் உள்ள மூன்று பகுதிகள் யாவை?',
    options: [
      { label: 'அ', text: 'INITIALIZATION, CONDITION, INCREMENT' },
      { label: 'ஆ', text: 'INITIALIZATION, CODE BLOCK, CONDITION' },
      { label: 'இ', text: 'CODE BLOCK, CONDITION, INCREMENT' },
      { label: 'ஈ', text: 'CONDITION, INITIALIZATION, CODE BLOCK' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l7-1m-5',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: "FOR மடக்கில் உள்ள 'INITIALIZATION' பகுதி எப்போது இயக்கப்படுகிறது?",
    options: [
      { label: 'அ', text: 'மடக்கின் ஒவ்வொரு சுழற்சியின் முன்பும்' },
      { label: 'ஆ', text: 'மடக்கின் ஒவ்வொரு சுழற்சியின் பின்பும்' },
      { label: 'இ', text: 'மடக்கின் தொடக்கத்தில் ஒரு முறை மட்டும்' },
      { label: 'ஈ', text: 'மடக்கின் இறுதியில் ஒரு முறை மட்டும்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l7-1m-6',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: "FOR மடக்கில் உள்ள 'INCREMENT' பகுதியின் பயன் என்ன?",
    options: [
      { label: 'அ', text: 'மாறிகளுக்குத் தொடக்க மதிப்பிருத்த' },
      { label: 'ஆ', text: 'மாறிகளின் மதிப்பை புதுப்பிக்க' },
      { label: 'இ', text: 'நிபந்தனையை சரிபார்க்க' },
      { label: 'ஈ', text: 'குறிமுறைத் தொகுதியை இயக்க' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l7-1m-7',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'PHP-இல் உள்ள WHILE மடக்கு எந்த வகையை சார்ந்தது?',
    options: [
      { label: 'அ', text: 'நுழைவு சோதிப்பு மடக்கு' },
      { label: 'ஆ', text: 'வெளியேறல் சோதிப்பு மடக்கு' },
      { label: 'இ', text: 'எண்ணிக்கை மடக்கு' },
      { label: 'ஈ', text: 'சுழற்சி மடக்கு' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l7-1m-8',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'PHP-இல் உள்ள DO...WHILE மடக்கு எந்த வகையை சார்ந்தது?',
    options: [
      { label: 'அ', text: 'நுழைவு சோதிப்பு மடக்கு' },
      { label: 'ஆ', text: 'வெளியேறல் சோதிப்பு மடக்கு' },
      { label: 'இ', text: 'எண்ணிக்கை மடக்கு' },
      { label: 'ஈ', text: 'சுழற்சி மடக்கு' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l7-1m-9',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'PHP-இல் அணியில் உள்ள உறுப்புகளுடன் செயல்பட எந்த மடக்கு பயன்படுகிறது?',
    options: [
      { label: 'அ', text: 'FOR LOOP' },
      { label: 'ஆ', text: 'WHILE LOOP' },
      { label: 'இ', text: 'DO...WHILE LOOP' },
      { label: 'ஈ', text: 'FOR EACH LOOP' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l7-1m-10',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'கீழ்க்கண்ட குறிமுறையின் வெளியீடு என்ன?',
    questionCode: `$array = array(1, 2, 3, 4, 5);
foreach ($array as $value)
{
    echo $value;
}`,
    options: [
      { label: 'அ', text: '1 2 3 4 5' },
      { label: 'ஆ', text: '5 4 3 2 1' },
      { label: 'இ', text: '1 1 1 1 1' },
      { label: 'ஈ', text: 'எதுவும் இல்லை' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l7-2m-1',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHP-இல் மடக்குகளின் நோக்கம் என்ன?',
    answerText:
      'PHP-இல் மடக்கு (loop) என்பது ஒரு குறிமுறைத் தொகுதியை குறிப்பிட்ட தடவைகள் அல்லது நிபந்தனை நிறைவேறும் வரை மீண்டும் மீண்டும் செயல்படுத்த பயன்படுகிறது.',
  },
  {
    id: 'ca12-l7-2m-2',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP உள்ள for மடக்கின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `for (தொடக்கமதிப்பு; நிபந்தனை; மிகுப்பு/குறைப்பு)
{
    // குறிமுறைத் தொகுதி;
}`,
  },
  {
    id: 'ca12-l7-2m-3',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHP உள்ள while மடக்கின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `while (நிபந்தனை)
{
    // குறிமுறைத் தொகுதி;
}`,
  },
  {
    id: 'ca12-l7-2m-4',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'while மடக்கில் உள்ள condition பகுதி எவ்வாறு மதிப்பிடப்படுகிறது?',
    answerText:
      "மடக்கின் ஒவ்வொரு சுழற்சியின் தொடக்கத்திலும் நிபந்தனை சரிபார்க்கப்படுகிறது. நிபந்தனை 'சரி' எனில் குறிமுறைத் தொகுதி இயக்கப்படுகிறது. நிபந்தனை 'தவறு' எனில் மடக்கு முடிவுக்கு வருகிறது.",
  },
  {
    id: 'ca12-l7-2m-5',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'கீழ்க்கண்ட குறிமுறையின் வெளியீடு என்ன?',
    questionCode: `$i = 1;
while ($i <= 5)
{
    echo $i . "<br>";
    $i++;
}`,
    answerCode: `வெளியீடு:
1
2
3
4
5`,
  },
  {
    id: 'ca12-l7-3m-1',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHPஇல் for மடக்கில் உள்ள initialization, condition மற்றும் increment என்ற மூன்று பகுதிகளை விளக்குக.',
    answerSections: [
      {
        heading: 'Initialization பகுதி',
        text: 'மடக்கின் தொடக்கத்தில் ஒரு முறை மட்டுமே செயல்படுத்தப்படுகிறது. இது மாறிகளுக்குத் தொடக்க மதிப்பிருத்தப் பயன்படுகிறது.',
      },
      {
        heading: 'Condition பகுதி',
        text: "மடக்கின் ஒவ்வொரு சுழற்சியின் முன்பும் நிபந்தனை (condition) சரிபார்க்கப்படுகிறது. நிபந்தனை 'சரி' எனில் குறிமுறைத் தொகுதி இயக்கப்படுகிறது. நிபந்தனை 'தவறு' எனில் மடக்கு முடிவுக்கு வருகிறது.",
      },
      {
        heading: 'Increment / Decrement பகுதி',
        text: "மடக்கின் ஒவ்வொரு சுழற்சிக்குப் பிறகும் 'மிகுப்பு' அல்லது 'குறைப்பு' பகுதி செயல்படுத்தப்படுகிறது. இது மாறியின் மதிப்பை புதுப்பிக்கப் பயன்படுகிறது.",
      },
    ],
  },
  {
    id: 'ca12-l7-3m-2',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: '1 முதல் 10 வரை உள்ள எண்களை ஏறுவரிசையில் அச்சிட for மடக்கைப் பயன்படுத்தி PHP ஸ்கிரிப்ட் ஒன்றை எழுதுக.',
    answerCode: `<?php
for ($i = 1; $i <= 10; $i++)
{
    echo $i . "<br>";
}
?>`,
  },
  {
    id: 'ca12-l7-3m-3',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHPஇல் உள்ள while மடக்கு மற்றும் do...while மடக்குகளை வேறுபடுத்துக.',
    answerTables: [
      {
        headers: ['while மடக்கு', 'do ... while மடக்கு'],
        rows: [
          [
            'நிபந்தனை முதலில் பரிசோதிக்கப்பட்டு பின்னர் குறிமுறைத் தொகுதி இயக்கப்படுகிறது.',
            'மடக்கில் குறிமுறைத் தொகுதி முதலில் இயக்கப்பட்டு, பின்னர் நிபந்தனை பரிசோதிக்கப்படுகிறது.',
          ],
          [
            "மடக்கின் தொடக்கத்தில் நிபந்தனை 'தவறு' என இருந்தால், மடக்கின் குறிமுறைத் தொகுதி ஒரு முறை கூட செயல்படுத்தப்படாது.",
            'மடக்கில் நிபந்தனை தவறாக இருந்தாலும், குறிமுறைத் தொகுதி ஒரு முறை செயல்படுத்தப்பட்டுவிடும்.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l7-5m-1',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'for மடக்கை எடுத்துக்காட்டுடன் விவரி.',
    answerSections: [
      {
        text: "'for மடக்கு' என்பது நுழைவு சோதிப்பு மடக்கு என அழைக்கப்படுகிறது. ஒரு குறிமுறைத் தொகுதியை குறிப்பிட்ட தடவைகள் செயல்படுத்த for மடக்கு பயன்படுத்தப்படுகிறது.",
      },
      {
        heading: 'கட்டளை அமைப்பு',
        code: `for (தொடக்கமதிப்பு; நிபந்தனை; மிகுப்பு/குறைப்பு)
{
    // குறிமுறைத் தொகுதி;
}`,
      },
      {
        heading: 'பகுதிகள்',
        points: [
          'தொடக்கமதிப்பு பகுதி: மடக்கின் தொடக்கத்தில் ஒரு முறை மட்டுமே செயல்படுத்தப்படுகிறது. இது மாறிகளுக்குத் தொடக்க மதிப்பிருத்தப் பயன்படுகிறது.',
          "நிபந்தனை பகுதி: மடக்கின் ஒவ்வொரு சுழற்சியின் முன்பும் நிபந்தனை (condition) சரிபார்க்கப்படுகிறது. நிபந்தனை 'சரி' எனில் குறிமுறைத் தொகுதி இயக்கப்படுகிறது. நிபந்தனை 'தவறு' எனில் மடக்கு முடிவுக்கு வருகிறது.",
          "மிகுப்பு / குறைப்பு பகுதி: மடக்கின் ஒவ்வொரு சுழற்சிக்குப் பிறகும் 'மிகுப்பு' அல்லது 'குறைப்பு' பகுதி செயல்படுத்தப்படுகிறது. இது மாறியின் மதிப்பை புதுப்பிக்கப் பயன்படுகிறது.",
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு: 1 முதல் 5 வரை உள்ள எண்களை ஏறுவரிசையில் அச்சிடுவதற்கான for மடக்கு',
        code: `for ($i = 1; $i <= 5; $i++)
{
    echo $i . "<br>";
}

வெளியீடு:
1
2
3
4
5`,
      },
    ],
  },
  {
    id: 'ca12-l7-5m-2',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: '10 முதல் 20 வரை உள்ள எண்களை ஏறுவரிசையில் அச்சிட while மடக்கு மற்றும் do...while மடக்குகளைப் பயன்படுத்தி PHP ஸ்கிரிப்டுகளை எழுதுக.',
    answerSections: [
      {
        heading: 'while மடக்கில்',
        code: `$i = 10;
while ($i <= 20)
{
    echo $i . "<br>";
    $i++;
}`,
      },
      {
        heading: 'do ... while மடக்கில்',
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
    id: 'ca12-l7-5m-3',
    lessonId: 7,
    partLabel: '7. PHPஇல் மடக்குகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'foreach மடக்கை எடுத்துக்காட்டுடன் விவரி.',
    answerSections: [
      {
        text: 'foreach மடக்கு அணியில் உள்ள உறுப்புகளுடன் மீண்டும் மீண்டும் செயல்பட பயன்படுகிறது.',
      },
      {
        heading: 'கட்டளை அமைப்பு',
        code: `foreach ($array as $value)
{
    // குறிமுறைத் தொகுதி;
}`,
        points: [
          'foreach மடக்கின் ஒவ்வொரு சுழற்சியின் போதும் நடப்பு அணி உறுப்பின் மதிப்பானது $value மாறியில் இருத்தப்படுகிறது.',
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு: அணியின் உறுப்புகளை அச்சிடுவதற்கான foreach மடக்கு',
        code: `$array = array(1, 2, 3, 4, 5);
foreach ($array as $value)
{
    echo $value . " ";
}

வெளியீடு:
1 2 3 4 5`,
      },
    ],
  },

  // =========================================================================
  // பாடம் 8: படிவங்கள் மற்றும் கோப்புகள் (1M: 10, 2M: 5, 3M: 3, 5M: 2 = 20 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l8-1m-1',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'HTML படிவங்கள் எதற்கு பயன்படுகிறது?',
    options: [
      { label: 'அ', text: 'பயனரிடமிருந்து உள்ளீடுகளைப் பெறுவதற்கு' },
      { label: 'ஆ', text: 'சேவையகம் சார்ந்த நிரலாக்க மொழியை உருவாக்குவதற்கு' },
      { label: 'இ', text: 'ஒரு தரவுத்தளத்தை உருவாக்குவதற்கு' },
      { label: 'ஈ', text: 'மின்னஞ்சல்களை அனுப்புவதற்கு' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l8-1m-2',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'கீழ்க்கண்டவற்றில் எது HTML படிவக் கட்டுப்பாட்டு உறுப்பு அல்ல?',
    options: [
      { label: 'அ', text: 'உரை உள்ளீடுகள்' },
      { label: 'ஆ', text: 'பொத்தான்கள்' },
      { label: 'இ', text: 'தேர்வுப் பெட்டிகள்' },
      { label: 'ஈ', text: 'கிராப்பிங் டூல்' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l8-1m-3',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'HTML படிவம் உருவாக்கப் பயன்படும் ஒட்டு எது?',
    options: [
      { label: 'அ', text: 'FORM' },
      { label: 'ஆ', text: 'INPUT' },
      { label: 'இ', text: 'TEXT AREA' },
      { label: 'ஈ', text: 'SELECT' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l8-1m-4',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'எந்த படிவக் கட்டுப்பாடு பயனரை பல மதிப்புகளைத் தேர்ந்தெடுக்க அனுமதிக்கிறது?',
    options: [
      { label: 'அ', text: 'உரை உள்ளீடுகள்' },
      { label: 'ஆ', text: 'பொத்தான்கள்' },
      { label: 'இ', text: 'தேர்வுப் பெட்டிகள்' },
      { label: 'ஈ', text: 'ரேடியோ பொத்தான்கள்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l8-1m-5',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'எந்த படிவக் கட்டுப்பாடு பயனரை ஒரு நேரத்தில் ஒரு மதிப்பை மட்டுமே தேர்ந்தெடுக்க அனுமதிக்கிறது?',
    options: [
      { label: 'அ', text: 'உரை உள்ளீடுகள்' },
      { label: 'ஆ', text: 'பொத்தான்கள்' },
      { label: 'இ', text: 'தேர்வுப் பெட்டிகள்' },
      { label: 'ஈ', text: 'ரேடியோ பொத்தான்கள்' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l8-1m-6',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'PHP இல் செல்லுபடியாக்கலின் நோக்கம் என்ன?',
    options: [
      { label: 'அ', text: 'பயனர் கணிப்பொறியில் இருந்து சமர்ப்பிக்கப்படும் தரவுகளை சரிபார்க்க' },
      { label: 'ஆ', text: 'பயனர்களுக்கு தரவுகளைக் காண்பிக்க' },
      { label: 'இ', text: 'சேவையகத்தில் தரவுகளை சேமிக்க' },
      { label: 'ஈ', text: 'கிளையன்ட்க்கு தரவுகளை அனுப்ப' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l8-1m-7',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'PHP இல் எத்தனை வகையான செல்லுபடியாக்கல் உள்ளன?',
    options: [
      { label: 'அ', text: 'ஒன்று' },
      { label: 'ஆ', text: 'இரண்டு' },
      { label: 'இ', text: 'மூன்று' },
      { label: 'ஈ', text: 'நான்கு' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l8-1m-8',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'PHP இல் ஒரு கோப்பைத் திறப்பதற்கு எந்த செயற்கூறு பயன்படுத்தப்படுகிறது?',
    options: [
      { label: 'அ', text: 'fopen( )' },
      { label: 'ஆ', text: 'fread( )' },
      { label: 'இ', text: 'fclose( )' },
      { label: 'ஈ', text: 'fwrite( )' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l8-1m-9',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'PHP இல் ஒரு கோப்பை படிப்பதற்கு எந்த செயற்கூறு பயன்படுத்தப்படுகிறது?',
    options: [
      { label: 'அ', text: 'fopen( )' },
      { label: 'ஆ', text: 'fread( )' },
      { label: 'இ', text: 'fclose( )' },
      { label: 'ஈ', text: 'fwrite( )' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l8-1m-10',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'PHP இல் ஒரு கோப்பை மூடுவதற்கு எந்த செயற்கூறு பயன்படுத்தப்படுகிறது?',
    options: [
      { label: 'அ', text: 'fopen( )' },
      { label: 'ஆ', text: 'fread( )' },
      { label: 'இ', text: 'fclose( )' },
      { label: 'ஈ', text: 'fwrite( )' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l8-2m-1',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHP மற்றும் HTML படிவக் கட்டுப்பாடுகளின் முக்கிய நோக்கம் என்ன?',
    answerText:
      'PHP மற்றும் HTML படிவ உறுப்புகளின் முக்கிய நோக்கம் பயனரிடமிருந்து தரவுகளை சேகரிப்பதாகும்.',
  },
  {
    id: 'ca12-l8-2m-2',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'அடிப்படை HTML படிவக் கட்டுப்பாடுகள் என்னென்ன உள்ளன?',
    answerPoints: [
      'உரை உள்ளீடுகள் (Text inputs)',
      'பொத்தான்கள் (Buttons)',
      'தேர்வுப்பெட்டி (Checkbox)',
      'ரேடியோ பொத்தான் (Radio button)',
      'கோப்பு தேர்ந்தெடுத்தல் (File select)',
      'படிவ ஒட்டு (Form tag)',
    ],
  },
  {
    id: 'ca12-l8-2m-3',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'HTML படிவக் கட்டுப்பாடுகள் மூலம் தரவு எவ்வாறு சேவையகத்திற்கு அனுப்பப்படுகிறது?',
    answerText:
      'HTML படிவ உறுப்புகள் மூலம் பெறப்பட்ட அனைத்து உள்ளீட்டு மதிப்புகளும் ஒருங்கிணைக்கப்பட்டு POST அல்லது GET வழிமுறை மூலம் சேவையகத்திற்கு அனுப்பப்படுகின்றன.',
  },
  {
    id: 'ca12-l8-2m-4',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'PHPஇல் செல்லுபடியாக்கல் என்றால் என்ன?',
    answerText:
      'செல்லுபடியாக்கல் (Validation) என்பது பயனரால், பயனர் கணிப்பொறியிலிருந்து உள்ளீடு செய்யப்பட்ட தரவுகளை சரிபார்க்கும் ஒரு செயலாகும்.',
  },
  {
    id: 'ca12-l8-2m-5',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'PHPஇல் உள்ள இரண்டு வகையான செல்லுபடியாக்கல் என்ன?',
    answerPoints: [
      'பயனர் கணிப்பொறி சார்ந்த செல்லுபடியாக்கல் (Client-side Validation)',
      'சேவையகக் கணிப்பொறி சார்ந்த செல்லுபடியாக்கல் (Server-side Validation)',
    ],
  },
  {
    id: 'ca12-l8-3m-1',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'HTML படிவங்களில் தேர்வுப்பெட்டி மற்றும் ரேடியோ பொத்தான் இடையே உள்ள வேறுபாட்டை விளக்குக.',
    answerText:
      'HTML படிவத்தில் ஒன்றிற்கு மேற்பட்ட மதிப்பினை தேர்ந்தெடுக்க தேர்வுப் பெட்டி (Checkbox) பயன்படுகிறது. ஆனால் ரேடியோ பொத்தானில் (Radio button) ஒரு நேரத்தில் ஒரு மதிப்பினைத்தான் தேர்வு செய்ய முடியும்.',
  },
  {
    id: 'ca12-l8-3m-2',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHPஇல் சேவையகத்துக்கு தரவை அனுப்பும் POST முறைக்கும் GET முறைக்கும் உள்ள வித்தியாசத்தை விளக்குக.',
    answerPoints: [
      'POST வழிமுறை: POST வழிமுறை மூலம் சேவையகத்திற்கு அனுப்பப்படும் உள்ளீடு செய்யப்பட்ட தரவானது, பயனர் கணிப்பொறியின் HTTP request-னுடைய கோரிக்கை உடற்பகுதியில் சேமிக்கப்படுகின்றது.',
      'GET வழிமுறை: URL முகவரி வழியாக GET வழிமுறை கொண்டு உள்ளீட்டு தரவினை சேவையகத்திற்கு அனுப்பப்படுகிறது. இதனை வினவல் சரம் என்கிறோம்.',
    ],
  },
  {
    id: 'ca12-l8-3m-3',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHP ஐப் பயன்படுத்தி செய்யக்கூடிய பல்வேறு கோப்பு கையாளுதல் பணிகள் யாவை?',
    answerPoints: [
      'PHP கோப்பினை திறத்தல்',
      'PHP கோப்பினை படித்தல்',
      'PHP கோப்பினை மூடுதல்',
      'PHP கோப்பினை எடுத்தல்',
      'PHP கோப்பினை சேர்த்தல்',
      'PHP கோப்பினை பதிவேற்றம் செய்தல்',
    ],
  },
  {
    id: 'ca12-l8-5m-1',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'HTML படிவக் கட்டுப்பாடுகள் பற்றி விரிவாக விளக்குக.',
    answerSections: [
      {
        heading: 'HTML-ன் அடிப்படை படிவ உறுப்புகள்',
        points: [
          'உரையினை உள்ளிட உரைப்பெட்டி (Text box) மற்றும் உரை பரப்பு (Text area) போன்ற உறுப்புகள் உள்ளன.',
          'Submit பொத்தான், Reset பொத்தான் மற்றும் Cancel பொத்தான் போன்ற பொத்தான்கள் உள்ளன.',
          'HTML படிவத்தில் ஒன்றிற்கு மேற்பட்ட மதிப்பினை தேர்ந்தெடுக்க தேர்வுப் பெட்டி (Checkbox) பயன்படுகிறது.',
          'ரேடியோ பொத்தான் (Radio button) பயன்படுத்தி ஒரு நேரத்தில் ஒரு மதிப்பினைத்தான் தேர்வு செய்ய முடியும்.',
          'பயனர் கணிப்பொறியிலிருந்து சேவையகக் கணிப்பொறிக்கு ஒரு கோப்பினைத் தேர்ந்தெடுத்து அனுப்புவதில் கோப்பு தேர்ந்தெடுத்தல் (File Select) உறுப்பு சிறந்ததாகும்.',
          'படிவ ஒட்டானது (<form>), ஒரு வழிமுறையை (POST அல்லது GET) குறிப்பிடவும் மற்றும் HTML ஆவணத்திலுள்ள அனைத்து படிவ உறுப்புகளை கட்டுப்படுத்தவும் பயன்படுகின்றது.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l8-5m-2',
    lessonId: 8,
    partLabel: '8. படிவங்கள் மற்றும் கோப்புகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHPஇல் கோப்பு கையாளுதல் செயல்பாடுகளை விரிவாக விளக்குக.',
    answerSections: [
      {
        text: 'கோப்புகளை கையாளுதல் வலை பயன்பாடுகளை மேம்படுத்துவதில் உள்ள முக்கியமான செயலாகும். கோப்புகள் பல்வேறு பணிகளுக்காக செயல்படுத்தப்படுகின்றன. அவையாவன:',
      },
      {
        heading: '1. PHP கோப்பினை திறத்தல் — fopen()',
        text: 'fopen() செயற்கூறானது சேவையகத்திலுள்ள ஒரு கோப்பினை திறக்க உதவுகிறது. இது இரண்டு அளபுருக்களைக் கொண்டுள்ளது. கோப்பின் பெயரை குறிப்பிட ஒன்று, மற்றொன்று எந்த முறைமையில் கோப்பினை திறக்க வேண்டும் என்பதைக் குறிக்கின்றது.',
        code: `கட்டளை அமைப்பு:
$file_Object = fopen("FileName", "Read/WriteMode") or die("Error Message!");

எடுத்துக்காட்டு:
<?php
$myfile = fopen("Student.txt", "r") or die("Unable to open file!");
?>`,
      },
      {
        heading: '2. கோப்பினை படித்தல் — fread()',
        text: 'fread() செயற்கூறு திறந்துள்ள கோப்பிலிருந்து படிக்க உதவுகின்றது.',
        code: `கட்டளை அமைப்பு:
fread($file_Object, filesize("FileName"));

எடுத்துக்காட்டு:
<?php
fread($myfile, filesize("Student.txt"));
?>`,
      },
      {
        heading: '3. கோப்பினை மூடுதல் — fclose()',
        text: 'fclose() செயற்கூறானது திறக்கப்பட்ட ஒரு கோப்பினை மூடுவதற்கு உதவுகின்றது. கோப்புப் பொருளானது fopen செயற்கூறிலிருந்து பெறப்படுகின்றது.',
        code: `கட்டளை அமைப்பு:
fclose($file_Object);

எடுத்துக்காட்டு:
<?php
$myfile = fopen("student.txt", "r");
....
fclose($myfile);
?>`,
      },
      {
        heading: '4. கோப்பில் எழுதுதல் — fwrite()',
        text: 'fwrite() செயற்கூறானது கோப்பில் எழுத உதவுகிறது.',
        code: `கட்டளை அமைப்பு:
fwrite($myfile, $txt);

எடுத்துக்காட்டு:
<?php
$myfile = fopen("student.txt", "r");
$txt = "Writing files";
fwrite($myfile, $txt);
?>`,
      },
    ],
  },

  // =========================================================================
  // பாடம் 9: PHP – உடன் MySQL-ஐ இணைத்தல் (1M: 8, 2M: 6, 3M: 3, 5M: 3 = 20 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l9-1m-1',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'PHP இல் உள்ள SQL வினவல்களை இயக்க கீழ்க்கண்டவற்றுள் எது சரியான செயற்கூறு?',
    options: [
      { label: 'அ', text: 'mysqli_query("Connection Object","SQL Query");' },
      { label: 'ஆ', text: 'query("Connection Object","SQL Query");' },
      { label: 'இ', text: 'mysql_query("Connection Object","SQL Query");' },
      { label: 'ஈ', text: 'mysql_query("SQL Query");' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l9-1m-2',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'PHP இல் இணைப்பை மூடுவதற்கு கீழ்க்கண்டவற்றுள் எது சரியான செயற்கூறு?',
    options: [
      { label: 'அ', text: 'mysqli_close("Connection object");' },
      { label: 'ஆ', text: 'close("Connection object");' },
      { label: 'இ', text: 'mysql_close("Connection object");' },
      { label: 'ஈ', text: 'mysqli_close("Database object");' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l9-1m-3',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'PHP இல் இணைப்பை நிறுவுவதற்கு கீழ்க்கண்டவற்றுள் எது சரியான செயற்கூறு?',
    options: [
      { label: 'அ', text: 'mysqli_connect("Server Name","User Name","Password","DB Name");' },
      { label: 'ஆ', text: 'connect("Server Name","User Name","Password","DB Name");' },
      { label: 'இ', text: 'mysql_connect("Server Name","User Name","Password","DB Name");' },
      { label: 'ஈ', text: 'mysqli_connect("Database Object");' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l9-1m-4',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'கீழ்க்கண்டவற்றுள் எது PHP இன் சரியான MySQLi செயற்கூறு அல்ல?',
    options: [
      { label: 'அ', text: 'mysqli_connect()Function' },
      { label: 'ஆ', text: 'mysqli_close()Function' },
      { label: 'இ', text: 'mysqli_select_data()Function' },
      { label: 'ஈ', text: 'mysqli_affected_rows()Function' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l9-1m-5',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'PHP இல் MySQLi இணைக்க (connect) எத்தனை அளபுருக்கள் தேவைப்படுகிறது?',
    options: [
      { label: 'அ', text: '2' },
      { label: 'ஆ', text: '3' },
      { label: 'இ', text: '4' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l9-1m-6',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'PHP ல் MySQLi வினவல் செயற்கூறுக்கு எத்தனை அளபுருக்கள் தேவைப்படுகிறது?',
    options: [
      { label: 'அ', text: '2' },
      { label: 'ஆ', text: '3' },
      { label: 'இ', text: '4' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l9-1m-7',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'PHPல் MySQLi மூடுதல் (close) செயற்கூறுக்கு எத்தனை அளபுருக்கள் தேவைப்படுகிறது?',
    options: [
      { label: 'அ', text: '1' },
      { label: 'ஆ', text: '2' },
      { label: 'இ', text: '3' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l9-1m-8',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'PHP ன் எந்த பதிப்பு MySQLi செயற்கூறை ஆதரிக்கிறது?',
    options: [
      { label: 'அ', text: 'Version 2.0' },
      { label: 'ஆ', text: 'Version 3.0' },
      { label: 'இ', text: 'Version 4.0' },
      { label: 'ஈ', text: 'Version 5.0' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l9-2m-1',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHP இல் உள்ள MySQLi செயற்கூறுகளை கூறுக.',
    answerPoints: ['mysqli_connect()', 'mysqli_close()', 'mysqli_query()'],
  },
  {
    id: 'ca12-l9-2m-2',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'MySQLi செயற்கூறு என்பது என்ன?',
    answerText:
      'MySQLi என்பது PHP மொழியின் நீட்டிப்பு ஆகும். இது MySQL தரவுத்தளத்தை அணுகப் பயன்படுகிறது.',
  },
  {
    id: 'ca12-l9-2m-3',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'எத்தனை வகையான MySQLi செயற்கூறுகள் PHPஇல் உள்ளன?',
    answerText:
      'தரவுத்தள இணைப்பு மற்றும் மேலாண்மையுடன் தொடர்புடைய மூன்று செயற்கூறுகள் உள்ளன.',
  },
  {
    id: 'ca12-l9-2m-4',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'இணைத்தல் (Connection) மற்றும் மூடுதல் (Close) செயற்கூறுகளை வேறுபடுத்துக.',
    answerTables: [
      {
        headers: ['இணைத்தல் செயற்கூறு — mysqli_connect()', 'மூடுதல் செயற்கூறு — mysqli_close()'],
        rows: [
          [
            'mysqli_connect() செயற்கூறு PHP நிரல் மொழி வழியாக தரவுத்தள சேவையகக் கணினியை இணைக்க பயன்படுகிறது.',
            'mysqli_close() செயற்கூறு PHP ஸ்கிரிப்டிங் மற்றும் MySQL தரவுத்தள சேவையகத்திற்கு இடையேயான தரவுத்தள இணைப்பை மூடுவதற்குப் பயன்படுகிறது.',
          ],
          [
            'இச்செயற்கூறு நான்கு அளபுருக்களைக் கொண்டுள்ளது.',
            'இச்செயற்கூறு ஒரேயொரு அளபுருவைக் கொண்டுள்ளது.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l9-2m-5',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'MySQLi வினவல்களுக்கு சில எடுத்துக்காட்டுகள் தருக.',
    answerCode: `$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);

$sql_stmt = "SELECT * FROM my_contacts";
$result = mysqli_query($connection, $sql_stmt);`,
  },
  {
    id: 'ca12-l9-2m-6',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'இணைப்பு சரம் (Connection String) என்றால் என்ன?',
    answerText:
      'இணைப்பு சரம் என்பது MySQLi தரவுத்தள சேவையகத்துடன் இணைப்பை ஏற்படுத்த குறிப்பிடும் மாறிகளின் வரிசையாகும்.',
  },
  {
    id: 'ca12-l9-3m-1',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'MySQLi வினவல்களின் கட்டளை அமைப்பை எழுதவும்.',
    answerCode: `mysqli_query("Connection Object", "SQL query");`,
  },
  {
    id: 'ca12-l9-3m-2',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'MySQLi இல் உள்ள செயற்கூறுகளின் பயன்களை எழுதவும்.',
    answerSections: [
      {
        heading: 'mysqli_connect() செயற்கூறு',
        text: 'PHP நிரல் மொழி வழியாக தரவுத்தள சேவையகக் கணினியை இணைக்க பயன்படுகிறது.',
      },
      {
        heading: 'mysqli_query() செயற்கூறு',
        text: 'PHP மொழியிலுள்ள SQL வினவல் கூற்றுகளை இயக்குவதற்கு உதவுகின்றது.',
      },
      {
        heading: 'mysqli_close() செயற்கூறு',
        text: 'PHP ஸ்கிரிப்டிங் மற்றும் MySQL தரவுத்தள சேவையகத்திற்கு இடையேயான நடப்பிலுள்ள திறந்துள்ள தரவுத்தள இணைப்பை மூடுவதற்குப் பயன்படுகிறது.',
      },
    ],
  },
  {
    id: 'ca12-l9-3m-3',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'MySQLi-ஐ இணைப்பதற்கான கட்டளையை எடுத்துக்காட்டுடன் எழுதுக.',
    answerCode: `கட்டளை அமைப்பு:
mysqli_connect("Server Name", "User Name", "Password", "DB Name");

எடுத்துக்காட்டு:
<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
?>`,
  },
  {
    id: 'ca12-l9-5m-1',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'MySQLஇல் உள்ள செயற்கூறுகளை எடுத்துக்காட்டுடன் விவரி.',
    answerSections: [
      {
        text: 'MySQLi நீட்டிப்பு MySQL தரவுத்தள இணைப்பு மற்றும் மேலாண்மையுடன் தொடர்புடைய கீழ்க்கண்ட முக்கிய செயற்கூறுகளை உள்ளடக்கியிருக்கிறது: mysqli_connect() செயற்கூறு, mysqli_query() செயற்கூறு, mysqli_close() செயற்கூறு.',
      },
      {
        heading: '1. mysqli_connect() செயற்கூறு',
        text: 'PHP நிரல் மொழி வழியாக தரவுத்தள சேவையகக் கணினியை இணைக்க பயன்படுகிறது.',
        code: `கட்டளை அமைப்பு:
mysqli_connect("Server Name", "User Name", "Password", "DB Name");

எடுத்துக்காட்டு:
<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
?>`,
      },
      {
        heading: '2. mysqli_query() செயற்கூறு',
        text: 'PHP மொழியிலுள்ள SQL வினவல் கூற்றுகளை இயக்குவதற்கு உதவுகின்றது.',
        code: `கட்டளை அமைப்பு:
mysqli_query("Connection Object", "SQL query");

எடுத்துக்காட்டு:
$con = mysqli_connect("localhost", "my_user", "my_password", "Student_DB");
$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);`,
      },
      {
        heading: '3. mysqli_close() செயற்கூறு',
        text: 'PHP ஸ்கிரிப்டிங் மற்றும் MySQL தரவுத்தள சேவையகத்திற்கு இடையேயான நடப்பிலுள்ள திறந்துள்ள தரவுத்தள இணைப்பை மூடுவதற்குப் பயன்படுகிறது.',
        code: `கட்டளை அமைப்பு:
mysqli_close("Connection Object");

எடுத்துக்காட்டு:
<?php
$con = mysqli_connect("localhost", "$user", "$password", "SCHOOL_DB");
mysqli_close($con);
?>`,
      },
    ],
  },
  {
    id: 'ca12-l9-5m-2',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP இல் MySQLஐ இணைப்பதற்கான முறைகளின் வகைகளை விரிவாக விளக்கவும்.',
    answerSections: [
      {
        text: 'PHP நிரல் மொழி வழியாக MySQLஐ இணைப்பதற்கு mysqli_connect() செயற்கூறு பயன்படுகிறது.',
      },
      {
        heading: 'கட்டளை அமைப்பு & எடுத்துக்காட்டு',
        code: `கட்டளை அமைப்பு:
mysqli_connect("Server Name", "User Name", "Password", "DB Name");

எடுத்துக்காட்டு:
<?php
$servername = "localhost";
$username = "username";
$password = "password";
$DB_name = "School_DB";
$conn = mysqli_connect($servername, $username, $password, $DB_name);
if (!$conn)
{
    die("Connection failed: ");
}
?>`,
      },
      {
        heading: 'செயல்பாடு',
        points: [
          'MySQL தரவுத்தள சேவையகத்துடன் இணைப்பை ஏற்படுத்த குறிப்பிடும் $servername, $username, $password, $DB_name ஆகிய மாறிகளின் வரிசை இணைப்பு சரம் என்றழைக்கப்படுகிறது.',
          'mysqli_connect() செயற்கூறு இந்த மாறிகளைப் பயன்படுத்தி PHP நிரலிலிருந்து தரவுத்தள சேவையகத்தை இணைக்கிறது.',
          'இணைப்பு ஏற்படாவிட்டால் MySQL பிழைக் குறியீட்டுடன் வெளியீடு தோன்றும். இல்லாவிடில் இணைப்பு ஏற்பட்டிருக்கும்.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l9-5m-3',
    lessonId: 9,
    partLabel: '9. PHP – உடன் MySQL-ஐ இணைத்தல்',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'MySQL வினவல்களை எடுத்துக்காட்டுடன் விளக்கவும்.',
    answerSections: [
      {
        points: [
          'MySQL மற்றும் PHP-ஐ இணைத்தலின் மிக முக்கிய நோக்கம் MySQL தரவுத்தள சேவையகத்திலிருந்து தரவுகளை மீட்டெடுத்தல் மற்றும் கையாளுதல் ஆகும்.',
          'SQL வினவல் கூற்றுகள் PHP, MySQL நீட்டிப்புடன் சேர்ந்து MySQL மற்றும் PHP இணைப்பின் நோக்கத்தை அடைவதற்கு உதவுகின்றன.',
          'mysqli_query() செயற்கூறு PHP மொழியிலுள்ள SQL வினவல் கூற்றுகளை இயக்குவதற்கு உதவுகின்றது.',
        ],
      },
      {
        heading: 'கட்டளை அமைப்பு & எடுத்துக்காட்டு',
        code: `கட்டளை அமைப்பு:
mysqli_query("Connection Object", "SQL query");

எடுத்துக்காட்டு:
$con = mysqli_connect("localhost", "my_user", "my_password", "Student_DB");
$sql = "SELECT student_name, student_age FROM student";
mysqli_query($con, $sql);`,
      },
    ],
  },

  // =========================================================================
  // பாடம் 10: கணினி வலையமைப்பு ஓர் அறிமுகம் (1M: 7, 2M: 4, 3M: 3, 5M: 2 = 16 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l10-1m-1',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'ஒன்றுக்கு மேற்பட்ட கணினிகளை ஒன்றாக இணைக்கும் தொகுப்பே _______',
    options: [
      { label: 'அ', text: 'வலையமைப்பு' },
      { label: 'ஆ', text: 'சேவையகம்' },
      { label: 'இ', text: 'மையம்' },
      { label: 'ஈ', text: 'முனையங்கள்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l10-1m-2',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'வெவ்வேறு கருத்துகளுடன் கூடிய மக்கள் நிகழ்நிலையில் இணையும்போது தோன்றும் பல விவாதங்கள் மற்றும் தனிப்பட்ட தாக்குதல்கள் என்பது _______',
    options: [
      { label: 'அ', text: 'ஹேக்கர்ஸ்' },
      { label: 'ஆ', text: 'நச்சு நிரல்' },
      { label: 'இ', text: 'கருத்துப் போர்' },
      { label: 'ஈ', text: 'நிகழ்நிலைப் போர்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l10-1m-3',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'Wi-Fi என்பது',
    options: [
      { label: 'அ', text: 'Wireless Fidelity' },
      { label: 'ஆ', text: 'Wired Fidelity' },
      { label: 'இ', text: 'Wired Fibre Optic' },
      { label: 'ஈ', text: 'Wireless Fibre Optic' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l10-1m-4',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'வியாபாரிகளுக்கு கணினி வலையமைப்புகளில் சவால் விடுவிப்பது எது?',
    options: [
      { label: 'அ', text: 'ஹேக்கிங்' },
      { label: 'ஆ', text: 'வைரஸ்கள்' },
      { label: 'இ', text: 'அ மற்றும் ஆ' },
      { label: 'ஈ', text: 'மேலே குறிப்பிடப்பட்ட எதுவும் இல்லை' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l10-1m-5',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'பின்வருவனவற்றுள் எது ஒரு சமூக ஊடகம் அல்ல?',
    options: [
      { label: 'அ', text: 'gmail' },
      { label: 'ஆ', text: 'முகநூல்' },
      { label: 'இ', text: 'ட்விட்டர்' },
      { label: 'ஈ', text: 'LinkedIn' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l10-1m-6',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'இவற்றில் எது மொபைல் வலையமைப்புகளில், வலையமைப்பு கவரேஜ் பகுதிகளுக்கு விநியோகிக்கப்பட்டது?',
    options: [
      { label: 'அ', text: 'நிலைபொருள்' },
      { label: 'ஆ', text: 'cell' },
      { label: 'இ', text: 'ரேஞ்ச்' },
      { label: 'ஈ', text: 'சேவை' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l10-1m-7',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'கீழ்க்கண்டவற்றுள் கணினிக்கு தீங்கு விளைவிக்கக் கூடியது எது?',
    options: [
      { label: 'அ', text: 'வலைப்பதிவாளர்கள்' },
      { label: 'ஆ', text: 'உலாவி' },
      { label: 'இ', text: 'நச்சு நிரல்கள்' },
      { label: 'ஈ', text: 'ட்விட்டர்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l10-2m-1',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'கணினி வலையமைப்பு என்பது யாது?',
    answerText:
      'கணினி வலையமைப்பு என்பது வளங்களை பகிர்ந்து கொள்ளும் நோக்கத்திற்காக இணைக்கப்பட்ட கணினிகளின் தொகுப்பு ஆகும்.',
  },
  {
    id: 'ca12-l10-2m-2',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'இணையம் பற்றி சிறு குறிப்பு வரைக.',
    answerPoints: [
      'இணையம் எல்லா இடங்களிலும் தகவல்களைப் பரிமாறப் பயன்படும் மிகவும் பொதுவான வளமாகும்.',
      'மேலும் இது தனிப்பட்ட வலைப்பின்னல்களின் இணைப்பு என வரையறுக்கப்படுகிறது.',
    ],
  },
  {
    id: 'ca12-l10-2m-3',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'கணினி வலையமைப்பின் பொதுவான நன்மைகள் யாவை?',
    answerPoints: ['தகவல் தொடர்பு', 'வளப்பகிர்வு', 'தகவல் பகிர்வு'],
  },
  {
    id: 'ca12-l10-2m-4',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'கணினி வலையமைப்பின் முனையம் என்றால் என்ன?',
    answerText:
      'வலையமைப்பில் இணைக்கப்பட்டிருக்கும் ஒவ்வொரு கணினியும் முனையம் என அழைக்கப்படுகிறது. தரவுகளை அனுப்புவது மூல முனையம் என்றும் தரவுகளை பெறுவது இலக்கு முனையம் என்றும் அழைக்கப்படுகிறது.',
  },
  {
    id: 'ca12-l10-3m-1',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'வளப்பகிர்வு பற்றி குறிப்பு வரைக.',
    answerPoints: [
      'வளப்பகிர்வு அனைத்து வகையான நிரல்கள், உபகரணங்கள் மற்றும் தரவுகளை வலையமைப்பு வழியாக அதன் இருப்பிடத்தை பொருட்படுத்தாமல் பகிர்ந்து கொள்ள அனுமதிக்கிறது.',
      'இங்கு வளம் என்பது அச்சுப்பொறிகள், ஸ்கேனர், PDA, தொலைநகல் இயந்திரம் மற்றும் மோடம்கள் போன்றவை ஆகும்.',
    ],
  },
  {
    id: 'ca12-l10-3m-2',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'சமூக வலையமைப்புகளின் சில பயன்களை பட்டியலிடுக.',
    answerSections: [
      {
        heading: 'நீண்ட தூர குழு தகவல் பகிர்வு',
        text: 'நண்பர்கள் மற்றும் குடும்ப உறுப்பினர்கள் அலைபேசி அழைப்பைக் காட்டிலும் சமூக வலைகள் வாயிலாக தொடர்பில் இருந்தால் சிறந்த சூழலை தருகின்றன. சமூக வலைத்தளங்களில் புகைப்பட ஆல்பம்கள், வீடியோக்கள் மற்றும் அன்றாட வாழ்த்துகளையும் பகிர்ந்துகொள்ள முடியும். குழு விவாதங்கள் மற்றும் குழு அரட்டைகள் மூலம் மக்களிடையே தொடர்பை ஏற்படுத்திக்கொள்ள முடியும்.',
      },
      {
        heading: 'ஒளிபரப்பு அறிவிப்புகள்',
        text: 'இயற்கை சீற்றங்கள் மற்றும் அவசர காலங்களில் தகவல்களை விரைவாக பரப்புவதற்கான எளிய வழி. சமூக வலைத்தளங்களில் உள்ளூர் கடைகள் மற்றும் இடங்களை பற்றியும் விளம்பரப்படுத்த முடியும்.',
      },
      {
        heading: 'பன்முக சிந்தனையை வளர்த்தல்',
        text: 'சமூக வலைகள் ஒத்த பின்னணி மற்றும் ஆர்வம் கொண்ட மக்களை ஈர்ப்பதாக சிலரால் விமர்சிக்கப்படுகிறது. உண்மையில், வெவ்வேறு கருத்துக்களுடன் கூடிய மக்கள் நிகழ்நிலையில் இணையும்போது, பல விவாதங்கள் தனிப்பட்ட தாக்குதல்களாலும், “கருத்துப் போர்கள்” எனப்படும் இணையத்தில் நிகழ்த்தப்படும் ஆரோக்கியமான விவாதங்களாலும் சிலநேரம் பிரபலமானதாக ஆகின்றது.',
      },
    ],
  },
  {
    id: 'ca12-l10-3m-3',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'மொபைல் வலையமைப்புகள் பற்றி குறிப்பு வரைக.',
    answerPoints: [
      'மொபைல் வலையமைப்பு என்பது கம்பியில்லாமல் வலையமைப்பை ஏற்படுத்த உதவும் சாதனங்கள் ஆகும்.',
      'மடிக்கணினிகள், டேப்லெட் (Tabs) மற்றும் கைக்கணினி போன்ற மொபைல் கணினிகள் வேகமாக வளர்ந்து வரும் பிரிவுகளாக இருக்கின்றன.',
      'நிலப்பகுதிகளில் கம்பியில்லா வலையமைப்புகள் பல பகுதிகளாக (Cells) பிரிக்கப்படுகின்றன. ஒவ்வொன்றும் ஓரிட பெறுவழங்கி மூலம் வழங்கப்படுகின்றன. ஆனால் பொதுவாக மூன்று செல் தளங்கள் அல்லது ஒரு அடிப்படை பெறுவழங்கி மூலம் வழங்கப்படுகின்றன.',
      'இந்த அடிப்படை நிலையம் வலையமைப்பு பரப்பெல்லையும் குரல், தரவு மற்றும் பிற உள்ளடக்கம் ஆகியவற்றை பரிமாற்றுவதற்காக பயன்படுத்தக்கூடிய பிற அம்சங்களுடன் வழங்கப்படுகிறது.',
      'எல்லா வானொலி ரேடியோ பரப்பெல்லையும் இணைந்து பரந்த புவியியல் பகுதி என அழைக்கப்படுகிறது.',
      'நகரும் (Portable) பெறுவழங்கி நிலையான பெறுவழங்கியுடன் தொடர்பு கொண்டு, பரிமாற்றத்தின் போது ஒன்றுக்கும் மேற்பட்ட செல் வழியாக நகரும்.',
    ],
  },
  {
    id: 'ca12-l10-5m-1',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'கணினி வலையமைப்பின் நன்மைகளை விளக்குக.',
    answerSections: [
      {
        heading: '1. தகவல் தொடர்பு',
        text: 'கணினி வலையமைப்புகளைப் பயன்படுத்துவதால், உலகெங்கிலும் உள்ள ஒருவர் மற்றவர்களிடம் தொடர்பு கொள்ளலாம். மொபைல், சமூக ஊடகம், தொலைபேசி, மின்னஞ்சல், அரட்டை, ஒளி ஒலி உரை மற்றும் அசைவூட்டப்பட்ட படங்கள், வீடியோ கான்பரன்சிங், எஸ்எம்எஸ், எம்எம்எஸ் மற்றும் பலவற்றின் மூலமாக மிகக் குறைந்த விலையில் எளிதாக தொடர்பு கொள்ளலாம்.',
      },
      {
        heading: '2. வளப்பகிர்வு',
        text: 'வளப்பகிர்வு அனைத்து வகையான நிரல்கள், உபகரணங்கள் மற்றும் தரவுகளை வலையமைப்பு வழியாக அதன் இருப்பிடத்தை பொருட்படுத்தாமல் பகிர்ந்து கொள்ள அனுமதிக்கிறது. இங்கு வளம் என்பது அச்சுப்பொறிகள், ஸ்கேனர், PDA, தொலைநகல் இயந்திரம் மற்றும் மோடம்கள் போன்றவை ஆகும்.',
      },
      {
        heading: '3. தகவல் பகிர்வு',
        text: 'கணினி வலையமைப்பைப் பயன்படுத்தி, எந்த பயன்பாடு அல்லது பிற மென்பொருட்களையும் மைய கணினி அல்லது சேவையகத்தில் சேமிக்க முடியும். மென்பொருட்களை வலையமைப்பிலுள்ள மற்ற கணினிகளுக்கும் பகிர முடியும். இது அதிக நம்பகத்தன்மையுள்ள மற்றும் காப்புப்பிரதி வசதி வழங்குகின்றது. இதனால் எதிர்பாரா செயலிழப்பு ஏற்பட்டால் எளிதாக கிடைக்கப்பெறும் வகையில் கோப்புகளை சேமிக்கவும் முடியும்.',
      },
    ],
  },
  {
    id: 'ca12-l10-5m-2',
    lessonId: 10,
    partLabel: '10. கணினி வலையமைப்பு ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'கணினி வலையமைப்பின் சமூக பயன்பாடுகள் குறித்து விவரி.',
    answerSections: [
      {
        points: [
          'உலகெங்கிலும் உள்ள மக்களுடன் இணைந்திருக்க சமூக வலைத்தள ஊடகங்களான புலனம் (WhatsApp), முகநூல் (Facebook), டுவிட்டர் (Twitter), பிளாக்ஸ் (Blogs), பிண்ட்டிரஸ்ட் (Pinterest), கிளாஸ்மேட் (Classmate) போன்ற சமூக ஊடகங்கள் மூலம், நாம் நமது கருத்துக்கள், யோசனைகள், கோப்புகள் மற்றும் அரட்டைகளையும் பகிர்ந்துகொள்ள முடியும்.',
          'சமூக வலையமைப்பு மக்களை நிகழ் நிலையில் சந்திக்கவும், ஓய்வில் இருக்கவுமான வேடிக்கையான இடம் என்பதுடன், தனி நபர்கள் மற்றும் சமூகத்திற்கு மிகவும் பயனுள்ள சில நன்மைகளைத் தருகிறது.',
        ],
      },
      {
        heading: 'நீண்ட தூர குழு தகவல் பகிர்வு',
        text: 'நண்பர்கள் மற்றும் குடும்ப உறுப்பினர்கள் அலைபேசி அழைப்பைக் காட்டிலும் சமூக வலைகள் வாயிலாக தொடர்பில் இருந்தால் சிறந்த சூழலை தருகின்றன. சமூக வலைத்தளங்களில் புகைப்பட ஆல்பம்கள், வீடியோக்கள் மற்றும் அன்றாட வாழ்த்துகளையும் பகிர்ந்துகொள்ள முடியும். குழு விவாதங்கள் மற்றும் குழு அரட்டைகள் மூலம் மக்களிடையே தொடர்பை ஏற்படுத்திக்கொள்ள முடியும்.',
      },
      {
        heading: 'ஒளிபரப்பு அறிவிப்புகள்',
        text: 'இயற்கை சீற்றங்கள் மற்றும் அவசர காலங்களில் தகவல்களை விரைவாக பரப்புவதற்கான எளிய வழி. சமூக வலைத்தளங்களில் உள்ளூர் கடைகள் மற்றும் இடங்களை பற்றியும் விளம்பரப்படுத்த முடியும்.',
      },
      {
        heading: 'பன்முக சிந்தனையை வளர்த்தல்',
        text: 'சமூக வலைகள் ஒத்த பின்னணி மற்றும் ஆர்வம் கொண்ட மக்களை ஈர்ப்பதாக சிலரால் விமர்சிக்கப்படுகிறது. உண்மையில், வெவ்வேறு கருத்துக்களுடன் கூடிய மக்கள் நிகழ்நிலையில் இணையும்போது, பல விவாதங்கள் தனிப்பட்ட தாக்குதல்களாலும், “கருத்துப் போர்கள்” எனப்படும் இணையத்தில் நிகழ்த்தப்படும் ஆரோக்கியமான விவாதங்களாலும் சிலநேரம் பிரபலமானதாக ஆகின்றது.',
      },
    ],
  },

  // =========================================================================
  // பாடம் 11: வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள் (1M: 10, 2M: 4, 3M: 3, 5M: 3 = 20 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l11-1m-1',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'வணிகத் தகவல்களை பாதுகாப்பாக வாடிக்கையாளர்கள், விற்பனையாளர்கள் மற்றும் பங்குதாரர்களுக்கு இடையே பகிர்ந்து கொள்ள உதவும் இணைய தொழில் நுட்பம் எது?',
    options: [
      { label: 'அ', text: 'புற இணையம்' },
      { label: 'ஆ', text: 'அக இணையம்' },
      { label: 'இ', text: 'ஆர்பா நெட்' },
      { label: 'ஈ', text: 'ஆர்க்நெட்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l11-1m-2',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: `பின்வருவனவற்றைப் பொருத்தி சரியான விடையைத் தேர்ந்தெடுக்கவும்.
1. HTTP - உலகளாவிய வலையின் முக்கிய நெறிமுறையாகும்.
2. FTP - சேவையகத்திலிருந்து முழுமையான கோப்புகளை அனுப்பவும், பெறவும் பயனரை அனுமதிக்கிறது.
3. SMTP - மின்னஞ்சல் சேவையை வழங்குகிறது.
4. DNS - எண்களைக் காட்டிலும் பெயர்களைக் கொண்டு பிற கணினிகளை கண்டறிகிறது.`,
    options: [
      { label: 'அ', text: '1, 2, 3, 4' },
      { label: 'ஆ', text: '2, 3, 4, 1' },
      { label: 'இ', text: '3, 4, 1, 2' },
      { label: 'ஈ', text: '4, 3, 2, 1' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l11-1m-3',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'இணைய தொடர்பின் _________ குரல், தரவு, படங்கள் மற்றும் உரைச்செய்திகளால் உருவாக்கப்பட்டுள்ளது.',
    options: [
      { label: 'அ', text: 'சமூக ஊடகம்' },
      { label: 'ஆ', text: 'மொபைல் வலையமைப்பு' },
      { label: 'இ', text: 'வாட்ஸ்ஆப்' },
      { label: 'ஈ', text: 'மென்பொருள்' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l11-1m-4',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'Wi-Fi-ன் விரிவாக்கம்',
    options: [
      { label: 'அ', text: 'Wireless Fidelity' },
      { label: 'ஆ', text: 'Wired Fidelity' },
      { label: 'இ', text: 'Wired Optic Fibre' },
      { label: 'ஈ', text: 'Wireless Optic Fibre' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l11-1m-5',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'ஒரு நிறுவனத்தின் உறுப்பினர்களுக்கு தடை செய்யப்பட்ட அணுகலைக் கொண்ட TCP/IP வலையமைப்பு',
    options: [
      { label: 'அ', text: 'LAN' },
      { label: 'ஆ', text: 'MAN' },
      { label: 'இ', text: 'WAN' },
      { label: 'ஈ', text: 'Intranet' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l11-1m-6',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'RFID-ன் விரிவாக்கம்',
    options: [
      { label: 'அ', text: 'Radio Free Identification' },
      { label: 'ஆ', text: 'Real Frequency Identity' },
      { label: 'இ', text: 'Radio Frequency Indicators' },
      { label: 'ஈ', text: 'Radio Frequency Identification.' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l11-1m-7',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'வெற்றிகரமான தரவு அனுப்புதலை உறுதி செய்து OSI அடுக்கில் செயல்படுவது',
    options: [
      { label: 'அ', text: 'பயன்பாட்டு அடுக்கு' },
      { label: 'ஆ', text: 'வலையமைப்பு அடுக்கு' },
      { label: 'இ', text: 'இடமாற்ற அடுக்கு' },
      { label: 'ஈ', text: 'பருநிலை அடுக்கு' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l11-1m-8',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'பின்வருவனவற்றுள் பரிமாற்றத்தின் போது தரவைப் பாதுகாப்பது எது?',
    options: [
      { label: 'அ', text: 'HTTPS' },
      { label: 'ஆ', text: 'HTTP' },
      { label: 'இ', text: 'FTP' },
      { label: 'ஈ', text: 'SMTP' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l11-1m-9',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'எது மின்னஞ்சல் சேவையை வழங்குகிறது?',
    options: [
      { label: 'அ', text: 'DNS' },
      { label: 'ஆ', text: 'TCP' },
      { label: 'இ', text: 'FTP' },
      { label: 'ஈ', text: 'SMTP' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l11-1m-10',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: '______ எண்களைக் காட்டிலும் பெயர்களைக் கொண்டு பிற கணினிகளை கண்டறிகிறது.',
    options: [
      { label: 'அ', text: 'DNS' },
      { label: 'ஆ', text: 'TCP' },
      { label: 'இ', text: 'FTP' },
      { label: 'ஈ', text: 'SMTP' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l11-2m-1',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'அக இணையம் – வரையறு.',
    answerText:
      'ஒரு நிறுவனத்தின் உள்ளே உள்ள பணியாளர்களின் தரவுகளையும் வளங்களையும் பகிர்ந்து கொள்ள உதவும் தனிப்பட்ட ஒரு வலையமைப்பு ஆகும்.',
  },
  {
    id: 'ca12-l11-2m-2',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'மொபைல் வலையமைப்பின் பயன் என்ன?',
    answerPoints: [
      'மொபைல் வலையமைப்பு தொழில் நுட்பத்தை வழங்குவதோடு அலைக்கற்றை ஒலிபரப்பைப் பயன்படுத்தி குரல் அல்லது தரவு வலை இணைப்பை ஆதரிக்கிறது.',
      'மொபைல் வலையமைப்பில் தொடர்புகள் குரல், தரவு, படங்கள் மற்றும் உரை செய்திகள் அனுப்பவும் பெறவும் பயன்படுகிறது.',
    ],
  },
  {
    id: 'ca12-l11-2m-3',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'Wi-Fi-ன் நன்மைகள் யாவை?',
    answerPoints: [
      '1. இது இணையத்திற்கு இயக்கத்தை வழங்குகிறது. (எ.கா: வீட்டிலும், அலுவலகத்திலும் Wi-Fi மற்றும் hotspot-களால் கம்பியில்லா இணைய இணைப்பு கிடைக்கிறது).',
      '2. இது இணையத்துடன் இணைப்பை வழங்குகிறது.',
      '3. LAN-ன் எளிமை.',
      '4. இணைப்பை உறுதிப்படுத்துகிறது.',
      '5. தொலைதூர இணைப்புகளை இணைக்க அனுமதிக்கிறது.',
      '6. குறைந்த செலவு மற்றும் அதிக நன்மைகள்.',
    ],
  },
  {
    id: 'ca12-l11-2m-4',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'விரிவாக்கம் தருக – HTTP, HTTPS, FTP.',
    answerPoints: [
      '1. HTTP – Hyper Text Transfer Protocol',
      '2. HTTPS – Hyper Text Transfer Protocol Secure',
      '3. FTP – File Transfer Protocol',
    ],
  },
  {
    id: 'ca12-l11-3m-1',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'இணையம், அக இணையம், புற இணையம் ஒப்பிடுக.',
    answerSections: [
      {
        heading: 'இணையம்',
        text: 'இணையம் என்பது உலகளாவிய இணைப்பின் வலையமைப்பாகும். இது தனிப்பட்ட, பொது, வணிகம், கல்வி மற்றும் அரசு வலையமைப்புகளை உள்ளடக்கியது.',
      },
      {
        heading: 'அக இணையம்',
        text: 'ஒரு நிறுவனத்தின் உள்ளே உள்ள பணியாளர்களின் தரவுகளையும் வளங்களையும் பகிர்ந்து கொள்ள உதவும் தனிப்பட்ட ஒரு வலையமைப்பு ஆகும்.',
      },
      {
        heading: 'புற இணையம்',
        text: 'இது இணைய தொழில்நுட்பம் மற்றும் பொது தொலைத்தொடர்பு ஆகியவற்றின் மூலம் விற்பனையாளர்கள், வாடிக்கையாளர்கள், பங்குதாரர்கள் மற்றும் வணிகர்கள் ஆகியவர்களுடன் வணிகத் தகவல்களைப் பாதுகாப்பாக பகிர்ந்தளிக்கும் ஒரு தனிப்பட்ட வலையமைப்பு ஆகும்.',
      },
    ],
  },
  {
    id: 'ca12-l11-3m-2',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'HTTP, HTTPS, FTP – சிறுகுறிப்பு வரைக.',
    answerPoints: [
      'HTTP – இது வலை பயனருக்கும் மற்றும் வலை சேவையகத்திற்கும் இடையே பயன்படுத்தப்படுகிறது மற்றும் இது பாதுகாப்பற்ற தரவு பரிமாற்றத்தை வழங்குகிறது.',
      'HTTPS – இது வலைப்பயனருக்கும் மற்றும் வலை சேவையகத்திற்கும் இடையே பயன்படுத்தப்படுகிறது. இது பாதுகாப்பான தரவு பரிமாற்றத்தை உறுதிசெய்கிறது.',
      'FTP – இது கணினிகளுக்கிடையே கோப்புகளை அனுப்பவும் பெறவும் பயன்படுகிறது.',
    ],
  },
  {
    id: 'ca12-l11-3m-3',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'TCP / IP குறிப்பு மாதிரியில் உள்ள அடுக்குகள் யாவை?',
    answerSections: [
      {
        text: 'TCP / IP நெறிமுறையில் நான்கு அடுக்குகள் உள்ளன:',
        points: [
          '1. வலையமைப்பு அணுகல் அடுக்கு (Network Access Layer): பொட்டலங்களை (Packets) தயாரிப்பதில் பங்கு வகிக்கிறது.',
          '2. இணைய அடுக்கு (Internet Layer): பொட்டலங்கள் எவ்வாறு வழங்கப்படும் என விவரிக்கிறது.',
          '3. இடமாற்ற அடுக்கு (Transport Layer): சரியான தரவு பரிமாற்றத்தை உறுதி செய்கிறது.',
          '4. பயன்பாட்டு அடுக்கு (Application Layer): பயன்பாட்டு வலை செயல் முறைகள் FTP, HTTP மற்றும் SMTP ஆகியவற்றை உள்ளடக்கியது.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l11-5m-1',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'இணையம், அகஇணையம் மற்றும் புற இணையம் விரிவாக விளக்குக.',
    answerSections: [
      {
        heading: 'இணையம்',
        points: [
          'இணையம் என்பது உலகளாவிய இணைப்பின் வலையமைப்பாகும். இது தனிப்பட்ட, பொது, வணிகம், கல்வி மற்றும் அரசு வலையமைப்புகளை உள்ளடக்கியது.',
          'இது கம்பியில்லா மற்றும் ஃபைபர் ஆப்டிக் தொழில் நுட்பத்தால் இணைக்கப்பட்டுள்ளது.',
        ],
      },
      {
        heading: 'அக இணையம்',
        points: [
          'ஒரு நிறுவனத்தின் உள்ளே உள்ள பணியாளர்களின் தரவுகளையும் வளங்களையும் பகிர்ந்து கொள்ள உதவும் தனிப்பட்ட ஒரு வலையமைப்பு ஆகும்.',
          'இது ஒன்றுடன் ஒன்று இணைக்கப்பட்ட பல குறும்பரப்பு (LAN) வலையமைப்புகளை கொண்டது.',
          'இது ஒன்று அல்லது அதற்கு மேற்பட்ட கேட்வே கணினிகள் மற்றும் இணையத்திற்கு வெளியே உள்ள கணினிகள் ஆகியவற்றின் மூலம் இணைப்புகளை உள்ளடக்கியது.',
        ],
      },
      {
        heading: 'புற இணையம்',
        text: 'இது இணைய தொழில்நுட்பம் மற்றும் பொது தொலைத்தொடர்பு ஆகியவற்றின் மூலம் விற்பனையாளர்கள், வாடிக்கையாளர்கள், பங்குதாரர்கள் மற்றும் வணிகர்கள் ஆகியவர்களுடன் வணிகத் தகவல்களைப் பாதுகாப்பாக பகிர்ந்தளிக்கும் ஒரு தனிப்பட்ட வலையமைப்பு ஆகும்.',
      },
    ],
  },
  {
    id: 'ca12-l11-5m-2',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'OSI மாதிரியை அதன் அடுக்குகளோடு விவாதிக்கவும்.',
    answerSections: [
      {
        heading: '1. பருநிலை அடுக்கு',
        text: 'இது முதலாம் அடுக்கு ஆகும். இது சாதனங்களுக்கு மின் மற்றும் பருநிலை குறிப்புகளை வரையறுக்கிறது.',
      },
      {
        heading: '2. தரவு இணைப்பு அடுக்கு',
        text: 'இது இரண்டாம் அடுக்கு ஆகும். இது பரிமாற்றப்படும் தரவுகள் பிழைகள் இல்லாமல் இருப்பதற்கு உத்திரவாதம் அளிக்கிறது.',
      },
      {
        heading: '3. வலையமைப்பு அடுக்கு',
        text: 'இது மூன்றாம் அடுக்கு ஆகும். இது தரவு பொட்டலங்களின் பாதையைத் தீர்மானிக்கிறது. இந்த அடுக்கில் IP முகவரியைப் பயன்படுத்தி தரவுப் பொட்டலங்களின் பாதை கண்டுபிடிக்கப்படுகிறது.',
      },
      {
        heading: '4. இடமாற்ற அடுக்கு',
        text: 'இது நான்காம் அடுக்காகும். இது தரவு வெற்றிகரமாக இடமாற்றம் செய்யப்படுவதை உறுதி செய்கிறது. இது பிழை சோதனை செயல்பாட்டை கொண்டுள்ளது.',
      },
      {
        heading: '5. தொடர் அடுக்கு',
        text: 'இது ஐந்தாம் அடுக்காகும். இது பல்வேறு வலையமைப்பு நிறுவனங்களுக்கிடையே நிறுவப்பட்ட அமைப்பு தொடரை கண்டறிகிறது. இது கணினிகளிடையே உரையாடல்களை கட்டுப்படுத்துகிறது.',
      },
      {
        heading: '6. விளக்கக் காட்சி அடுக்கு',
        text: 'இது ஆறாவது அடுக்கு ஆகும். இது அடுத்த பயன்பாட்டு அடுக்கிற்கு தரவை மொழி பெயர்த்து தருகிறது. குறியாக்கம் மற்றும் மறைகுறியாக்க நெறிமுறைகள் இந்த அடுக்கில் ஏற்படுகின்றன. இது பாதுகாப்பு துளை அடுக்கை ஒத்ததாகும்.',
      },
      {
        heading: '7. பயன்பாட்டு அடுக்கு',
        text: 'இது ஏழாவது அடுக்காகும். இது கணினியில் உள்ள மென்பொருளை உள்ளடக்கிய பயனர் இடைமுக மேடையாக செயல்படுகிறது.',
      },
    ],
  },
  {
    id: 'ca12-l11-5m-3',
    lessonId: 11,
    partLabel: '11. வலையமைப்பு எடுத்துக்காட்டுகள் மற்றும் நெறிமுறைகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'TCP / IP மற்றும் OSI குறிப்பு மாதிரிக்கு இடையே உள்ள வேறுபாட்டை எழுதுக.',
    answerTables: [
      {
        headers: ['TCP / IP', 'OSI'],
        rows: [
          ['Transmission Control Protocol / Internet Protocol', 'Open System Inter Connection'],
          [
            'TCP/IP என்பது இணையத்தின் அனைத்து கணினிகளிலும் தகவல் தொடர்புகளை நிர்வகிக்கும் நெறிமுறைகளின் தொகுப்பாகும்.',
            'OSI மென்பொருளுடன் வலையமைப்பு நெறிமுறைகளை இயக்கும் பொதுவான கட்டமைப்பு ஆகும்.',
          ],
          [
            'TCP / IP நெறிமுறை தகவலை எவ்வாறு தொகுத்து அனுப்புவது, பெறுவது மற்றும் அதனுடைய இலக்கை எப்படி அடைவது என்றும் கூறுகிறது.',
            'பொதுவான வழிகாட்டுதல் அடிப்படையில் உருவாக்கப்படுகிறது. கணினி தொடர்பிற்கான தரநிலைகளை விவரிக்கிறது.',
          ],
          ['TCP / IP நான்கு அடுக்குகளைக் கொண்டது.', 'OSI மாதிரி ஏழு அடுக்குகளைக் கொண்டது.'],
        ],
      },
    ],
  },

  // =========================================================================
  // பாடம் 12: களப்பெயர் முறைமை (DNS) (1M: 10, 2M: 8, 3M: 4, 5M: 3 = 25 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l12-1m-1',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'களப்பெயர்களின் அனைத்து கோப்பகங்களையும் பராமரிக்க கீழ்க்கண்டவற்றில் எது பயன்படுத்தப்படுகிறது?',
    options: [
      { label: 'அ', text: 'களப்பெயர் முறைமை' },
      { label: 'ஆ', text: 'களப்பெயர் வெளி' },
      { label: 'இ', text: 'பெயர் வெளி' },
      { label: 'ஈ', text: 'IP முகவரி' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l12-1m-2',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'IPv4 முகவரிகளை குறிக்க பின்வரும் எந்த குறிமுறை பயன்படுத்தப்படுகிறது?',
    options: [
      { label: 'அ', text: 'இரும' },
      { label: 'ஆ', text: 'புள்ளி-தசம' },
      { label: 'இ', text: 'பதினறும' },
      { label: 'ஈ', text: 'அ மற்றும் ஆ' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l12-1m-3',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'IPv6 முகவரிகளில் எத்தனை பிட்கள் பயன்படுத்தப்படுகின்றன?',
    options: [
      { label: 'அ', text: '32' },
      { label: 'ஆ', text: '64' },
      { label: 'இ', text: '128' },
      { label: 'ஈ', text: '16' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l12-1m-4',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'URL இன் விரிவாக்கம்',
    options: [
      { label: 'அ', text: 'Uniform Resource Location' },
      { label: 'ஆ', text: 'Universal Resource Location' },
      { label: 'இ', text: 'Uniform Resource Locator' },
      { label: 'ஈ', text: 'Universal Resource Locator' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l12-1m-5',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'URL இல் எத்தனை வகைகள் உள்ளன?',
    options: [
      { label: 'அ', text: '2' },
      { label: 'ஆ', text: '3' },
      { label: 'இ', text: '4' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l12-1m-6',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'ஒரு முனையத்தின் (node) சிட்டையில் (label) பயன்படுத்தப்படும் அதிகபட்ச எழுத்துகள்?',
    options: [
      { label: 'அ', text: '255' },
      { label: 'ஆ', text: '128' },
      { label: 'இ', text: '63' },
      { label: 'ஈ', text: '32' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l12-1m-7',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'களப்பெயரில், சிட்டைகளைப் பிரிப்பது',
    options: [
      { label: 'அ', text: 'அரைப்புள்ளி (;)' },
      { label: 'ஆ', text: 'புள்ளி (.)' },
      { label: 'இ', text: 'முக்காற்புள்ளி (:)' },
      { label: 'ஈ', text: 'Null' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l12-1m-8',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'பின்வருபவற்றில் எது களப்பெயரை IP முகவரியாக மாற்றுவதைத் துவக்குகிறது?',
    options: [
      { label: 'அ', text: 'மண்டலம்' },
      { label: 'ஆ', text: 'களம்' },
      { label: 'இ', text: 'தீர்வி' },
      { label: 'ஈ', text: 'பெயர் சேவையகங்கள்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l12-1m-9',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'சேவையகம் அணுகக்கூடிய தொடர்ச்சியான பகுதி எது?',
    options: [
      { label: 'அ', text: 'மண்டலம்' },
      { label: 'ஆ', text: 'களம்' },
      { label: 'இ', text: 'தீர்வி' },
      { label: 'ஈ', text: 'பெயர் சேவையகங்கள்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l12-1m-10',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'மூல பெயர்ச் சேவையகம் எந்த அமைப்பினால் பராமரிக்கப்படுகிறது?',
    options: [
      { label: 'அ', text: 'IANA' },
      { label: 'ஆ', text: 'ICANN' },
      { label: 'இ', text: 'WHO' },
      { label: 'ஈ', text: 'DNS' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l12-2m-1',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'ஏதாவது நான்கு களப்பெயர்களை பட்டியலிடுக.',
    answerPoints: ['i) google.com', 'ii) annauniv.edu', 'iii) icai.org', 'iv) microsoft.com'],
  },
  {
    id: 'ca12-l12-2m-2',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'IP முகவரி என்றால் என்ன?',
    answerText:
      'IP முகவரி என்பது வலையமைப்பில் உள்ள ஒரு தருக்க முகவரியாகும். ஒரு வலையமைப்பில் உள்ள ஒரு கணினியை கண்டறிய IP முகவரி பயன்படுத்தப்படுகிறது.',
  },
  {
    id: 'ca12-l12-2m-3',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'URL என்றால் என்ன?',
    answerText:
      'URL (Uniform Resource Locator) என்பது இணையத்தில் உள்ள ஒரு ஆவணத்தின் முகவரியாகும்.',
  },
  {
    id: 'ca12-l12-2m-4',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'உனக்குத் தெரிந்த நான்கு URL-களை பட்டியலிடு.',
    answerPoints: [
      '1. https://tnschools.gov.in/',
      '2. https://annauniv.edu/',
      '3. https://www.icai.org/',
      '4. https://www.w3schools.com/',
    ],
  },
  {
    id: 'ca12-l12-2m-5',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'மண்டலம் என்பது யாது?',
    answerText:
      'மண்டலம் என்பது சேவையகம் அணுகக்கூடிய தொடர்ச்சியான களங்கள் மற்றும் துணைக்களங்களால் ஆன பகுதியாகும். ஒரு மண்டலத்தில் ஒரே ஒரு களம் மட்டும் இடம்பெற்றிருந்தால் அங்கு களமும் மண்டலமும் ஒன்றையே குறிக்கும்.',
  },
  {
    id: 'ca12-l12-2m-6',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'தீர்வி என்றால் என்ன?',
    answerText:
      'தீர்வி (Resolver) என்பது ஒரு களப்பெயரை IP முகவரியாக மொழிபெயர்க்கும் பணியை துவக்கும் நிரலாகும்.',
  },
  {
    id: 'ca12-l12-2m-7',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 7,
    question: 'ஏதாவது நான்கு பொதுவான உயர்மட்ட களங்களை எழுதுக.',
    answerPoints: [
      '1. .com — வணிக அமைப்பு',
      '2. .edu — கல்வி நிறுவனங்கள்',
      '3. .gov — அரசு',
      '4. .org — இலாபநோக்கற்ற அமைப்பு',
    ],
  },
  {
    id: 'ca12-l12-2m-8',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 2,
    source: 'book_back',
    numberInSection: 8,
    question: 'DNS-ன் பகுதிகளை குறிப்பிடுக.',
    answerSections: [
      {
        text: 'களப்பெயர் முறைமையில் நான்கு முக்கிய பகுதிகள் உள்ளன. அவை:',
        points: [
          'பெயர்வெளி (Name Space)',
          'பெயர் சேவையகம் (Name Server)',
          'மண்டலம் (Zone)',
          'தீர்வி (Resolver)',
        ],
      },
    ],
  },
  {
    id: 'ca12-l12-3m-1',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'URL மற்றும் அதன் வகைகள் பற்றி குறிப்பு வரைக.',
    answerSections: [
      {
        points: [
          'URL என்பது இணையத்தில் உள்ள ஒரு ஆவணத்தின் முகவரியாகும்.',
          'இது நெறிமுறைகள், களப்பெயர், கோப்புறை பெயர் மற்றும் கோப்பு பெயர் ஆகிய நான்கு பகுதிகளைக் கொண்டது.',
        ],
        code: `எடுத்துக்காட்டு: http://cms.tn.gov.in/sites/default/files/press_release/pr070119a.jpg
• http:// -> நெறிமுறை
• cms.tn.gov.in -> களப்பெயர்
• sites/default/files/press_release/ -> கோப்புறை
• pr070119a.jpg -> கோப்பு பெயர்`,
      },
      {
        heading: 'முழு நிலை URL (Absolute URL)',
        points: [
          'முழு நிலை URL என்பது இணையத்தில் உள்ள ஒரு கோப்பின் முழுமையான முகவரி ஆகும்.',
          'இது இணையத்தில் ஒரு கோப்பினை தேடி கண்டுபிடிக்க தேவையான நான்கு அடிப்படை பாகங்களையும் கொண்டுள்ளது. இதில் நான்கு பகுதிகளும் மிகவும் முக்கியமானவை. ஒன்று இல்லாவிட்டாலும் வலை உலாவியால் சரியான கோப்புடன் தொடர்பை ஏற்படுத்த முடியாது.',
        ],
      },
      {
        heading: 'சார்பு நிலை URL (Relative URL)',
        points: [
          'சார்பு நிலை URL என்பது இணையத்தில் உள்ள ஒரு கோப்பின் முழுமையற்ற முகவரி ஆகும்.',
          'இது கோப்புப்பெயர் அல்லது கோப்புறையுடன் கூடிய கோப்பு பெயரைக் கொண்டது.',
          'இந்த வகை URL-ஐ நடப்பு ஆவணத்துடன் தொடர்புடைய சேவையகத்தில் (Server) இருக்கும் ஒரு கோப்பினை அணுகப் பயன்படுத்தலாம்.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l12-3m-2',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'IPv4 மற்றும் IPv6 வேறுபடுத்துக.',
    answerTables: [
      {
        headers: ['IPv4', 'IPv6'],
        rows: [
          [
            'IPv4 முகவரி என்பது வலையமைப்பில் உள்ள ஒரு கணினிக்கு வழங்கப்படும் 32 பிட் தனித்த முகவரி ஆகும்.',
            'IPv6 முகவரி என்பது வலையமைப்பில் உள்ள ஒரு கணினிக்கு வழங்கப்படும் 128 பிட் தனித்த முகவரி ஆகும்.',
          ],
          [
            'IPv4 வகையில் 2^32 முகவரிகளை உருவாக்க முடியும்.',
            'இந்த முறையில் 2^128 முகவரிகளை உருவாக்க முடியும்.',
          ],
          [
            'இரு நிலை குறியீடு மற்றும் புள்ளி-தசம குறியீடு என இரண்டு முறைகளில் IP முகவரிகள் குறிப்பிடப்படுகின்றன. (எ.கா: 10000000 10001111 10001001 10010000 அல்லது 128.143.137.144)',
            '128 பிட்டுகள் எட்டு 16 பிட் தொகுதிகளாக பிரிக்கப்பட்டுள்ளன. ஒவ்வொரு தொகுதியும் நான்கு இலக்க பதினறும நிலை எண்களாக மாற்றப்பட்டு முக்காற்புள்ளியால் பிரிக்கப்பட்டுள்ளது. (எ.கா: 2001:0000:3231:DFE1:0063:0000:0000:FEFB)',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l12-3m-3',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'முழுநிலை URL மற்றும் சார்புநிலை URL இவற்றிற்கு இடையில் உள்ள வேறுபாடுகள் யாவை?',
    answerTables: [
      {
        headers: ['முழுநிலை URL', 'சார்புநிலை URL'],
        rows: [
          [
            'இது இணையத்தில் உள்ள ஒரு கோப்பின் முழுமையான முகவரி ஆகும்.',
            'இது இணையத்தில் உள்ள ஒரு கோப்பின் முழுமையற்ற முகவரி ஆகும்.',
          ],
          [
            'இது இணையத்தில் ஒரு கோப்பினை தேடி கண்டுபிடிக்க தேவையான நான்கு அடிப்படை பாகங்களையும் கொண்டுள்ளது.',
            'இது கோப்புப்பெயர் அல்லது கோப்புறையுடன் கூடிய கோப்பு பெயரைக் கொண்டது.',
          ],
          [
            'நான்கு பாகங்களில் ஒன்று இல்லாவிட்டாலும் வலை உலாவியால் சரியான கோப்புடன் தொடர்பை ஏற்படுத்த முடியாது.',
            'இந்த வகை URL-ஐ நடப்பு ஆவணத்துடன் தொடர்புடைய சேவையகத்தில் (Server) இருக்கும் ஒரு கோப்பினை அணுகப் பயன்படுத்தலாம்.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l12-3m-4',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'களப்பெயர் பற்றி குறிப்பு வரைக.',
    answerPoints: [
      'களப்பெயர் புள்ளியால் (.) பிரிக்கப்பட்ட சிட்டைகளின் வரிசையாகும்.',
      'களப்பெயர் எப்போதுமே கீழ் மட்டத்திலிருந்து மேல் மட்டம் வரை (அதாவது இலை முனையத்திலிருந்து வேர் முனையம் வரை) படிக்கப்படுகிறது.',
      'வேர் முனை எப்போதும் NULL சரத்தை குறிக்கிறது.',
    ],
  },
  {
    id: 'ca12-l12-5m-1',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'IP முகவரியை அதன் வகைகளுடன் விளக்கவும்.',
    answerSections: [
      {
        points: [
          'IP முகவரி என்பது வலையமைப்பில் உள்ள ஒரு தருக்க முகவரியாகும். ஒரு வலையமைப்பில் உள்ள ஒரு கணினியை கண்டறிய IP முகவரி பயன்படுத்தப்படுகிறது.',
          'வலையமைப்பில் பயன்படுத்தப்படும் கணினிகளின் எண்ணிக்கைக்கு ஏற்ப IPv4 மற்றும் IPv6 என இரண்டு வகையான முகவரிகள் உள்ளன.',
        ],
      },
      {
        heading: '1. IPv4 முகவரி',
        points: [
          'IPv4 முகவரி என்பது வலையமைப்பில் உள்ள ஒரு கணினிக்கு வழங்கப்படும் 32 பிட் தனித்த முகவரி ஆகும். இதில் 2^32 முகவரிகளை உருவாக்க முடியும்.',
          'இரு நிலை குறியீடு மற்றும் புள்ளி-தசம குறியீடு என இரண்டு முறைகளில் IP முகவரிகள் குறிப்பிடப்படுகின்றன.',
          'i. இரு நிலை குறியீட்டு முறையில், முகவரியானது 32 பிட் இரு நிலை மதிப்புகளாக குறிக்கப்படுகிறது. (எ.கா: 10000000 10001111 10001001 10010000)',
          'ii. புள்ளி-தசம குறியீட்டில் புள்ளிகளால் (.) பிரிக்கப்பட்ட தசம வடிவத்தில் முகவரி எழுதப்படுகிறது. (எ.கா: 128.143.137.144)',
        ],
      },
      {
        heading: '2. IPv6 முகவரி',
        points: [
          'IPv6 முகவரி என்பது வலையமைப்பில் உள்ள ஒரு கணினிக்கு வழங்கப்படும் 128 பிட் தனித்த முகவரி ஆகும். இதில் 2^128 முகவரிகளை உருவாக்க முடியும்.',
          '128 பிட்டுகள் எட்டு 16 பிட் தொகுதிகளாக பிரிக்கப்பட்டுள்ளன. ஒவ்வொரு தொகுதியும் நான்கு இலக்க பதினறும நிலை எண்களாக மாற்றப்பட்டு முக்காற்புள்ளியால் பிரிக்கப்பட்டுள்ளது.',
          'எடுத்துக்காட்டு: 2001:0000:3231:DFE1:0063:0000:0000:FEFB (Network prefix 64 bits + Host number 64 bits)',
        ],
      },
    ],
    answerDiagram: 'ca12_l12_ip_structure',
  },
  {
    id: 'ca12-l12-5m-2',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'பெயர் சேவையகத்தை அதன் வகைகளுடன் விளக்குக.',
    answerSections: [
      {
        points: [
          'பெயர் சேவையகங்கள் ஒரு கணினியில் இயக்கப்படும் நிரல்கள் ஆகும்.',
          'அனைத்து மண்டலத் தரவையும் சேமிக்கின்றன. உங்களது கணிப்பொறியில் ஒரு வலைத்தளத்தை தேடும் போது, உள்ளூர் பெயர் சேவையகம் அதற்கான பதில் கிடைக்கும் வரை, வெவ்வேறு பெயர் சேவையகங்களை வினவி, இறுதியில் உங்கள் கணினியை நீங்கள் தேடிய வலைப்பக்கத்துடன் இணைக்கிறது.',
          'இது களப்பெயர்கள் மற்றும் அதனுடன் தொடர்புடைய IP முகவரிகள் அடங்கிய DNS தரவுத்தளத்தை உள்ளடக்கியுள்ளது.',
        ],
      },
      {
        heading: 'பெயர் சேவையகங்களின் வகைகள்',
        text: 'முழு களப்பெயர் முறைமையையும் கட்டுப்படுத்துவதற்கு மூன்று வகையான பெயர் சேவையகங்கள் உள்ளன:',
        points: [
          '1. மூலப் பெயர் சேவையகம்: இது முழு DNS மர அமைப்பை கொண்டிருக்கும் உயர்மட்ட சேவையகமாகும். இது ICANN என்ற அமைப்பின் மூலம் பராமரிக்கப்படுகிறது. இதில் மொத்தம் 13 சேவையகங்கள் உள்ளன.',
          '2. முதன்மை பெயர் சேவையகம்: இது மண்டல வளப் பதிவுகளைக் கொண்டுள்ளது. இந்த பதிவுகள் களப்பெயர் உரிமையாளர்களால் புதுப்பிக்கப்படுகிறது.',
          '3. இரண்டாம்நிலை பெயர் சேவையகம்: இந்த சேவையகம் புதுப்பிக்கப்படுவதில்லை. ஆனால் முதன்மை சேவையக கோப்புகளை நகலெடுக்கிறது. இது வினவல்களைப் பகிர்வதன் மூலம் முதன்மைச் சேவையகத்தின் பணிச்சுமையை குறைக்கிறது.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l12-5m-3',
    lessonId: 12,
    partLabel: '12. களப்பெயர் முறைமை (DNS)',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'DNS எவ்வாறு வேலை செய்கிறது என்பதை விளக்குக.',
    answerPoints: [
      'பயனர் உலாவியில் URL-ஐ தட்டச்சு செய்யும் பொழுது, கணினியானது முதலில் தொடர்புடைய IP முகவரியை அக்கணிப்பொறியின் DNS இடைத்தேக்கத்தில் தேடுகிறது.',
      'இடைத்தேக்கத்தில் IP முகவரி கண்டுபிடிக்கப்பட்டால், அதைப் பற்றிய தகவல் அங்கிருந்து மீட்கப்படும். இல்லையெனில், கணினி தீர்வியிடம் DNS வினவலை தொடங்க வேண்டும்.',
      'இணைய வழங்குநரின் சேவையகத்தில் இடம் பெற்றிருக்கும் ஒவ்வொரு தீர்வியும் தனக்கென்று இடைத் தேக்கத்தை பெற்றிருக்கிறது. அதில் IP முகவரி போன்ற தகவல்கள் கண்டறியப்பட்டால் அந்த தகவல்கள் மீட்டெடுக்கப்படும். இல்லையெனில் வினவல் அடுத்த பெயர்ச்சேவையகத்திற்கு அதாவது, TLD (உயர்நிலை களம்)-க்கு அனுப்பப்படுகிறது.',
      'TLD அந்த வினவலை மதிப்பாய்வு செய்து குறிப்பிட்ட களத்துடன் தொடர்புடைய பெயர் சேவையகங்களுக்கு வினவலை அனுப்புகிறது. IP முகவரி கிடைக்கும்வரை அடுத்தடுத்த பெயர் சேவையகங்களுக்கு வினவல் அனுப்பப்படுகிறது.',
      'இறுதியில் IP முகவரி கண்டறியப்பட்டு அதற்கான பதிவுகள் தீர்விக்கு அனுப்பப்படுகிறது. பின்னர் தீர்வி இந்த பதிவுகளை கணினி உலாவிக்கு வழங்குகிறது. இப்பொழுது, கண்டறியப்பட்ட IP முகவரிக்கான வலைப்பக்கங்களை பயனரால் பார்க்க முடியும்.',
    ],
    answerDiagram: 'ca12_l12_dns_workflow',
  },
];
