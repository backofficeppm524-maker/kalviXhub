import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { LESSONS_META } from '../data/lessons';
import { MarkCategory, Medium, Question } from '../types/cs';

interface LessonsOverviewViewProps {
  allQuestions: Question[];
  completedIds: Set<string>;
  medium: Medium;
  onOpenLesson: (lessonId: number, marks: MarkCategory | 'all') => void;
}

export const LessonsOverviewView: React.FC<LessonsOverviewViewProps> = ({
  allQuestions,
  completedIds,
  medium,
  onOpenLesson,
}) => {
  const isEn = medium === 'en';

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#5b21b6] to-[#be185d] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isEn
            ? '11th Standard · Computer Science · Samacheer Kalvi'
            : '11ஆம் வகுப்பு · கணினி அறிவியல் · சமச்சீர் கல்வி'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isEn
            ? `Lessons 1–${LESSONS_META.length} Full Syllabus`
            : `பாடங்கள் 1–${LESSONS_META.length} முழுப் பாடத்திட்டம்`}
        </h1>
        <p className="text-sm sm:text-base text-violet-100 mt-1">
          {isEn
            ? 'Select a lesson and section to start practicing Book Back Questions & Answers.'
            : 'பாடம் மற்றும் மதிப்பெண் வகையைத் தேர்ந்தெடுத்து நேரடியாகப் பயிற்சியைத் தொடங்குங்கள்.'}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LESSONS_META.map((lesson) => {
          const lessonQs = allQuestions.filter((q) => q.lessonId === lesson.id);
          const count1 = lessonQs.filter((q) => q.marks === 1).length;
          const count2 = lessonQs.filter((q) => q.marks === 2).length;
          const count3 = lessonQs.filter((q) => q.marks === 3).length;
          const count5 = lessonQs.filter((q) => q.marks === 5).length;
          const done = lessonQs.filter((q) => completedIds.has(q.id)).length;
          const pct = lessonQs.length > 0 ? Math.round((done / lessonQs.length) * 100) : 0;

          return (
            <article
              key={lesson.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-violet-600 dark:text-violet-400">
                    {isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {isEn ? lesson.titleEn : lesson.titleTa}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isEn ? lesson.subtitleEn : lesson.subtitleTa}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                  {pct}%
                </span>
              </div>

              {/* Mark Category Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={count1 === 0}
                  onClick={() => onOpenLesson(lesson.id, 1)}
                  className="px-3 py-2 rounded-xl bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 text-xs font-bold hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn ? `SEC – A · 1M (${count1})` : `பகுதி - அ · 1 ம. (${count1})`}
                </button>
                <button
                  type="button"
                  disabled={count2 === 0}
                  onClick={() => onOpenLesson(lesson.id, 2)}
                  className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn ? `SEC – B · 2M (${count2})` : `பகுதி - ஆ : குறு (${count2})`}
                </button>
                <button
                  type="button"
                  disabled={count3 === 0}
                  onClick={() => onOpenLesson(lesson.id, 3)}
                  className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn ? `SEC – C · 3M (${count3})` : `பகுதி - இ : சிறு (${count3})`}
                </button>
                <button
                  type="button"
                  disabled={count5 === 0}
                  onClick={() => onOpenLesson(lesson.id, 5)}
                  className="px-3 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-800 text-pink-800 dark:text-pink-200 text-xs font-bold hover:bg-pink-100 dark:hover:bg-pink-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn ? `SEC – D · 5M (${count5})` : `பகுதி - ஈ : நெடு (${count5})`}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {done} / {lessonQs.length} {isEn ? 'questions learned' : 'வினாக்கள் கற்றது'}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLesson(lesson.id, 'all')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 whitespace-nowrap shrink-0 min-h-[36px]"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Study All' : 'அனைத்தையும் படி'}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
