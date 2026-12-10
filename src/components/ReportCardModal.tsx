import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Download,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import {
  LessonMeta,
  Medium,
  MockTestResult,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import {
  buildReportCardMetrics,
  exportReportCardPdf,
} from '../utils/reportCardExport';

interface ReportCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  testHistory: MockTestResult[];
}

const REPORT_META_KEY = 'kalvix_report_profile_v1';

interface ReportSheetContentProps {
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  studentName: string;
  schoolName: string;
  metrics: ReturnType<typeof buildReportCardMetrics>;
}

const ReportSheetContent: React.FC<ReportSheetContentProps> = ({
  standard,
  medium,
  subject,
  studentName,
  schoolName,
  metrics,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const generatedDate = new Date().toLocaleDateString(isEn ? 'en-IN' : 'ta-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="print-paper-surface bg-white text-slate-900 space-y-5">
      {/* Header Banner */}
      <header className="rounded-xl bg-slate-900 text-white p-5">
        <div className="text-[11px] font-bold text-amber-300 tracking-wide">
          KALVIX HUB · TAMIL NADU STATE BOARD (SAMACHEER KALVI 2026–2027)
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold mt-1">
          {isEn
            ? 'Academic Progress & Mock Test Report Card'
            : 'கற்றல் முன்னேற்றம் & மாதிரித் தேர்வு அறிக்கை'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
          {isCa
            ? isEn
              ? `${stdEn} · Computer Applications · English Medium`
              : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி`
            : isEn
              ? `${stdEn} · Computer Science · English Medium`
              : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி`}
        </p>
      </header>

      {/* Student & Date Info Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-xs">
        <div>
          <div className="text-slate-500 font-semibold">
            {isEn ? 'Student Name' : 'மாணவர் பெயர்'}
          </div>
          <div className="font-bold text-slate-900 text-sm mt-0.5">
            {studentName.trim() || (isEn ? 'Self-Study Learner' : 'மாணவர்')}
          </div>
        </div>
        <div>
          <div className="text-slate-500 font-semibold">
            {isEn ? 'School / Class' : 'பள்ளி / வகுப்பு'}
          </div>
          <div className="font-bold text-slate-900 text-sm mt-0.5">
            {schoolName.trim() || (isEn ? `${stdEn} (${subject.toUpperCase()})` : stdTa)}
          </div>
        </div>
        <div>
          <div className="text-slate-500 font-semibold">
            {isEn ? 'Date & Standing' : 'தேதி & நிலை'}
          </div>
          <div className="font-bold text-slate-900 text-sm mt-0.5 tabular-nums">
            {generatedDate} · {metrics.standingLabel}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-300 p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">
            {isEn ? 'Syllabus Mastery' : 'பாடத்திட்ட நிறைவு'}
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 mt-0.5">
            {metrics.overallPct}%
          </div>
          <div className="text-[11px] text-slate-600 tabular-nums mt-0.5">
            {metrics.completedCount} / {metrics.totalQuestions} {isEn ? 'Qs' : 'வினாக்கள்'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-300 p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">
            {isEn ? 'Mock Tests Taken' : 'மாதிரித் தேர்வுகள்'}
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 mt-0.5">
            {metrics.testsCount}
          </div>
          <div className="text-[11px] text-slate-600 tabular-nums mt-0.5">
            {metrics.totalMaxMarks > 0
              ? `${metrics.totalEarnedMarks} / ${metrics.totalMaxMarks} ${isEn ? 'Marks' : 'மதிப்.'}`
              : isEn
                ? 'Practice Tests'
                : 'சுய மதிப்பீடு'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-300 p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">
            {isEn ? 'Average Score' : 'சராசரி மதிப்பெண்'}
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 mt-0.5">
            {metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—'}
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            {isEn ? 'Across Tests' : 'முடித்த தேர்வுகள்'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-300 p-3.5">
          <div className="text-[11px] font-semibold text-slate-500">
            {isEn ? 'Best Score' : 'அதிகபட்ச மதிப்பெண்'}
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 mt-0.5">
            {metrics.bestScorePct !== null ? `${metrics.bestScorePct}%` : '—'}
          </div>
          <div className="text-[11px] text-slate-600 tabular-nums mt-0.5">
            {metrics.bookmarkCount} {isEn ? 'Bookmarks' : 'முக்கிய வினாக்கள்'}
          </div>
        </div>
      </div>

      {/* Section-wise Mastery Table */}
      <section className="space-y-2 print-break-avoid">
        <h2 className="text-sm font-extrabold text-slate-900">
          {isEn ? 'Section-wise Mastery' : 'பகுதி வாரியான முன்னேற்றம்'}
        </h2>
        <table className="w-full text-xs border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100 text-slate-800">
              <th className="border border-slate-300 px-3 py-2 text-left">
                {isEn ? 'Section / Part' : 'பகுதி'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Learned' : 'கற்றது'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Total Questions' : 'மொத்த வினாக்கள்'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Completion %' : 'நிறைவு %'}
              </th>
            </tr>
          </thead>
          <tbody>
            {metrics.sectionStats.map((sec) => (
              <tr key={sec.mark}>
                <td className="border border-slate-300 px-3 py-1.5 font-semibold">{sec.label}</td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums">
                  {sec.completed}
                </td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums">
                  {sec.total}
                </td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums font-bold">
                  {sec.pct}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Mock Test History Table */}
      <section className="space-y-2 print-break-avoid">
        <h2 className="text-sm font-extrabold text-slate-900">
          {isEn ? 'Mock Test History' : 'மாதிரித் தேர்வு வரலாறு'}
        </h2>
        {metrics.sortedHistory.length === 0 ? (
          <div className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            {isEn
              ? 'No mock tests recorded yet for this standard. Attempt practice tests in the Mock Test section to populate test scores.'
              : 'இந்த வகுப்புக்கான மாதிரித் தேர்வுகள் இன்னும் பதிவு செய்யப்படவில்லை.'}
          </div>
        ) : (
          <table className="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr className="bg-slate-100 text-slate-800">
                <th className="border border-slate-300 px-2.5 py-2 text-left">
                  {isEn ? 'Date' : 'தேதி'}
                </th>
                <th className="border border-slate-300 px-2.5 py-2 text-left">
                  {isEn ? 'Chapter Scope' : 'பாடம்'}
                </th>
                <th className="border border-slate-300 px-2.5 py-2 text-left">
                  {isEn ? 'Marks Type' : 'பிரிவு'}
                </th>
                <th className="border border-slate-300 px-2.5 py-2 text-right">
                  {isEn ? 'Correct' : 'சரியானவை'}
                </th>
                <th className="border border-slate-300 px-2.5 py-2 text-right">
                  {isEn ? 'Marks' : 'மதிப்பெண்'}
                </th>
                <th className="border border-slate-300 px-2.5 py-2 text-right">
                  {isEn ? 'Score %' : 'சதவீதம்'}
                </th>
              </tr>
            </thead>
            <tbody>
              {metrics.sortedHistory.map((item) => (
                <tr key={item.id}>
                  <td className="border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums">
                    {new Date(item.dateIso).toLocaleDateString(isEn ? 'en-IN' : 'ta-IN')}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 font-semibold">
                    {item.lessonFilter === 'all'
                      ? isEn
                        ? 'All Chapters'
                        : 'அனைத்து பாடங்கள்'
                      : isEn
                        ? `Chapter ${item.lessonFilter}`
                        : `பாடம் ${item.lessonFilter}`}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {item.marksFilter === 'all'
                      ? isEn
                        ? 'Mixed'
                        : 'கலப்பு'
                      : isEn
                        ? `${item.marksFilter} Mark${item.marksFilter === 1 ? '' : 's'}`
                        : `${item.marksFilter} மதிப்பெண்`}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-right font-mono tabular-nums">
                    {item.correctCount} / {item.totalQuestions}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-right font-mono tabular-nums">
                    {item.earnedMarks} / {item.totalMarks}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 text-right font-mono tabular-nums font-bold text-emerald-700">
                    {item.percentage}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Chapter-wise Progress Table */}
      <section className="space-y-2">
        <h2 className="text-sm font-extrabold text-slate-900">
          {isEn ? 'Chapter-wise Syllabus Progress' : 'பாடம் வாரியான கற்றல் முன்னேற்றம்'}
        </h2>
        <table className="w-full text-xs border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100 text-slate-800">
              <th className="border border-slate-300 px-3 py-2 text-left">
                {isEn ? 'Chapter' : 'பாடம்'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Learned' : 'கற்றது'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Total' : 'மொத்தம்'}
              </th>
              <th className="border border-slate-300 px-3 py-2 text-right">
                {isEn ? 'Progress %' : 'முன்னேற்றம் %'}
              </th>
            </tr>
          </thead>
          <tbody>
            {metrics.chapterStats.map((ch) => (
              <tr key={ch.id}>
                <td className="border border-slate-300 px-3 py-1.5 font-medium">{ch.label}</td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums">
                  {ch.completed}
                </td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums">
                  {ch.total}
                </td>
                <td className="border border-slate-300 px-3 py-1.5 text-right font-mono tabular-nums font-bold">
                  {ch.pct}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Study Focus Recommendation */}
      {metrics.lowestChapter && (
        <div className="print-break-avoid rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-700">
          <div className="font-bold text-slate-900 mb-0.5">
            {isEn ? 'Next Recommended Focus' : 'அடுத்த பரிந்துரைக்கப்படும் பாடம்'}
          </div>
          <p>
            {isEn
              ? `Review ${metrics.lowestChapter.label} (${metrics.lowestChapter.pct}% completed) using the Quick-Revision Summary and attempt a 1-Mark Mock Test.`
              : `${metrics.lowestChapter.label} (${metrics.lowestChapter.pct}% நிறைவு) பாடத்தின் விரைவு மீள்பார்வையைப் படித்து மாதிரித் தேர்வு எழுதவும்.`}
          </p>
        </div>
      )}
    </div>
  );
};

export const ReportCardModal: React.FC<ReportCardModalProps> = ({
  isOpen,
  onClose,
  standard,
  medium,
  subject,
  allQuestions,
  lessonsMeta,
  completedIds,
  bookmarkedIds,
  testHistory,
}) => {
  const isEn = medium === 'en';
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(REPORT_META_KEY);
      if (!saved) return '';
      return JSON.parse(saved).studentName || '';
    } catch {
      return '';
    }
  });
  const [schoolName, setSchoolName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(REPORT_META_KEY);
      if (!saved) return '';
      return JSON.parse(saved).schoolName || '';
    } catch {
      return '';
    }
  });
  const [exportingPdf, setExportingPdf] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(REPORT_META_KEY, JSON.stringify({ studentName, schoolName }));
    } catch {
      // ignore storage quota errors
    }
  }, [studentName, schoolName]);

  useEffect(() => {
    if (!isOpen) return;
    setStatusMessage(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const metrics = useMemo(
    () =>
      buildReportCardMetrics({
        standard,
        medium,
        subject,
        studentName,
        schoolName,
        allQuestions,
        lessonsMeta,
        completedIds,
        bookmarkedIds,
        testHistory,
      }),
    [
      standard,
      medium,
      subject,
      studentName,
      schoolName,
      allQuestions,
      lessonsMeta,
      completedIds,
      bookmarkedIds,
      testHistory,
    ]
  );

  if (!isOpen) return null;

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    setStatusMessage(null);
    const res = await exportReportCardPdf({
      standard,
      medium,
      subject,
      studentName,
      schoolName,
      allQuestions,
      lessonsMeta,
      completedIds,
      bookmarkedIds,
      testHistory,
    });
    setExportingPdf(false);
    if (res.ok) {
      setStatusMessage(
        isEn ? `Report Card PDF downloaded: ${res.filename}` : `அறிக்கை PDF பதிவிறக்கப்பட்டது: ${res.filename}`
      );
    } else {
      setStatusMessage(
        res.error || (isEn ? 'Failed to generate Report Card PDF.' : 'PDF உருவாக்குவதில் பிழை ஏற்பட்டது.')
      );
    }
  };

  const handleNativePrint = () => {
    setStatusMessage(
      isEn
        ? 'If the browser Print Dialog does not open, click "Download PDF" above.'
        : 'அச்சுப் பெட்டி (Print Dialog) திறக்கவில்லை என்றால், மேலே உள்ள "Download PDF" பொத்தானைப் பயன்படுத்தவும்.'
    );
    try {
      window.print();
    } catch {
      // ignore if sandboxed
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/70 backdrop-blur-xs no-print"
        role="dialog"
        aria-modal="true"
        aria-label={isEn ? 'Printable PDF Report Card Preview' : 'மதிப்பெண் அறிக்கை முன்னோட்டம்'}
      >
        <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
          {/* Modal Top Controls */}
          <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
                {isEn ? 'Performance Report Card (A4)' : 'கற்றல் முன்னேற்ற அறிக்கை (A4)'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {isEn
                  ? `${metrics.overallPct}% Syllabus Mastery · ${metrics.testsCount} Mock Tests`
                  : `${metrics.overallPct}% பாடத்திட்ட நிறைவு · ${metrics.testsCount} மாதிரித் தேர்வுகள்`}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={exportingPdf}
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                {exportingPdf ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                    <span>{isEn ? 'Generating PDF...' : 'PDF உருவாகிறது...'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Download PDF' : 'PDF பதிவிறக்கு'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNativePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Print' : 'அச்சிடு'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? 'Close' : 'மூடு'}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[38px] min-w-[38px] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Personalization Bar */}
          <div className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
            <label className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {isEn ? 'Student Name:' : 'மாணவர் பெயர்:'}
              </span>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={isEn ? 'Optional (e.g. Karthik R.)' : 'விருப்பம் (எ.கா. கார்த்திக்)'}
                className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
            <label className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {isEn ? 'School / Class:' : 'பள்ளி / வகுப்பு:'}
              </span>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder={isEn ? 'Optional (e.g. GHSS Pannaipuram)' : 'விருப்பம் (பள்ளி பெயர்)'}
                className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
          </div>

          {/* Status Feedback Strip */}
          {statusMessage && (
            <div className="bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200 dark:border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Scrollable A4 Preview */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-6">
            <div className="max-w-[820px] mx-auto bg-white text-slate-900 rounded-xl shadow-md border border-slate-200 p-5 sm:p-9">
              <ReportSheetContent
                standard={standard}
                medium={medium}
                subject={subject}
                studentName={studentName}
                schoolName={schoolName}
                metrics={metrics}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Print-Only Portal on document.body */}
      {createPortal(
        <div id="report-print-root" className="hidden print-only bg-white text-slate-900 p-4">
          <ReportSheetContent
            standard={standard}
            medium={medium}
            subject={subject}
            studentName={studentName}
            schoolName={schoolName}
            metrics={metrics}
          />
        </div>,
        document.body
      )}
    </>
  );
};
