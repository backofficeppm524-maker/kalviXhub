import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Printer,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  PrintExamMeta,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import { PrintModalAction } from './PrintPreviewModal';
import { QuestionCard } from './QuestionCard';

interface LessonDetailViewProps {
  lessonId: number;
  initialMarks: MarkCategory | 'all';
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  bookmarkedIds: Set<string>;
  completedIds: Set<string>;
  defaultShowAnswer: boolean;
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  onToggleBookmark: (id: string) => void;
  onToggleCompleted: (id: string) => void;
  onBackToDashboard: () => void;
  onSelectLesson: (lessonId: number) => void;
  onPrintRequest: (
    questions: Question[],
    title: string,
    withAnswers: boolean,
    examMeta?: PrintExamMeta,
    autoAction?: PrintModalAction
  ) => void;
}

const SECTION_META: Record<
  Medium,
  Record<MarkCategory, { badge: string; badgeBg: string; title: string }>
> = {
  ta: {
    1: {
      badge: 'அ',
      badgeBg: 'bg-violet-600 text-white',
      title: 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
    },
    2: {
      badge: 'ஆ',
      badgeBg: 'bg-blue-600 text-white',
      title: 'பகுதி - ஆ : குறு வினாக்கள்',
    },
    3: {
      badge: 'இ',
      badgeBg: 'bg-emerald-600 text-white',
      title: 'பகுதி - இ : சிறு வினாக்கள்',
    },
    5: {
      badge: 'ஈ',
      badgeBg: 'bg-pink-600 text-white',
      title: 'பகுதி - ஈ : நெடு வினாக்கள்',
    },
  },
  en: {
    1: {
      badge: 'A',
      badgeBg: 'bg-violet-600 text-white',
      title: 'SECTION – A : Choose the correct answer',
    },
    2: {
      badge: 'B',
      badgeBg: 'bg-blue-600 text-white',
      title: 'SECTION – B : Very Short Answers',
    },
    3: {
      badge: 'C',
      badgeBg: 'bg-emerald-600 text-white',
      title: 'SECTION – C : Short Answers',
    },
    5: {
      badge: 'D',
      badgeBg: 'bg-pink-600 text-white',
      title: 'SECTION – D : Explain in detail',
    },
  },
};

const CA_EN_SECTION_META: Record<MarkCategory, { badge: string; badgeBg: string; title: string }> = {
  1: {
    badge: 'I',
    badgeBg: 'bg-violet-600 text-white',
    title: 'PART – I : Choose the correct answer',
  },
  2: {
    badge: 'II',
    badgeBg: 'bg-blue-600 text-white',
    title: 'PART – II : Very Short Answers',
  },
  3: {
    badge: 'III',
    badgeBg: 'bg-emerald-600 text-white',
    title: 'PART – III : Short Answers',
  },
  5: {
    badge: 'IV',
    badgeBg: 'bg-pink-600 text-white',
    title: 'PART – IV : Explain in detail',
  },
};

const CS12_EN_SECTION_META: Record<MarkCategory, { badge: string; badgeBg: string; title: string }> = {
  1: {
    badge: 'I',
    badgeBg: 'bg-violet-600 text-white',
    title: 'PART – I : Choose the best answer',
  },
  2: {
    badge: 'II',
    badgeBg: 'bg-blue-600 text-white',
    title: 'PART – II : Answer the following questions',
  },
  3: {
    badge: 'III',
    badgeBg: 'bg-emerald-600 text-white',
    title: 'PART – III : Answer the following questions',
  },
  5: {
    badge: 'IV',
    badgeBg: 'bg-pink-600 text-white',
    title: 'PART – IV : Answer the following questions',
  },
};

const CA12_EN_SECTION_META: Record<MarkCategory, { badge: string; badgeBg: string; title: string }> = {
  1: {
    badge: 'I',
    badgeBg: 'bg-violet-600 text-white',
    title: 'PART – I : Choose the best answer',
  },
  2: {
    badge: 'II',
    badgeBg: 'bg-blue-600 text-white',
    title: 'PART – II : Short Answers',
  },
  3: {
    badge: 'III',
    badgeBg: 'bg-emerald-600 text-white',
    title: 'PART – III : Explain in Brief Answer',
  },
  5: {
    badge: 'IV',
    badgeBg: 'bg-pink-600 text-white',
    title: 'PART – IV : Explain in detail',
  },
};

