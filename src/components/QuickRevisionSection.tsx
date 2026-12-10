import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
} from 'lucide-react';
import { LessonMeta, LessonQuickRevision, Medium } from '../types/cs';

interface QuickRevisionSectionProps {
  lesson: LessonMeta;
  revision?: LessonQuickRevision;
  medium: Medium;
}

export const QuickRevisionSection: React.FC<QuickRevisionSectionProps> = ({
  lesson,
  revision,
  medium,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const isEn = medium === 'en';

  if (!revision) return null;

  const concepts = isEn ? revision.keyConceptsEn : revision.keyConceptsTa;
  const examTip = isEn ? revision.examTipsEn : revision.examTipsTa;
  const topics = isEn ? lesson.topicsEn : lesson.topics;

  const handleCopyCode = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIdx(idx);
      window.setTimeout(() => {
        setCopiedIdx((prev) => (prev === idx ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API may be restricted in some sandbox contexts
    }
  };

  return (
    <section
      aria-label={isEn ? 'Quick-Revision Summary' : 'விரைவு மீள்பார்வைச் சுருக்கம்'}
      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
    >
      {/* Header Row */}
      <div className="px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              {isEn
                ? 'Quick-Revision Summary · Key Concepts & Syntax'
                : 'விரைவு மீள்பார்வை · முக்கியக் கருத்துக்கள் & தொடரியல்'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              {concepts.length} {isEn ? 'Key Concepts' : 'முக்கியக் கருத்துக்கள்'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {revision.syntaxReminders.length}{' '}
              {isEn ? 'Syntax & Formula Reminders' : 'தொடரியல் குறிப்புகள்'}
            </span>
            {topics.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-md">{topics.join(' / ')}</span>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors min-h-[38px] whitespace-nowrap shrink-0"
        >
          {isOpen ? (
            <>
              <ChevronUp className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Hide Summary' : 'சுருக்கத்தை மறை'}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Show Summary' : 'சுருக்கத்தைக் காட்டு'}</span>
            </>
          )}
        </button>
      </div>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Key Programming / Syllabus Concepts */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wide">
              {isEn ? 'Key Concepts to Remember' : 'நினைவில் கொள்ள வேண்டிய முக்கியக் கருத்துக்கள்'}
            </h3>
            <ol className="space-y-2.5 divide-y divide-slate-100 dark:divide-slate-800/80">
              {concepts.map((point, idx) => (
                <li
                  key={idx}
                  className="pt-2.5 first:pt-0 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                >
                  <span className="font-mono tabular-nums text-xs font-bold text-violet-600 dark:text-violet-400 mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>

            {examTip && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white">
                  {isEn ? 'Exam Focus: ' : 'தேர்வுக் குறிப்பு: '}
                </span>
                {examTip}
              </div>
            )}
          </div>

          {/* Right: Syntax & Formula Reminders */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wide">
                {isEn ? 'Syntax & Formula Reminders' : 'தொடரியல் & சூத்திர நினைவூட்டல்கள்'}
              </h3>
            </div>

            <div className="space-y-3">
              {revision.syntaxReminders.map((rem, idx) => {
                const label = isEn ? rem.labelEn : rem.labelTa;
                const note = isEn ? rem.noteEn : rem.noteTa;
                const isCopied = copiedIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 overflow-hidden"
                  >
                    <div className="px-3.5 py-2 flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {label}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(rem.code, idx)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        aria-label={isEn ? `Copy ${label}` : `${label} நகலெடு`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-400">
                              {isEn ? 'Copied' : 'நகலெடுக்கப்பட்டது'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{isEn ? 'Copy' : 'நகலெடு'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3.5 text-xs font-mono text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed whitespace-pre">
                      <code>{rem.code}</code>
                    </pre>
                    {note && (
                      <div className="px-3.5 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                        {note}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
