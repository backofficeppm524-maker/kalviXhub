import { Question } from '../types/cs';

export const CA12_LESSONS_1_TO_6_TA: Question[] = [
  // =========================================================================
  // பாடம் 1: பல்லூடகம் (1M: 10, 2M: 5, 3M: 3, 5M: 2 = 20 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l1-1m-1',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'பல்லூடகம் என்பது ______',
    options: [
      { label: 'அ', text: 'கணினி வன்பொருள்' },
      { label: 'ஆ', text: 'கணினி மென்பொருள்' },
      { label: 'இ', text: 'கணினி வலையமைப்பு' },
      { label: 'ஈ', text: 'தகவல் வழங்குவதற்கு பல வகையான ஊடகங்களைப் பயன்படுத்துதல்' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l1-1m-2',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: '______ என்பது உரை, படங்கள், ஒலி, ஒளிக்காட்சி மற்றும் அசைவூட்டல் போன்ற முக்கியமான ஐந்து கூறுகளைக் கொண்டதாகும்.',
    options: [
      { label: 'அ', text: 'பல்லூடகம்' },
      { label: 'ஆ', text: 'கணினி மென்பொருள்' },
      { label: 'இ', text: 'கணினி வலையமைப்பு' },
      { label: 'ஈ', text: 'பல வார்த்தைகள்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l1-1m-3',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'ராஸ்டர் படம் என்பது ________',
    options: [
      { label: 'அ', text: 'பிக்செல்களைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'ஆ', text: 'வடிவியல் வடிவங்களைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'இ', text: 'உரையைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'ஈ', text: 'ஒலியைக் கொண்டு உருவாக்கப்பட்ட படம்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l1-1m-4',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'வெக்டர் படம் என்பது ________',
    options: [
      { label: 'அ', text: 'பிக்செல்களைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'ஆ', text: 'வடிவியல் வடிவங்களைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'இ', text: 'உரையைக் கொண்டு உருவாக்கப்பட்ட படம்' },
      { label: 'ஈ', text: 'ஒலியைக் கொண்டு உருவாக்கப்பட்ட படம்' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l1-1m-5',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'கீழ்க்கண்டவற்றில் ராஸ்டர் பட கோப்பு வடிவம் எது?',
    options: [
      { label: 'அ', text: 'JPEG' },
      { label: 'ஆ', text: 'EPS' },
      { label: 'இ', text: 'CDR' },
      { label: 'ஈ', text: 'SVG' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l1-1m-6',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'கீழ்க்கண்டவற்றில் வெக்டர் பட கோப்பு வடிவம் எது?',
    options: [
      { label: 'அ', text: 'PSD' },
      { label: 'ஆ', text: 'JPEG' },
      { label: 'இ', text: 'EPS' },
      { label: 'ஈ', text: 'BMP' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l1-1m-7',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'RTF (Rich Text Format) கோப்பு வடிவம் _____ நிறுவனத்தால் அறிமுகப்படுத்தப்பட்டது.',
    options: [
      { label: 'அ', text: 'TCS' },
      { label: 'ஆ', text: 'Microsoft' },
      { label: 'இ', text: 'Apple Inc' },
      { label: 'ஈ', text: 'IBM' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l1-1m-8',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'JPEG-ன் விரிவாக்கம் ________',
    options: [
      { label: 'அ', text: 'Joint Photographic Experts Groups' },
      { label: 'ஆ', text: 'Joint Photo Experts Group' },
      { label: 'இ', text: 'Joint Processor Experts Group' },
      { label: 'ஈ', text: 'Joint Photographic Expression Group' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l1-1m-9',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'AIFF கோப்பு வடிவம் ________ நிறுவனத்தால் உருவாக்கப்பட்டது.',
    options: [
      { label: 'அ', text: 'TCS' },
      { label: 'ஆ', text: 'Microsoft' },
      { label: 'இ', text: 'Apple Inc' },
      { label: 'ஈ', text: 'IBM' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l1-1m-10',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'கீழ்க்கண்டவற்றில் ஒலிக் கோப்பு வடிவம் எது?',
    options: [
      { label: 'அ', text: 'MP3' },
      { label: 'ஆ', text: 'AVI' },
      { label: 'இ', text: 'MPEG' },
      { label: 'ஈ', text: 'PNG' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l1-2m-1',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'பல்லூடகம் வரையறு.',
    answerText:
      'பல்லூடகம் என்பது உரை, நிழற்படம், அசைவுப் படம், ஒலி, ஒளிக் காட்சிகள் ஆகிய கூறுகள் அடங்கிய கணிப்பொறி தழுவிய ஒரு வழங்கு முறையாகும்.',
  },
  {
    id: 'ca12-l1-2m-2',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'பல்லூடக கூறுகளைப் பட்டியலிடுக.',
    answerPoints: ['உரை', 'நிழற்படம்', 'அசைவுப் படம்', 'ஒலி', 'ஒளிக் காட்சிகள்'],
  },
  {
    id: 'ca12-l1-2m-3',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'பல்லூடகத்தில் உரை (Text) கூறினை வகைப்படுத்துக.',
    answerPoints: ['நிலையான உரை (Static text)', 'மீவுரை (Hypertext)'],
  },
  {
    id: 'ca12-l1-2m-4',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'பல்லூடகத்தில் நிழற்பட கூறினை வகைப்படுத்துக.',
    answerPoints: ['ராஸ்டர் படம் (Raster image)', 'வெக்டர் படம் (Vector image)'],
  },
  {
    id: 'ca12-l1-2m-5',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'அசைவூட்டல் – வரையறு.',
    answerText:
      'அசையா படங்களை (Still images) மிக விரைவாக காண்பிப்பதன் மூலம் அவற்றை தொடர்ச்சியான அசைவு போன்ற உணர்வை கொடுக்கும் செயலே அசைவூட்டல் ஆகும்.',
  },
  {
    id: 'ca12-l1-3m-1',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'நிழற்பட கோப்பு வடிவங்களைப் பட்டியலிடுக.',
    answerPoints: [
      'TIFF (Tagged Image File Format)',
      'BMP (Bitmap)',
      'DIB (Device Independent Bitmap)',
      'GIF (Graphics Interchange Format)',
      'JPEG (Joint Photographic Experts Group)',
      'TGA (Targa)',
      'PNG (Portable Network Graphics)',
    ],
  },
  {
    id: 'ca12-l1-3m-2',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'ஒலி கோப்பு வடிவங்களைப் பட்டியலிடுக.',
    answerPoints: [
      'WAV (Waveform Audio File Format)',
      'MP3 (MPEG Layer-3 Format)',
      'OGG',
      'AIFF (Audio Interchange File Format)',
      'WMA (Windows Media Audio)',
      'RA (Real Audio Format)',
    ],
  },
  {
    id: 'ca12-l1-3m-3',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'ஒளிக்காட்சி கோப்பு வடிவங்களைப் பட்டியலிடுக.',
    answerPoints: [
      'AVI (Audio Video Interleave)',
      'MPEG (Moving Pictures Experts Group)',
      'WMV (Windows Media Video)',
      'MOV (QuickTime Format)',
      'FLV (Adobe Flash Video Format)',
    ],
  },
  {
    id: 'ca12-l1-5m-1',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'பல்லூடக உருவாக்க குழுவின் பணிகள் மற்றும் பொறுப்புகள் பற்றி விரிவாக எழுதவும்.',
    answerSections: [
      {
        heading: '1. தயாரிப்பு மேலாளர்',
        text: 'பல்லூடக உருவாக்குதலில், குறித்த நேரத்தில் முழு தரத்துடன் பல்லூடக திட்ட உருவாக்கத்தை வரையறுப்பது மற்றும் ஒருங்கிணைப்பது தயாரிப்பு மேலாளரின் பங்கு ஆகும்.',
      },
      {
        heading: '2. பொருளடக்க வல்லுநர்',
        text: 'பொருளடக்க வல்லுநர் என்பவர் ஏற்கனவே திட்டமிடப்பட்ட பயன்பாட்டின் பொருளடக்கத்தைப் பற்றிய அனைத்து ஆராய்ச்சி செயல்பாடுகளையும் செய்வதற்கு பொறுப்பானவர் ஆவார்.',
      },
      {
        heading: '3. ஸ்கிரிப்ட் எழுத்தாளர்',
        text: 'ஸ்கிரிப்ட் எழுத்தாளர் கருத்துருக்களை முப்பரிமாண சூழல்களில் காட்சிப்படுத்துகிறார். தேவை ஏற்படின், நிரல் மீது மெய்நிகர் உண்மை ஒருங்கிணைப்பைப் பயன்படுத்தலாம்.',
      },
      {
        heading: '4. உரை பதிப்பாளர் (Text Editor)',
        text: 'பல்லூடக உருவாக்குதலின் பொருளடக்கம் எப்பொழுதும் தருக்கரீதியான ஓட்டமாக இருத்தல் வேண்டும். உரை எப்பொழுதும் கட்டமைப்பாகவும் சரியான இலக்கணத்தோடும் இருக்க வேண்டும்.',
      },
      {
        heading: '5. பல்லூடக வடிவமைப்பாளர்',
        text: 'பல்லூடக வடிவமைப்பாளர் பல்லூடகத்தின் அனைத்து அடிப்படைத் தொகுதிகளான வரைகலை, உரை, ஒலி, இசை, ஒளிக்காட்சி, புகைப்படம் மற்றும் படைப்பாக்க மென்பொருளைப் பயன்படுத்தி அசைவூட்டல் போன்றவற்றை ஒருங்கிணைப்பார்.',
      },
      {
        heading: '6. கணினி வரைகலை கலைஞர்',
        text: 'நிரலின் வரைகலை கூறுகளான பின்னணி, புல்லட்கள், பொத்தான்கள், பாடப்பதிப்பாய்வு, 3D-பொருள்கள், அசைவூட்டல் மற்றும் சின்னங்கள் ஆகியவற்றைக் கையாளும் பங்கினை கணினி வரைகலை கலைஞர் வகிக்கிறார்.',
      },
      {
        heading: '7. ஒலி மற்றும் ஒளிக்காட்சி வல்லுநர்',
        text: 'எடுத்துரைத்தல் மற்றும் சேமிக்கப்பட்ட ஒளிக்காட்சிகளைப் பல்லூடக நிகழ்த்துதலில் கையாளத் தேவைப்படுபவரே ஒலி மற்றும் ஒளிக்காட்சி வல்லுநர் ஆவார். பதிவு செய்தல், ஒலி விளைவுகளை பதிப்பாய்வு செய்தல் மற்றும் இலக்கமாக்கல் ஆகியவற்றுக்கு இவரே பொறுப்பானவர் ஆவார்.',
      },
      {
        heading: '8. கணினி நிரலர்',
        text: 'கணினி நிரலர் பொருத்தமான மொழியில் குறிமுறை அல்லது ஸ்கிரிப்ட் வரிகளை எழுதுகிறார். இந்த ஸ்கிரிப்டுகள் ஒளிக்காட்சி திரையின் அளவு மற்றும் வடிவத்தைக் கொடுப்பதற்கான மென்பொருளை உருவாக்குதல், புறக்கருவிகளைக் கட்டுப்படுத்துதல் போன்றவை ஆகும்.',
      },
      {
        heading: '9. வலை வல்லுநர்',
        text: 'ஒரு இணைய வலைப்பக்கத்தை உருவாக்கி அதை பராமரிப்பது வலை வல்லுநரின் பொறுப்பாகும். மேலும் இணைய சேவைகள் மூலம் பரவலான சமூக அணுகுதலை வழங்குகிறார்.',
      },
    ],
  },
  {
    id: 'ca12-l1-5m-2',
    lessonId: 1,
    partLabel: '1. பல்லூடகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'பல்லூடக கோப்பில் உள்ள வெவ்வேறு கோப்பு வடிவங்களை விவரிக்கவும்.',
    answerSections: [
      {
        heading: 'உரை கோப்பு வடிவங்கள்',
        points: [
          'RTF (Rich Text Format): மைக்ரோசாப்ட் நிறுவனத்தால் 1987 ஆம் ஆண்டு பிரசுரிக்கப்பட்ட தயாரிப்புகளின் குறிப்புகள் மற்றும் குறுக்கு பணித்தள ஆவணங்களின் பரிமாற்றங்களோடு அறிமுகப்படுத்தப்பட்டது.',
          'Plain Text: Plain Text கோப்புகளை பல உரை பதிப்பான்களில் திறக்கலாம், படிக்கலாம் மற்றும் பதிப்பாய்வு செய்யலாம். Notepad (Windows), Gedit அல்லது nano (UNIX, Linux), TextEdit (Mac OS) போன்றவை பொதுவாக பயன்படுகிறது.',
        ],
      },
      {
        heading: 'நிழற்பட கோப்பு வடிவங்கள்',
        points: [
          'TIFF (Tagged Image File Format): இந்த வடிவம் கணிப்பொறி பதிப்பக உலகில் பொதுவானது ஆகும். கணினிகளுக்கிடையே பெரிய கோப்புகளை அனுப்புவதற்கும் வசதியான வடிவமாகும்.',
          'BMP (Bitmap): தொடக்கத்தில் இந்த வடிவமானது விண்டோஸ் 3.1-ல் பயன்படுத்தப்பட்டது. இது மிகவும் பெரியது மற்றும் குறுக்கமற்றது.',
          'DIB (Device Independent Bitmap): இந்த வடிவம் BMP-யை ஒத்ததாகும். இது கோப்புகளை பல்வேறு சாதனங்களில் காண்பிக்க அனுமதிக்கிறது.',
          'GIF (Graphics Interchange Format): GIF என்பது 8-பிட் வண்ண தேடல் அட்டவணையைக் கொண்ட குறுக்கப்பட்ட நிழற்பட வடிவமாகும். நிகழ்நிலை (Online) வண்ண புகைப்படங்களில் பயன்படுத்தப்படும் மிகவும் பிரபலமான வடிவமாகும்.',
          'JPEG (Joint Photographic Experts Group): JPEG இழப்புடைய குறுக்க நுட்பத்தைப் பயன்படுத்துகிறது. நிழற்படத்தை மீண்டும் கட்டமைக்கத் தேவைப்படும் தரவுகளில் சிலவற்றை இழப்பதே, இழப்புடைய குறுக்கமாகும்.',
          'TGA (Targa): இது அதிக தெளிவுத்திறன் நிழற்படங்களுக்கான முதல் பிரபலமான வடிவமாகும். பொதுவாக அசைவூட்டல் ஒளி (Animation Video) தொழில்துறையில் பயன்படுகிறது.',
          'PNG (Portable Network Graphics): இது குறைந்த இழப்பு, சிறியது மற்றும் நன்கு குறுக்கப்பட்டு ராஸ்டர் நிழற்படங்களாக சேமிக்கப்படும் ஒரு நீட்டிப்பு கோப்பு வடிவமாகும்.',
        ],
      },
      {
        heading: 'இலக்க ஒலி கோப்பு வடிவங்கள்',
        points: [
          'WAV (Waveform Audio File Format): இது விண்டோஸில் குறுக்கப்படாத ஒலி கோப்புகளைச் சேமிக்கும் மிகவும் பிரபலமான ஒலி கோப்பு வடிவமாகும்.',
          'MP3 (MPEG Layer-3 Format): இசையை சேமிக்கவும் பதிவிறக்கம் செய்யவும் மிகவும் பிரபலமான வடிவம் MPEG Layer-3 வடிவமாகும்.',
          'OGG: சிறந்த ஓட்டத்தினை அடைவதற்காக வடிவமைக்கப்பட்ட இலவச திறந்த மூல கொள்கலன் (Container) வடிவமாகும்.',
          'AIFF (Audio Interchange File Format): இது Apple நிறுவனத்தால் உருவாக்கப்பட்ட தரமான ஒலி வடிவம் ஆகும்.',
          'WMA (Windows Media Audio): மிகவும் பிரபலமான WMA வடிவத்தின் உரிமையாளர் மைக்ரோசாப்ட் ஆகும். Windows Media Player-யில் WMA என்ற கோப்பு நீட்டிப்புடன் பயன்படுத்தப்படுகிறது.',
          'RA (Real Audio Format): RA வடிவம் இணையத்தில் ஒலியின் ஓட்டத்திற்காக வடிவமைக்கப்பட்டதாகும். இலக்க ஒலி வளங்களைப் பொதுவாக கணினிக் கோப்புகளாக கணினியின் வன்வட்டு அல்லது CD / DVD-களில் சேமிக்கப்படுகிறது.',
        ],
      },
      {
        heading: 'இலக்க ஒளிக்காட்சி கோப்பு வடிவங்கள்',
        points: [
          'AVI (Audio / Video Interleave): இது விண்டோஸிற்கான ஒரு ஒளிக்காட்சி கோப்பு வடிவமாகும். இங்கு, ஒலி மற்றும் படத்தின் கூறுகளைக் கோப்பில் மாற்று நெடுவரிசை தொகுப்பில் (interleave chunk) சேமிக்கப்படுகிறது.',
          'MPEG (Moving Picture Experts Group): MPEG என்பது இலக்க ஒளிக்காட்சி மற்றும் ஒலி குறுக்கத்தை ISO (International Standards Organization) குழுவினரால் உருவாக்கப்படும் ஒரு தரநிலை ஆகும்.',
        ],
      },
    ],
  },

  // =========================================================================
  // பாடம் 2: அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம் (1M: 12, 2M: 10, 3M: 7, 5M: 3 = 32 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l2-1m-1',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'DTP என்பதன் விரிவாக்கம் ________',
    options: [
      { label: 'அ', text: 'Desktop publishing' },
      { label: 'ஆ', text: 'Doctor to Patient' },
      { label: 'இ', text: 'Desktop Publication' },
      { label: 'ஈ', text: 'Desktop printer' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l2-1m-2',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: '________ என்பது ஒரு DTP மென்பொருளாகும்.',
    options: [
      { label: 'அ', text: 'Lotus 1-2-3' },
      { label: 'ஆ', text: 'PageMaker' },
      { label: 'இ', text: 'Maya' },
      { label: 'ஈ', text: 'Flash' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l2-1m-3',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'எந்த பட்டியலில் New கட்டளை இடம்பெற்றுள்ளது?',
    options: [
      { label: 'அ', text: 'File menu' },
      { label: 'ஆ', text: 'Edit menu' },
      { label: 'இ', text: 'Layout menu' },
      { label: 'ஈ', text: 'Type menu' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l2-1m-4',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'PageMaker சன்னல் திரையில் கருப்பு நிற எல்லைக்கோட்டிற்கு வெளியில் இருக்கும் பகுதி _________ என அழைக்கப்படும்.',
    options: [
      { label: 'அ', text: 'page' },
      { label: 'ஆ', text: 'pasteboard' },
      { label: 'இ', text: 'blackboard' },
      { label: 'ஈ', text: 'dashboard' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l2-1m-5',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'PageMaker ஆவணத்தை மூடுவதற்கான விசைப்பலகை குறுக்குவழி',
    options: [
      { label: 'அ', text: 'Ctrl + A' },
      { label: 'ஆ', text: 'Ctrl + B' },
      { label: 'இ', text: 'Ctrl + C' },
      { label: 'ஈ', text: 'Ctrl + W' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l2-1m-6',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: '________ கருவி ஆவணத்தின் ஒரு பகுதியைப் பெரிதாக்கிப் பார்க்கப் பயன்படுகிறது.',
    options: [
      { label: 'அ', text: 'Text tool' },
      { label: 'ஆ', text: 'Line tool' },
      { label: 'இ', text: 'Zoom tool' },
      { label: 'ஈ', text: 'Hand tool' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l2-1m-7',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'பெட்டிகள் வரைவதற்குப் பயன்படும் கருவி _________',
    options: [
      { label: 'அ', text: 'Line' },
      { label: 'ஆ', text: 'Ellipse' },
      { label: 'இ', text: 'Rectangle' },
      { label: 'ஈ', text: 'Text' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l2-1m-8',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'Place கட்டளை ________ பட்டியில் இடம்பெற்றிருக்கும்.',
    options: [
      { label: 'அ', text: 'File' },
      { label: 'ஆ', text: 'Edit' },
      { label: 'இ', text: 'Layout' },
      { label: 'ஈ', text: 'Window' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l2-1m-9',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'முழு ஆவணத்தைத் தேர்ந்தெடுக்க விசைப்பலகையில் _______ குறுக்குவழி சாவி சேர்மானத்தை அழுத்த வேண்டும்.',
    options: [
      { label: 'அ', text: 'Ctrl + A' },
      { label: 'ஆ', text: 'Ctrl + B' },
      { label: 'இ', text: 'Ctrl + C' },
      { label: 'ஈ', text: 'Ctrl + D' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l2-1m-10',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'எழுத்து வடிவூட்டல் கீழ்க்கண்டவற்றில் எந்த பண்புகளைப் பெற்றிருக்கும்?',
    options: [
      { label: 'அ', text: 'Bold' },
      { label: 'ஆ', text: 'Italic' },
      { label: 'இ', text: 'Underline' },
      { label: 'ஈ', text: 'All of these' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l2-1m-11',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 11,
    question: 'உரையை பதிப்பிக்க பயன்படும் கருவி எது?',
    options: [
      { label: 'அ', text: 'Text tool' },
      { label: 'ஆ', text: 'Type tool' },
      { label: 'இ', text: 'Crop tool' },
      { label: 'ஈ', text: 'Hand tool' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l2-1m-12',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 12,
    question: 'PageMaker-ல் ஆவணத்தை அச்சிடப் பயன்படும் விசைப்பலகை குறுக்குவழி _______',
    options: [
      { label: 'அ', text: 'Ctrl + A' },
      { label: 'ஆ', text: 'Ctrl + P' },
      { label: 'இ', text: 'Ctrl + C' },
      { label: 'ஈ', text: 'Ctrl + V' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l2-2m-1',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'Desktop publishing என்றால் என்ன?',
    answerText:
      'டெஸ்க்டாப் பப்பிளிசிங் (சுருக்கமாக DTP) என்பது DTP மென்பொருளைப் பயன்படுத்தி ஆவணங்களுக்கான பக்கங்களை வடிவமைப்பு செய்வதாகும்.',
  },
  {
    id: 'ca12-l2-2m-2',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'DTP மென்பொருள்களுக்கு எடுத்துக்காட்டுகள் தருக.',
    answerPoints: [
      'அடோப் பேஜ்மேக்கர் (Adobe PageMaker)',
      'அடோப் இன்டிசைன் (Adobe InDesign)',
      'குவார்க் எக்ஸ்பிரஸ் (QuarkXPress)',
    ],
  },
  {
    id: 'ca12-l2-2m-3',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'பேஜ்மேக்கர் மென்பொருளை திறப்பதற்கான வழிமுறைகளைக் கூறு.',
    answerText:
      'விண்டோஸ் 7 இயக்க அமைப்பில், Start > All Programs > Adobe > PageMaker 7.0 > Adobe PageMaker 7.0 என்ற வரிசையில் கிளிக் செய்து அடோப் பேஜ்மேக்கரைத் திறக்கலாம்.',
  },
  {
    id: 'ca12-l2-2m-4',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'பேஜ்மேக்கர் மென்பொருளில் ஒரு புதிய ஆவணத்தை எவ்வாறு திறக்கலாம்?',
    answerPoints: [
      'பட்டிப்பட்டையில் File > New என்பதைக் கிளிக் செய்ய வேண்டும் அல்லது விசைப்பலகை மூலம் Ctrl + N என்பதை அழுத்த வேண்டும்.',
      'தோன்றும் Document Setup உரையாடல் பெட்டியில் புதிய ஆவணத்திற்குத் தேவையான அளவுகளை உள்ளீடு செய்து, OK பொத்தானை அழுத்த வேண்டும்.',
      'இப்பொழுது Untitled-1 என்ற பெயரில் புதிய ஆவணம் திறக்கப்பட்டிருக்கும்.',
    ],
  },
  {
    id: 'ca12-l2-2m-5',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'ஒட்டுப்பலகை என்றால் என்ன?',
    answerText:
      'கருப்பு நிற எல்லைக் கோட்டின் உள்ளே இருப்பது ஒரு ஆவணத்தின் பக்கம் ஆகும். கருப்பு நிற எல்லைக் கோட்டிற்கு வெளியில் உள்ள பகுதி ஒட்டுப்பலகை (Pasteboard) என அழைக்கப்படுகிறது.',
  },
  {
    id: 'ca12-l2-2m-6',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'பேஜ்மேக்கரில் உள்ள பட்டிப்பட்டை பற்றி குறிப்பு எழுதுக.',
    answerText:
      'பேஜ்மேக்கரில் பட்டிப்பட்டை File, Edit, Layout, Type, Element, Utilities, View, Window, Help போன்ற பட்டிகளைக் கொண்டுள்ளது. ஒரு பட்டியில் கிளிக் செய்தால் பல கட்டளைகள் மற்றும் துணைப்பட்டிகளுடன் கூடிய கீழ்விரி பட்டியல் தோன்றும்.',
  },
  {
    id: 'ca12-l2-2m-7',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 7,
    question: 'எலிப்ஸ் டூல் மற்றும் எலிப்ஸ் ஃபிரேம் டூல் வேறுபடுத்துக.',
    answerTables: [
      {
        headers: ['எலிப்ஸ் டூல்', 'எலிப்ஸ் ஃபிரேம் டூல்'],
        rows: [
          [
            'வட்டம் மற்றும் நீள்வட்டம் வரைய பயன்படுகிறது.',
            'உரை மற்றும் வரைகலைகளை வைப்பதற்கான நீள்வட்டங்களை வரைய பயன்படுகிறது.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l2-2m-8',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 8,
    question: 'உரை பதிப்பித்தல் என்றால் என்ன?',
    answerText:
      'ஆவணத்தில் உள்ள உரையில் மாற்றங்கள் செய்வது உரை பதிப்பித்தல் (Text Editing) எனப்படும்.',
  },
  {
    id: 'ca12-l2-2m-9',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 9,
    question: 'தொடர்புள்ள உரைத்தொகுதிகள் என்றால் என்ன?',
    answerText:
      'ஒரு உரைத்தொகுதியிலுள்ள உரையானது மற்றொரு உரைத்தொகுதிக்குள் செல்லுமாறு தொடர்புபடுத்தவோ முடியும். இவ்வாறு தொடர்புபடுத்தப்பட்டிருக்கும் உரைத்தொகுதிகளுக்கு தொடர்புள்ள உரைத்தொகுதிகள் (Threading text blocks) என்று பெயர்.',
  },
  {
    id: 'ca12-l2-2m-10',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 10,
    question: 'பேஜ்மேக்கரில் புதிய பக்கங்களை எவ்வாறு சேருகலாம்?',
    answerPoints: [
      'சேர்க்க வேண்டிய பக்கத்திற்கு முதல் பக்கத்தில் கிளிக் செய்யவும்.',
      'பட்டிப்பட்டையில் Layout > Insert Pages என்பதைக் கிளிக் செய்யவும். Insert Pages உரையாடல் பெட்டி தோன்றும்.',
      'Insert உரைப்பெட்டியில் சேர்க்க வேண்டிய பக்கங்களின் எண்ணிக்கையை உள்ளிடவும்.',
      'தற்போதைய பக்கத்திற்கு பின்பு புதிய பக்கத்தைச் சேர்க்க, page(s) கீழிறங்குப் பட்டியில் ‘after’ என்பதைக் கிளிக் செய்யவும்.',
      'Insert பொத்தானை அழுத்தவும். இப்பொழுது புதிய பக்கங்கள் சேர்க்கப்பட்டிருக்கும்.',
    ],
  },
  {
    id: 'ca12-l2-3m-1',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'பேஜ்மேக்கர் என்றால் என்ன? அதன் பயன்களை கூறு.',
    answerPoints: [
      'அடோப் பேஜ்மேக்கர் என்பது ஒரு பக்க வடிவமைப்பு மென்பொருளாகும்.',
      'இது அச்சிடுவதற்கு ஏற்ற வகையில் ஆவணங்களை வடிவமைக்கப் பயன்படுகிறது. இதைப் பயன்படுத்தி சிறிய வணிக அட்டை முதல் பெரிய புத்தகம் வரை அனைத்தையும் வடிவமைக்கலாம்.',
    ],
  },
  {
    id: 'ca12-l2-3m-2',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'பேஜ்மேக்கரில் உள்ள ஏதேனும் மூன்று கருவிகளையும் அதன் விசைப்பலகை குறுக்கு வழிகளையும் கூறு.',
    answerTables: [
      {
        headers: ['கருவி', 'விசைப்பலகை குறுக்குவழி'],
        rows: [
          ['பாயின்டர் டூல்', 'F9'],
          ['ரொட்டேடிங் டூல்', 'Shift + F2'],
          ['லைன் டூல்', 'Shift + F3'],
        ],
      },
    ],
  },
  {
    id: 'ca12-l2-3m-3',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'பேஜ்மேக்கரில் உள்ள ஏதேனும் மூன்று கருவிகளின் குறும்படங்களையும், அதன் பயன்களையும் கூறு.',
    answerTables: [
      {
        headers: ['கருவியின் பெயர்', 'கருவிப் பெட்டியிலுள்ள பணிக்குறி', 'சுட்டுக்குறி', 'பயன்'],
        rows: [
          [
            'பாயின்டர் டூல்',
            '↖ (அம்புக்குறி)',
            '↖',
            'உரை மற்றும் வரைகலைப் படங்களைத் தேர்ந்தெடுக்க, நகர்த்த, அளவை மாற்ற',
          ],
          ['லைன் டூல்', '\\ (சாய்வு கோடு)', '+', 'நேர்கோடு வரைய'],
          ['ரெக்டாங்கல் டூல்', '▭ (செவ்வகம்)', '+', 'சதுரம் மற்றும் செவ்வகம் வரைய'],
        ],
      },
    ],
  },
  {
    id: 'ca12-l2-3m-4',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'பிரிக்கப்பட்ட உரைத்தொகுதியை எவ்வாறு சேர்ப்பாய்?',
    answerPoints: [
      'செருகும் புள்ளியை இரண்டாவது உரைத்தொகுதியின் கீழ்ப்பக்க கைப்பிடியில் கிளிக் செய்து அதன் மேல்பகுதி வரை இழுக்கவும்.',
      'பிறகு செருகும் புள்ளியை முதல் உரைத்தொகுதியின் கீழ்ப்பக்க கைப்பிடியில் கிளிக் செய்து கீழ்நோக்கி தேவையான அளவிற்கு இழுக்கவும். இப்பொழுது பிரிக்கப்பட்ட இரண்டு உரைத்தொகுதிகளும் ஒன்றாக இணைக்கப்பட்டுவிடும்.',
    ],
  },
  {
    id: 'ca12-l2-3m-5',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'உரை உள்ள சட்டங்களை எவ்வாறு இணைப்பாய்?',
    answerPoints: [
      'சட்டத்திற்கான கருவியைப் பயன்படுத்தி இரண்டாவது சட்டம் வரைய வேண்டும்.',
      'முதல் சட்டத்தை கிளிக் செய்து தேர்ந்தெடுக்க வேண்டும்.',
      'கீழ்ப்பக்க கைப்பிடியிலுள்ள சிவப்பு முக்கோணத்தைக் கிளிக் செய்ய வேண்டும்.',
      'பின்னர் இரண்டாவது சட்டத்தைக் கிளிக் செய்ய வேண்டும். உரை இரண்டாவது சட்டத்தில் விரியும்.',
    ],
  },
  {
    id: 'ca12-l2-3m-6',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 6,
    question: 'மாஸ்டர் பக்கத்தின் பயன் என்ன?',
    answerText:
      'மாஸ்டர் பக்கத்தில் வைக்கப்படும் எந்தவொரு பொருளும் ஆவணத்தில் உள்ள அனைத்துப் பக்கங்களிலும் தோன்றும். அடுத்தடுத்த பக்கங்களில் நீங்கள் மீண்டும் அதே பொருள்களை உருவாக்க வேண்டிய அவசியமில்லை. அதனால் நேரத்தின் அளவு குறைகிறது. மாஸ்டர் பக்கங்கள் பொதுவாக லோகோக்கள் (logos), பக்க எண்கள், தலைப்புகள் மற்றும் அடிக்குறிப்புகளைக் கொண்டிருக்கின்றன.',
  },
  {
    id: 'ca12-l2-3m-7',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 7,
    question: 'மாஸ்டர் பக்கத்தில் பக்க எண்களை எவ்வாறு சேர்ப்பாய்?',
    answerPoints: [
      'Master pages பணிக்குறியில் கிளிக் செய்ய வேண்டும்.',
      'இப்பொழுது டெக்ஸ்ட் டூலைக் கிளிக் செய்தால் செருகும் புள்ளி I-beam ஆக மாறும்.',
      'பக்க எண் இட வேண்டிய இடது மாஸ்டர் பக்கத்தைக் கிளிக் செய்ய வேண்டும்.',
      'Ctrl + Alt + P என்பதை அழுத்த வேண்டும்.',
      'இடது மாஸ்டர் பக்கத்தில் பக்க எண் ‘LM’ எனத் தோன்றும்.',
      'இதே போன்று பக்க எண் இட வேண்டிய வலது மாஸ்டர் பக்கத்தைக் கிளிக் செய்ய வேண்டும்.',
      'Ctrl + Alt + P என்பதை அழுத்த வேண்டும்.',
      'வலது மாஸ்டர் பக்கத்தில் பக்க எண் ‘RM’ எனத் தோன்றும். மற்ற பக்கங்களில் சரியான பக்க எண்கள் தெரியும்.',
    ],
  },
  {
    id: 'ca12-l2-5m-1',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'பேஜ்மேக்கர் கருவிப்பெட்டியிலுள்ள கருவிகளைப் பற்றி விவரி.',
    answerTables: [
      {
        headers: ['கருவியின் பெயர்', 'கருவிப் பெட்டியிலுள்ள பணிக்குறி', 'சுட்டுக்குறி', 'பயன்'],
        rows: [
          ['பாயின்டர் டூல்', '↖', '↖', 'உரை மற்றும் வரைகலைப் படங்களைத் தேர்ந்தெடுக்க, நகர்த்த, அளவை மாற்ற'],
          ['டெக்ஸ்ட் டூல்', 'T', 'I (I-beam)', 'உரையை உள்ளிட, தேர்ந்தெடுக்க, பதிப்பிக்க'],
          ['ரொட்டேடிங் டூல்', '↻ (சுழல்)', '✳', 'பொருள்களை தேர்ந்தெடுக்க மற்றும் சுழற்ற'],
          ['கிராப்பிங் டூல்', '⌖ (Crop)', '⌖', 'வரைகலைகளை ஒழுங்கமைக்க'],
          ['கன்ஸ்ட்ரெய்ன்டு லைன் டூல்', '⊢', '+', 'கிடைமட்டமாகவும், செங்குத்தாகவும் கோடுகள் வரைய'],
          ['லைன் டூல்', '\\', '+', 'நேர்கோடு வரைய'],
          ['ரெக்டாங்கல் டூல்', '▭', '+', 'சதுரம் மற்றும் செவ்வகம் வரைய'],
          ['ரெக்டாங்கல் ஃபிரேம் டூல்', '☒', '+', 'உரை மற்றும் வரைகலைகளை வைப்பதற்கான செவ்வகங்களை வரைய'],
          ['எலிப்ஸ் டூல்', '⬭', '+', 'வட்டம் மற்றும் நீள்வட்டம் வரைய'],
          ['எலிப்ஸ் ஃபிரேம் டூல்', '⊗', '+', 'உரை மற்றும் வரைகலைகளை வைப்பதற்கான நீள்வட்டங்களை வரைய'],
          ['பாலிகான் டூல்', '⬡', '+', 'பலகோணங்கள் வரைய'],
          ['பாலிகான் ஃபிரேம் டூல்', '⬡ (X)', '+', 'உரை மற்றும் வரைகலைகளை வைப்பதற்கான பல கோணங்களை வரைய'],
          ['ஹேண்ட் டூல்', '✋', '✋', 'பக்கத்தை திரை உருளல் செய்ய'],
          ['ஜூம் டூல்', '🔍', '🔍+', 'பக்கத்தின் அளவை பெரிதாக்கியும், சிறிதாக்கியும் பார்க்க'],
        ],
      },
    ],
  },
  {
    id: 'ca12-l2-5m-2',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'சட்டத்தில் உரையை வைப்பதற்கான வழிமுறைகளைக் கூறு.',
    answerPoints: [
      'கருவிப்பெட்டியில் உள்ள செவ்வகம் அல்லது நீள்வட்டம் அல்லது பலகோணம் ஃபிரேம் டூல்களில் ஏதேனும் ஒன்றின் மீது கிளிக் செய்ய வேண்டும்.',
      'அதைப் பயன்படுத்தி ஒரு சட்டம் வரைய வேண்டும். அச்சட்டம் தேர்வு செய்யப்பட்டுள்ளதை உறுதி செய்து கொள்ள வேண்டும்.',
      'பட்டிப்பட்டையில் File > Place என்பதைக் கிளிக் செய்ய வேண்டும். Place உரையாடல் பெட்டி தோன்றும்.',
      'செருக வேண்டிய உரை உள்ள ஆவணத்தை தேர்வு செய்ய வேண்டும்.',
      'Open பொத்தானைக் கிளிக் செய்ய வேண்டும்.',
      'உரையை செருக வேண்டிய சட்டத்தில் கிளிக் செய்ய வேண்டும். உரையானது சட்டத்தில் செருகப்பட்டுவிடும்.',
    ],
  },
  {
    id: 'ca12-l2-5m-3',
    lessonId: 2,
    partLabel: '2. அடோப் பேஜ்மேக்கர் – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'பாலிகான் டூலைப் பயன்படுத்தி ஒரு நட்சத்திரம் வரைவதற்கான வழிமுறைகளைக் கூறு.',
    answerPoints: [
      'கருவிப் பெட்டியிலிருந்து பாலிகான் டூலை தேர்ந்தெடுக்க வேண்டும். சுட்டுக்குறியானது crosshair ஆக மாறும்.',
      'திரையில் தேவையான இடத்தில் கிளிக் செய்து இழுக்க வேண்டும்.',
      'சுட்டியை அழுத்துவதை விட்டவுடன், ஒரு பலகோணம் வரையப்பட்டிருக்கும்.',
      'பட்டிப்பட்டையில் Element > Polygon Settings என்பதைத் தேர்ந்தெடுக்கவும்.',
      'இப்பொழுது Polygon Settings உரையாடல் பெட்டி தோன்றும்.',
      'அதிலுள்ள Number of sides உரைப்பெட்டியில் 5 என உள்ளிடவும்.',
      'Star inset உரைப்பெட்டியில் 50% என உள்ளிடவும்.',
      'பிறகு OK பொத்தானை அழுத்தவும். இப்பொழுது திரையில் ஒரு நட்சத்திரம் தெரியும்.',
    ],
    answerDiagram: 'ca12_l2_polygon_star',
  },

  // =========================================================================
  // பாடம் 3: தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம் (1M: 10, 2M: 10, 3M: 5, 5M: 5 = 30 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l3-1m-1',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'DBMS என்பதன் விரிவாக்கம் ________',
    options: [
      { label: 'அ', text: 'Database Management System' },
      { label: 'ஆ', text: 'Database Modelling System' },
      { label: 'இ', text: 'Database Modifying System' },
      { label: 'ஈ', text: 'Database Mark System' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l3-1m-2',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'தரவுதள மேலாண்மை அமைப்பு (DBMS) என்பது ________',
    options: [
      { label: 'அ', text: 'தரவுத்தளங்களை உருவாக்குவதற்கும் மற்றும் நிர்வகிப்பதற்குமான ஒரு மென்பொருள்' },
      { label: 'ஆ', text: 'வரைபடம் வரைவதற்கான ஒரு மென்பொருள்' },
      { label: 'இ', text: 'கற்பித்தலுக்குப் பயன்படும் ஒரு மென்பொருள்' },
      { label: 'ஈ', text: 'வண்ணம் தீட்டுவதற்குப் பயன்படும் ஒரு மென்பொருள்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l3-1m-3',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'IMS (Information Management System) என்பது ________',
    options: [
      { label: 'அ', text: 'IBM-இன் முதல் DBMS' },
      { label: 'ஆ', text: 'IBM-இன் இரண்டாவது DBMS' },
      { label: 'இ', text: 'Apple-இன் முதல் DBMS' },
      { label: 'ஈ', text: 'Apple-இன் இரண்டாவது DBMS' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l3-1m-4',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'RDBMS-இல் அட்டவணைகள் ________ என்று அழைக்கப்படுகின்றன.',
    options: [
      { label: 'அ', text: 'பதிவுகள்' },
      { label: 'ஆ', text: 'உறவுகள்' },
      { label: 'இ', text: 'பண்புக்கூறுகள்' },
      { label: 'ஈ', text: 'மாதிரிகள்' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l3-1m-5',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'அட்டவணையில் உள்ள வரிசைகள் ________ என அழைக்கப்படுகின்றன.',
    options: [
      { label: 'அ', text: 'புலம்' },
      { label: 'ஆ', text: 'உறவுகள்' },
      { label: 'இ', text: 'பதிவுகள்' },
      { label: 'ஈ', text: 'பண்புக்கூறுகள்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l3-1m-6',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: '________ என்பது அட்டவணையிலுள்ள ஒரு பதிவை தனித்தன்மையோடு குறிக்கக்கூடிய ஒரு புலம் அல்லது ஒன்றிற்கு மேற்பட்ட புலங்களாகும்.',
    options: [
      { label: 'அ', text: 'முதன்மைத் திறவுகோல்' },
      { label: 'ஆ', text: 'இணைப்பு முதன்மை திறவுகோல்' },
      { label: 'இ', text: 'வெளித் திறவுகோல்' },
      { label: 'ஈ', text: 'Super திறவுகோல்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l3-1m-7',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'ஒரு பதிவை தனித்தன்மையோடு குறிக்க ஒன்றிற்கு மேற்பட்ட புலங்கள் தேவைப்பட்டால் அவை ________ எனப்படும்.',
    options: [
      { label: 'அ', text: 'முதன்மைத் திறவுகோல்' },
      { label: 'ஆ', text: 'இணைப்பு முதன்மை திறவுகோல்' },
      { label: 'இ', text: 'வெளித் திறவுகோல்' },
      { label: 'ஈ', text: 'Super திறவுகோல்' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l3-1m-8',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'தரவுகள் ஒன்றோடொன்று எவ்வாறு தொடர்புபடுத்தப்பட்டுள்ளது என்பதை வரைபடம் மூலம் விளக்குவது ______',
    options: [
      { label: 'அ', text: 'Tree வரைபடம்' },
      { label: 'ஆ', text: 'வென் வரைபடம்' },
      { label: 'இ', text: 'ER வரைபடம்' },
      { label: 'ஈ', text: 'முக்கோண வரைபடம்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l3-1m-9',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'SQL என்பதன் விரிவாக்கம் ________',
    options: [
      { label: 'அ', text: 'Standard Query Language' },
      { label: 'ஆ', text: 'Standard Qualified Language' },
      { label: 'இ', text: 'Separate Query Language' },
      { label: 'ஈ', text: 'Structured Query Language' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l3-1m-10',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'உறவுநிலை தரவுத்தளத்தை நிர்வகிக்கக்கூடிய திறந்த மூல மென்பொருள் ________',
    options: [
      { label: 'அ', text: 'PowerPoint' },
      { label: 'ஆ', text: 'CorelDraw' },
      { label: 'இ', text: 'MySQL' },
      { label: 'ஈ', text: 'MS Word' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l3-2m-1',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'தரவு மாதிரியை (Data model) வரையறு மற்றும் தரவு மாதிரி வகைகளை பட்டியலிடவும்.',
    answerSections: [
      {
        text: 'தரவுதள தொழில்நுட்பம், உறவுநிலை மற்றும் பொருள் உறவுநிலை பண்புகளைக் கொண்ட மாதிரிகளின் அடிப்படையில் அமைந்துள்ளது.',
      },
      {
        heading: 'தரவுதள மாதிரி வகைகள்',
        points: [
          'படிநிலை தரவுதள மாதிரி',
          'வலையமைப்பு மாதிரி',
          'உறவுநிலை மாதிரி',
          'பொருள் சார்ந்த தரவுத்தள மாதிரி',
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-2m-2',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'கோப்பு செயலாக்க முறையின் (File Processing System) சில குறைபாடுகளை பட்டியலிடுக.',
    answerPoints: [
      'தரவு நகல்கள்: ஒரே தரவானது, செயலாக்கத்திற்கான பல வளங்களால் பயன்படுத்தப்பட்டது. இது ஒரே தரவின் பல நகல்களை உருவாக்கி இடங்களை வீணாக்கியது.',
      'அதிக பராமரிப்பு: அணுகல் கட்டுப்பாடு மற்றும் தரவு நிலைத்தன்மையை சரிபார்க்க அதிக பராமரிப்பு தொகை தேவைப்பட்டது.',
      'பாதுகாப்பு: தரவுக்கு குறைந்த பாதுகாப்பே வழங்கப்பட்டது.',
    ],
  },
  {
    id: 'ca12-l3-2m-3',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'ஒற்றை (Single) மற்றும் பல (Multi) மதிப்பு பண்புக்கூறுகளை பட்டியலிடுக.',
    answerSections: [
      {
        heading: 'ஒற்றை மதிப்புடைய பண்புக்கூறுகள்',
        text: 'ஒரு மதிப்பை மட்டுமே கொண்டிருக்கும். பல மதிப்புகளை கொண்டிருக்காது. எடுத்துக்காட்டு: Age பண்புக்கூறு — இதில் ஒரு நபருக்கு ஒரு மதிப்பு (Value) மட்டுமே இருக்கும்.',
      },
      {
        heading: 'பல மதிப்புடைய பண்புக்கூறுகள்',
        text: 'ஒன்றுக்கு மேற்பட்ட மதிப்புகளைக் கொண்டிருக்கும். எடுத்துக்காட்டு: Degree — ஒரு நபர் பல பட்டங்களைக் கொண்டிருக்கலாம்.',
      },
    ],
  },
  {
    id: 'ca12-l3-2m-4',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'ஏதேனும் இரண்டு DDL மற்றும் DML கட்டளைகளை அதன் கட்டளை அமைப்புடன் பட்டியலிடுக.',
    answerSections: [
      {
        heading: 'DDL கட்டளைகள்',
        points: [
          'CREATE – தரவுத்தளங்களை உருவாக்கப் பயன்படும்: CREATE DATABASE database_name;',
          'DROP – தரவுத்தளங்களை நீக்கப் பயன்படும்: DROP DATABASE database_name;',
        ],
      },
      {
        heading: 'DML கட்டளைகள்',
        points: [
          'UPDATE – அட்டவணையில் ஏற்கனவே இருக்கும் பதிவுகளை மாற்றம் செய்ய மற்றும் மேம்படுத்த பயன்படும்: UPDATE tablename SET column = "new value" WHERE column2 = "value2";',
          'DELETE – தரவுகளை அட்டவணையிலிருந்து தேவையான பதிவுகளை நீக்கப் பயன்படும்: DELETE FROM tablename WHERE columnname = "value";',
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-2m-5',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'ACID பண்புகள் யாவை?',
    answerPoints: [
      'அணுக்கோப்பு (Atomicity)',
      'நிலைத்தன்மை (Consistency)',
      'தனித்த நிலை (Isolation)',
      'நீடித்த திறன் (Durability)',
    ],
  },
  {
    id: 'ca12-l3-2m-6',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 6,
    question: 'எந்த கட்டளை பயன்படுத்தி நிரந்தர மாற்றத்தை பரிவர்த்தனையில் உருவாக்க பயன்படுகிறது?',
    answerText: 'COMMIT',
  },
  {
    id: 'ca12-l3-2m-7',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 7,
    question: 'SQL பற்றி குறிப்பு வரைக.',
    answerText:
      'SQL (Structured Query Language) என்பது தரவுத் தளங்களை அணுகவும் மற்றும் கையாளவும் பயன்படும் தரநிலை மொழியே ஆகும்.',
  },
  {
    id: 'ca12-l3-2m-8',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 8,
    question: 'SQL மற்றும் MySQL-க்கு இடையே உள்ள வேறுபாடுகளை எழுதுக.',
    answerTables: [
      {
        headers: ['SQL', 'MySQL'],
        rows: [
          [
            'SQL தரவுதளத்தை அணுகுவதற்கு பயன்படுத்தப்படும் ஒரு தரப்படுத்தப்பட்ட மொழியாகும்.',
            'MySQL என்பது உறவுநிலை தரவுதளங்களை மேலாண்மை செய்ய அனுமதிக்கும் திறந்த மூல மென்பொருள் ஆகும்.',
          ],
          [
            'இது தரவுகளை, திறன் வாய்ந்த தகவல்களாக மாற்றுவதற்கு செயலாக்கம் செய்கிறது. மேலும் இதன் கட்டளைகள் மாறாத நிலையான ஒன்றாகும்.',
            'இது தேவைகளுக்கு ஏற்ப மூலக் குறிமுறைகளை மாற்றுவதற்கான நெகிழ்வுத்தன்மையை வழங்குகிறது.',
          ],
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-2m-9',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 9,
    question: 'தரவுதள உறவுநிலைகளின் வகைகளை பட்டியலிடுக.',
    answerPoints: [
      'ஒன்றுடன் ஒன்று உறவுநிலை',
      'ஒன்றுடன் பல உறவுநிலை',
      'பலவற்றுடன் பல உறவுநிலை',
    ],
  },
  {
    id: 'ca12-l3-2m-10',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 10,
    question: 'உறவுநிலை தரவுதளத்தின் சில நன்மைகளை கூறு.',
    answerPoints: [
      'உயர் கிடைக்கும் திறன்',
      'உயர் செயல் திறன்',
      'குறைந்த செலவு',
      'எளிய மேலாண்மை',
      'வலுவான பரிவர்த்தனைகள் மற்றும் ஆதரவு',
    ],
  },
  {
    id: 'ca12-l3-3m-1',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'தரவுதள மேலாண்மை அமைப்பின் (DBMS) பரிணாம வளர்ச்சியை பற்றி விளக்குக.',
    answerPoints: [
      'தரவுகளை சேமித்தல் என்ற கருத்துரு பல்வேறு வடிவமைப்பில் 40 வருடங்களுக்கு முன்பே தொடங்கப்பட்டது.',
      'முந்தைய நாட்களில், தரவுகளை சேமிக்க துளை அட்டை (Punched Card) தொழில்நுட்பம் பயன்படுத்தப்பட்டது. பிறகு கோப்புகள் (Files) பயன்படுத்தப்பட்டன. கோப்பு அமைப்புகளே தரவுதள அமைப்பின் முன்னோடி என்றழைக்கப்படுகின்றன.',
    ],
  },
  {
    id: 'ca12-l3-3m-2',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'தரவுதளங்களுக்கு இடையே நிலவும் உறவுகள் என்ன? அவற்றை பட்டியலிடுக.',
    answerSections: [
      {
        text: 'ER மாதிரியில், இரண்டு உருப்பொருள்களுக்கு இடையே மூன்று வகையான உறவுநிலைகள் உள்ளன. அவை:',
        points: [
          '1. ஒன்றுடன் ஒன்று உறவுநிலை',
          '2. ஒன்றுடன் பல உறவுநிலை',
          '3. பலவற்றுடன் பல உறவுநிலை',
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-3m-3',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'தரவுதள மேலாண்மை அமைப்பில் உள்ள கார்டினாலிட்டி (எண் அளவை) பற்றி விவரி.',
    answerText:
      'இது உறவுநிலையில் சேர்க்கப்பட வேண்டிய உருப்பொருள்களின் எண்ணிக்கையாக வரையறுக்கப்படுகிறது. அதாவது, உறவு நிலை வழியாக மற்றொரு தொகுப்பில் உள்ள உருப்பொருள்களின் எண்ணிக்கையுடன் இணைக்கப்பட்ட ஒரு தொகுப்பில் உள்ள உருப்பொருள்களின் எண்ணிக்கை. ஒன்றுடன் ஒன்று, ஒன்றுடன் பல, பலவற்றுடன் பல என்பன எண் அளவையின் மூன்று வகைப்பாடுகள் ஆகும்.',
  },
  {
    id: 'ca12-l3-3m-4',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'MySQL-ல் பயனருக்கு பயன்படும் ஏதேனும் 5 சிறப்பியல்புகளை பட்டியலிடு.',
    answerTables: [
      {
        headers: ['சிறப்புரிமைகள்', 'பயன்பாடு / செயல் (வழங்கப்பட்டால்)'],
        rows: [
          ['Select_priv', 'பயனர் தரவுதள அட்டவணைகளில் இருந்து வரிசைகளை தேர்வு செய்யலாம்'],
          ['Insert_priv', 'பயனர் தரவுதள அட்டவணைகளில் வரிசைகளை செருகலாம்'],
          ['Update_priv', 'பயனர் தரவுதள அட்டவணைகளில் வரிசைகளைப் புதுப்பிக்கலாம்'],
          ['Delete_priv', 'பயனர் தரவுதள அட்டவணைகளின் வரிசைகளை நீக்கலாம்'],
          ['Create_priv', 'பயனர் தரவுதளங்களில் புதிய அட்டவணையை உருவாக்கலாம்'],
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-3m-5',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'DDL கட்டளைகளையும் அதன் செயல்களையும் விவரி.',
    answerTables: [
      {
        headers: ['DDL கட்டளைகள்', 'செயல்கள்'],
        rows: [
          ['CREATE', 'அட்டவணைகள் அல்லது தரவுத் தளங்களை உருவாக்கப் பயன்படுகிறது.'],
          ['ALTER', 'ஏற்கனவே இருக்கும் தரவுத்தள அல்லது அட்டவணைக் கட்டமைப்பை மாற்றி அமைக்கிறது.'],
          ['RENAME', 'தரவுத்தளத்தில் ஏற்கனவே உள்ள பொருளின் பெயரை மாற்றப் பயன்படுகிறது.'],
          ['TRUNCATE', 'அட்டவணையில் உள்ள அனைத்து பதிவுகளையும் நீக்க பயன்படுகிறது.'],
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-5m-1',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'தரவுதள மேலாண்மை அமைப்பில் (DBMS) உள்ள பல்வேறு தரவுதள மாதிரிகளை விவரி.',
    answerSections: [
      {
        heading: '1. படிநிலை தரவுதள மாதிரி',
        points: [
          'IBM-இன் முதல் DBMS ஆன IMS (Information Management System) என்பது ஒரு பிரபலமான படிநிலை தரவுதள மாதிரியாக இருந்தது.',
          'இந்த மாதிரியின் ஒவ்வொரு பதிவிலும் (record) தகவல்கள் மரக்கிளை அமைப்பைப் போன்று பெற்றோர் – குழந்தை உறவுநிலையில் அமைக்கப்பட்டுள்ளது.',
          'இது உறவுநிலை மாதிரியின் அட்டவணைகளுக்கு (Tables) நிகரானது. தனித்த பதிவுகள் வரிசைகளுக்கு சமமானது.',
        ],
      },
      {
        heading: '2. வலையமைப்பு மாதிரி',
        points: [
          'முதன் முதலில் Honeywell-இல் உருவாக்கப்பட்ட தரவு மாதிரி IDS (Integrated Data Store) ஆகும்.',
          'இது படிநிலை தரவுத்தள மாதிரியை ஒத்திருக்கும்; தவிர ஒவ்வொரு உறுப்பினரும் ஒன்றுக்கு மேற்பட்ட உரிமையாளரைக் கொண்டுள்ளனர்.',
          'பலவற்றுடன் பல உறவுநிலையானது எளிய முறையால் கையாளப்படுகிறது.',
        ],
      },
      {
        heading: '3. உறவுநிலை மாதிரி',
        points: [
          'Oracle, DB2 ஆகியவை தற்போது பயன்பாட்டில் உள்ள சில உறவுநிலை மாதிரிகள் ஆகும். உறவுநிலை மாதிரி சான்றுரு (instance) மற்றும் திட்டம் (schema) என்ற இரண்டு சொற்களால் வரையறுக்கப்படுகிறது.',
          'சான்றுரு: வரிசை மற்றும் நெடுவரிசைகளைக் கொண்ட ஒரு அட்டவணை ஆகும்.',
          'திட்டம்: ஒவ்வொரு நெடுவரிசையின் பெயர் மற்றும் வகையை உள்ளடக்கிய கட்டமைப்பைக் குறிக்கிறது.',
          'தனித்த பண்புகள் (நெடுவரிசை) மற்றும் பதிவுகள் (வரிசை) ஆகியவற்றைக் கொண்ட அட்டவணையே உறவுநிலை எனப்படும்.',
        ],
      },
      {
        heading: '4. பொருள் சார்ந்த தரவுத்தள மாதிரி',
        points: [
          'இந்த மாதிரி பொருள் நோக்கு நிரலாக்க கருத்துருக்கள் (OOPs) மற்றும் தரவுத்தள தொழில்நுட்பங்கள் ஆகிய பிணைப்பை உள்ளடக்கியது.',
          'இந்த மாதிரி உறவுநிலை மாதிரியின் அடிப்படையாக உள்ளது.',
          'பொருள் என்ற மீண்டும் பயன்படுத்தக்கூடிய எளிய மென்பொருளை பொருள் நோக்கு நிரலாக்கம் பயன்படுத்துகிறது. இவை பொருள் நோக்கு தரவுத்தளத்தில் சேமிக்கப்படுகின்றன.',
          'இந்த மாதிரியானது பல்வேறு வகையான தரவு வகைகளை திறமையாகக் கையாள்கிறது.',
        ],
      },
    ],
    answerDiagram: 'ca12_l3_data_models',
  },
  {
    id: 'ca12-l3-5m-2',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'பொருத்தமான எடுத்துக்காட்டுடன் E-R மாதிரியின் அடிப்படை கருத்துருக்களை பட்டியலிடுங்கள்.',
    answerSections: [
      {
        text: 'ER மாதிரியின் அடிப்படை கருத்துருக்கள்: 1. உருப்பொருள் அல்லது உருப்பொருள் வகை, 2. பண்புக்கூறுகள், 3. உறவுநிலை. இவைகள் ER வரைபடம் மற்றும் ER மாதிரியை உருவாக்க உதவி செய்கின்றன. இவற்றின் உதவியுடன் எந்தவொரு தரவுதளத்தையும் வடிவமைக்கவும், உருவாக்கவும் முடியும்.',
      },
      {
        heading: '1. உருப்பொருள் அல்லது உருப்பொருள் வகை',
        points: [
          'ஒரு உருப்பொருள் என்பது ஒரு சாதாரண மனிதனும் எளிதாக அடையாளம் காணக்கூடிய நிஜ உலக பொருள் அல்லது அசைவூட்டல் போன்ற எதுவாகவும் இருக்கலாம்.',
          'ஒவ்வொரு உருப்பொருளும் அவற்றிற்கான தனித்தனி பண்புக்கூறுகளைப் பெற்றிருக்கும். உருப்பொருள் செவ்வகப் பெட்டியால் குறிப்பிடப்படுகிறது.',
          'எடுத்துக்காட்டு: ஒரு நிறுவனத்தின் தரவுதளத்தில் Employee, HR, Manager ஆகியவை உருப்பொருள்களாகக் கருதப்படுகின்றன.',
        ],
      },
      {
        heading: '2. பண்புக்கூறுகள்',
        points: [
          'ஒரு பண்புக்கூறு என்பது உருப்பொருள் பற்றிய தகவல்களாகும். இது உருப்பொருளை விவரித்தல், அளவிடுதல், தகுதியாக்குதல், வகைப்படுத்துதல் மற்றும் குறிப்பிடுதல் போன்றவற்றைச் செய்கிறது.',
          'ஒரு பண்புக்கூறு எப்பொழுதும் ஒற்றை மதிப்பையே கொண்டிருக்கும். அந்த மதிப்பு எண் அல்லது எழுத்து அல்லது சரங்களாக இருக்கலாம்.',
          'பண்புக்கூறுகள் நீள்வட்டத்தால் குறிப்பிடப்படுகிறது (எ.கா: Person -> Date of birth).',
        ],
      },
      {
        heading: '3. உறவுநிலை',
        points: [
          'ER மாதிரியில், இரண்டு உருப்பொருள்களுக்கு இடையே உறவுநிலை உள்ளது. ஒன்றுடன் ஒன்று உறவுநிலை, ஒன்றுடன் பல உறவுநிலை மற்றும் பலவற்றுடன் பல உறவுநிலை என மூன்று வகையான உறவுநிலைகள் உள்ளன.',
          'இவை நாற்கர (டைமண்ட்) வடிவத்தால் குறிப்பிடப்படுகிறது (எ.கா: மாணவன் — <வசிப்பிடம்> — முகவரி).',
        ],
      },
    ],
    answerDiagram: 'ca12_l3_er_symbols',
  },
  {
    id: 'ca12-l3-5m-3',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 3,
    question: 'DBMS-ல் உள்ள பல்வேறு வகையான பண்புக்கூறுகளை (Attributes) பற்றி விவரி.',
    answerSections: [
      {
        heading: '1. திறவுகோல் பண்புக்கூறுகள்',
        text: 'பொதுவாக ஒரு திறவுகோல் பண்புக்கூறு என்பது ஒரு உருப்பொருளின் தனித்தன்மையான பண்புகளை விவரிக்கிறது (எ.கா: RollNo).',
      },
      {
        heading: '2. எளிய பண்புக்கூறுகள்',
        text: 'எளிய பண்புக்கூறுகளை பிரிக்க முடியாது; இவற்றின் உருப்பொருளுக்கு ஒற்றை மதிப்பே இருக்க முடியும். எடுத்துக்காட்டு: employee என்ற உருப்பொருளின் பண்புக்கூறாக name-ஐ எடுத்துக் கொண்டால் இங்கு அந்த பண்புக்கூறின் மதிப்பு ஒற்றை மதிப்பாகவே இருக்கும்.',
      },
      {
        heading: '3. கலப்பு பண்புக்கூறுகள்',
        text: 'கலப்பு பண்புக்கூறுகளை, அதன் அர்த்தங்களை மாற்றாமலே எளிய பண்புக்கூறுகளாகப் பிரிக்க முடியும். எடுத்துக்காட்டு: Student என்ற உருப்பொருளில் Name என்பது FirstName மற்றும் LastName என்ற இரண்டு எளிய பண்புக்கூறுகளாகப் பிரிக்கப்பட்ட கலப்பு பண்புக்கூறாகும்.',
      },
      {
        heading: '4. ஒற்றை மதிப்புடைய பண்புக்கூறுகள்',
        text: 'ஒற்றை மதிப்புடைய பண்புக்கூறுகள் ஒரு மதிப்பை மட்டுமே கொண்டிருக்கும். பல மதிப்புகளை கொண்டிருக்காது. எடுத்துக்காட்டு: Age பண்புக்கூறு. இதில் ஒரு நபருக்கு ஒரு மதிப்பு (Value) மட்டுமே இருக்கும். ஏனெனில் ஒரு நபருக்கு ஒன்றுக்கு மேற்பட்ட வயதை கொடுக்க முடியாது.',
      },
      {
        heading: '5. பல மதிப்புடைய பண்புக்கூறுகள்',
        text: 'பல மதிப்புடைய பண்புக்கூறுகள் ஆனது ஒன்றுக்கு மேற்பட்ட மதிப்புகளைக் கொண்டிருக்கும். எடுத்துக்காட்டு: Degree = B.Tech, MBA. ஒரு நபர் பல பட்டங்களைக் கொண்டிருக்கலாம். எனவே இது பல மதிப்புடைய பண்புக்கூறாகும்.',
      },
    ],
    answerDiagram: 'ca12_l3_er_symbols',
  },
  {
    id: 'ca12-l3-5m-4',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 4,
    question: 'MySQL மேலாண்மை அமைப்பில் உள்ள திறந்த மூல மென்பொருள் கருவிகளை பற்றி குறிப்பு எழுதவும்.',
    answerSections: [
      {
        text: 'தரவுதளத்தை சிறந்த மற்றும் திறமையான முறையில் வடிவமைப்பதற்கான பல திறந்த மூல கருவிகள் கிடைக்கின்றன. phpMyAdmin என்பது வலை நிர்வாகத்திற்கு மிகவும் பிரபலமானதாகும். MySQL Workbench மற்றும் HeidiSQL போன்றவை பிரபலமான டெஸ்க்டாப் பயன்பாட்டு கருவிகளாகும்.',
      },
      {
        heading: '1. PHPMYADMIN (Web Admin)',
        points: [
          'MySQL-ன் நிர்வாகக் கருவி ஆனது PHP-ல் எழுதப்பட்ட ஒரு வலைப் பயன்பாடாகும். இவைகள் வலைச் சேவைகளில் முக்கியமாகப் பயன்படுத்தப்படுகின்றன.',
          'CSV-ல் இருந்து தரவுகளை தருவித்தல் மற்றும் தரவுகளை பல்வேறு வடிவமைப்பில் வழங்குதலுக்கான வலை இடைமுகத்தை வழங்குவது இதன் முக்கிய அம்சமாகும்.',
          'இது MySQL சேவையக செயல்களான இணைப்புகள், செயல்முறைகள் மற்றும் நினைவகப் பயன்பாடு போன்றவற்றை கண்காணிப்பதற்கான நேரடி வரைபடங்களை (Charts) உருவாக்குகிறது.',
          'இது சிக்கலான வினவல்களை எளிமையாக்கவும் பயன்படுகிறது.',
        ],
      },
      {
        heading: '2. MySQL Workbench (டெஸ்க்டாப் பயன்பாடு)',
        points: [
          'இது நிரலர்கள் மற்றும் DBA-வால் முக்கியமாக காட்சிப்படுத்துதலுக்காகப் பயன்படுத்தப்படும் ஒரு தரவுதளக் கருவி ஆகும். இந்தக் கருவி தரவு மாதிரியாக்கம், SQL உருவாக்கம், சேவையக மற்றும் MySQL-ன் காப்புப் பிரதி போன்றவற்றில் உதவுகிறது.',
          'இந்தக் கருவியின் SQL பதிப்பாளர் பல வெளியீடு தொகுதிகளை கையாளுவதில் நெகிழ்வுத் தன்மையுடனும் மற்றும் வசதியாகவும் உள்ளது.',
        ],
      },
      {
        heading: '3. HeidiSQL (டெஸ்க்டாப் பயன்பாடு)',
        points: [
          'இந்த திறந்த மூலக்கூறுகள் சிறந்த தரவுத்தள அமைப்புகளின் நிர்வாகத்தில் உதவுகிறது. இது சேவையக இணைப்பு, தரவுதளங்கள், அட்டவணைகள், காட்சிகள், தூண்டுதல்கள் மற்றும் நிகழ்வுகள் ஆகியவற்றுக்கான GUI சிறப்பம்சங்களை ஆதரிக்கிறது.',
        ],
      },
    ],
  },
  {
    id: 'ca12-l3-5m-5',
    lessonId: 3,
    partLabel: '3. தரவுதள மேலாண்மை அமைப்பு – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 5,
    question: 'பொருத்தமான எடுத்துக்காட்டுடன் துணை வினவல்கள் (Sub queries) பற்றி விரிவாக விளக்கவும்.',
    answerSections: [
      {
        text: 'துணை வினவல் என்பது SQL-ல் உள்ள மற்றொரு வினவலுக்குள் உட்பொதிக்கப்பட்ட ஒரு வினவல் ஆகும். மீட்டெடுக்கப்பட வேண்டிய தரவை மேலும் கட்டுப்படுத்துவதற்கான ஒரு நிபந்தனையாக பிரதான வினவலில் பயன்படுத்தப்படும்.',
      },
      {
        heading: 'துணை வினவலுக்கான கட்டளை அமைப்பு',
        code: `SELECT column_name FROM table_name WHERE column_name expression_operator
(SELECT COLUMN_NAME FROM TABLE_NAME WHERE ...);`,
      },
    ],
  },

  // =========================================================================
  // பாடம் 4: மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம் (1M: 10, 2M: 5, 3M: 5, 5M: 2 = 22 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l4-1m-1',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'PHP-ன் விரிவாக்கம் என்ன?',
    options: [
      { label: 'அ', text: 'PHP: Hypertext Preprocessor' },
      { label: 'ஆ', text: 'Personal Hypertext Preprocessor' },
      { label: 'இ', text: 'Personal Home Page' },
      { label: 'ஈ', text: 'PreProcessor Home Page' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l4-1m-2',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'PHP கோப்பின் நீட்டிப்பு என்ன?',
    options: [
      { label: 'அ', text: '.html' },
      { label: 'ஆ', text: '.xml' },
      { label: 'இ', text: '.php' },
      { label: 'ஈ', text: '.ph' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l4-1m-3',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'PHP ஸ்கிரிப்ட் ஆனது _______-ல் தொடங்க வேண்டும்.',
    options: [
      { label: 'அ', text: '<?php' },
      { label: 'ஆ', text: '<php' },
      { label: 'இ', text: '<PHP?' },
      { label: 'ஈ', text: '<:?' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l4-1m-4',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'PHP ஆனது எத்தனை வகையான தரவு வகைகளை ஆதரிக்கிறது?',
    options: [
      { label: 'அ', text: '18' },
      { label: 'ஆ', text: '28' },
      { label: 'இ', text: '8' },
      { label: 'ஈ', text: '38' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l4-1m-5',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'PHPஇல் மாறியின் பெயர் _______ குறியீட்டில் தொடங்க வேண்டும்.',
    options: [
      { label: 'அ', text: '#' },
      { label: 'ஆ', text: '//' },
      { label: 'இ', text: '$' },
      { label: 'ஈ', text: '<' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l4-1m-6',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'PHPஇல் _______ எழுத்து வடிவுணர்வு கொண்டவை.',
    options: [
      { label: 'அ', text: 'மாறியின் பெயர்கள்' },
      { label: 'ஆ', text: 'சிறப்புச் சொற்கள்' },
      { label: 'இ', text: 'மாறியின் பெயர்கள் மற்றும் சிறப்புச் சொற்கள்' },
      { label: 'ஈ', text: 'மேற்கண்ட எதுவும் இல்லை' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l4-1m-7',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'மதிப்பிருத்து செயற்குறி என்பது _________',
    options: [
      { label: 'அ', text: '=' },
      { label: 'ஆ', text: '==' },
      { label: 'இ', text: '===' },
      { label: 'ஈ', text: '!=' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l4-1m-8',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: '_______ செயற்குறி இரண்டு மதிப்புகளை ஒப்பிடுகிறது.',
    options: [
      { label: 'அ', text: 'கணக்கீட்டு' },
      { label: 'ஆ', text: 'ஒப்பீட்டு' },
      { label: 'இ', text: 'மிகுப்பு' },
      { label: 'ஈ', text: 'தருக்க' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l4-1m-9',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'எந்த செயற்குறி "ஒத்தது" என்று அழைக்கப்படுகிறது?',
    options: [
      { label: 'அ', text: '=' },
      { label: 'ஆ', text: '==' },
      { label: 'இ', text: '===' },
      { label: 'ஈ', text: '<>' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l4-1m-10',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: '_______ தரவினம் தசம எண்களைக் கொண்டுள்ளது.',
    options: [
      { label: 'அ', text: 'INTEGER' },
      { label: 'ஆ', text: 'FLOAT' },
      { label: 'இ', text: 'BOOLEAN' },
      { label: 'ஈ', text: 'NULL' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l4-2m-1',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHP என்றால் என்ன?',
    answerPoints: [
      'PHP என்பதன் விரிவாக்கம் Hypertext Preprocessor என்பதாகும். இது சேவையகம் சார்ந்த ஸ்கிரிப்டிங் மொழியாகும்.',
      'PHP என்பது மாறும் மற்றும் ஊடாடும் வலைப்பக்கங்களை உருவாக்குவதற்கான ஒரு சக்தி வாய்ந்த மொழியாகும். இது இயங்கும் வலைதளங்களை உருவாக்குவதற்கும், தரவுத்தளங்களை கையாளுவதற்கும் பயன்படுகிறது.',
    ],
  },
  {
    id: 'ca12-l4-2m-2',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'மாறும் வலைப்பக்கம் என்றால் என்ன?',
    answerText:
      'மாறும் வலைப்பக்கம் என்பது ஒவ்வொரு முறை பார்க்கும் போதும் அதன் உள்ளடக்கம் மாறிக்கொண்டே இருக்கும் வலைப்பக்கமாகும்.',
  },
  {
    id: 'ca12-l4-2m-3',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHPஇல் உள்ள குறிப்புரைகளின் வகைகள் யாவை? எடுத்துக்காட்டு தருக.',
    answerSections: [
      {
        text: 'PHPஇல் ஒற்றை வரி குறிப்புரை மற்றும் பல வரி குறிப்புரை என இரண்டு வகையான குறிப்புரைகள் உள்ளன.',
      },
      {
        heading: '1. ஒற்றை வரிக் குறிப்புரை (# அல்லது //)',
        code: `# This is a comment
// This is also a comment`,
      },
      {
        heading: '2. பல வரிக் குறிப்புரை (/* ... */)',
        code: `/* This is an example of
a multi-line comment. */`,
      },
    ],
  },
  {
    id: 'ca12-l4-2m-4',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'PHPஇல் உள்ள ஏதேனும் நான்கு செயற்குறிகளைப் பட்டியலிடுக.',
    answerPoints: [
      'i. கணக்கீட்டு செயற்குறிகள்',
      'ii. மதிப்பிருத்து செயற்குறிகள்',
      'iii. ஒப்பீட்டு செயற்குறிகள்',
      'iv. தருக்க செயற்குறிகள்',
    ],
  },
  {
    id: 'ca12-l4-2m-5',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: '‘Echo’ கூற்றின் பயன் என்ன? எடுத்துக்காட்டு தருக.',
    answerSections: [
      {
        text: 'PHPஇல் சரம் அல்லது மற்ற தரவுகளை திரையில் காட்ட echo கூற்று பயன்படுத்தப்படுகிறது. இது பயனருக்குத் தகவலைக் காண்பிப்பதற்கான எளிய வழியாகும்.',
      },
      {
        heading: 'எடுத்துக்காட்டு',
        code: `(i) echo 'Hello, world!';
(ii) $rollno = 123001;
echo "My name is $rollno";`,
      },
    ],
  },
  {
    id: 'ca12-l4-3m-1',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHPஇல் உள்ள அம்சங்கள் யாவை?',
    answerSections: [
      {
        heading: '1. சேவையகம் சார்ந்த ஸ்கிரிப்டிங் மொழி',
        text: 'PHP ஸ்கிரிப்ட் ஆனது சேவையகத்தில் இயக்கப்பட்டு, வெளியீடு கிளையன்டுக்கு அனுப்பப்படுகிறது. தரவுத்தளங்களுடன் தொடர்பு கொள்ளும் மாறும் வலைப்பக்கங்களை உருவாக்கப் பயன்படுகிறது.',
      },
      {
        heading: '2. திறந்த மூல மென்பொருள்',
        text: 'இதன் மூலக் குறிமுறையை யார் வேண்டுமானாலும் பார்க்கவும், மாற்றியமைக்கவும் முடியும்.',
      },
      {
        heading: '3. இயக்க அமைப்பு சாராதது',
        text: 'விண்டோஸ், லினக்ஸ் மற்றும் macOS போன்ற பல்வேறு இயக்க அமைப்புகளில் இது செயல்படுகிறது.',
      },
      {
        heading: '4. தரவுத்தளத்துடன் இணைந்து செயல்படுதல்',
        text: 'இது தரவுத்தளத்தால் இயக்கப்படும் வலைதளங்களை உருவாக்குவதை எளிதாக்குகிறது.',
      },
    ],
  },
  {
    id: 'ca12-l4-3m-2',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP ஒட்டின் வகைகளை விளக்குக.',
    answerSections: [
      {
        heading: '1. PHPஇன் தானமைவு ஒட்டுகள்',
        text: 'இதில் PHP குறிமுறையானது <?php மற்றும் ?> என்ற ஒட்டுகளுக்கிடையே கொடுக்கப்பட வேண்டும்.',
        code: `<?php
// PHP code
?>`,
      },
      {
        heading: '2. குறுகிய திறந்த ஒட்டுகள்',
        text: 'இதில் PHP குறிமுறையானது <? மற்றும் ?> என்ற ஒட்டுகளுக்கிடையே கொடுக்கப்பட வேண்டும்.',
        code: `<?
// PHP code
?>`,
      },
      {
        heading: '3. HTML ஸ்கிரிப்டில் உட்பொதிந்த ஒட்டுகள்',
        text: 'HTML ஸ்கிரிப்டில் இது போன்று PHP குறியீட்டை உட்பொதிக்கலாம்.',
        code: `<script language="php">
// PHP code
</script>`,
      },
    ],
  },
  {
    id: 'ca12-l4-3m-3',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHPஇல் மாறிக்கு பெயரிடுவதற்கான விதிமுறைகளை எழுதுக.',
    answerPoints: [
      'ஒரு மாறியின் பெயர் டாலர் ($) குறியீட்டுடன் தொடங்க வேண்டும். எடுத்துக்காட்டு: $name',
      'மாறியின் பெயர் சரங்கள், எண்கள் மற்றும் அடிக்கோட்டின் கலவையைக் கொண்டிருக்கலாம். எடுத்துக்காட்டு: $my_report1',
      'டாலர் குறியீட்டிற்குப் பின் வரும் முதல் எழுத்தானது, எழுத்து அல்லது அடிக்கோடாக இருக்க வேண்டும் (அது எண்ணாக இருக்கக்கூடாது).',
      'PHPஇல் உள்ள மாறியின் பெயர்கள் எழுத்து வடிவுணர்வு கொண்டவையாகும். இதன் பொருள் $name மற்றும் $Name என்பது முற்றிலும் வேறுபட்ட மாறிகளாகக் கருதிக்கொள்ளும்.',
    ],
  },
  {
    id: 'ca12-l4-3m-4',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'PHPஇல் உள்ள தரவு வகைகளைப் பட்டியலிடுக.',
    answerPoints: [
      '1. Integer',
      '2. Float',
      '3. String',
      '4. Boolean',
      '5. Array',
      '6. Object',
      '7. Resource',
      '8. NULL',
    ],
  },
  {
    id: 'ca12-l4-3m-5',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 3,
    source: 'book_back',
    numberInSection: 5,
    question: 'PHPஇன் கட்டளை அமைப்பைப் பற்றி எழுதுக.',
    answerSections: [
      {
        points: [
          'PHP குறிமுறையானது <?php மற்றும் ?> என்ற ஒட்டுகளுக்கிடையே கொடுக்கப்பட வேண்டும்.',
          '<?php என்பது PHPஇன் ஆரம்ப ஒட்டாகும்; ?> என்பது PHPஇன் முடிவு ஒட்டாகும்.',
          'ஒவ்வொரு PHP கூற்றும் அரைப்புள்ளியில் (;) முடிய வேண்டும்.',
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு',
        code: `<?php
echo "Welcome";
?>`,
      },
    ],
  },
  {
    id: 'ca12-l4-5m-1',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHPஇல் உள்ள தரவினங்கள் யாவை? விளக்குக.',
    answerSections: [
      {
        text: 'PHPஇல் மாறிகளுக்குக் கொடுக்கப்படும் மதிப்புகள் அதன் தரவு வகையைத் தீர்மானிக்கின்றன. PHPஇல் 8 வகையான தரவு வகைகள் உள்ளன:',
      },
      {
        points: [
          '1. Integer: Integer என்னும் தரவு வகை முழு எண்களைக் கொண்டதாகும். இது நேர்மறை எண்ணாகவோ, எதிர்மறை எண்ணாகவோ அல்லது பூஜ்ஜியமாக (zero) இருக்கலாம். எடுத்துக்காட்டு: $age = 15;',
          '2. Float: Float என்னும் தரவு வகை தசமப் புள்ளி எண்களைக் கொண்டதாகும். எடுத்துக்காட்டு: $price = 65.5;',
          '3. String: String என்னும் தரவு வகையானது குறியுருக்களின் தொகுதியைக் கொண்டதாகும். இவை ஒற்றை (\' \') அல்லது இரட்டை மேற்கோள் குறிகளுக்குள் (" ") கொடுக்கப்பட்டிருக்கும். எடுத்துக்காட்டு: $name = "Vijay Akash";',
          '4. Boolean: Boolean தரவு வகையானது True அல்லது False என்ற இரண்டு மதிப்புகளுள் ஒன்றைக் கொண்டிருக்கும். எடுத்துக்காட்டு: $is_admin = true;',
          '5. Array: Array என்பது ஒற்றை மாறியில் பல மதிப்புகளைக் கொண்ட தரவு வகையாகும். எடுத்துக்காட்டு: $prices = array(10, 20, 30);',
          '6. Object: Object என்னும் தரவு வகையானது இனக்குழுவின் சான்றுருவைக் குறிக்கிறது. எடுத்துக்காட்டு: $user = new User();',
          '7. Resource: Resource என்பது ஒரு கோப்பு அல்லது தரவுத்தளம் போன்ற வெளிப்புற வளத்திற்கான இணைப்பைக் குறிக்கும் ஒரு சிறப்புத் தரவு வகை ஆகும். எடுத்துக்காட்டு: $fp = fopen("file.txt", "r");',
          '8. NULL: NULL என்பது ஒரு சிறப்புத் தரவு வகை ஆகும். இது NULL என்ற மதிப்பைப் பெற்றுள்ள ஒரு மதிப்பிலி ஆகும். NULL என்ற சிறப்புச் சொல்லிற்கு எழுத்து வடிவுணர்வு கிடையாது. எடுத்துக்காட்டு: $x = null;',
        ],
      },
    ],
  },
  {
    id: 'ca12-l4-5m-2',
    lessonId: 4,
    partLabel: '4. மீவுரை முன்செயலி (PHP) – ஓர் அறிமுகம்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHPஇல் உள்ள செயற்குறிகளை எடுத்துக்காட்டுடன் விளக்குக.',
    answerSections: [
      {
        heading: '1. கணக்கீட்டு செயற்குறிகள்',
        text: 'கணக்கீட்டு செயற்குறிகள் கூட்டல், கழித்தல், பெருக்கல் மற்றும் வகுத்தல் போன்ற கணித செயல்பாடுகளைச் செய்யப் பயன்படுகின்றன.',
        table: {
          headers: ['செயற்குறி', 'செயற்குறியின் பெயர்', 'எடுத்துக்காட்டு', 'வெளியீடு'],
          rows: [
            ['+', 'கூட்டல்', '5 + 2', '7'],
            ['-', 'கழித்தல்', '5 - 2', '3'],
            ['*', 'பெருக்கல்', '5 * 2', '10'],
            ['/', 'வகுத்தல்', '5 / 2', '2.5'],
            ['%', 'வகுமீதி', '5 % 2', '1'],
          ],
        },
      },
      {
        heading: '2. மதிப்பிருத்து செயற்குறி',
        text: 'ஒரு மாறிக்கு மதிப்பிருத்த மதிப்பிருத்து செயற்குறி (=) பயன்படுகிறது. வலது பக்கத்தில் உள்ள மதிப்பானது, இடது பக்கம் உள்ள மாறியில் இருத்தப்படுகிறது ($a = 5; $b = 2; எனில்).',
        table: {
          headers: ['செயற்குறி', 'செயற்குறியின் பெயர்', 'எடுத்துக்காட்டு', 'வெளியீடு'],
          rows: [
            ['=', 'மதிப்பிருத்து செயற்குறி', '$a = 5;', '5'],
            ['+=', 'கூட்டி மதிப்பிருத்துதல்', '$a += $b;', '7'],
            ['-=', 'கழித்து மதிப்பிருத்துதல்', '$a -= $b;', '3'],
            ['*=', 'பெருக்கி மதிப்பிருத்துதல்', '$a *= $b;', '10'],
            ['/=', 'வகுத்து மதிப்பிருத்துதல்', '$a /= $b;', '2.5'],
            ['%=', 'வகுமீதியை மதிப்பிருத்துதல்', '$a %= $b;', '1'],
          ],
        },
      },
      {
        heading: '3. ஒப்பீட்டு செயற்குறிகள்',
        text: 'ஒப்பீட்டு செயற்குறிகள் இரண்டு மதிப்புகளை ஒப்பிட்டு, True அல்லது False என்ற விடையைக் கொடுக்கிறது.',
        table: {
          headers: ['செயற்குறி', 'செயற்குறியின் பெயர்', 'எடுத்துக்காட்டு', 'வெளியீடு'],
          rows: [
            ['>', 'விடப் பெரியது', '5 > 2', 'True'],
            ['<', 'விடச் சிறியது', '5 < 2', 'False'],
            ['>=', 'விடப் பெரியது அல்லது சமமானது', '5 >= 2', 'True'],
            ['<=', 'விடப் சிறியது அல்லது சமமானது', '5 <= 2', 'False'],
            ['==', 'சமமானது', '5 == 2', 'False'],
            ['===', 'ஒத்தது (மதிப்பும் தரவு வகையும் சமம்)', '5 === 5 / 5 === 5.0', 'True / False'],
            ['!=', 'சமமில்லை', '5 != 2', 'True'],
            ['!==', 'ஒத்தது இல்லை', '5 !== 5', 'False'],
          ],
        },
      },
      {
        heading: '4. தருக்க செயற்குறிகள்',
        text: 'தருக்க செயற்குறிகள் மாறிகள் மற்றும் மதிப்புகளில் தருக்க செயல்பாடுகளைச் செய்யப் பயன்படுத்தப்படுகின்றன.',
        table: {
          headers: ['செயற்குறி', 'பெயர்', 'பொருள்', 'எடுத்துக்காட்டு', 'வெளியீடு'],
          rows: [
            ['&&', 'Logical AND', 'இரண்டு செயலேற்பிகளும் True எனில் True', '(5>3) && (5>7)', 'False'],
            ['||', 'Logical OR', 'ஏதாவது ஒரு செயலேற்பி True என்றாலும் True', '(5>3) || (5>7)', 'True'],
            ['xor', 'XOR', 'இரண்டு செயலேற்பிகளில் ஒன்று மட்டும் True எனில் True', '(5>3) xor (5>7)', 'True'],
            ['!', 'Logical NOT', 'செயலேற்பியின் மதிப்பிற்கு எதிர்மறையான மதிப்பு', '!(5>3)', 'False'],
          ],
        },
      },
      {
        heading: '5. மிகுப்பு / குறைப்பு செயற்குறிகள்',
        text: 'ஒரு மாறியின் மதிப்பை ஒன்று மிகுக்க (++) அல்லது குறைக்க (--) முன்னொட்டு மற்றும் பின்னொட்டாகப் பயன்படுகிறது.',
        table: {
          headers: ['செயற்குறி', 'பெயர்', 'எடுத்துக்காட்டு', 'பொருள்'],
          rows: [
            ['++$a', 'முன் - மிகுப்பு', '$x = ++$a', 'முதலில் $a ஒன்று மிகுக்கப்பட்டு பின்னர் $x-இல் இருத்தப்படும்.'],
            ['$a++', 'பின் - மிகுப்பு', '$x = $a++', 'முதலில் $a மதிப்பு $x-இல் இருத்தப்பட்டு, பின்னர் $a ஒன்று மிகுக்கப்படும்.'],
            ['--$a', 'முன் - குறைப்பு', '$x = --$a', 'முதலில் $a ஒன்று குறைக்கப்பட்டு பின்னர் $x-இல் இருத்தப்படும்.'],
            ['$a--', 'பின்னொட்டு குறைப்பு', '$x = $a--', 'முதலில் $a மதிப்பு $x-இல் இருத்தப்பட்டு, பின்னர் $a ஒன்று குறைக்கப்படும்.'],
          ],
        },
      },
      {
        heading: '6. சர செயற்குறிகள் (String Operators)',
        text: 'சர செயற்குறிகளானது இணைப்பு செயற்குறி (.) மற்றும் மதிப்பிருத்து இணைப்பு செயற்குறி (.=) என இரண்டு செயற்குறிகளைப் பெற்றுள்ளது.',
        table: {
          headers: ['செயற்குறி', 'பெயர்', 'பொருள்', 'எடுத்துக்காட்டு', 'வெளியீடு'],
          rows: [
            ['. (Dot)', 'இணைப்பு செயற்குறி', 'இரண்டு சரங்களை ஒன்றாக இணைக்கிறது.', "$a='Hello'; $b='World'; $c=$a.$b;", 'HelloWorld'],
            ['.= (Dot equal to)', 'மதிப்பிருத்து இணைப்பு செயற்குறி', 'சரத்தை மற்றொரு சரத்தின் இறுதியில் இணைக்கிறது.', "$a='Hello'; $b='World'; $a.=$b;", 'HelloWorld'],
          ],
        },
      },
    ],
  },

  // =========================================================================
  // பாடம் 5: PHPஇல் செயற்கூறுகள் மற்றும் அணிகள் (1M: 11, 2M: 5, 3M: 4, 5M: 2 = 22 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l5-1m-1',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: '________ என்பது ஒரு குறிப்பிட்ட பணியைச் செய்வதற்கான குறிமுறைத் தொகுதியாகும்.',
    options: [
      { label: 'அ', text: 'அளபுருக்கள்' },
      { label: 'ஆ', text: 'செயற்கூறு' },
      { label: 'இ', text: 'இனக்குழு' },
      { label: 'ஈ', text: 'அடையாளம்' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l5-1m-2',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'முன் வரையறுக்கப்பட்ட செயற்கூறுகள் ________ எனவும் அழைக்கப்படுகின்றன.',
    options: [
      { label: 'அ', text: 'பயனர் வரையறுக்கும் செயற்கூறுகள்' },
      { label: 'ஆ', text: 'தற்சுழற்சி செயற்கூறுகள்' },
      { label: 'இ', text: 'உள்ளிணைந்த செயற்கூறுகள்' },
      { label: 'ஈ', text: 'லாம்டா செயற்கூறுகள்' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l5-1m-3',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'PHP-இல் ஒரு செயற்கூறை வரையறை செய்வதற்கான சரியான கட்டளை அமைப்பு எது?',
    options: [
      { label: 'அ', text: 'function functionname(){//code to be executed}' },
      { label: 'ஆ', text: 'function() {}' },
      { label: 'இ', text: 'def myFunction();' },
      { label: 'ஈ', text: 'None of the above' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-1m-4',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'PHP-இல் பயனர் வரையறுக்கும் செயற்கூறு ________ என்ற சிறப்புச் சொல்லுடன் தொடங்க வேண்டும்.',
    options: [
      { label: 'அ', text: 'function' },
      { label: 'ஆ', text: 'def' },
      { label: 'இ', text: 'defined' },
      { label: 'ஈ', text: 'funct' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-1m-5',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: 'PHP-இல் ஒரு செயற்கூறை அழைப்பதற்கான சரியான கூற்று எது?',
    options: [
      { label: 'அ', text: 'functionname();' },
      { label: 'ஆ', text: 'call functionName;' },
      { label: 'இ', text: 'execute functionName();' },
      { label: 'ஈ', text: 'run functionName();' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-1m-6',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'PHP-இல் அணி என்றால் என்ன?',
    options: [
      { label: 'அ', text: 'அணி என்பது ஒரு தரவினமாகும்' },
      { label: 'ஆ', text: 'இது ஒற்றை மாறியில் ஒன்றுக்கு மேற்பட்ட மதிப்புகளைத் தேக்கி வைக்கிறது' },
      { label: 'இ', text: 'அணியின் உறுப்புகள் வேறுபட்ட தரவினங்களைக் கொண்டதாக இருக்கலாம்' },
      { label: 'ஈ', text: 'மேற்கண்ட அனைத்தும்' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l5-1m-7',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'PHP-இல் எத்தனை வகையான அணிகள் உள்ளன?',
    options: [
      { label: 'அ', text: '2' },
      { label: 'ஆ', text: '3' },
      { label: 'இ', text: '4' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l5-1m-8',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'PHP-இல் சுட்டெண் கொண்ட அணியின் முதல் உறுப்பு ________ தொடங்கும்.',
    options: [
      { label: 'அ', text: '0' },
      { label: 'ஆ', text: '1' },
      { label: 'இ', text: '2' },
      { label: 'ஈ', text: '3' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-1m-9',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'PHP-இல் ஐந்து உறுப்புகளைக் கொண்ட சுட்டெண் கொண்ட அணியில் மூன்றாவது உறுப்பின் சுட்டெண் எது?',
    options: [
      { label: 'அ', text: '2' },
      { label: 'ஆ', text: '3' },
      { label: 'இ', text: '4' },
      { label: 'ஈ', text: '5' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-1m-10',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'PHP-இல் சுட்டெண் கொண்ட அணியை எவ்வாறு உருவாக்குவாய்?',
    options: [
      { label: 'அ', text: 'காற்புள்ளியால் பிரிக்கப்பட்ட மதிப்புகளை சதுர அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
      { label: 'ஆ', text: 'array() என்னும் செயற்கூறை பயன்படுத்துவதன் மூலம்' },
      { label: 'இ', text: 'காற்புள்ளியால் பிரிக்கப்பட்ட மதிப்புகளை நெளிவு அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
      { label: 'ஈ', text: 'அ மற்றும் ஆ இரண்டும்' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l5-1m-11',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 11,
    question: 'PHP-இல் சுட்டெண் கொண்ட அணியில் உள்ள உறுப்புகளை எவ்வாறு அணுகலாம்?',
    options: [
      { label: 'அ', text: 'அணியின் சுட்டெண் மதிப்பை சதுர அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
      { label: 'ஆ', text: 'அணியின் திறவுகோலை சதுர அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
      { label: 'இ', text: 'அணியின் சுட்டெண் மதிப்பை நெளிவு அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
      { label: 'ஈ', text: 'அணியின் திறவுகோலை நெளிவு அடைப்புக் குறிகளுக்குள் கொடுப்பதன் மூலம்' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l5-2m-1',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'செயற்கூறு என்றால் என்ன?',
    answerText:
      'ஒரு குறிப்பிட்ட பணியைச் செய்யும் குறிமுறைத் தொகுதியை செயற்கூறு என்று அழைக்கிறோம். இது குறிமுறையை மறுபயனாக்கம் செய்யப் பயன்படுகிறது.',
  },
  {
    id: 'ca12-l5-2m-2',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP-இல் உள்ள செயற்கூறுகளின் வகைகள் யாவை?',
    answerPoints: ['1. உள்ளிணைந்த செயற்கூறுகள்', '2. பயனர் வரையறுக்கும் செயற்கூறுகள்'],
  },
  {
    id: 'ca12-l5-2m-3',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'உள்ளிணைந்த செயற்கூறுகள் பற்றி சிறுகுறிப்பு வரைக.',
    answerText:
      'உள்ளிணைந்த செயற்கூறுகள் என்பது PHP மொழியில் ஏற்கனவே வரையறுக்கப்பட்டுள்ள செயற்கூறுகளாகும். இவை முன் வரையறுக்கப்பட்ட செயற்கூறுகள் என்றும் அழைக்கப்படுகின்றன.',
  },
  {
    id: 'ca12-l5-2m-4',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'PHPஇல் அணி என்றால் என்ன? அதன் வகைகள் யாவை?',
    answerSections: [
      {
        text: 'அணி என்பது ஒரு தரவினம் ஆகும். இது ஒன்றுக்கு மேற்பட்ட மதிப்புகளை ஒற்றை மாறியில் தேக்கி வைக்கப் பயன்படுகிறது. PHPஇல் அணியின் உறுப்புகள் வேறுபட்ட தரவினங்களாக இருக்கலாம்.',
      },
      {
        points: ['1. சுட்டெண் கொண்ட அணி', '2. தொடர்புருத்த அணி', '3. பல பரிமாண அணி'],
      },
    ],
  },
  {
    id: 'ca12-l5-2m-5',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'PHPஇல் சுட்டெண் கொண்ட அணியை எவ்வாறு உருவாக்குவாய்?',
    answerSections: [
      {
        text: 'PHPஇல் சுட்டெண் கொண்ட அணியை உருவாக்க, காற்புள்ளியால் பிரிக்கப்பட்ட மதிப்புகளை சதுர அடைப்புக் குறிகளுக்குள் கொடுக்க வேண்டும், அல்லது array() செயற்கூறைப் பயன்படுத்த வேண்டும்.',
      },
      {
        heading: 'கட்டளை அமைப்பு & எடுத்துக்காட்டு',
        code: `$arrayVariable = [element1, element2, element3, ... elementN];
// அல்லது
$arrayVariable = array(element1, element2, element3, ... elementN);

// எடுத்துக்காட்டு:
$fruits = ['apple', 'banana', 'orange'];
$fruits = array('apple', 'banana', 'orange');`,
      },
    ],
  },
  {
    id: 'ca12-l5-3m-1',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHPஇல் செயற்கூறுகளைப் பயன்படுத்துவதால் ஏற்படும் நன்மைகள் யாவை?',
    answerSections: [
      {
        heading: '1. குறிமுறை மறுபயனாக்கம்',
        text: 'செயற்கூறானது குறிமுறை மறுபயனாக்கத்திற்கு உதவுகிறது. இது குறிமுறை எழுதும் நேரத்தையும், பராமரிக்கும் நேரத்தையும் குறைக்கிறது.',
      },
      {
        heading: '2. சோதித்தல் மற்றும் பிழை திருத்துதல்',
        text: 'ஸ்கிரிப்டில் உள்ள ஒவ்வொரு செயற்கூறையும் தனித்தனியாக சோதிக்க முடிவதால், முழு குறிமுறையையும் எளிதாக சோதிக்கவும், பிழைதிருத்தவும் முடிகிறது.',
      },
      {
        heading: '3. தொகுதிகளாகப் பிரித்தல்',
        text: 'குறிமுறைகள் சிறிய தொகுதிகளாகப் பிரிக்கப்படுவதால் அவற்றைப் பராமரிப்பதும், மாற்றியமைப்பதும் எளிமையாக இருக்கிறது.',
      },
    ],
  },
  {
    id: 'ca12-l5-3m-2',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHPஇல் ஒரு செயற்கூறை வரையறுப்பதற்கான கட்டளை அமைப்பை எழுதுக.',
    answerCode: `function functionName([parameter list])
{
    // code to be executed
}

// (அல்லது)
function செயற்கூறுபெயர்([அளபுருக்கள்])
{
    // செயல்படுத்தப்பட வேண்டிய குறிமுறை
}`,
  },
  {
    id: 'ca12-l5-3m-3',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 3,
    question: 'PHPஇல் உள்ள ஒரு செயற்கூறை எவ்வாறு அழைப்பாய்?',
    answerSections: [
      {
        text: 'செயற்கூறை அழைத்தல் என்பது செயற்கூறை இயக்குவதற்கான மற்றொரு பெயராகும். செயற்கூறின் பெயரை செயலுருபுகளின் பட்டியலுடன் குறிப்பிட்டு அழைக்கப்படுகிறது.',
        points: [
          'செயற்கூறுக்கு அனுப்பப்படும் செயலுருபுகள் பிறை அடைப்புக் குறிகளுக்குள் கொடுக்கப்பட வேண்டும். ஒன்றுக்கு மேற்பட்ட செயலுருபுகள் இருந்தால் அவைகள் காற்புள்ளியால் பிரிக்கப்பட்டிருக்க வேண்டும்.',
        ],
      },
      {
        heading: 'கட்டளை அமைப்பு & எடுத்துக்காட்டு',
        code: `functionName();   // (அல்லது)   functionName(argument list);

// எடுத்துக்காட்டு:
display();
power(a, b);`,
      },
    ],
  },
  {
    id: 'ca12-l5-3m-4',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 4,
    question: 'தொடர்புருத்த அணி பற்றி சிறு குறிப்பு வரைக.',
    answerSections: [
      {
        points: [
          'தொடர்புருத்த அணி என்பது திறவுகோலும், மதிப்பும் இணைந்த ஒரு தரவு கட்டமைப்பாகும். திறவுகோல்கள் என்பது மதிப்புகளைக் குறிப்பதற்குப் பயன்படுகிறது. மதிப்புகளானது எந்தவொரு தரவினமாகவும் இருக்கலாம்.',
          'தொடர்புருத்த அணியில் உள்ள திறவுகோல்கள் "லேபிள்கள் (labels)" என்று அழைக்கப்படுகின்றன. ஏனெனில் அவை தொடர்புடைய மதிப்புகளை லேபிளிடுகின்றன அல்லது அடையாளப்படுத்துகின்றன.',
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு',
        code: `$student = ["Name" => "Ram", "Age" => 25, "Place" => "Trichy"];`,
      },
    ],
  },
  {
    id: 'ca12-l5-5m-1',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'பயனர் வரையறுக்கும் செயற்கூறை எடுத்துக்காட்டுகளுடன் விவரி.',
    answerSections: [
      {
        text: "பயனர் வரையறுக்கும் செயற்கூறுகளானது 'function' என்னும் சிறப்புச் சொல்லுடன் தொடங்க வேண்டும். அதனைத் தொடர்ந்து செயற்கூறின் பெயர் மற்றும் பிறை அடைப்புக் குறிகள் இடம் பெற வேண்டும்.",
      },
      {
        heading: 'செயற்கூறு அறிவிப்பு கட்டளை அமைப்பு',
        code: `function functionName([parameter list])
{
    // செயல்படுத்த வேண்டிய குறிமுறைத் தொகுதி
}`,
        points: [
          "இதில் 'function' என்னும் சிறப்புச் சொல் செயற்கூறு வரையறையைக் குறிக்கிறது.",
          'functionName என்பது செயற்கூறின் பெயர்.',
          'parameter list என்பது காற்புள்ளியால் பிரிக்கப்பட்ட மாறிகளின் பெயரைக் கொண்டிருக்கும்.',
          'நெளிவு அடைப்புக் குறிகளுக்குள் செயற்கூறு செயல்படுத்த வேண்டிய குறிமுறைத் தொகுதியைக் கொடுக்க வேண்டும்.',
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு & வெளியீடு',
        code: `<?php
function printGreeting()   // செயற்கூறு வரையறை
{
    echo "Hello, world!";
}
printGreeting();           // செயற்கூறு அழைத்தல்
?>

// வெளியீடு: Hello, world!`,
      },
    ],
  },
  {
    id: 'ca12-l5-5m-2',
    lessonId: 5,
    partLabel: '5. PHPஇல் செயற்கூறுகள் மற்றும் அணிகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'சுட்டெண் கொண்ட அணி மற்றும் தொடர்புருத்த அணி பற்றி விரிவாக விளக்குக.',
    answerSections: [
      {
        heading: '1. சுட்டெண் கொண்ட அணி',
        points: [
          'சுட்டெண் கொண்ட அணி என்பது அணியின் உறுப்புகளை அணுக எண் வகை சுட்டெண்ணைப் பயன்படுத்துகிறது. அணியின் சுட்டெண் மதிப்பானது 0-வில் தொடங்கும்.',
          'PHPஇல் சுட்டெண் கொண்ட அணியை உருவாக்க, காற்புள்ளியால் பிரிக்கப்பட்ட மதிப்புகளை சதுர அடைப்புக் குறிகளுக்குள் கொடுக்க வேண்டும் (அல்லது) array() செயற்கூறைப் பயன்படுத்த வேண்டும்.',
        ],
        code: `$arrayVariable = [element1, element2, element3, ... elementN];
// (அல்லது)
$arrayVariable = array(element1, element2, element3, ... elementN);

// எடுத்துக்காட்டு:
$fruits = ['apple', 'banana', 'orange'];
$fruits = array('apple', 'banana', 'orange');`,
      },
      {
        heading: '2. தொடர்புருத்த அணி',
        points: [
          'தொடர்புருத்த அணி என்பது திறவுகோலும், மதிப்பும் இணைந்த ஒரு தரவு கட்டமைப்பாகும். திறவுகோல்கள் என்பது மதிப்புகளைக் குறிப்பதற்குப் பயன்படுகிறது. மதிப்புகளானது எந்தவொரு தரவினமாகவும் இருக்கலாம்.',
          'தொடர்புருத்த அணியில் உள்ள திறவுகோல்கள் "லேபிள்கள் (labels)" என்று அழைக்கப்படுகின்றன. ஏனெனில் அவை தொடர்புடைய மதிப்புகளை லேபிளிடுகின்றன அல்லது அடையாளப்படுத்துகின்றன.',
          'PHPஇல் தொடர்புருத்த அணியை உருவாக்க, காற்புள்ளியால் பிரிக்கப்பட்ட திறவுகோலும் மதிப்பும் இணைந்த உறுப்புகளை சதுர அடைப்புக் குறிகளுக்குள் கொடுக்க வேண்டும் (அல்லது) array() செயற்கூறைப் பயன்படுத்த வேண்டும்.',
        ],
        code: `$arrayVariable = ["key1" => "value1", "key2" => "value2", ..., "keyN" => "valueN"];
// (அல்லது)
$arrayVariable = array("key1" => "value1", "key2" => "value2", ..., "keyN" => "valueN");

// எடுத்துக்காட்டு:
$student = ["Name" => "Ram", "Age" => 25, "Place" => "Trichy"];
$student = array("Name" => "Ram", "Age" => 25, "Place" => "Trichy");`,
      },
    ],
  },

  // =========================================================================
  // பாடம் 6: PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள் (1M: 10, 2M: 5, 3M: 2, 5M: 2 = 19 வினாக்கள்)
  // =========================================================================
  {
    id: 'ca12-l6-1m-1',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 1,
    question: 'கீழ்க்கண்டவற்றில் எது PHP-இல் உள்ள நிபந்தனை கூற்று அல்ல?',
    options: [
      { label: 'அ', text: 'if' },
      { label: 'ஆ', text: 'if...else' },
      { label: 'இ', text: 'if...elseif...else' },
      { label: 'ஈ', text: 'while' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l6-1m-2',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 2,
    question: 'if...else கூற்று கீழ்க்கண்டவற்றில் எந்த வகையான கூற்று?',
    options: [
      { label: 'அ', text: 'நிபந்தனைக் கூற்று' },
      { label: 'ஆ', text: 'மடக்கு' },
      { label: 'இ', text: 'உள்ளீட்டுக் கூற்று' },
      { label: 'ஈ', text: 'வெளியீட்டுக் கூற்று' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l6-1m-3',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 3,
    question: 'PHP-இல் உள்ள எளிமையான நிபந்தனை கூற்று எது?',
    options: [
      { label: 'அ', text: 'if-else கூற்று' },
      { label: 'ஆ', text: 'if கூற்று' },
      { label: 'இ', text: 'switch கூற்று' },
      { label: 'ஈ', text: 'if-elseif-else கூற்று' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l6-1m-4',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 4,
    question: 'PHP-இல் உள்ள if கூற்று எவ்வாறு வேலை செய்கிறது?',
    options: [
      { label: 'அ', text: 'கொடுக்கப்பட்ட நிபந்தனை TRUE ஆக இருந்தால் குறிமுறைத் தொகுதி இயக்கப்படும்.' },
      { label: 'ஆ', text: 'கொடுக்கப்பட்ட நிபந்தனை FALSE ஆக இருந்தால் குறிமுறைத் தொகுதி இயக்கப்படும்.' },
      { label: 'இ', text: 'பல நிபந்தனைகள் TRUE ஆக இருந்தால் குறிமுறைத் தொகுதி இயக்கப்படும்.' },
      { label: 'ஈ', text: 'பல நிபந்தனைகள் FALSE ஆக இருந்தால் குறிமுறைத் தொகுதி இயக்கப்படும்.' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l6-1m-5',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 5,
    question: '"if" கூற்றில் உள்ள நிபந்தனை false ஆகும் போது என்ன நடக்கிறது?',
    options: [
      { label: 'அ', text: 'நெளிவு அடைப்புக் குறிகளுக்குள் உள்ள குறிமுறை இயக்கப்படுகிறது.' },
      { label: 'ஆ', text: 'நெளிவு அடைப்புக் குறிகளுக்குள் உள்ள குறிமுறை தவிர்க்கப்படுகிறது.' },
      { label: 'இ', text: 'நிரல் முடிவுக்கு வருகிறது.' },
      { label: 'ஈ', text: 'மேற்கண்ட எதுவும் இல்லை' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l6-1m-6',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 6,
    question: 'PHP-இல் உள்ள if-else கூற்றின் கட்டளை அமைப்பு என்ன?',
    options: [
      { label: 'அ', text: 'if(condition){//True-block;}' },
      { label: 'ஆ', text: 'if(condition){//True-block;}else{//False-block;}' },
      { label: 'இ', text: 'if-else(condition){//True-block;}else{//False-block;}' },
      { label: 'ஈ', text: 'if-elseif(condition){//True-block;}else{//False-block;}' },
    ],
    correctIndex: 1,
  },
  {
    id: 'ca12-l6-1m-7',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 7,
    question: 'if...elseif...else கூற்றில் பல்வேறுபட்ட நிபந்தனைகளைக் கொடுக்க கீழ்க்கண்டவற்றில் எது பயன்படுகிறது?',
    options: [
      { label: 'அ', text: 'AND' },
      { label: 'ஆ', text: 'OR' },
      { label: 'இ', text: 'case' },
      { label: 'ஈ', text: 'elseif' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l6-1m-8',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 8,
    question: 'switch கூற்றில் பல்வேறுபட்ட நிபந்தனைகளைக் கொடுக்க கீழ்க்கண்டவற்றில் எது பயன்படுகிறது?',
    options: [
      { label: 'அ', text: 'AND' },
      { label: 'ஆ', text: 'OR' },
      { label: 'இ', text: 'case' },
      { label: 'ஈ', text: 'if' },
    ],
    correctIndex: 2,
  },
  {
    id: 'ca12-l6-1m-9',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 9,
    question: 'switch கூற்றில் உள்ள கோவையின் மதிப்பானது, எந்தவொரு case-இன் மதிப்புடனும் பொருந்தவில்லை என்றால் என்ன நிகழ்கிறது?',
    options: [
      { label: 'அ', text: 'default case தொகுதி இயக்கப்படுகிறது' },
      { label: 'ஆ', text: 'நிரல் முடிவுக்கு வருகிறது' },
      { label: 'இ', text: 'அடுத்துள்ள case தொகுதி இயக்கப்படுகிறது' },
      { label: 'ஈ', text: 'முதல் case தொகுதி இயக்கப்படுகிறது' },
    ],
    correctIndex: 0,
  },
  {
    id: 'ca12-l6-1m-10',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 1,
    source: 'book_back',
    oneMarkType: 'mcq',
    numberInSection: 10,
    question: 'கீழ்க்கண்டவற்றுள் எது switch கூற்றில் இருந்து வெளியேறப் பயன்படுகிறது?',
    options: [
      { label: 'அ', text: 'return' },
      { label: 'ஆ', text: 'continue' },
      { label: 'இ', text: 'goto' },
      { label: 'ஈ', text: 'break' },
    ],
    correctIndex: 3,
  },
  {
    id: 'ca12-l6-2m-1',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள் யாவை?',
    answerPoints: [
      '1. ‘if’ கூற்று',
      '2. ‘if ... else’ கூற்று',
      '3. ‘if ... elseif ... else’ கூற்று',
      '4. ‘switch’ கூற்று',
    ],
  },
  {
    id: 'ca12-l6-2m-2',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP-இல் உள்ள if கூற்றின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `if (condition)
{
    // code to be executed if condition is true;
}

// (அல்லது)
if (நிபந்தனை)
{
    // நிபந்தனை சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}`,
  },
  {
    id: 'ca12-l6-2m-3',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 3,
    question: 'if ... else கூற்றின் நோக்கம் என்ன?',
    answerText:
      'if ... else கூற்று என்பது PHPஇல் உள்ள ஒரு நிபந்தனை கூற்றாகும். இது ஒரு நிபந்தனை உண்மையாக இருந்தால் ஒரு தொகுதி குறிமுறையையும், நிபந்தனை பொய்யாக இருந்தால் மற்றொரு தொகுதி குறிமுறையையும் இயக்குகிறது.',
  },
  {
    id: 'ca12-l6-2m-4',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 4,
    question: 'PHP-இல் உள்ள if ... else கூற்றின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `if (condition)
{
    // True-block;
}
else
{
    // False-block;
}

// (அல்லது)
if (நிபந்தனை)
{
    // சரி - தொகுதி;
}
else
{
    // தவறு - தொகுதி;
}`,
  },
  {
    id: 'ca12-l6-2m-5',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 2,
    source: 'book_back',
    numberInSection: 5,
    question: 'switch கூற்றில் உள்ள break கூற்றின் வேலை என்ன?',
    answerText:
      'switch கூற்றில் உள்ள break கூற்றானது case-ஐ முடித்து வைத்து கட்டுப்பாட்டை switch கூற்றிலிருந்து வெளியேறச் செய்கிறது.',
  },
  {
    id: 'ca12-l6-3m-1',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 1,
    question: 'PHP-இல் உள்ள if ... elseif ... else கூற்றின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `if (நிபந்தனை1)
{
    // நிபந்தனை1 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
elseif (நிபந்தனை2)
{
    // நிபந்தனை1 தவறு மற்றும் நிபந்தனை2 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
elseif (நிபந்தனை3)
{
    // நிபந்தனை1ம் நிபந்தனை2ம் தவறு மற்றும் நிபந்தனை3 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
else
{
    // அனைத்து நிபந்தனைகளும் தவறு எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}`,
  },
  {
    id: 'ca12-l6-3m-2',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 3,
    source: 'book_back',
    numberInSection: 2,
    question: 'PHP-இல் உள்ள switch கூற்றின் கட்டளை அமைப்பை எழுதுக.',
    answerCode: `switch (கோவை)
{
    case மதிப்பு1:
        // மதிப்பு1ம் கோவையும் சமம் எனில் செயல்படுத்த வேண்டிய குறிமுறை;
        break;
    case மதிப்பு2:
        // மதிப்பு2ம் கோவையும் சமம் எனில் செயல்படுத்த வேண்டிய குறிமுறை;
        break;
    ...
    default:
        // எந்த மதிப்பும் கோவையோடு பொருந்தவில்லை எனில் செயல்படுத்த வேண்டிய குறிமுறை;
}`,
  },
  {
    id: 'ca12-l6-5m-1',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 1,
    question: 'if ... elseif ... else கூற்றை எடுத்துக்காட்டுடன் விவரி.',
    answerSections: [
      {
        text: "if ... elseif ... else கூற்று என்பது PHPஇல் ஒரு நிபந்தனை கூற்றாகும். இது பல நிபந்தனைகளைச் சரிபார்த்து, எந்த நிபந்தனை உண்மை என்பதை அடிப்படையாகக் கொண்டு வெவ்வேறு குறிமுறையை இயக்க அனுமதிக்கிறது. இவ்வகையான கூற்றானது 'if' என்ற சிறப்புச் சொல்லுடன் தொடங்கும். அதனைத் தொடர்ந்து ஒன்று அல்லது அதற்கு மேற்பட்ட 'elseif' இடம் பெறலாம். இறுதியாக 'else' பகுதியுடன் முடிவடையும்.",
      },
      {
        heading: 'கட்டளை அமைப்பு',
        code: `if (நிபந்தனை1)
{
    // நிபந்தனை1 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
elseif (நிபந்தனை2)
{
    // நிபந்தனை1 தவறு மற்றும் நிபந்தனை2 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
elseif (நிபந்தனை3)
{
    // நிபந்தனை1ம் நிபந்தனை2ம் தவறு மற்றும் நிபந்தனை3 சரி எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}
else
{
    // அனைத்து நிபந்தனைகளும் தவறு எனில் செயல்படுத்தப்பட வேண்டிய குறிமுறை;
}`,
      },
      {
        heading: 'எடுத்துக்காட்டு & வெளியீடு',
        code: `<?php
$x = 12;
if ($x > 20)
{
    echo "x is greater than 20";
}
elseif ($x > 15)
{
    echo "x is greater than 15 but not greater than 20";
}
elseif ($x > 10)
{
    echo "x is greater than 10 but not greater than 15";
}
else
{
    echo "x is not greater than 10";
}
?>

// வெளியீடு: x is greater than 10 but not greater than 15`,
        points: [
          'எந்த நிபந்தனை உண்மை என்பதைப் பொறுத்து, குறிமுறையின் தொகுதிகளில் ஒன்று மட்டுமே செயல்படுத்தப்படும்.',
          "நிபந்தனைகள் எதுவும் உண்மையாக இல்லாவிட்டால், 'else தொகுதிக்குள்' இருக்கும் குறிமுறை செயல்படுத்தப்படும்.",
        ],
      },
    ],
  },
  {
    id: 'ca12-l6-5m-2',
    lessonId: 6,
    partLabel: '6. PHPஇல் உள்ள நிபந்தனைக் கூற்றுகள்',
    marks: 5,
    source: 'book_back',
    numberInSection: 2,
    question: 'switch கூற்றை எடுத்துக்காட்டுடன் விவரி.',
    answerSections: [
      {
        text: 'இது ஒரு கிளைபிரிப்புக் கூற்றாகும். ஒரு நிபந்தனையின் அடிப்படையில், தரப்பட்டுள்ள பல்வேறு தேர்வுகளில் ஒன்றுக்குக் கட்டுப்பாட்டை எடுத்துச் செல்லும்.',
      },
      {
        heading: 'கட்டளை அமைப்பு',
        code: `switch (கோவை)
{
    case மதிப்பு1:
        // மதிப்பு1ம் கோவையும் சமம் எனில் செயல்படுத்த வேண்டிய குறிமுறை;
        break;
    case மதிப்பு2:
        // மதிப்பு2ம் கோவையும் சமம் எனில் செயல்படுத்த வேண்டிய குறிமுறை;
        break;
    ...
    default:
        // எந்த மதிப்பும் கோவையோடு பொருந்தவில்லை எனில் செயல்படுத்த வேண்டிய குறிமுறை;
}`,
        points: [
          'ஒவ்வொரு case-இன் முடிவிலும் break கூற்று இடம் பெற வேண்டும்.',
          'break கூற்று பயன்படுத்தாவிட்டால், break கூற்று வரும் வரை அடுத்தடுத்து அனைத்து case கூற்றுகளும் தொடர்ந்து செயல்படுத்தப்படும்.',
          'கோவையின் மதிப்பு எந்த case கூற்றோடும் பொருந்தவில்லை எனில் default கூற்று இயக்கப்படும். மேலும் default கூற்று கட்டாயமில்லை.',
        ],
      },
      {
        heading: 'எடுத்துக்காட்டு & வெளியீடு',
        code: `<?php
$x = 10;
switch ($x)
{
    case 5:
        echo "x is equal to 5";
        break;
    case 10:
        echo "x is equal to 10";
        break;
    case 15:
        echo "x is equal to 15";
        break;
    default:
        echo "x is not equal to 5, 10, or 15";
}
?>

// வெளியீடு: x is equal to 10`,
      },
    ],
  },
];