const CA12_TA_SECTION_META: Record<MarkCategory, { badge: string; badgeBg: string; title: string }> = {
  1: {
    badge: 'அ',
    badgeBg: 'bg-violet-600 text-white',
    title: 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)',
  },
  2: {
    badge: 'ஆ',
    badgeBg: 'bg-blue-600 text-white',
    title: 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)',
  },
  3: {
    badge: 'இ',
    badgeBg: 'bg-emerald-600 text-white',
    title: 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)',
  },
  5: {
    badge: 'ஈ',
    badgeBg: 'bg-pink-600 text-white',
    title: 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)',
  },
};

export const LessonDetailView: React.FC<LessonDetailViewProps> = ({
  lessonId,
  initialMarks,
  allQuestions,
  lessonsMeta,
  bookmarkedIds,
  completedIds,
  defaultShowAnswer,
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  onToggleBookmark,
  onToggleCompleted,
  onBackToDashboard,
  onSelectLesson,
  onPrintRequest,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const lesson = lessonsMeta.find((l) => l.id === lessonId) || lessonsMeta[0];
  const [activeMarks, setActiveMarks] = useState<MarkCategory | 'all'>(initialMarks);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'single'>('list');
  const [singleIndex, setSingleIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setActiveMarks(initialMarks);
    setSingleIndex(0);
  }, [lessonId, initialMarks]);

  const lessonQuestions = useMemo(
    () => allQuestions.filter((q) => q.lessonId === lessonId),
    [allQuestions, lessonId]
  );

  const filteredQuestions = useMemo(() => {
    return lessonQuestions.filter((q) => {
      if (activeMarks !== 'all' && q.marks !== activeMarks) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const hay = `${q.question} ${q.questionAfter || ''} ${q.answerText || ''} ${
          (q.answerPoints || []).join(' ')
        } ${q.explanation || ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [lessonQuestions, activeMarks, searchQuery]);

  useEffect(() => {
    if (singleIndex >= filteredQuestions.length) {
      setSingleIndex(0);
    }
  }, [filteredQuestions.length, singleIndex]);

  const completedInLesson = lessonQuestions.filter((q) => completedIds.has(q.id)).length;
  const lessonPct =
    lessonQuestions.length > 0
      ? Math.round((completedInLesson / lessonQuestions.length) * 100)
      : 0;

  // 1-Mark MCQ score calculation for this lesson
  const oneMarkQuestions = lessonQuestions.filter((q) => q.marks === 1 && q.options);
  const oneMarkCorrect = oneMarkQuestions.filter(
    (q) => mcqAnswers[q.id] !== undefined && mcqAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectMcq = (questionId: string, optionIdx: number) => {
    setMcqAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const resetMcqScores = () => {
    setMcqAnswers((prev) => {
      const next = { ...prev };
      oneMarkQuestions.forEach((q) => delete next[q.id]);
      return next;
    });
  };

  const markSections: MarkCategory[] =
    activeMarks === 'all' ? [1, 2, 3, 5] : [activeMarks];
  const lessonLabelTitle = isEn
    ? `Lesson ${lesson.id} – ${lesson.titleEn}`
    : `${lesson.numberLabel} – ${lesson.titleTa}`;

  return (
    <div className="space-y-6">
      {/* Reference-Style Hero Header */}
      <section className="rounded-3xl overflow-hidden shadow-md border border-indigo-900/20">
        <div className="bg-gradient-to-r from-[#1e1b4b] via-[#5b21b6] to-[#be185d] text-white px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-colors min-h-[38px] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Back to Dashboard' : 'முகப்புக்குத் திரும்பு'}</span>
            </button>

            {/* Quick Lesson Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={lessonId <= 1}
                onClick={() => onSelectLesson(lessonId - 1)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold transition-colors min-h-[38px] whitespace-nowrap shrink-0"
              >
                {isEn ? '← Previous Lesson' : '← முந்தைய பாடம்'}
              </button>
              <button
                type="button"
                disabled={lessonId >= lessonsMeta.length}
                onClick={() => onSelectLesson(lessonId + 1)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold transition-colors min-h-[38px] whitespace-nowrap shrink-0"
              >
                {isEn ? 'Next Lesson →' : 'அடுத்த பாடம் →'}
              </button>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-2.5">
            <div className="inline-block text-xs font-bold text-amber-300">
              {isCa
                ? isEn
                  ? `${stdEn} · Computer Applications · English Medium`
                  : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி`
                : isEn
                  ? `${stdEn} · Computer Science · English Medium`
                  : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி`}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-balance">
              {lessonLabelTitle}
            </h1>
            <p className="text-sm sm:text-base text-violet-100">
              {isEn
                ? isCa || standard === '12'
                  ? 'PART – I, II, III & IV · Book Back Questions & Answers (1, 2, 3, 5 Marks)'
                  : 'SECTION A, B, C & D · Book Back Questions & Answers (1, 2, 3, 5 Marks)'
                : 'பகுதி - அ, ஆ, இ, ஈ · பாடநூல் வினா விடைகள் (1, 2, 3, 5 மதிப்பெண்கள்)'}
            </p>

            {/* Teacher Tip Box */}
            <div className="mt-4 max-w-2xl mx-auto rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 px-4 py-3 text-left flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                {isEn ? lesson.teacherTipEn : lesson.teacherTipTa}
              </p>
            </div>
          </div>
        </div>

        {/* Dark Color-Coded Category Bar */}
        <div className="bg-[#0f172a] px-4 py-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveMarks(1)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all sm:whitespace-nowrap text-center shrink-0 min-h-[40px] ${
              activeMarks === 1
                ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-200'
                : 'bg-amber-400/90 hover:bg-amber-400 text-slate-950'
            }`}
          >
            {isEn
              ? isCa12En
                ? 'PART – I : Choose the best answer'
                : isCa
                  ? 'PART – I : Choose the correct answer'
                  : standard === '12'
                    ? 'PART – I : Choose the best answer'
                    : 'SECTION – A : Choose the correct answer'
              : isCa12Ta
                ? 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)'
                : 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக'}
          </button>
          <button
            type="button"
            onClick={() => setActiveMarks(2)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all sm:whitespace-nowrap text-center shrink-0 min-h-[40px] ${
              activeMarks === 2
                ? 'bg-orange-500 text-white ring-2 ring-orange-200'
                : 'bg-orange-500/90 hover:bg-orange-500 text-white'
            }`}
          >
            {isEn
              ? isCa12En
                ? 'PART – II : Short Answers'
                : isCa
                  ? 'PART – II : Very Short Answers'
                  : standard === '12'
                    ? 'PART – II : Answer the following (2M)'
                    : 'SECTION – B : Very Short Answers'
              : isCa12Ta
                ? 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)'
                : 'பகுதி - ஆ : குறு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => setActiveMarks(3)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all sm:whitespace-nowrap text-center shrink-0 min-h-[40px] ${
              activeMarks === 3
                ? 'bg-emerald-600 text-white ring-2 ring-emerald-200'
                : 'bg-emerald-600/90 hover:bg-emerald-600 text-white'
            }`}
          >
            {isEn
              ? isCa12En
                ? 'PART – III : Explain in Brief Answer'
                : isCa
                  ? 'PART – III : Short Answers'
                  : standard === '12'
                    ? 'PART – III : Answer the following (3M)'
                    : 'SECTION – C : Short Answers'
              : isCa12Ta
                ? 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)'
                : 'பகுதி - இ : சிறு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => setActiveMarks(5)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all sm:whitespace-nowrap text-center shrink-0 min-h-[40px] ${
              activeMarks === 5
                ? 'bg-blue-600 text-white ring-2 ring-blue-200'
                : 'bg-blue-600/90 hover:bg-blue-600 text-white'
            }`}
          >
            {isEn
              ? isCa
                ? 'PART – IV : Explain in detail'
                : standard === '12'
                  ? 'PART – IV : Answer the following (5M)'
                  : 'SECTION – D : Explain in detail'
              : isCa12Ta
                ? 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)'
                : 'பகுதி - ஈ : நெடு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => setActiveMarks('all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 min-h-[40px] ${
              activeMarks === 'all'
                ? 'bg-white text-slate-900 ring-2 ring-violet-300'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
            }`}
          >
            {isEn ? 'All Questions' : 'அனைத்து வினாக்கள்'}
          </button>
        </div>
      </section>

      {/* Study Progress Guide Bar */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-white">
              {isEn ? 'How to study? ' : 'எப்படிப் படிப்பது? '}
            </span>
            {isEn
              ? 'Read Question → Click “Show Answer” → Review Explanation → Click “Mark as Learned”'
              : 'வினாவைப் படி → “விடையைக் காண்க” தொடு → விளக்கத்தைப் பார் → “எனக்குத் தெரியும்” அழுத்து'}
          </div>
          <div className="text-xs sm:text-sm font-bold font-mono tabular-nums text-violet-700 dark:text-violet-400">
            {completedInLesson} / {lessonQuestions.length}{' '}
            {isEn ? 'learned' : 'கற்றது'} ({lessonPct}%)
          </div>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${lessonPct}%` }}
          />
        </div>
      </section>

      {/* Toolbar: Search, Source Filter, View Toggle & Print/PDF Export */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search questions in this lesson...'
                  : 'இந்தப் பாடத்தில் வினாக்களைத் தேடுங்கள்...'
              }
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[42px]"
            />
          </div>

          {/* List vs Single Card View */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap min-h-[34px] ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isEn ? 'List' : 'பட்டியல்'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('single');
                setSingleIndex(0);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap min-h-[34px] ${
                viewMode === 'single'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isEn ? 'One by One' : 'ஒவ்வொரு வினாவாக'}</span>
            </button>
          </div>
        </div>

        {/* Print & PDF Download Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {isEn
              ? `Showing Questions: ${filteredQuestions.length}`
              : `காண்பிக்கப்படும் வினாக்கள்: ${filteredQuestions.length}`}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onPrintRequest(
                  filteredQuestions,
                  isEn
                    ? `${lessonLabelTitle} (Questions Only)`
                    : `${lessonLabelTitle} (வினாக்கள் மட்டும்)`,
                  false,
                  undefined,
                  'print'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[38px] whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isEn ? 'Print Questions' : 'வினாக்களை அச்சிடு'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onPrintRequest(
                  filteredQuestions,
                  isEn
                    ? `${lessonLabelTitle} (Questions & Answers)`
                    : `${lessonLabelTitle} (வினா விடைகள்)`,
                  true,
                  undefined,
                  'print'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[38px] whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isEn ? 'Print with Answers' : 'விடைகளுடன் அச்சிடு'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onPrintRequest(
                  filteredQuestions,
                  isEn
                    ? `${lessonLabelTitle} (Full Study Notes)`
                    : `${lessonLabelTitle} (முழுப் பாடக் குறிப்பு)`,
                  true,
                  undefined,
                  'pdf'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-bold hover:opacity-90 min-h-[38px] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isEn ? 'Download PDF' : 'PDF பதிவிறக்கம்'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Questions Content */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-700 dark:text-slate-200">
            {allQuestions.length === 0
              ? isEn
                ? `${stdEn} ${isCa ? 'Computer Applications' : 'Computer Science'} (English Medium) questions are not yet available.`
                : `${stdTa} ${isCa ? 'கணினி பயன்பாடுகள்' : 'கணினி அறிவியல்'} (தமிழ் வழி) வினாக்கள் இன்னும் சேர்க்கப்படவில்லை.`
              : isEn
                ? 'No questions found for the selected section or search.'
                : 'தேர்ந்தெடுத்த வடிப்பான்களுக்கு வினாக்கள் இல்லை.'}
          </p>
          {allQuestions.length === 0 ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {standard === '12' && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeSubject('ca');
                    onChangeMedium('ta');
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold whitespace-nowrap"
                >
                  12th CA (தமிழ் வழி)
                </button>
              )}
              {standard === '12' && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeSubject('cs');
                    onChangeMedium('en');
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold whitespace-nowrap"
                >
                  12th CS (English Medium)
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onChangeSubject('cs');
                  onChangeMedium('ta');
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold whitespace-nowrap"
              >
                {standard === '12' ? '12th CS (தமிழ் வழி)' : '11th CS (தமிழ் வழி)'}
              </button>
              {standard === '12' && (
                <button
                  type="button"
                  onClick={() => onChangeStandard('11')}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold whitespace-nowrap"
                >
                  {isEn ? 'Switch to 11th Standard' : '11ஆம் வகுப்புக்கு மாறு'}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveMarks('all');
                setSearchQuery('');
              }}
              className="mt-1 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold whitespace-nowrap"
            >
              {isEn ? 'Reset Filters' : 'வடிப்பான்களை மீட்டமை'}
            </button>
          )}
        </div>
      ) : viewMode === 'single' ? (
        <div className="space-y-4">
          <QuestionCard
            question={filteredQuestions[singleIndex]}
            displayIndex={singleIndex + 1}
            totalInList={filteredQuestions.length}
            isBookmarked={bookmarkedIds.has(filteredQuestions[singleIndex].id)}
            isCompleted={completedIds.has(filteredQuestions[singleIndex].id)}
            defaultShowAnswer={defaultShowAnswer}
            standard={standard}
            medium={medium}
            subject={subject}
            selectedMcqIndex={mcqAnswers[filteredQuestions[singleIndex].id] ?? null}
            onSelectMcqOption={handleSelectMcq}
            onToggleBookmark={onToggleBookmark}
            onToggleCompleted={onToggleCompleted}
            onPrev={() => setSingleIndex((i) => Math.max(0, i - 1))}
            onNext={() => setSingleIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
            hasPrev={singleIndex > 0}
            hasNext={singleIndex < filteredQuestions.length - 1}
          />
        </div>
      ) : (
        <div className="space-y-8">
          {markSections.map((mark) => {
            const sectionQs = filteredQuestions.filter((q) => q.marks === mark);
            if (sectionQs.length === 0) return null;
            const meta =
              isCa12En
                ? CA12_EN_SECTION_META[mark]
                : isEn && isCa
                  ? CA_EN_SECTION_META[mark]
                  : isEn && standard === '12'
                    ? CS12_EN_SECTION_META[mark]
                    : isCa12Ta
                      ? CA12_TA_SECTION_META[mark]
                      : SECTION_META[medium][mark];

            return (
              <section key={mark} className="space-y-4">
                {/* Section Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-base font-extrabold shadow-xs ${meta.badgeBg}`}
                    >
                      {meta.badge}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      {meta.title}
                    </h2>
                  </div>
                  <span className="text-xs font-bold font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {sectionQs.length} {isEn ? 'Questions' : 'வினாக்கள்'}
                  </span>
                </div>

                {/* Live Scoreboard Bar for 1-Mark MCQs */}
                {mark === 1 && oneMarkQuestions.length > 0 && (
                  <div className="rounded-2xl bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-violet-950 dark:text-violet-100 tabular-nums">
                      <span>
                        {isEn ? 'Score:' : 'மதிப்பெண்:'} {oneMarkCorrect} / {oneMarkQuestions.length}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-violet-700 dark:text-violet-300">
                        {isEn ? 'Tap an option to answer' : 'சரியான விடையைத் தொடவும்'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={resetMcqScores}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-violet-200 dark:border-violet-700 text-xs font-bold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors min-h-[38px] whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>{isEn ? 'Reset' : 'மீண்டும்'}</span>
                    </button>
                  </div>
                )}

                <div className="space-y-4">
                  {sectionQs.map((q, idx) => (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      displayIndex={idx + 1}
                      isBookmarked={bookmarkedIds.has(q.id)}
                      isCompleted={completedIds.has(q.id)}
                      defaultShowAnswer={defaultShowAnswer}
                      standard={standard}
                      medium={medium}
                      subject={subject}
                      selectedMcqIndex={mcqAnswers[q.id] ?? null}
                      onSelectMcqOption={handleSelectMcq}
                      onToggleBookmark={onToggleBookmark}
                      onToggleCompleted={onToggleCompleted}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Bottom Lesson Quick Navigation Cards */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-3">
          {isEn ? 'Quick Section Navigation' : 'பகுதி வாரியாக நேரடித் தேர்வு'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveMarks(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl bg-violet-600 hover:bg-violet-700 text-white p-4 text-left transition-colors flex flex-col justify-between"
          >
            <div className="text-xs font-bold text-violet-100">
              {isEn
                ? isCa || standard === '12'
                  ? 'PART – I (1 Mark)'
                  : 'SECTION – A (1 Mark)'
                : isCa12Ta
                  ? 'பகுதி - அ : I (1 மதிப்பெண்)'
                  : 'பகுதி - அ (1 மதிப்பெண்)'}
            </div>
            <div className="text-sm font-extrabold mt-0.5 leading-snug">
              {isEn
                ? isCa12En || (standard === '12' && !isCa)
                  ? 'Choose the best answer'
                  : 'Choose the correct answer'
                : 'சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக'}
            </div>
            <div className="text-xs text-violet-100 mt-2 inline-flex items-center gap-1 whitespace-nowrap">
              <span>{isEn ? 'Start' : 'தொடங்கவும்'}</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </div>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMarks(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white p-4 text-left transition-colors flex flex-col justify-between"
          >
            <div className="text-xs font-bold text-blue-100">
              {isEn
                ? isCa || standard === '12'
                  ? 'PART – II (2 Marks)'
                  : 'SECTION – B (2 Marks)'
                : isCa12Ta
                  ? 'பகுதி - ஆ : II (2 மதிப்பெண்கள்)'
                  : 'பகுதி - ஆ (2 மதிப்பெண்)'}
            </div>
            <div className="text-sm font-extrabold mt-0.5 leading-snug">
              {isEn
                ? isCa12En
                  ? 'Short Answers'
                  : standard === '12' && !isCa
                    ? 'Answer the following questions'
                    : 'Very Short Answers'
                : isCa12Ta
                  ? 'மூன்று வரிகளில் விடையளிக்கவும்'
                  : 'குறு வினாக்கள்'}
            </div>
            <div className="text-xs text-blue-100 mt-2 inline-flex items-center gap-1 whitespace-nowrap">
              <span>{isEn ? 'Start' : 'தொடங்கவும்'}</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </div>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMarks(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white p-4 text-left transition-colors flex flex-col justify-between"
          >
            <div className="text-xs font-bold text-emerald-100">
              {isEn
                ? isCa || standard === '12'
                  ? 'PART – III (3 Marks)'
                  : 'SECTION – C (3 Marks)'
                : isCa12Ta
                  ? 'பகுதி - இ : III (3 மதிப்பெண்கள்)'
                  : 'பகுதி - இ (3 மதிப்பெண்)'}
            </div>
            <div className="text-sm font-extrabold mt-0.5 leading-snug">
              {isEn
                ? isCa12En
                  ? 'Explain in Brief Answer'
                  : standard === '12' && !isCa
                    ? 'Answer the following questions'
                    : 'Short Answers'
                : isCa12Ta
                  ? 'ஒரு பத்தியளவில் விடையளிக்கவும்'
                  : 'சிறு வினாக்கள்'}
            </div>
            <div className="text-xs text-emerald-100 mt-2 inline-flex items-center gap-1 whitespace-nowrap">
              <span>{isEn ? 'Start' : 'தொடங்கவும்'}</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </div>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMarks(5);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl bg-pink-600 hover:bg-pink-700 text-white p-4 text-left transition-colors flex flex-col justify-between"
          >
            <div className="text-xs font-bold text-pink-100">
              {isEn
                ? isCa || standard === '12'
                  ? 'PART – IV (5 Marks)'
                  : 'SECTION – D (5 Marks)'
                : isCa12Ta
                  ? 'பகுதி - ஈ : IV (5 மதிப்பெண்கள்)'
                  : 'பகுதி - ஈ (5 மதிப்பெண்)'}
            </div>
            <div className="text-sm font-extrabold mt-0.5 leading-snug">
              {isEn
                ? standard === '12' && !isCa
                  ? 'Answer the following questions'
                  : 'Explain in detail'
                : isCa12Ta
                  ? 'ஒரு பக்க அளவில் விடையளிக்கவும்'
                  : 'நெடு வினாக்கள்'}
            </div>
            <div className="text-xs text-pink-100 mt-2 inline-flex items-center gap-1 whitespace-nowrap">
              <span>{isEn ? 'Start' : 'தொடங்கவும்'}</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
