import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Printer,
  RotateCcw,
  ScrollText,
  Search,
} from 'lucide-react';
import { getLessonsMeta } from '../data/lessons';
import { getPublicExamQuestions, getPublicSessionsForSubject } from '../data/publicExamBank';
import { buildPublicExamPrintMeta } from '../data/publicExamShared';
import {
  MarkCategory,
  Medium,
  PrintExamMeta,
  PublicExamSessionId,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import { exportQuestionPaperDoc } from '../utils/paperExport';
import { PrintModalAction } from './PrintPreviewModal';
import { QuestionCard } from './QuestionCard';

interface PublicPapersViewProps {
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  bookmarkedIds: Set<string>;
  completedIds: Set<string>;
  defaultShowAnswer: boolean;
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

const PAGE_SIZE_ALL = 43;

export const PublicPapersView: React.FC<PublicPapersViewProps> = ({
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  bookmarkedIds,
  completedIds,
  defaultShowAnswer,
  onToggleBookmark,
  onToggleCompleted,
  onPrintRequest,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const sessions = useMemo(() => getPublicSessionsForSubject(subject), [subject]);

  const [selectedSession, setSelectedSession] = useState<PublicExamSessionId | 'all'>('mar_2020');
  const [marksFilter, setMarksFilter] = useState<MarkCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(defaultShowAnswer);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [docDownloadMsg, setDocDownloadMsg] = useState<string | null>(null);

  useEffect(() => {
    setShowAllAnswers(defaultShowAnswer);
  }, [defaultShowAnswer]);

  // Ensure selectedSession stays valid when switching between CS (sep_2021, jun_2024) and CA (may_2021, jul_2024)
  useEffect(() => {
    if (selectedSession !== 'all' && !sessions.some((s) => s.id === selectedSession)) {
      setSelectedSession('mar_2020');
    }
    setCurrentPage(1);
    setDocDownloadMsg(null);
  }, [subject, sessions, selectedSession]);

  useEffect(() => {
    setCurrentPage(1);
  }, [marksFilter, searchQuery, medium]);

  const paperQuestions = useMemo(
    () => getPublicExamQuestions(subject, medium, selectedSession),
    [subject, medium, selectedSession]
  );

  const activeSessionMeta = useMemo(() => {
    if (selectedSession === 'all') return 'all' as const;
    return sessions.find((s) => s.id === selectedSession) ?? sessions[0];
  }, [selectedSession, sessions]);

  const lessonsMeta = useMemo(() => getLessonsMeta(subject, '12'), [subject]);

  const lessonTitleMap = useMemo(() => {
    const map = new Map<number, string>();
    lessonsMeta.forEach((l) =>
      map.set(l.id, isEn ? `Lesson ${l.id}: ${l.titleEn}` : `${l.numberLabel}: ${l.titleTa}`)
    );
    return map;
  }, [lessonsMeta, isEn]);

  const filteredQuestions = useMemo(() => {
    return paperQuestions.filter((q) => {
      if (marksFilter !== 'all' && q.marks !== marksFilter) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const hay = `${q.question} ${q.questionCode || ''} ${q.questionAfter || ''} ${
          q.answerText || ''
        } ${(q.answerPoints || []).join(' ')} ${q.explanation || ''} ${
          q.publicSessionLabel || ''
        }`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [paperQuestions, marksFilter, searchQuery]);

  const partCounts = useMemo(() => {
    const counts: Record<MarkCategory, number> = { 1: 0, 2: 0, 3: 0, 5: 0 };
    paperQuestions.forEach((q) => {
      counts[q.marks] += 1;
    });
    return counts;
  }, [paperQuestions]);

  const oneMarkStats = useMemo(() => {
    const mcqs = filteredQuestions.filter((q) => q.marks === 1);
    let attempted = 0;
    let correct = 0;
    mcqs.forEach((q) => {
      if (mcqAnswers[q.id] !== undefined) {
        attempted += 1;
        if (mcqAnswers[q.id] === q.correctIndex) correct += 1;
      }
    });
    return { total: mcqs.length, attempted, correct };
  }, [filteredQuestions, mcqAnswers]);

  const totalPages =
    selectedSession === 'all'
      ? Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE_ALL))
      : 1;

  const visibleQuestions = useMemo(() => {
    if (selectedSession !== 'all') return filteredQuestions;
    const start = (currentPage - 1) * PAGE_SIZE_ALL;
    return filteredQuestions.slice(start, start + PAGE_SIZE_ALL);
  }, [filteredQuestions, selectedSession, currentPage]);

  const examMeta = useMemo(
    () => buildPublicExamPrintMeta(subject, medium, activeSessionMeta),
    [subject, medium, activeSessionMeta]
  );

  const exportTitle = examMeta.examTitle || (isEn ? 'Public Exam Question Paper' : 'அரசு பொதுத்தேர்வு வினாத்தாள்');

  const formatCardLabel = (q: Question, fallbackIndex: number): string => {
    if (selectedSession !== 'all' && q.publicQuestionNumber !== undefined) {
      if (q.choiceTag) {
        const tag = q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ';
        return `${q.publicQuestionNumber}(${tag})`;
      }
      return `${q.publicQuestionNumber}.`;
    }
    if (q.publicQuestionNumber !== undefined) {
      if (q.choiceTag) {
        const tag = q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ';
        return `Q${q.publicQuestionNumber}${tag}`;
      }
      return `Q${q.publicQuestionNumber}`;
    }
    return `${fallbackIndex}.`;
  };

  const handleWordExport = (withAnswers: boolean) => {
    if (paperQuestions.length === 0) return;
    const filename = exportQuestionPaperDoc({
      title: exportTitle,
      questions: paperQuestions,
      withAnswers,
      examMeta,
    });
    setDocDownloadMsg(
      isEn
        ? `Word file downloaded: ${filename}`
        : `Word (.doc) கோப்பு பதிவிறக்கப்பட்டது: ${filename}`
    );
  };

  const subjectLabel = isCa
    ? isEn
      ? 'Computer Applications'
      : 'கணினி பயன்பாடுகள்'
    : isEn
      ? 'Computer Science'
      : 'கணினி அறிவியல்';

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#1e1b4b] to-[#4c1d95] text-white px-5 py-6 sm:px-7 sm:py-7 shadow-md">
        <div className="flex flex-col gap-4">
          <div className="min-w-0 space-y-2">
            <div className="text-xs font-bold text-amber-300 leading-relaxed">
              {isEn
                ? `12th Standard · ${subjectLabel} · English Medium · TN Govt. Board`
                : `12ஆம் வகுப்பு · ${subjectLabel} · தமிழ் வழி · தமிழ்நாடு அரசுப் பொதுத்தேர்வு`}
            </div>
            <h1 className="text-xl sm:text-2xl xl:text-[26px] font-extrabold tracking-tight leading-snug flex items-start sm:items-center gap-2.5">
              <ScrollText className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-300 shrink-0 mt-0.5 sm:mt-0" />
              <span className="min-w-0">
                {isEn ? (
                  <>
                    Government Public Exam Question Papers{' '}
                    <span className="sm:whitespace-nowrap">(2020–2026)</span>
                  </>
                ) : (
                  <>
                    அரசு பொதுத்தேர்வு வினாத்தாள்கள்{' '}
                    <span className="sm:whitespace-nowrap">(மார்ச் 2020 – ஜூன் 2026)</span>
                  </>
                )}
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
              {isEn
                ? '13 Official Exam Sessions · Complete 1, 2, 3 & 5 Mark Questions with Answers · Download with or without Answer Key'
                : '13 அரசு பொதுத்தேர்வு வினாத்தாள்கள் · 1, 2, 3 & 5 மதிப்பெண் வினா விடைகள் · விடையுடன் அல்லது விடையின்றி பதிவிறக்கம் செய்யலாம்'}
            </p>
          </div>

          {/* Quick Subject & Medium Switcher */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 max-w-full">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/15 border border-white/20 max-w-full"
              role="group"
              aria-label={isEn ? 'Subject Switcher' : 'பாடப்பிரிவு'}
            >
              <button
                type="button"
                onClick={() => onChangeSubject('cs')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors sm:whitespace-nowrap text-center ${
                  subject === 'cs'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {isEn ? '12th CS' : '12ஆம் கணினி அறிவியல்'}
              </button>
              <button
                type="button"
                onClick={() => onChangeSubject('ca')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors sm:whitespace-nowrap text-center ${
                  subject === 'ca'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {isEn ? '12th CA' : '12ஆம் கணினி பயன்பாடுகள்'}
              </button>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/15 border border-white/20 max-w-full"
              role="group"
              aria-label={isEn ? 'Medium Switcher' : 'மொழி வழி'}
            >
              <button
                type="button"
                onClick={() => onChangeMedium('ta')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors sm:whitespace-nowrap text-center ${
                  medium === 'ta'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                தமிழ் வழி
              </button>
              <button
                type="button"
                onClick={() => onChangeMedium('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors sm:whitespace-nowrap text-center ${
                  medium === 'en'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                English Medium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Notice when currently browsing 11th Standard */}
      {standard !== '12' && (
        <section className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm font-medium text-amber-950 dark:text-amber-100">
            {isEn
              ? 'You are currently in 11th Standard mode. Showing Class 12 Government Public Exam Papers (2020–2026) below.'
              : 'தற்போது 11ஆம் வகுப்பு நிலையில் உள்ளீர்கள். கீழே 12ஆம் வகுப்பு அரசு பொதுத்தேர்வு வினாத்தாள்கள் (2020–2026) காட்டப்படுகின்றன.'}
          </div>
          <button
            type="button"
            onClick={() => onChangeStandard('12')}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-bold hover:opacity-90 whitespace-nowrap shrink-0"
          >
            {isEn ? 'Switch App to 12th Standard' : '12ஆம் வகுப்புக்கு மாறு'}
          </button>
        </section>
      )}

      {/* 13 Exam Session Selector + All Years */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              {isEn ? 'Select Public Examination Paper' : 'பொதுத்தேர்வு வினாத்தாளைத் தேர்ந்தெடுக்கவும்'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {selectedSession === 'all'
                ? isEn
                  ? `Showing All 13 Papers (March 2020 – June 2026) · ${paperQuestions.length} Total Items`
                  : `அனைத்து 13 பொதுத்தேர்வு வினாத்தாள்கள் (மார்ச் 2020 – ஜூன் 2026) · மொத்தம் ${paperQuestions.length} வினாக்கள்`
                : isEn
                  ? `${activeSessionMeta === 'all' ? '' : activeSessionMeta.labelEn} Official Question Paper · 70 Marks · 43 Items (with OR Choices)`
                  : `${activeSessionMeta === 'all' ? '' : activeSessionMeta.labelTa} அரசுப் பொதுத்தேர்வு வினாத்தாள் · 70 மதிப்பெண்கள் · 43 வினாக்கள்`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-2">
          <button
            type="button"
            onClick={() => setSelectedSession('all')}
            className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-colors text-center min-h-[40px] leading-tight ${
              selectedSession === 'all'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isEn ? 'All Years (13)' : 'அனைத்தும் (13)'}
          </button>

          {sessions.map((s) => {
            const active = selectedSession === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSession(s.id)}
                className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-colors text-center min-h-[40px] leading-tight tabular-nums ${
                  active
                    ? 'bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isEn ? s.labelEn : s.labelTa}
              </button>
            );
          })}
        </div>
      </section>

      {/* Download & Print Action Panel (Without Answers & With Answer Key) */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              {isEn ? 'Download or Print Selected Paper' : 'வினாத்தாளைப் பதிவிறக்கவும் / அச்சிடவும்'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {exportTitle} · {paperQuestions.length}{' '}
              {isEn ? 'Questions' : 'வினாக்கள்'}
            </p>
          </div>
          {docDownloadMsg && (
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{docDownloadMsg}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Option 1: Question Paper Only (Without Answers) */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {isEn ? '1. Question Paper (Without Answers)' : '1. வினாத்தாள் மட்டும் (விடைகள் இன்றி)'}
              </div>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {isEn ? 'Exam Practice' : 'தேர்வுப் பயிற்சி'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onPrintRequest(paperQuestions, exportTitle, false, examMeta, 'pdf')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Download PDF' : 'PDF பதிவிறக்கு'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleWordExport(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Word (.doc)' : 'Word (.doc)'}</span>
              </button>
              <button
                type="button"
                onClick={() => onPrintRequest(paperQuestions, exportTitle, false, examMeta, 'preview')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Preview / Print' : 'முன்னோட்டம் / அச்சிடு'}</span>
              </button>
            </div>
          </div>

          {/* Option 2: Question Paper With Answer Key */}
          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/70 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-extrabold text-emerald-950 dark:text-emerald-100">
                {isEn ? '2. Question Paper With Answer Key' : '2. வினாத்தாள் மற்றும் விடைக்குறிப்புடன்'}
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                {isEn ? '1, 2, 3 & 5 Mark Solutions' : '1, 2, 3 & 5 மதிப்பெண் விடைகள்'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onPrintRequest(paperQuestions, exportTitle, true, examMeta, 'pdf')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Download PDF' : 'PDF பதிவிறக்கு'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleWordExport(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Word (.doc)' : 'Word (.doc)'}</span>
              </button>
              <button
                type="button"
                onClick={() => onPrintRequest(paperQuestions, exportTitle, true, examMeta, 'preview')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Preview / Print' : 'முன்னோட்டம் / அச்சிடு'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, Search & Show/Hide Answers Bar */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Part Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={isEn ? 'Filter by Marks' : 'மதிப்பெண் பிரிவு'}>
            <button
              type="button"
              onClick={() => setMarksFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                marksFilter === 'all'
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isEn ? `All (${paperQuestions.length})` : `அனைத்தும் (${paperQuestions.length})`}
            </button>
            {([1, 2, 3, 5] as MarkCategory[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                  marksFilter === m
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {m === 1
                  ? isEn
                    ? `1M (${partCounts[1]})`
                    : `1 ம. (${partCounts[1]})`
                  : m === 2
                    ? isEn
                      ? `2M (${partCounts[2]})`
                      : `2 ம. (${partCounts[2]})`
                    : m === 3
                      ? isEn
                        ? `3M (${partCounts[3]})`
                        : `3 ம. (${partCounts[3]})`
                      : isEn
                        ? `5M (${partCounts[5]})`
                        : `5 ம. (${partCounts[5]})`}
              </button>
            ))}
          </div>

          {/* Search + Show/Hide All Answers */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 min-w-[180px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search public questions...' : 'பொதுத்தேர்வு வினா தேடல்...'}
                aria-label={isEn ? 'Search public questions' : 'பொதுத்தேர்வு வினா தேடல்'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAllAnswers((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors min-h-[38px] whitespace-nowrap shrink-0 ${
                showAllAnswers
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {showAllAnswers ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Hide All Answers' : 'அனைத்து விடைகளையும் மறை'}</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Show All Answers' : 'அனைத்து விடைகளையும் காட்டு'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live 1-Mark Score Strip when 1M questions exist */}
        {oneMarkStats.total > 0 && (
          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <div className="tabular-nums">
              {isEn
                ? `1-Mark Practice: ${oneMarkStats.attempted}/${oneMarkStats.total} answered · ${oneMarkStats.correct} correct`
                : `1-மதிப்பெண் பயிற்சி: ${oneMarkStats.attempted}/${oneMarkStats.total} பதிலளித்தது · ${oneMarkStats.correct} சரி`}
            </div>
            {oneMarkStats.attempted > 0 && (
              <button
                type="button"
                onClick={() => setMcqAnswers({})}
                className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 dark:text-violet-400 hover:underline whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isEn ? 'Reset 1M Answers' : '1ம. பதில்களை மீட்டமை'}</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Pagination Bar when viewing All 13 Years */}
      {selectedSession === 'all' && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs font-semibold">
          <div className="text-slate-600 dark:text-slate-300 tabular-nums">
            {isEn
              ? `Showing ${(currentPage - 1) * PAGE_SIZE_ALL + 1}–${Math.min(
                  currentPage * PAGE_SIZE_ALL,
                  filteredQuestions.length
                )} of ${filteredQuestions.length} questions (Page ${currentPage} / ${totalPages})`
              : `${filteredQuestions.length} வினாக்களில் ${(currentPage - 1) * PAGE_SIZE_ALL + 1}–${Math.min(
                  currentPage * PAGE_SIZE_ALL,
                  filteredQuestions.length
                )} காட்டப்படுகிறது (பக்கம் ${currentPage} / ${totalPages})`}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Prev Paper' : 'முந்தைய'}</span>
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <span>{isEn ? 'Next Paper' : 'அடுத்த'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Question Cards List */}
      {visibleQuestions.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {isEn ? 'No matching public exam questions found.' : 'பொருந்தும் பொதுத்தேர்வு வினாக்கள் எதுவும் இல்லை.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setMarksFilter('all');
              setSearchQuery('');
            }}
            className="text-xs font-bold text-violet-700 dark:text-violet-400 hover:underline"
          >
            {isEn ? 'Clear filters' : 'வடிகட்டிகளை நீக்கு'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleQuestions.map((q, idx) => {
            const nextQ = visibleQuestions[idx + 1];
            const showOrDivider =
              selectedSession !== 'all' &&
              q.choiceTag === 'a' &&
              nextQ?.choiceTag === 'b' &&
              q.choicePairNumber !== undefined &&
              q.choicePairNumber === nextQ.choicePairNumber;

            const globalIdx = (currentPage - 1) * PAGE_SIZE_ALL + idx + 1;

            return (
              <React.Fragment key={q.id}>
                <QuestionCard
                  question={q}
                  displayIndex={globalIdx}
                  displayLabel={formatCardLabel(q, globalIdx)}
                  isBookmarked={bookmarkedIds.has(q.id)}
                  isCompleted={completedIds.has(q.id)}
                  defaultShowAnswer={showAllAnswers}
                  standard="12"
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
                {showOrDivider && (
                  <div
                    className="py-1 text-center text-xs font-extrabold tracking-widest text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  >
                    {isEn ? '— ( OR ) —' : '— ( அல்லது ) —'}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Bottom Pagination Bar for All Years */}
      {selectedSession === 'all' && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-xs font-semibold">
          <span className="text-slate-600 dark:text-slate-300 tabular-nums">
            {isEn ? `Page ${currentPage} of ${totalPages}` : `பக்கம் ${currentPage} / ${totalPages}`}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Prev Paper' : 'முந்தைய'}</span>
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <span>{isEn ? 'Next Paper' : 'அடுத்த'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
