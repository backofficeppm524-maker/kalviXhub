import React, { useMemo, useState } from 'react';
import { Bookmark, Download, Printer, Search } from 'lucide-react';
import { LessonMeta, MarkCategory, Medium, PrintExamMeta, Question, Subject } from '../types/cs';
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
  medium: Medium;
  subject: Subject;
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
  medium,
  subject,
  onChangeMedium,
  onChangeSubject,
  onToggleBookmark,
  onToggleCompleted,
  onPrintRequest,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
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
              ? '11th Standard · Computer Applications · English Medium'
              : '11ஆம் வகுப்பு · கணினி பயன்பாடுகள் · தமிழ் வழி'
            : isEn
              ? '11th Standard · Computer Science · English Medium'
              : '11ஆம் வகுப்பு · கணினி அறிவியல் · தமிழ் வழி'}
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
                <option value="all">{isEn ? (isCa ? 'All Parts' : 'All Sections') : 'அனைத்துப் பகுதிகளும்'}</option>
                <option value={1}>
                  {isEn ? (isCa ? 'PART – I (1 Mark)' : 'SECTION – A (1 Mark)') : 'பகுதி - அ (1 மதிப்பெண்)'}
                </option>
                <option value={2}>
                  {isEn
                    ? isCa
                      ? 'PART – II : Very Short Answers'
                      : 'SECTION – B : Very Short Answers'
                    : 'பகுதி - ஆ : குறு வினாக்கள்'}
                </option>
                <option value={3}>
                  {isEn
                    ? isCa
                      ? 'PART – III : Short Answers'
                      : 'SECTION – C : Short Answers'
                    : 'பகுதி - இ : சிறு வினாக்கள்'}
                </option>
                <option value={5}>
                  {isEn
                    ? isCa
                      ? 'PART – IV : Explain in detail'
                      : 'SECTION – D : Explain in detail'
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
              ? 'Computer Applications (English Medium) questions are not yet available.'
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
              ? 'Switch to Tamil Medium (தமிழ் வழி) for 11th Computer Applications or switch to Computer Science for English Medium.'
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
              <button
                type="button"
                onClick={() => onChangeMedium('ta')}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold whitespace-nowrap"
              >
                Switch to தமிழ் வழி (CA)
              </button>
              <button
                type="button"
                onClick={() => onChangeSubject('cs')}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold whitespace-nowrap"
              >
                Switch to Computer Science (EN)
              </button>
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
