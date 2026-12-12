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
  ScrollText,
  Shapes,
  ShieldCheck,
  Sigma,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  NavRoute,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import { ProgressRing } from './ProgressRing';

interface DashboardViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  completedIds: Set<string>;
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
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
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  onOpenLesson,
  onNavigate,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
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
                  ? `${stdEn} · Computer Applications · Tamil Nadu State Board (2026–2027)`
                  : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)`
                : isEn
                  ? `${stdEn} · Computer Science · Tamil Nadu State Board (2026–2027)`
                  : `${stdTa} · கணினி அறிவியல் · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)`}
            </div>
            <div className="text-base sm:text-lg font-bold tracking-tight text-white/95 text-balance pt-1">
              {isCa
                ? isEn
                  ? `${stdEn.toUpperCase()} COMPUTER APPLICATIONS`
                  : `${stdTa} கணினி பயன்பாடுகள்`
                : isEn
                  ? `${stdEn.toUpperCase()} COMPUTER SCIENCE`
                  : `${stdTa} கணினி அறிவியல்`}
            </div>
            <p className="text-sm sm:text-base font-medium text-violet-100">
              {isEn
                ? `English Medium – Interactive Learning Portal (Lessons 1 to ${lessonsMeta.length})`
                : `தமிழ் வழி – Interactive Learning Portal (பாடங்கள் 1 முதல் ${lessonsMeta.length} வரை)`}
            </p>

            {/* Standard, Subject & Medium Toggles inside Hero */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
                role="group"
                aria-label={isEn ? 'Standard Switcher' : 'வகுப்பு மாற்றம்'}
              >
                <button
                  type="button"
                  onClick={() => onChangeStandard('11')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    standard === '11'
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {isEn ? '11th' : '11ஆம் வகுப்பு'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStandard('12')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    standard === '12'
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {isEn ? '12th' : '12ஆம் வகுப்பு'}
                </button>
              </div>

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
                  ? isCa12En
                    ? 'Practice all Book Back Questions & Answers across PART – I (Choose the best answer), PART – II (Short Answers), PART – III (Explain in Brief Answer), and PART – IV (Explain in detail) with interactive diagrams!'
                    : isCa
                      ? 'Practice all Book Back Questions & Answers across PART – I (Choose the correct answer), PART – II (Very Short Answers), PART – III (Short Answers), and PART – IV (Explain in detail) with interactive diagrams!'
                      : standard === '12'
                        ? 'Practice all Book Back Questions & Answers across PART – I (Choose the best answer), PART – II, PART – III, and PART – IV (2, 3 & 5 Mark Questions) with interactive diagrams!'
                        : 'Practice all Book Back Questions & Answers across SECTION – A (Choose the correct answer), SECTION – B (Very Short Answers), SECTION – C (Short Answers), and SECTION – D (Explain in detail) with interactive diagrams!'
                  : isCa12Ta
                    ? 'பகுதி - அ (I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக), பகுதி - ஆ (II. மூன்று வரிகளில் விடையளிக்கவும்), பகுதி - இ (III. ஒரு பத்தியளவில் விடையளிக்கவும்) மற்றும் பகுதி - ஈ (IV. ஒரு பக்க அளவில் விடையளிக்கவும்) ஆகிய அனைத்துப் பாடநூல் வினா விடைகளையும் விளக்கப்படங்களுடன் பயிற்சி செய்யுங்கள்!'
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
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors sm:whitespace-nowrap text-center shrink-0 min-h-[40px]"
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
            onClick={() => onNavigate('marks_2')}
            className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs sm:text-sm font-bold transition-colors sm:whitespace-nowrap text-center shrink-0 min-h-[40px]"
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
            onClick={() => onNavigate('marks_3')}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors sm:whitespace-nowrap text-center shrink-0 min-h-[40px]"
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
            onClick={() => onNavigate('marks_5')}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors sm:whitespace-nowrap text-center shrink-0 min-h-[40px]"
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
            onClick={() => onNavigate('custom_paper')}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Custom Question Paper' : 'தனிப்பயன் வினாத்தாள்'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('public_papers')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center gap-1.5"
          >
            <ScrollText className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Public Papers (2020–26)' : 'பொதுத்தேர்வு வினாத்தாள்கள் (2020–26)'}</span>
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
              {isEn
                ? `${stdEn} ${isCa ? 'Computer Applications' : 'Computer Science'} (English Medium) questions are not added yet`
                : `${stdTa} ${isCa ? 'கணினி பயன்பாடுகள்' : 'கணினி அறிவியல்'} (தமிழ் வழி) வினாக்கள் இன்னும் சேர்க்கப்படவில்லை`}
            </h2>
            <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200">
              {standard === '12'
                ? isEn
                  ? '12th Standard includes Computer Science (English & Tamil Medium – Lessons 1–16) and Computer Applications (English & Tamil Medium – Lessons 1–18).'
                  : '12ஆம் வகுப்பில் கணினி அறிவியல் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–16) மற்றும் கணினி பயன்பாடுகள் (தமிழ் & ஆங்கில வழி – பாடங்கள் 1–18) முழுமையாக உள்ளன.'
                : '11th Standard includes Computer Science (Tamil & English Medium) and Computer Applications (Tamil & English Medium).'}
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
                12ஆம் வகுப்பு கணினி பயன்பாடுகள் (தமிழ் வழி)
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
              {standard === '12'
                ? '12ஆம் வகுப்பு கணினி அறிவியல் (தமிழ் வழி)'
                : '11ஆம் வகுப்பு கணினி அறிவியல் (தமிழ் வழி)'}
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
                className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg hover:border-violet-300 dark:hover:border-violet-700 hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 flex flex-col overflow-hidden"
              >
                {/* Colorful Top Strip */}
                <div className={`h-2 w-full bg-gradient-to-r ${lesson.gradientClass}`} />

                <div className="p-4 sm:p-5 xl:p-4 2xl:p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${lesson.gradientClass} text-white flex items-center justify-center shadow-xs shrink-0 transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="text-right">
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          {isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}
                        </div>
                        <div className="text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300">
                          {lessonQuestions.length} {isEn ? 'Questions' : 'வினாக்கள்'}
                        </div>
                      </div>
                      <ProgressRing
                        percentage={pct}
                        size={46}
                        strokeWidth={4.5}
                        accentColor={lesson.accentColor}
                        label={`${isEn ? `Lesson ${lesson.id}` : lesson.numberLabel}: ${pct}%`}
                      />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug mb-1.5 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">
                    {isEn ? lesson.titleEn : lesson.titleTa}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 mb-4">
                    {isEn ? lesson.subtitleEn : lesson.subtitleTa}
                  </p>

                  {/* Completion Progress */}
                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-semibold mb-3">
                      <span className="text-slate-600 dark:text-slate-400">
                        {isEn ? 'Completion' : 'நிறைவு நிலை'}
                      </span>
                      <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {pct}% ({lessonDone}/{lessonQuestions.length})
                      </span>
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
