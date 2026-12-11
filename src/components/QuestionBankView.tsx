import React, { useMemo, useState } from 'react';
import { Bookmark, Download, Printer, Search } from 'lucide-react';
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

interface QuestionBankViewProps {
  title: string;
  subtitle: string;
  fixedMarks?: MarkCategory;
  onlyBookmarks?: boolean;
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
  onPrintRequest: (
    questions: Question[],
    title: string,
    withAnswers: boolean,
    examMeta?: PrintExamMeta,
    autoAction?: PrintModalAction
  ) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  title,
  subtitle,
  fixedMarks,
  onlyBookmarks = false,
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
  onPrintRequest,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const [lessonFilter, setLessonFilter] = useState<number | 'all'>('all');
  const [marksFilter, setMarksFilter] = useState<MarkCategory | 'all'>(fixedMarks ?? 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  const effectiveMarks = fixedMarks ?? marksFilter;

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (onlyBookmarks && !bookmarkedIds.has(q.id)) return false;
      if (lessonFilter !== 'all' && q.lessonId !== lessonFilter) return false;
      if (effectiveMarks !== 'all' && q.marks !== effectiveMarks) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const hay = `${q.question} ${q.questionAfter || ''} ${q.answerText || ''} ${
          (q.answerPoints || []).join(' ')
        } ${q.explanation || ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [allQuestions, onlyBookmarks, bookmarkedIds, lessonFilter, effectiveMarks, searchQuery]);

  const lessonTitleMap = useMemo(() => {
    const map = new Map<number, string>();
    lessonsMeta.forEach((l) =>
      map.set(l.id, isEn ? `Lesson ${l.id}: ${l.titleEn}` : `${l.numberLabel}: ${l.titleTa}`)
    );
    return map;
  }, [lessonsMeta, isEn]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#4338ca] to-[#7e22ce] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isCa
            ? isEn
              ? `${stdEn} · Computer Applications · English Medium`
              : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி`
            : isEn
              ? `${stdEn} · Computer Science · English Medium`
              : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி`}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm sm:text-base text-indigo-100 mt-1">{subtitle}</p>
      </section>

      {/* Filter & Search Bar */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Keyword Search */}
          <div className={`relative ${fixedMarks ? 'md:col-span-7' : 'md:col-span-5'}`}>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search questions by keyword...'
                  : 'முக்கியச் சொல் மூலம் வினாக்களைத் தேடு...'
              }
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[42px]"
            />
          </div>

          {/* Lesson Filter */}
          <div className={fixedMarks ? 'md:col-span-5' : 'md:col-span-4'}>
            <select
              value={lessonFilter}
              onChange={(e) =>
                setLessonFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              aria-label={isEn ? 'Select lesson' : 'பாடம் தேர்வு'}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[42px]"
            >
              <option value="all">
                {isEn
                  ? `All Lessons (1–${lessonsMeta.length})`
                  : `அனைத்து பாடங்களும் (1–${lessonsMeta.length})`}
              </option>
              {lessonsMeta.map((l) => (
                <option key={l.id} value={l.id}>
                  {isEn ? `Lesson ${l.id} – ${l.titleEn}` : `${l.numberLabel} – ${l.titleTa}`}
                </option>
              ))}
            </select>
          </div>

          {/* Marks Filter (when not fixed) */}
          {!fixedMarks && (
            <div className="md:col-span-3">
              <select
                value={marksFilter}
                onChange={(e) =>
                  setMarksFilter(
                    e.target.value === 'all' ? 'all' : (Number(e.target.value) as MarkCategory)
                  )
                }
                aria-label={isEn ? 'Select section' : 'மதிப்பெண் தேர்வு'}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[42px]"
              >
                <option value="all">{isEn ? (isCa || standard === '12' ? 'All Parts' : 'All Sections') : 'அனைத்துப் பகுதிகளும்'}</option>
                <option value={1}>
                  {isEn
                    ? isCa || standard === '12'
                      ? 'PART – I (1 Mark)'
                      : 'SECTION – A (1 Mark)'
                    : isCa12Ta
                      ? 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)'
                      : 'பகுதி - அ (1 மதிப்பெண்)'}
                </option>
                <option value={2}>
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
                </option>
                <option value={3}>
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
                </option>
                <option value={5}>
                  {isEn
                    ? isCa
                      ? 'PART – IV : Explain in detail'
                      : standard === '12'
                        ? 'PART – IV : Answer the following (5M)'
                        : 'SECTION – D : Explain in detail'
                    : isCa12Ta
                      ? 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)'
                      : 'பகுதி - ஈ : நெடு வினாக்கள்'}
                </option>
              </select>
            </div>
          )}
        </div>

        {/* Bottom Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {isEn
              ? `Total Questions: ${filteredQuestions.length}`
              : `மொத்த வினாக்கள்: ${filteredQuestions.length}`}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={filteredQuestions.length === 0}
              onClick={() =>
                onPrintRequest(
                  filteredQuestions,
                  isEn ? `${title} (Questions Only)` : `${title} (வினாக்கள் மட்டும்)`,
                  false,
                  undefined,
                  'print'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 min-h-[38px] whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Print Questions' : 'வினாக்களை அச்சிடு'}</span>
            </button>
            <button
              type="button"
              disabled={filteredQuestions.length === 0}
              onClick={() =>
                onPrintRequest(
                  filteredQuestions,
                  isEn ? `${title} (With Answers)` : `${title} (விடைகளுடன்)`,
                  true,
                  undefined,
                  'pdf'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-bold hover:opacity-90 disabled:opacity-40 min-h-[38px] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'PDF with Answers' : 'விடைகளுடன் PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Questions List or Empty State */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          {onlyBookmarks && (
            <Bookmark className="w-8 h-8 mx-auto text-amber-500 mb-2" />
          )}
          <p className="text-base font-bold text-slate-800 dark:text-slate-100">
            {allQuestions.length === 0 && !onlyBookmarks
              ? isEn
                ? `${stdEn} ${isCa ? 'Computer Applications' : 'Computer Science'} (English Medium) questions are not yet available.`
                : `${stdTa} ${isCa ? 'கணினி பயன்பாடுகள்' : 'கணினி அறிவியல்'} (தமிழ் வழி) வினாக்கள் இன்னும் சேர்க்கப்படவில்லை.`
              : onlyBookmarks
                ? isEn
                  ? 'You have not bookmarked any questions yet.'
                  : 'நீங்கள் இன்னும் எந்த வினாவையும் முக்கிய வினாவாகச் சேமிக்கவில்லை.'
                : isEn
                  ? 'No questions match your current search or filter.'
                  : 'தேடிய சொல் அல்லது வடிப்பானுக்கு வினாக்கள் கிடைக்கவில்லை.'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {allQuestions.length === 0 && !onlyBookmarks
              ? standard === '12'
                ? isEn
                  ? '12th Standard includes Computer Science (English & Tamil Medium – Lessons 1–16) and Computer Applications (English & Tamil Medium – Lessons 1–18).'
                  : '12ஆம் வகுப்பில் கணினி அறிவியல் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–16) மற்றும் கணினி பயன்பாடுகள் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–18) முழுமையாக உள்ளன.'
                : 'Switch to Tamil Medium or English Medium for 11th Standard.'
              : onlyBookmarks
                ? isEn
                  ? 'Tap the Bookmark icon on the top-right corner of any question card to save it here.'
                  : 'ஒவ்வொரு வினா அட்டையின் வலது மேல் மூலையில் உள்ள Bookmark குறியைத் தொட்டு சேமிக்கலாம்.'
                : isEn
                  ? 'Try clearing or adjusting your filters.'
                  : 'வடிப்பான்களை மாற்றி மீண்டும் முயற்சிக்கவும்.'}
          </p>
          {allQuestions.length === 0 && !onlyBookmarks && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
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
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => (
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
              onSelectMcqOption={(qId, optIdx) =>
                setMcqAnswers((prev) => ({ ...prev, [qId]: optIdx }))
              }
              onToggleBookmark={onToggleBookmark}
              onToggleCompleted={onToggleCompleted}
              showLessonTag
              lessonTitle={lessonTitleMap.get(q.lessonId)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
