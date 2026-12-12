import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  XCircle,
} from 'lucide-react';
import { MarkCategory, Medium, Question, QuestionSource, StandardLevel, Subject, TableBlock } from '../types/cs';
import { DiagramRenderer } from './DiagramRenderer';

interface QuestionCardProps {
  question: Question;
  displayIndex: number;
  displayLabel?: string;
  totalInList?: number;
  isBookmarked: boolean;
  isCompleted: boolean;
  defaultShowAnswer?: boolean;
  standard?: StandardLevel;
  medium?: Medium;
  subject?: Subject;
  selectedMcqIndex?: number | null;
  onSelectMcqOption?: (questionId: string, optionIdx: number) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleCompleted: (questionId: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  showLessonTag?: boolean;
  lessonTitle?: string;
}

const MARK_STYLES: Record<
  MarkCategory,
  {
    badgeBg: string;
    btnBg: string;
    btnHover: string;
    ring: string;
    labelTa: string;
    labelTaCa12: string;
    labelEn: string;
    labelEnCa: string;
  }
> = {
  1: {
    badgeBg: 'bg-violet-600 text-white',
    btnBg: 'bg-violet-600 text-white',
    btnHover: 'hover:bg-violet-700',
    ring: 'focus-visible:ring-violet-500',
    labelTa: 'பகுதி - அ · 1 மதிப்பெண்',
    labelTaCa12: 'பகுதி - அ : I · 1 மதிப்பெண்',
    labelEn: 'SECTION – A · 1 Mark',
    labelEnCa: 'PART – I · 1 Mark',
  },
  2: {
    badgeBg: 'bg-blue-600 text-white',
    btnBg: 'bg-blue-600 text-white',
    btnHover: 'hover:bg-blue-700',
    ring: 'focus-visible:ring-blue-500',
    labelTa: 'பகுதி - ஆ · 2 மதிப்பெண்',
    labelTaCa12: 'பகுதி - ஆ : II · 2 மதிப்பெண்கள்',
    labelEn: 'SECTION – B · 2 Marks',
    labelEnCa: 'PART – II · 2 Marks',
  },
  3: {
    badgeBg: 'bg-emerald-600 text-white',
    btnBg: 'bg-emerald-600 text-white',
    btnHover: 'hover:bg-emerald-700',
    ring: 'focus-visible:ring-emerald-500',
    labelTa: 'பகுதி - இ · 3 மதிப்பெண்',
    labelTaCa12: 'பகுதி - இ : III · 3 மதிப்பெண்கள்',
    labelEn: 'SECTION – C · 3 Marks',
    labelEnCa: 'PART – III · 3 Marks',
  },
  5: {
    badgeBg: 'bg-pink-600 text-white',
    btnBg: 'bg-pink-600 text-white',
    btnHover: 'hover:bg-pink-700',
    ring: 'focus-visible:ring-pink-500',
    labelTa: 'பகுதி - ஈ · 5 மதிப்பெண்',
    labelTaCa12: 'பகுதி - ஈ : IV · 5 மதிப்பெண்கள்',
    labelEn: 'SECTION – D · 5 Marks',
    labelEnCa: 'PART – IV · 5 Marks',
  },
};

const SOURCE_LABELS: Record<Medium, Record<QuestionSource, string>> = {
  ta: {
    book_back: 'பாடநூல் வினா',
    additional: 'பாடநூல் வினா',
    model: 'பாடநூல் வினா',
    public_exam: 'அரசு பொதுத்தேர்வு',
  },
  en: {
    book_back: 'Book Back Question',
    additional: 'Book Back Question',
    model: 'Book Back Question',
    public_exam: 'Govt. Public Exam',
  },
};

const ONE_MARK_TYPE_LABELS: Record<Medium, Record<string, string>> = {
  ta: {
    mcq: 'சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
    fill: 'கோடிட்ட இடத்தை நிரப்புக',
    tf: 'சரி / தவறு',
    odd: 'பொருந்தாததைத் தேர்ந்தெடுக்கவும்',
  },
  en: {
    mcq: 'Choose the correct answer',
    fill: 'Fill in the blanks',
    tf: 'True or False',
    odd: 'Pick the odd one out',
  },
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  displayIndex,
  displayLabel,
  totalInList,
  isBookmarked,
  isCompleted,
  defaultShowAnswer = false,
  standard = '11',
  medium = 'ta',
  subject = 'cs',
  selectedMcqIndex = null,
  onSelectMcqOption,
  onToggleBookmark,
  onToggleCompleted,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  showLessonTag = false,
  lessonTitle,
}) => {
  const isEn = medium === 'en';
  const isCs12En = standard === '12' && subject === 'cs' && isEn;
  const isCa12En = standard === '12' && subject === 'ca' && isEn;
  const isCa12Ta = standard === '12' && subject === 'ca' && !isEn;
  const [showAnswer, setShowAnswer] = useState<boolean>(defaultShowAnswer);
  const [localSelectedOption, setLocalSelectedOption] = useState<number | null>(selectedMcqIndex);

  useEffect(() => {
    setShowAnswer(defaultShowAnswer);
  }, [defaultShowAnswer, question.id]);

  useEffect(() => {
    setLocalSelectedOption(selectedMcqIndex);
  }, [selectedMcqIndex, question.id]);

  const style = MARK_STYLES[question.marks];

  const handleOptionClick = (idx: number) => {
    setLocalSelectedOption(idx);
    onSelectMcqOption?.(question.id, idx);
  };

  const renderTable = (table: TableBlock, idx: number) => (
    <div key={idx} className="my-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
      {table.caption && (
        <div className="bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
          {table.caption}
        </div>
      )}
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
            {table.headers.map((h, i) => (
              <th
                key={i}
                className="px-3.5 py-2.5 font-bold text-slate-800 dark:text-slate-100 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="border-b last:border-b-0 border-slate-200 dark:border-slate-700/80 odd:bg-white even:bg-slate-50/50 dark:odd:bg-slate-900 dark:even:bg-slate-800/30"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-3.5 py-2.5 text-slate-700 dark:text-slate-200 whitespace-pre-line align-top border-r last:border-r-0 border-slate-200 dark:border-slate-700/80"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const hasLongAnswer =
    Boolean(question.answerText) ||
    Boolean(question.answerPoints?.length) ||
    Boolean(question.answerCode) ||
    Boolean(question.answerTables?.length) ||
    Boolean(question.answerSections?.length) ||
    Boolean(question.answerDiagram);

  return (
    <article
      id={`q-${question.id}`}
      className={`rounded-2xl border transition-colors duration-200 bg-white dark:bg-slate-900 shadow-sm ${
        isCompleted
          ? 'border-emerald-300 dark:border-emerald-800/80'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="p-4 sm:p-6">
        {/* Card Header: Number Badge + Question + Quick Actions */}
        <div className="flex items-start gap-3.5">
          <span
            className={`shrink-0 ${
              displayLabel ? 'min-w-8 h-8 px-1.5 text-xs sm:text-sm' : 'w-8 h-8 text-sm'
            } rounded-lg flex items-center justify-center font-mono font-bold tabular-nums shadow-xs ${style.badgeBg}`}
          >
            {displayLabel || displayIndex}
          </span>

          <div className="flex-1 min-w-0">
            {/* Clean Unboxed Metadata Line (Zero-pill discipline) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              {showLessonTag && lessonTitle && (
                <>
                  <span className="text-slate-700 dark:text-slate-200 font-semibold">{lessonTitle}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {question.publicSessionLabel && (
                <>
                  <span className="text-slate-700 dark:text-slate-200 font-semibold">{question.publicSessionLabel}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              {question.partLabel && (
                <>
                  <span>{question.partLabel}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                {isEn
                  ? subject === 'ca' || isCs12En
                    ? style.labelEnCa
                    : style.labelEn
                  : isCa12Ta
                    ? style.labelTaCa12
                    : style.labelTa}
              </span>
              <span aria-hidden="true">·</span>
              <span>{SOURCE_LABELS[medium][question.source]}</span>
              {question.oneMarkType && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {(isCs12En || isCa12En) && question.oneMarkType === 'mcq'
                      ? 'Choose the best answer'
                      : ONE_MARK_TYPE_LABELS[medium][question.oneMarkType] || ONE_MARK_TYPE_LABELS[medium].mcq}
                  </span>
                </>
              )}
            </div>

            {/* Question Text */}
            <h3 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-slate-50 leading-relaxed whitespace-pre-line">
              {question.question}
            </h3>

            {/* Optional Question Code Block */}
            {question.questionCode && (
              <pre className="mt-3 rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm overflow-x-auto border border-slate-800 font-mono leading-relaxed">
                <code>{question.questionCode}</code>
              </pre>
            )}

            {/* Optional Question Diagram */}
            {question.questionDiagram && (
              <DiagramRenderer diagramId={question.questionDiagram} medium={medium} />
            )}

            {/* Optional Question Tables */}
            {question.questionTables &&
              question.questionTables.map((table, idx) => renderTable(table, idx))}

            {/* Optional Question Continuation Text */}
            {question.questionAfter && (
              <p className="mt-2 text-base sm:text-[17px] font-bold text-slate-900 dark:text-slate-50 leading-relaxed whitespace-pre-line">
                {question.questionAfter}
              </p>
            )}
          </div>

          {/* Bookmark Toggle Button */}
          <button
            type="button"
            onClick={() => onToggleBookmark(question.id)}
            aria-label={
              isBookmarked
                ? isEn
                  ? 'Remove bookmark'
                  : 'புத்தகக்குறியை நீக்கு'
                : isEn
                  ? 'Bookmark question'
                  : 'முக்கிய வினாவாகச் சேமி'
            }
            title={
              isBookmarked
                ? isEn
                  ? 'Bookmarked'
                  : 'சேமிக்கப்பட்ட வினா'
                : isEn
                  ? 'Save as important'
                  : 'முக்கிய வினாவாகச் சேமி'
            }
            className={`shrink-0 p-2 rounded-xl border transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center ${
              isBookmarked
                ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Interactive MCQ / Fill / True-False Options for 1-Mark Questions */}
        {question.options && question.options.length > 0 && (
          <div className="mt-4 sm:pl-11 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {question.options.map((opt, idx) => {
              const isSelected = localSelectedOption === idx;
              const isCorrect = question.correctIndex === idx;
              const revealed = localSelectedOption !== null || showAnswer;

              let btnClass =
                'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-violet-400 dark:hover:border-violet-500 hover:bg-violet-50/40 dark:hover:bg-violet-950/30';

              if (revealed) {
                if (isCorrect) {
                  btnClass =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-semibold';
                } else if (isSelected && !isCorrect) {
                  btnClass =
                    'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100';
                } else {
                  btnClass =
                    'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOptionClick(idx)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-all min-h-[44px] ${btnClass}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200">
                      {opt.label}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </div>
                  {revealed && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {revealed && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Action Bar: Show/Hide Answer + Completed + Prev/Next */}
        <div className="mt-4 sm:pl-11 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAnswer((prev) => !prev)}
              aria-expanded={showAnswer}
              className={`question-card-button inline-flex items-center justify-center gap-2.5 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 min-h-[42px] min-w-[188px] sm:min-w-[198px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                showAnswer
                  ? 'bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 shadow-xs focus-visible:ring-slate-400'
                  : `${style.btnBg} ${style.btnHover} border border-transparent shadow-sm ${style.ring}`
              }`}
            >
              {showAnswer ? (
                <>
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Hide Answer' : 'விடையை மறைக்க'}</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Show Answer' : 'விடையைக் காண்க'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleted(question.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors min-h-[42px] whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {isCompleted
                  ? isEn
                    ? 'Learned'
                    : 'கற்றாயிற்று'
                  : isEn
                    ? 'Mark as Learned'
                    : 'எனக்குத் தெரியும்'}
              </span>
            </button>
          </div>

          {(onPrev || onNext) && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed min-h-[40px] whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{isEn ? 'Previous' : 'முந்தைய வினா'}</span>
              </button>
              {totalInList !== undefined && (
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 px-1">
                  {displayIndex} / {totalInList}
                </span>
              )}
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed min-h-[40px] whitespace-nowrap shrink-0"
              >
                <span>{isEn ? 'Next' : 'அடுத்த வினா'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Revealed Answer Panel (Smooth height + opacity transition) */}
        {(() => {
          const isAnswerOpen = showAnswer || (question.marks === 1 && localSelectedOption !== null);
          return (
            <div
              className={`answer-content-container sm:ml-11 ${isAnswerOpen ? 'is-open' : ''}`}
              aria-hidden={!isAnswerOpen}
            >
              <div className="answer-content-inner">
                <div className="pt-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
                    {/* 1-Mark Answer & Explanation */}
                    {question.marks === 1 && question.options && question.correctIndex !== undefined && (
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>
                            {isEn ? 'Correct Answer:' : 'சரியான விடை:'} ({question.options[question.correctIndex].label}){' '}
                            {question.options[question.correctIndex].text}
                          </span>
                        </div>
                        {question.explanation && (
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {isEn ? 'Explanation: ' : 'விளக்கம்: '}
                            </span>
                            {question.explanation}
                          </p>
                        )}
                      </div>
                    )}

                    {/* 2, 3, 5-Mark Detailed Answer */}
                    {hasLongAnswer && (
                      <div className="space-y-3 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
                        {question.answerText && (
                          <p className="whitespace-pre-line">{question.answerText}</p>
                        )}

                        {question.answerPoints && question.answerPoints.length > 0 && (
                          <ul className="space-y-1.5 list-disc pl-5">
                            {question.answerPoints.map((pt, idx) => (
                              <li key={idx} className="whitespace-pre-line">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        )}

                        {question.answerCode && (
                          <pre className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm overflow-x-auto border border-slate-800 font-mono leading-relaxed">
                            <code>{question.answerCode}</code>
                          </pre>
                        )}

                        {question.answerDiagram && (
                          <DiagramRenderer diagramId={question.answerDiagram} medium={medium} />
                        )}

                        {question.answerTables &&
                          question.answerTables.map((table, idx) => renderTable(table, idx))}

                        {question.answerSections &&
                          question.answerSections.map((sec, idx) => (
                            <div key={idx} className="pt-2 first:pt-0 space-y-2">
                              {sec.heading && (
                                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                                  {sec.heading}
                                </h4>
                              )}
                              {sec.text && <p className="whitespace-pre-line">{sec.text}</p>}
                              {sec.points && sec.points.length > 0 && (
                                <ul className="space-y-1.5 list-disc pl-5">
                                  {sec.points.map((p, pIdx) => (
                                    <li key={pIdx} className="whitespace-pre-line">
                                      {p}
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {sec.code && (
                                <pre className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm overflow-x-auto border border-slate-800 font-mono leading-relaxed">
                                  <code>{sec.code}</code>
                                </pre>
                              )}
                              {sec.diagram && <DiagramRenderer diagramId={sec.diagram} medium={medium} />}
                              {sec.table && renderTable(sec.table, 0)}
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </article>
  );
};
