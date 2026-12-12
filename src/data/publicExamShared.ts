import {
  AnswerSection,
  DiagramId,
  MarkCategory,
  Medium,
  OneMarkType,
  PrintExamMeta,
  PublicExamSessionId,
  PublicExamSessionMeta,
  Question,
  Subject,
  TableBlock,
} from '../types/cs';

export const CS_PUBLIC_SESSIONS: PublicExamSessionMeta[] = [
  { id: 'mar_2020', labelEn: 'March 2020', labelTa: 'மார்ச் 2020', year: 2020, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'sep_2020', labelEn: 'September 2020', labelTa: 'செப்டம்பர் 2020', year: 2020, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'sep_2021', labelEn: 'September 2021', labelTa: 'செப்டம்பர் 2021', year: 2021, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'may_2022', labelEn: 'May 2022', labelTa: 'மே 2022', year: 2022, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jul_2022', labelEn: 'July 2022', labelTa: 'ஜூலை 2022', year: 2022, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2023', labelEn: 'March 2023', labelTa: 'மார்ச் 2023', year: 2023, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2023', labelEn: 'June 2023', labelTa: 'ஜூன் 2023', year: 2023, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2024', labelEn: 'March 2024', labelTa: 'மார்ச் 2024', year: 2024, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2024', labelEn: 'June 2024', labelTa: 'ஜூன் 2024', year: 2024, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2025', labelEn: 'March 2025', labelTa: 'மார்ச் 2025', year: 2025, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2025', labelEn: 'June 2025', labelTa: 'ஜூன் 2025', year: 2025, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2026', labelEn: 'March 2026', labelTa: 'மார்ச் 2026', year: 2026, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2026', labelEn: 'June 2026', labelTa: 'ஜூன் 2026', year: 2026, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
];

export const CA_PUBLIC_SESSIONS: PublicExamSessionMeta[] = [
  { id: 'mar_2020', labelEn: 'March 2020', labelTa: 'மார்ச் 2020', year: 2020, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'sep_2020', labelEn: 'September 2020', labelTa: 'செப்டம்பர் 2020', year: 2020, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'may_2021', labelEn: 'May 2021', labelTa: 'மே 2021', year: 2021, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'may_2022', labelEn: 'May 2022', labelTa: 'மே 2022', year: 2022, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jul_2022', labelEn: 'July 2022', labelTa: 'ஜூலை 2022', year: 2022, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2023', labelEn: 'March 2023', labelTa: 'மார்ச் 2023', year: 2023, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2023', labelEn: 'June 2023', labelTa: 'ஜூன் 2023', year: 2023, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2024', labelEn: 'March 2024', labelTa: 'மார்ச் 2024', year: 2024, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jul_2024', labelEn: 'July 2024', labelTa: 'ஜூலை 2024', year: 2024, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2025', labelEn: 'March 2025', labelTa: 'மார்ச் 2025', year: 2025, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2025', labelEn: 'June 2025', labelTa: 'ஜூன் 2025', year: 2025, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'mar_2026', labelEn: 'March 2026', labelTa: 'மார்ச் 2026', year: 2026, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
  { id: 'jun_2026', labelEn: 'June 2026', labelTa: 'ஜூன் 2026', year: 2026, durationEn: '3 Hours', durationTa: '3 மணி நேரம்', totalMarks: 70 },
];

export function getPublicSessionsForSubject(subject: Subject): PublicExamSessionMeta[] {
  return subject === 'ca' ? CA_PUBLIC_SESSIONS : CS_PUBLIC_SESSIONS;
}

export interface CustomPublicAnswer {
  explanation?: string;
  answerText?: string;
  answerPoints?: string[];
  answerCode?: string;
  answerTables?: TableBlock[];
  answerSections?: AnswerSection[];
  answerDiagram?: DiagramId;
}

export interface PublicQuestionSpec {
  id: string;
  sessionId: PublicExamSessionId;
  lessonId: number;
  marks: MarkCategory;
  publicQuestionNumber: number;
  choiceTag?: 'a' | 'b';
  question: string;
  questionCode?: string;
  questionDiagram?: DiagramId;
  questionTables?: TableBlock[];
  questionAfter?: string;
  oneMarkType?: OneMarkType;
  options?: { label: string; text: string }[];
  correctIndex?: number;
  guideId?: string;
  answerKey?: string;
  explanation?: string;
  answerText?: string;
  answerPoints?: string[];
  answerCode?: string;
  answerTables?: TableBlock[];
  answerSections?: AnswerSection[];
  answerDiagram?: DiagramId;
}

export function buildPublicQuestionList(
  specs: PublicQuestionSpec[],
  guideQuestions: Question[],
  customAnswers: Record<string, CustomPublicAnswer>,
  sessionsMeta: PublicExamSessionMeta[],
  medium: Medium
): Question[] {
  const guideMap = new Map<string, Question>(guideQuestions.map((q) => [q.id, q]));
  const sessionMap = new Map<PublicExamSessionId, PublicExamSessionMeta>(
    sessionsMeta.map((s) => [s.id, s])
  );

  const partCounters = new Map<string, number>();

  return specs.map((spec) => {
    const guide = spec.guideId ? guideMap.get(spec.guideId) : undefined;
    const custom = spec.answerKey ? customAnswers[spec.answerKey] : undefined;
    const session = sessionMap.get(spec.sessionId);
    const sessionLabel = session
      ? medium === 'en'
        ? session.labelEn
        : session.labelTa
      : spec.sessionId;

    const counterKey = `${spec.sessionId}-${spec.marks}`;
    const nextInSection = (partCounters.get(counterKey) ?? 0) + 1;
    partCounters.set(counterKey, nextInSection);

    const options = spec.options ?? guide?.options;
    const correctIndex = spec.correctIndex ?? guide?.correctIndex;

    const q: Question = {
      id: spec.id,
      lessonId: spec.lessonId,
      marks: spec.marks,
      source: 'public_exam',
      oneMarkType: spec.oneMarkType ?? guide?.oneMarkType ?? (spec.marks === 1 ? 'mcq' : undefined),
      numberInSection: nextInSection,
      publicSessionLabel: sessionLabel,
      publicQuestionNumber: spec.publicQuestionNumber,
      choiceTag: spec.choiceTag,
      choicePairNumber: spec.choiceTag ? spec.publicQuestionNumber : undefined,
      question: spec.question,
      questionCode: spec.questionCode,
      questionDiagram: spec.questionDiagram,
      questionTables: spec.questionTables,
      questionAfter: spec.questionAfter,
      options,
      correctIndex,
      explanation: spec.explanation ?? custom?.explanation ?? guide?.explanation,
      answerText: spec.answerText ?? custom?.answerText ?? guide?.answerText,
      answerPoints: spec.answerPoints ?? custom?.answerPoints ?? guide?.answerPoints,
      answerCode: spec.answerCode ?? custom?.answerCode ?? guide?.answerCode,
      answerTables: spec.answerTables ?? custom?.answerTables ?? guide?.answerTables,
      answerSections: spec.answerSections ?? custom?.answerSections ?? guide?.answerSections,
      answerDiagram: spec.answerDiagram ?? custom?.answerDiagram ?? guide?.answerDiagram,
    };

    return q;
  });
}

export function buildPublicExamPrintMeta(
  subject: Subject,
  medium: Medium,
  session: PublicExamSessionMeta | 'all'
): PrintExamMeta {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const subjectName = isCa
    ? isEn
      ? 'Computer Applications'
      : 'கணினி பயன்பாடுகள்'
    : isEn
      ? 'Computer Science'
      : 'கணினி அறிவியல்';

  if (session === 'all') {
    return {
      standard: '12',
      medium,
      subject,
      groupedByPart: true,
      isPublicExam: true,
      isAllYearsBundle: true,
      duration: isEn ? '13 Board Papers (2020–2026)' : '13 பொதுத்தேர்வு வினாத்தாள்கள் (2020–2026)',
      customTotalMarks: 13 * 70,
      schoolName: isEn
        ? 'Tamil Nadu Government Public Examinations (March 2020 – June 2026)'
        : 'தமிழ்நாடு அரசு மேல்நிலை இரண்டாம் ஆண்டு பொதுத்தேர்வுகள் (மார்ச் 2020 – ஜூன் 2026)',
      publicPaperSubtitle: isEn
        ? `12th Standard · ${subjectName} · English Medium (2020–2026 Compilation)`
        : `12ஆம் வகுப்பு · ${subjectName} · தமிழ் வழி (2020–2026 தொகுப்பு)`,
      examTitle: isEn
        ? `12th ${subjectName} – Public Exam Question Bank (2020–2026)`
        : `12ஆம் வகுப்பு ${subjectName} – அரசு பொதுத்தேர்வு வினா வங்கி (2020–2026)`,
    };
  }

  const sessionLabel = isEn ? session.labelEn : session.labelTa;

  return {
    standard: '12',
    medium,
    subject,
    groupedByPart: true,
    isPublicExam: true,
    isAllYearsBundle: false,
    duration: isEn ? session.durationEn : session.durationTa,
    customTotalMarks: session.totalMarks,
    schoolName: isEn
      ? 'Government of Tamil Nadu · Higher Secondary Second Year Examination'
      : 'தமிழ்நாடு அரசு · மேல்நிலை இரண்டாம் ஆண்டு பொதுத்தேர்வு',
    publicPaperSubtitle: isEn
      ? `12th Standard · ${subjectName} · English Medium · Govt. Public Exam (${sessionLabel})`
      : `12ஆம் வகுப்பு · ${subjectName} · தமிழ் வழி · அரசு பொதுத்தேர்வு (${sessionLabel})`,
    examTitle: isEn
      ? `${subjectName} – Public Exam (${sessionLabel})`
      : `${subjectName} – அரசு பொதுத்தேர்வு (${sessionLabel})`,
    partInstructions: isEn
      ? {
          1: 'Note: (i) Answer all the questions. (ii) Choose the most appropriate answer. (15 × 1 = 15 Marks)',
          2: 'Answer any six questions. Question No. 24 is compulsory. (6 × 2 = 12 Marks)',
          3: 'Answer any six questions. Question No. 33 is compulsory. (6 × 3 = 18 Marks)',
          5: 'Answer all the questions. (5 × 5 = 25 Marks)',
        }
      : {
          1: 'குறிப்பு: அனைத்து வினாக்களுக்கும் விடையளிக்கவும். (15 × 1 = 15 மதிப்பெண்கள்)',
          2: 'எவையேனும் ஆறு வினாக்களுக்கு விடையளிக்கவும். வினா எண் 24-க்குக் கட்டாயம் விடையளிக்கவும். (6 × 2 = 12 மதிப்பெண்கள்)',
          3: 'எவையேனும் ஆறு வினாக்களுக்கு விடையளிக்கவும். வினா எண் 33-க்குக் கட்டாயம் விடையளிக்கவும். (6 × 3 = 18 மதிப்பெண்கள்)',
          5: 'அனைத்து வினாக்களுக்கும் விடையளிக்கவும். (5 × 5 = 25 மதிப்பெண்கள்)',
        },
  };
}
