import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  FileDown,
  GraduationCap,
  Languages,
  Moon,
  RotateCcw,
  Sun,
  Trash2,
  Type,
} from 'lucide-react';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  MockTestResult,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import { ReportCardModal } from './ReportCardModal';

interface ProgressViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  testHistory: MockTestResult[];
  onOpenLesson: (lessonId: number) => void;
  onReportModalChange?: (open: boolean) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  allQuestions,
  lessonsMeta,
  standard,
  medium,
  subject,
  completedIds,
  bookmarkedIds,
  testHistory,
  onOpenLesson,
  onReportModalChange,
}) => {
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const activeQuestionIds = new Set(allQuestions.map((q) => q.id));
  const total = allQuestions.length;
  const done = allQuestions.filter((q) => completedIds.has(q.id)).length;
  const activeBookmarkCount = [...bookmarkedIds].filter((id) => activeQuestionIds.has(id)).length;
  const filteredHistory = testHistory.filter((item) => (item.standard ?? '11') === standard);
  const overallPct = total > 0 ? Math.round((done / total) * 100) : 0;
  const avgTestPct =
    filteredHistory.length > 0
      ? Math.round(
          filteredHistory.reduce((acc, item) => acc + item.percentage, 0) / filteredHistory.length
        )
      : null;

  const setReportOpen = (open: boolean) => {
    setReportModalOpen(open);
    onReportModalChange?.(open);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#0f766e] to-[#059669] text-white px-6 py-7 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-amber-300 mb-1">
            {isCa
              ? isEn
                ? `${stdEn} · Computer Applications · Learning Analytics · 2026–2027`
                : `${stdTa} · கணினி பயன்பாடுகள் · கற்றல் பகுப்பாய்வு · 2026–2027`
              : isEn
                ? `${stdEn} · Computer Science · Learning Analytics · 2026–2027`
                : `${stdTa} · கணினி அறிவியல் · கற்றல் பகுப்பாய்வு · 2026–2027`}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isEn ? 'My Progress' : 'எனது முன்னேற்றம் (My Progress)'}
          </h1>
          <p className="text-sm sm:text-base text-emerald-100 mt-1">
            {isEn
              ? 'Track your chapter-wise and section-wise learning progress.'
              : 'பாடம் வாரியாகவும் மதிப்பெண் வாரியாகவும் உங்கள் கற்றல் முன்னேற்றத்தைக் கண்காணிக்கவும்.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReportOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-emerald-50 text-xs sm:text-sm font-extrabold shadow-xs transition-colors min-h-[42px] whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <FileDown className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{isEn ? 'Export PDF Report Card' : 'அறிக்கை PDF பதிவிறக்கு'}</span>
        </button>
      </section>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {isEn ? 'Overall Progress' : 'மொத்த முன்னேற்றம்'}
          </div>
          <div className="text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {overallPct}%
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {isEn
              ? `${done} / ${total} questions completed`
              : `${done} / ${total} வினாக்கள் முடிந்துள்ளன`}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {isEn ? 'Bookmarked Questions' : 'முக்கிய வினாக்கள் (Bookmarks)'}
          </div>
          <div className="text-3xl font-extrabold font-mono tabular-nums text-amber-600 dark:text-amber-400 mt-1">
            {activeBookmarkCount}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isEn ? 'Saved for revision' : 'மீள்பார்வைக்காகச் சேமிக்கப்பட்டது'}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {isEn ? 'Mock Tests Completed' : 'எழுதிய மாதிரித் தேர்வுகள்'}
          </div>
          <div className="text-3xl font-extrabold font-mono tabular-nums text-violet-600 dark:text-violet-400 mt-1">
            {filteredHistory.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {avgTestPct !== null
              ? isEn
                ? `Avg score: ${avgTestPct}%`
                : `சராசரி மதிப்பெண்: ${avgTestPct}%`
              : isEn
                ? 'Self-evaluation practice tests'
                : 'சுய மதிப்பீட்டுப் பயிற்சிகள்'}
          </div>
        </div>
      </div>

      {/* Mark Category Mastery */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          {isEn ? 'Section-wise Mastery' : 'மதிப்பெண் வாரியான முன்னேற்றம்'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {([1, 2, 3, 5] as MarkCategory[]).map((m) => {
            const qs = allQuestions.filter((q) => q.marks === m);
            const c = qs.filter((q) => completedIds.has(q.id)).length;
            const p = qs.length > 0 ? Math.round((c / qs.length) * 100) : 0;
            const colors: Record<MarkCategory, string> = {
              1: 'bg-violet-600',
              2: 'bg-blue-600',
              3: 'bg-emerald-600',
              5: 'bg-pink-600',
            };
            const partNames: Record<MarkCategory, string> = isEn
              ? isCa || standard === '12'
                ? {
                    1: 'PART – I (1M)',
                    2: 'PART – II (2M)',
                    3: 'PART – III (3M)',
                    5: 'PART – IV (5M)',
                  }
                : {
                    1: 'SECTION – A (1M)',
                    2: 'SECTION – B (2M)',
                    3: 'SECTION – C (3M)',
                    5: 'SECTION – D (5M)',
                  }
                : isCa12Ta
                  ? {
                      1: 'பகுதி - அ : I (1 மதிப்பெண்)',
                      2: 'பகுதி - ஆ : II · மூன்று வரிகளில் (2 ம.)',
                      3: 'பகுதி - இ : III · ஒரு பத்தியளவில் (3 ம.)',
                      5: 'பகுதி - ஈ : IV · ஒரு பக்க அளவில் (5 ம.)',
                    }
                  : {
                      1: 'பகுதி - அ (1 ம.)',
                      2: 'பகுதி - ஆ : குறு',
                      3: 'பகுதி - இ : சிறு',
                      5: 'பகுதி - ஈ : நெடு',
                    };
            return (
              <div key={m} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span>{partNames[m]}</span>
                  <span className="font-mono tabular-nums">{p}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-1.5">
                  <div className={`h-full ${colors[m]} rounded-full`} style={{ width: `${p}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {c} / {qs.length} {isEn ? 'questions' : 'வினாக்கள்'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lesson-wise Progress */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          {isEn ? 'Chapter-wise Progress' : 'பாடம் வாரியான முன்னேற்றம்'}
        </h2>
        <div className="space-y-3">
          {lessonsMeta.map((lesson) => {
            const qs = allQuestions.filter((q) => q.lessonId === lesson.id);
            const c = qs.filter((q) => completedIds.has(q.id)).length;
            const p = qs.length > 0 ? Math.round((c / qs.length) * 100) : 0;

            return (
              <div
                key={lesson.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="text-sm font-bold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 text-left truncate"
                    >
                      {isEn
                        ? `Chapter ${lesson.id} – ${lesson.titleEn}`
                        : `${lesson.numberLabel} – ${lesson.titleTa}`}
                    </button>
                    <span className="text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300 shrink-0">
                      {p}% ({c}/{qs.length})
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${lesson.gradientClass} rounded-full`}
                      style={{ width: `${p}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mock Test History */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              {isEn ? 'Mock Test History' : 'மாதிரித் தேர்வு வரலாறு'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 min-h-[36px] whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{isEn ? 'Printable Report Card (PDF)' : 'அறிக்கை அச்சிடு / PDF'}</span>
          </button>
        </div>

        {filteredHistory.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {isEn
              ? 'You have not taken a mock test yet. Start practicing in the “Mock Test” section!'
              : 'நீங்கள் இன்னும் மாதிரித் தேர்வு எழுதவில்லை. “மாதிரி தேர்வு” பகுதியில் பயிற்சியைத் தொடங்குங்கள்!'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3">{isEn ? 'Date' : 'தேதி'}</th>
                  <th className="py-2 pr-3">{isEn ? 'Chapter' : 'பாடம்'}</th>
                  <th className="py-2 pr-3">{isEn ? 'Section' : 'மதிப்பெண் வகை'}</th>
                  <th className="py-2 pr-3">{isEn ? 'Correct' : 'சரியானவை'}</th>
                  <th className="py-2">{isEn ? 'Score %' : 'சதவீதம்'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <td className="py-2.5 pr-3 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                      {new Date(item.dateIso).toLocaleDateString(isEn ? 'en-IN' : 'ta-IN')}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold">
                      {item.lessonFilter === 'all'
                        ? isEn
                          ? 'All Chapters'
                          : 'அனைத்து பாடங்கள்'
                        : isEn
                          ? `Chapter ${item.lessonFilter}`
                          : `பாடம் ${item.lessonFilter}`}
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.marksFilter === 'all'
                        ? isEn
                          ? 'Mixed'
                          : 'கலப்பு'
                        : isEn
                          ? `${item.marksFilter} ${item.marksFilter === 1 ? 'Mark' : 'Marks'}`
                          : `${item.marksFilter} மதிப்பெண்`}
                    </td>
                    <td className="py-2.5 pr-3 font-mono tabular-nums">
                      {item.correctCount} / {item.totalQuestions}
                    </td>
                    <td className="py-2.5 font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                      {item.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ReportCardModal
        isOpen={reportModalOpen}
        onClose={() => setReportOpen(false)}
        standard={standard}
        medium={medium}
        subject={subject}
        allQuestions={allQuestions}
        lessonsMeta={lessonsMeta}
        completedIds={completedIds}
        bookmarkedIds={bookmarkedIds}
        testHistory={testHistory}
      />
    </div>
  );
};

interface SettingsViewProps {
  standard: StandardLevel;
  onChangeStandard: (standard: StandardLevel) => void;
  medium: Medium;
  onChangeMedium: (medium: Medium) => void;
  subject: Subject;
  onChangeSubject: (subject: Subject) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  defaultShowAnswer: boolean;
  onToggleDefaultShowAnswer: () => void;
  fontSize: 'base' | 'lg';
  onChangeFontSize: (size: 'base' | 'lg') => void;
  onResetAllProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  standard,
  onChangeStandard,
  medium,
  onChangeMedium,
  subject,
  onChangeSubject,
  darkMode,
  onToggleDarkMode,
  defaultShowAnswer,
  onToggleDefaultShowAnswer,
  fontSize,
  onChangeFontSize,
  onResetAllProgress,
}) => {
  const isEn = medium === 'en';
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#4c1d95] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isEn ? 'User Preferences' : 'பயனர் விருப்பங்கள்'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isEn ? 'Settings' : 'அமைப்புகள் (Settings)'}
        </h1>
        <p className="text-sm sm:text-base text-indigo-100 mt-1">
          {isEn
            ? 'Manage class, subject, medium, theme, font size, and saved learning progress.'
            : 'வகுப்பு, பாடப்பிரிவு, மொழி வழி, திரை நிறம், எழுத்து அளவு மற்றும் கற்றல் தரவுகளை நிர்வகிக்கவும்.'}
        </p>
      </section>

      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-xs">
        {/* Class / Standard Switcher */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Class / Standard Selection' : 'வகுப்பு தேர்வு (Class / Standard)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Switch between 11th Standard and 12th Standard syllabus.'
                  : '11ஆம் வகுப்பு மற்றும் 12ஆம் வகுப்பு பாடத்திட்டங்களுக்கு இடையே மாறவும்.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeStandard('11')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                standard === '11'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? '11th Standard' : '11ஆம் வகுப்பு'}
            </button>
            <button
              type="button"
              onClick={() => onChangeStandard('12')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                standard === '12'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? '12th Standard' : '12ஆம் வகுப்பு'}
            </button>
          </div>
        </div>

        {/* Subject Switcher */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-violet-600 dark:text-violet-400 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? `Subject Selection (${stdEn})` : `பாடப்பிரிவு தேர்வு (${stdTa})`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Switch between Computer Science and Computer Applications.'
                  : 'கணினி அறிவியல் மற்றும் கணினி பயன்பாடுகள் பாடங்களுக்கு இடையே மாறவும்.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeSubject('cs')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                subject === 'cs'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? 'Computer Science' : 'கணினி அறிவியல்'}
            </button>
            <button
              type="button"
              onClick={() => onChangeSubject('ca')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                subject === 'ca'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? 'Computer Applications' : 'கணினி பயன்பாடுகள்'}
            </button>
          </div>
        </div>

        {/* Medium Switcher */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Languages className="w-5 h-5 text-cyan-600 dark:text-cyan-400 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Study & Question Paper Medium' : 'கற்றல் & வினாத்தாள் மொழி வழி'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Switch between Tamil Medium (தமிழ் வழி) and English Medium content.'
                  : 'தமிழ் வழி மற்றும் ஆங்கில வழி (English Medium) பாடங்களுக்கு இடையே மாறவும்.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeMedium('ta')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                medium === 'ta'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              தமிழ் வழி
            </button>
            <button
              type="button"
              onClick={() => onChangeMedium('en')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                medium === 'en'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              English Medium
            </button>
          </div>
        </div>

        {/* Theme Toggle */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {darkMode ? (
              <Moon className="w-5 h-5 text-violet-400 mt-0.5" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500 mt-0.5" />
            )}
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Appearance (Light / Dark Mode)' : 'திரை தோற்றம் (Light / Dark Mode)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Choose a comfortable light or dark display theme.'
                  : 'கண்களுக்கு இதமான ஒளி அல்லது இருள் தோற்றத்தைத் தேர்ந்தெடுக்கவும்.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs sm:text-sm font-bold min-h-[40px] whitespace-nowrap shrink-0"
          >
            {darkMode
              ? isEn
                ? 'Switch to Light Mode'
                : 'ஒளி தோற்றத்திற்கு மாற்று'
              : isEn
                ? 'Switch to Dark Mode'
                : 'இருள் தோற்றத்திற்கு மாற்று'}
          </button>
        </div>

        {/* Default Show/Hide Answers */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Default Answer Visibility' : 'விடைகளின் ஆரம்ப நிலை'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Answers are hidden by default for active recall; toggle to show them immediately.'
                  : 'கொடாநிலையாக விடைகள் மறைந்திருக்கும்; தேவையெனில் உடனே காட்டும்படி மாற்றலாம்.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleDefaultShowAnswer}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
              defaultShowAnswer
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
            }`}
          >
            {defaultShowAnswer
              ? isEn
                ? 'Answers Shown by Default'
                : 'விடைகள் திறந்திருக்கும்'
              : isEn
                ? 'Answers Hidden (Recommended)'
                : 'விடைகள் மறைந்திருக்கும் (பரிந்துரை)'}
          </button>
        </div>

        {/* Font Size */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Type className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Reading Font Size' : 'தமிழ் எழுத்து அளவு'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Choose a comfortable text size for reading.'
                  : 'வாசிப்பதற்கு வசதியான எழுத்து அளவைத் தேர்ந்தெடுக்கவும்.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeFontSize('base')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                fontSize === 'base'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? 'Normal' : 'சாதாரணம்'}
            </button>
            <button
              type="button"
              onClick={() => onChangeFontSize('lg')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border min-h-[40px] whitespace-nowrap shrink-0 ${
                fontSize === 'lg'
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {isEn ? 'Large' : 'பெரியது'}
            </button>
          </div>
        </div>

        {/* Reset LocalStorage */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Trash2 className="w-5 h-5 text-rose-600 mt-0.5" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isEn ? 'Reset Saved Progress' : 'சேமிக்கப்பட்ட முன்னேற்றத்தை அழிக்கவும்'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Clears completed questions, bookmarks, and mock test history.'
                  : 'முடிக்கப்பட்ட வினாக்கள், முக்கிய வினாக்கள் மற்றும் தேர்வு வரலாறு அனைத்தையும் மீட்டமைக்கும்.'}
              </p>
            </div>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-bold hover:bg-rose-50 dark:hover:bg-rose-950/40 min-h-[40px] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Reset Data' : 'தரவை மீட்டமை'}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Confirm' : 'உறுதி செய்'}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0"
              >
                {isEn ? 'Cancel' : 'ரத்து'}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
