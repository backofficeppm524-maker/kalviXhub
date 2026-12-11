import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { LessonMeta, MarkCategory, Medium, Question, StandardLevel, Subject } from '../types/cs';
import { ProgressRing } from './ProgressRing';

interface LessonsOverviewViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  completedIds: Set<string>;
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  onOpenLesson: (lessonId: number, marks: MarkCategory | 'all') => void;
}

export const LessonsOverviewView: React.FC<LessonsOverviewViewProps> = ({
  allQuestions,
  lessonsMeta,
  completedIds,
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  onOpenLesson,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#5b21b6] to-[#be185d] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isCa
            ? isEn
              ? `${stdEn} · Computer Applications · Samacheer Kalvi`
              : `${stdTa} · கணினி பயன்பாடுகள் · சமச்சீர் கல்வி`
            : isEn
              ? `${stdEn} · Computer Science · Samacheer Kalvi`
              : `${stdTa} · கணினி அறிவியல் · சமச்சீர் கல்வி`}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isEn
            ? `Lessons 1–${lessonsMeta.length} Full Syllabus`
            : `பாடங்கள் 1–${lessonsMeta.length} முழுப் பாடத்திட்டம்`}
        </h1>
        <p className="text-sm sm:text-base text-violet-100 mt-1">
          {isEn
            ? 'Select a lesson and section to start practicing Book Back Questions & Answers.'
            : 'பாடம் மற்றும் மதிப்பெண் வகையைத் தேர்ந்தெடுத்து நேரடியாகப் பயிற்சியைத் தொடங்குங்கள்.'}
        </p>
      </section>

      {allQuestions.length === 0 && (
        <section className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-amber-950 dark:text-amber-100">
              {isEn
                ? `${stdEn} ${isCa ? 'Computer Applications' : 'Computer Science'} (English Medium) questions are not yet available`
                : `${stdTa} ${isCa ? 'கணினி பயன்பாடுகள்' : 'கணினி அறிவியல்'} (தமிழ் வழி) வினாக்கள் இன்னும் சேர்க்கப்படவில்லை`}
            </h2>
            <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200">
              {standard === '12'
                ? isEn
                  ? '12th Standard includes Computer Science (English & Tamil Medium – Lessons 1–16) and Computer Applications (English & Tamil Medium – Lessons 1–18).'
                  : '12ஆம் வகுப்பில் கணினி அறிவியல் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–16) மற்றும் கணினி பயன்பாடுகள் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–18) முழுமையாக உள்ளன.'
                : 'Switch to an available subject/medium for 11th Standard.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {standard === '12' && (
              <button
                type="button"
                onClick={() => {
                  onChangeSubject('ca');
                  onChangeMedium('ta');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold whitespace-nowrap min-h-[38px]"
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
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold whitespace-nowrap min-h-[38px]"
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
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold whitespace-nowrap min-h-[38px]"
            >
              {standard === '12' ? '12th CS (தமிழ் வழி)' : '11th CS (தமிழ் வழி)'}
            </button>
            {standard === '12' && (
              <button
                type="button"
                onClick={() => onChangeStandard('11')}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-bold whitespace-nowrap min-h-[38px]"
              >
                {isEn ? 'Switch to 11th Standard' : '11ஆம் வகுப்புக்கு மாறு'}
              </button>
            )}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lessonsMeta.map((lesson) => {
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
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:shadow-lg hover:border-violet-300 dark:hover:border-violet-700 hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-violet-600 dark:text-violet-400">
                    {isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">
                    {isEn ? lesson.titleEn : lesson.titleTa}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isEn ? lesson.subtitleEn : lesson.subtitleTa}
                  </p>
                </div>
                <ProgressRing
                  percentage={pct}
                  size={54}
                  strokeWidth={5}
                  accentColor={lesson.accentColor}
                  label={`${isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}: ${pct}%`}
                />
              </div>

              {/* Mark Category Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={count1 === 0}
                  onClick={() => onOpenLesson(lesson.id, 1)}
                  className="px-3 py-2 rounded-xl bg-violet-50 dark:bg-violet-950/50 border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 text-xs font-bold hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn
                    ? `${isCa || standard === '12' ? 'PART – I' : 'SEC – A'} · 1M (${count1})`
                    : isCa12Ta
                      ? `பகுதி - அ · I · 1 ம. (${count1})`
                      : `பகுதி - அ · 1 ம. (${count1})`}
                </button>
                <button
                  type="button"
                  disabled={count2 === 0}
                  onClick={() => onOpenLesson(lesson.id, 2)}
                  className="px-3 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn
                    ? `${isCa || standard === '12' ? 'PART – II' : 'SEC – B'} · 2M (${count2})`
                    : isCa12Ta
                      ? `பகுதி - ஆ · II · 2 ம. (${count2})`
                      : `பகுதி - ஆ : குறு (${count2})`}
                </button>
                <button
                  type="button"
                  disabled={count3 === 0}
                  onClick={() => onOpenLesson(lesson.id, 3)}
                  className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn
                    ? `${isCa || standard === '12' ? 'PART – III' : 'SEC – C'} · 3M (${count3})`
                    : isCa12Ta
                      ? `பகுதி - இ · III · 3 ம. (${count3})`
                      : `பகுதி - இ : சிறு (${count3})`}
                </button>
                <button
                  type="button"
                  disabled={count5 === 0}
                  onClick={() => onOpenLesson(lesson.id, 5)}
                  className="px-3 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-800 text-pink-800 dark:text-pink-200 text-xs font-bold hover:bg-pink-100 dark:hover:bg-pink-900/60 disabled:opacity-40 disabled:cursor-not-allowed transition-colors tabular-nums whitespace-nowrap min-h-[40px]"
                >
                  {isEn
                    ? `${isCa || standard === '12' ? 'PART – IV' : 'SEC – D'} · 5M (${count5})`
                    : isCa12Ta
                      ? `பகுதி - ஈ · IV · 5 ம. (${count5})`
                      : `பகுதி - ஈ : நெடு (${count5})`}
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
