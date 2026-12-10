import React from 'react';
import {
  AppWindow,
  ArrowRight,
  Award,
  Binary,
  BookOpen,
  Boxes,
  Braces,
  CheckCircle2,
  Code2,
  Cpu,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  Languages,
  Layers,
  ListChecks,
  Monitor,
  Network,
  Package,
  Repeat,
  Shapes,
  ShieldCheck,
  Sigma,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { LessonMeta, MarkCategory, Medium, NavRoute, Question, Subject } from '../types/cs';

interface DashboardViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  completedIds: Set<string>;
  medium: Medium;
  subject: Subject;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  onOpenLesson: (lessonId: number, initialMarks?: MarkCategory | 'all') => void;
  onNavigate: (route: NavRoute) => void;
}

const LESSON_ICONS: Record<LessonMeta['iconName'], React.ComponentType<{ className?: string }>> = {
  Monitor,
  Binary,
  Cpu,
  Layers,
  AppWindow,
  FileCode2,
  GitBranch,
  Repeat,
  Code2,
  Workflow,
  Braces,
  Boxes,
  Package,
  Shapes,
  Network,
  ShieldCheck,
  Languages,
  Sigma,
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  allQuestions,
  lessonsMeta,
  completedIds,
  medium,
  subject,
  onChangeMedium,
  onChangeSubject,
  onOpenLesson,
  onNavigate,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const totalQuestions = allQuestions.length;
  const completedCount = allQuestions.filter((q) => completedIds.has(q.id)).length;
  const overallProgress = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;

  const lessonsCompletedCount = lessonsMeta.filter((lesson) => {
    const qs = allQuestions.filter((q) => q.lessonId === lesson.id);
    return qs.length > 0 && qs.every((q) => completedIds.has(q.id));
  }).length;

  return (
    <div className="space-y-6">
      {/* Reference-Inspired Gradient Hero Banner */}
      <section className="rounded-3xl overflow-hidden shadow-md border border-indigo-900/20">
        <div className="bg-gradient-to-r from-[#1e1b4b] via-[#581c87] to-[#9d174d] text-white px-6 py-8 sm:px-10 sm:py-10">
          <div className="max-w-4xl mx-auto text-center space-y-2.5">
            <div className="flex flex-col items-center justify-center gap-3.5">
              <img
                src="/assets/aistudio/KalviX_Hub_Education_Emblem_5c6d4810.png"
                alt="KalviX Hub Logo"
                referrerPolicy="no-referrer"
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover bg-white shadow-xl ring-4 ring-white/35 shrink-0"
              />
              <h1 className="text-3xl sm:text-5xl font-black tracking-wide text-white">
                KalviX Hub
              </h1>
            </div>
            <p className="text-sm sm:text-base font-bold text-cyan-200 tracking-wide">
              {isEn
                ? 'Learn Smart! Think Smart! Achieve More!'
                : 'கற்று உயர்வோம்! சிந்தித்து வளர்வோம்! சாதித்து வெல்வோம்!'}
            </p>
            <div className="inline-block text-xs sm:text-sm font-bold tracking-wide text-amber-300 pt-0.5">
              {isCa
                ? isEn
                  ? '11th Standard · Computer Applications · Tamil Nadu State Board (2026–2027)'
                  : '11ஆம் வகுப்பு · கணினி பயன்பாடுகள் · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)'
                : isEn
                  ? '11th Standard · Computer Science · Tamil Nadu State Board (2026–2027)'
                  : '11ஆம் வகுப்பு · கணினி அறிவியல் · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)'}
            </div>
            <div className="text-base sm:text-lg font-bold tracking-tight text-white/95 text-balance pt-1">
              {isCa
                ? isEn
                  ? '11th STANDARD COMPUTER APPLICATIONS'
                  : '11ஆம் வகுப்பு கணினி பயன்பாடுகள்'
                : isEn
                  ? '11th STANDARD COMPUTER SCIENCE'
                  : '11ஆம் வகுப்பு கணினி அறிவியல்'}
            </div>
            <p className="text-sm sm:text-base font-medium text-violet-100">
              {isEn
                ? `English Medium – Interactive Learning Portal (Lessons 1 to ${lessonsMeta.length})`
                : `தமிழ் வழி – Interactive Learning Portal (பாடங்கள் 1 முதல் ${lessonsMeta.length} வரை)`}
            </p>

            {/* Subject & Medium Toggles inside Hero */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
                role="group"
                aria-label={isEn ? 'Subject Switcher' : 'பாடப்பிரிவு மாற்றம்'}
              >
                <button
                  type="button"
                  onClick={() => onChangeSubject('cs')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    subject === 'cs'
                      ? 'bg-cyan-400 text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {isEn ? 'Computer Science' : 'கணினி அறிவியல்'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSubject('ca')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    subject === 'ca'
                      ? 'bg-cyan-400 text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {isEn ? 'Computer Applications' : 'கணினி பயன்பாடுகள்'}
                </button>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
                role="group"
                aria-label={isEn ? 'Medium Switcher' : 'மொழி வழி மாற்றம்'}
              >
                <button
                  type="button"
                  onClick={() => onChangeMedium('ta')}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    medium === 'ta'
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  தமிழ் வழி
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMedium('en')}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    medium === 'en'
                      ? 'bg-amber-400 text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  English Medium
                </button>
              </div>
            </div>

            {/* Study Tip Callout Box (matching reference image style) */}
            <div className="mt-5 max-w-2xl mx-auto rounded-2xl bg-white/12 backdrop-blur-sm border border-white/20 px-4 py-3.5 text-left flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                {isEn
                  ? isCa
                    ? 'Practice all Book Back Questions & Answers across PART – I (Choose the correct answer), PART – II (Very Short Answers), PART – III (Short Answers), and PART – IV (Explain in detail) with interactive diagrams!'
                    : 'Practice all Book Back Questions & Answers across SECTION – A (Choose the correct answer), SECTION – B (Very Short Answers), SECTION – C (Short Answers), and SECTION – D (Explain in detail) with interactive diagrams!'
                  : 'பகுதி - அ (சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக), பகுதி - ஆ (குறு வினாக்கள்), பகுதி - இ (சிறு வினாக்கள்) மற்றும் பகுதி - ஈ (நெடு வினாக்கள்) ஆகிய அனைத்துப் பாடநூல் வினா விடைகளையும் விளக்கப்படங்களுடன் பயிற்சி செய்யுங்கள்!'}
              </p>
            </div>
          </div>
        </div>

        {/* Dark Navy Color-Coded Category Strip */}
        <div className="bg-[#0f172a] px-4 py-3 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('marks_1')}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {isEn
              ? isCa
                ? 'PART – I : Choose the correct answer'
                : 'SECTION – A : Choose the correct answer'
              : 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marks_2')}
            className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {isEn
              ? isCa
                ? 'PART – II : Very Short Answers'
                : 'SECTION – B : Very Short Answers'
              : 'பகுதி - ஆ : குறு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marks_3')}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {isEn
              ? isCa
                ? 'PART – III : Short Answers'
                : 'SECTION – C : Short Answers'
              : 'பகுதி - இ : சிறு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('marks_5')}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {isEn
              ? isCa
                ? 'PART – IV : Explain in detail'
                : 'SECTION – D : Explain in detail'
              : 'பகுதி - ஈ : நெடு வினாக்கள்'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('custom_paper')}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Custom Question Paper' : 'தனிப்பயன் வினாத்தாள்'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mock_test')}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center gap-1.5"
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Mock Test' : 'மாதிரி தேர்வு'}</span>
          </button>
        </div>
      </section>

      {totalQuestions === 0 && (
        <section className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-amber-950 dark:text-amber-100">
              Computer Applications (English Medium) questions have not been added yet
            </h2>
            <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200">
              11th Computer Applications is currently available in Tamil Medium (தமிழ் வழி), and 11th Computer Science is available in both Tamil and English Medium.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeMedium('ta')}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold whitespace-nowrap min-h-[38px]"
            >
              Switch to தமிழ் வழி (CA)
            </button>
            <button
              type="button"
              onClick={() => onChangeSubject('cs')}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-bold whitespace-nowrap min-h-[38px]"
            >
              Switch to Computer Science (EN)
            </button>
          </div>
        </section>
      )}

      {/* 4 Key Overview Metrics */}
      <section
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        aria-label={isEn ? 'Key Statistics' : 'முக்கிய புள்ளிவிவரங்கள்'}
      >
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>{isEn ? 'Total Lessons' : 'மொத்த பாடங்கள்'}</span>
            <BookOpen className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {lessonsMeta.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isEn ? 'Academic Year 2026–2027' : 'கல்வியாண்டு 2026–2027'}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>{isEn ? 'Total Questions' : 'மொத்த வினாக்கள்'}</span>
            <ListChecks className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {totalQuestions}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isEn ? '1, 2, 3 & 5 Marks' : '1, 2, 3 & 5 மதிப்பெண்கள்'}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>{isEn ? 'Lessons Completed' : 'முடிக்கப்பட்ட பாடங்கள்'}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {lessonsCompletedCount} / {lessonsMeta.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedCount} {isEn ? 'questions learned' : 'வினாக்கள் கற்றது'}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>{isEn ? 'Overall Progress' : 'ஒட்டுமொத்த முன்னேற்றம்'}</span>
            <Award className="w-4 h-4 text-pink-600 dark:text-pink-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
            {overallProgress}%
          </div>
          <div className="mt-2 w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </section>

      {/* 18 Lesson Cards Grid */}
      <section aria-label={isEn ? `Lessons 1 to ${lessonsMeta.length}` : `பாடங்கள் 1 முதல் ${lessonsMeta.length}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {isEn ? `Lessons 1–${lessonsMeta.length}` : `பாடங்கள் 1–${lessonsMeta.length}`}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Complete Book Back 1, 2, 3 and 5 Mark Questions & Answers for every lesson.'
                : 'ஒவ்வொரு பாடத்திலும் 1, 2, 3 மற்றும் 5 மதிப்பெண் வினா விடைகள் முழுமையாக உள்ளன.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isEn ? 'All Lessons' : 'அனைத்து பாடங்கள்'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {lessonsMeta.map((lesson) => {
            const Icon = LESSON_ICONS[lesson.iconName];
            const lessonQuestions = allQuestions.filter((q) => q.lessonId === lesson.id);
            const lessonDone = lessonQuestions.filter((q) => completedIds.has(q.id)).length;
            const pct =
              lessonQuestions.length > 0
                ? Math.round((lessonDone / lessonQuestions.length) * 100)
                : 0;

            return (
              <article
                key={lesson.id}
                className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden"
              >
                {/* Colorful Top Strip */}
                <div className={`h-2 w-full bg-gradient-to-r ${lesson.gradientClass}`} />

                <div className="p-4 sm:p-5 xl:p-4 2xl:p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${lesson.gradientClass} text-white flex items-center justify-center shadow-xs shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}
                      </div>
                      <div className="text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300">
                        {lessonQuestions.length} {isEn ? 'Questions' : 'வினாக்கள்'}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug mb-1.5">
                    {isEn ? lesson.titleEn : lesson.titleTa}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 mb-4">
                    {isEn ? lesson.subtitleEn : lesson.subtitleTa}
                  </p>

                  {/* Completion Progress */}
                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-600 dark:text-slate-400">
                        {isEn ? 'Completion' : 'நிறைவு நிலை'}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {pct}% ({lessonDone}/{lessonQuestions.length})
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-4">
                      <div
                        className={`h-full bg-gradient-to-r ${lesson.gradientClass} rounded-full transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLesson(
                            lesson.id,
                            lessonQuestions.some((q) => q.marks === 1) ? 1 : 'all'
                          )
                        }
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r ${lesson.gradientClass} text-white text-[13px] xl:text-xs 2xl:text-[13px] font-bold hover:opacity-95 transition-opacity min-h-[40px] whitespace-nowrap`}
                      >
                        <span>{isEn ? 'Start Learning' : 'கற்றலைத் தொடங்கு'}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id, 'all')}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-[13px] xl:text-xs 2xl:text-[13px] font-bold transition-colors min-h-[40px] whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{isEn ? 'View Questions' : 'வினாக்களைக் காண்க'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
