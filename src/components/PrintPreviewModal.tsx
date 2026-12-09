import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileCode,
  FileText,
  Loader2,
  Printer,
  X,
} from 'lucide-react';
import { PrintExamMeta, Question } from '../types/cs';
import {
  exportQuestionPaperDoc,
  exportQuestionPaperHtml,
  exportQuestionPaperPdf,
} from '../utils/paperExport';
import { PrintSheetContent } from './PrintSheet';

export type PrintModalAction = 'preview' | 'print' | 'pdf';

interface PrintPreviewModalProps {
  isOpen: boolean;
  title: string;
  questions: Question[];
  withAnswers: boolean;
  examMeta?: PrintExamMeta;
  autoAction?: PrintModalAction;
  actionNonce?: number;
  onToggleWithAnswers: (next: boolean) => void;
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  isOpen,
  title,
  questions,
  withAnswers,
  examMeta,
  autoAction = 'preview',
  actionNonce = 0,
  onToggleWithAnswers,
  onClose,
}) => {
  const [exportingPdf, setExportingPdf] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const isEn = (examMeta?.medium ?? 'ta') === 'en';

  useEffect(() => {
    if (!isOpen) return;
    setStatusMessage(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || questions.length === 0) return;
    if (autoAction === 'pdf') {
      const timer = window.setTimeout(async () => {
        setExportingPdf(true);
        const res = await exportQuestionPaperPdf({ title, questions, withAnswers, examMeta });
        setExportingPdf(false);
        if (res.ok) {
          setStatusMessage(
            isEn ? `PDF downloaded: ${res.filename}` : `PDF பதிவிறக்கப்பட்டது: ${res.filename}`
          );
        } else {
          setStatusMessage(
            res.error || (isEn ? 'Failed to generate PDF.' : 'PDF பதிவிறக்கத்தில் பிழை ஏற்பட்டது.')
          );
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    if (autoAction === 'print') {
      const timer = window.setTimeout(() => {
        setStatusMessage(
          isEn
            ? 'If the browser Print Dialog does not open, use "Download PDF" or "Word (.doc)".'
            : 'உலாவியில் அச்சுப் பெட்டி (Print Dialog) திறக்கவில்லை என்றால், "PDF பதிவிறக்கு" அல்லது "Word (.doc)" பொத்தானைப் பயன்படுத்தவும்.'
        );
        try {
          window.print();
        } catch {
          // ignore if blocked by iframe sandbox
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, autoAction, actionNonce, title, questions, withAnswers, examMeta, isEn]);

  if (!isOpen || questions.length === 0) return null;

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    setStatusMessage(null);
    const res = await exportQuestionPaperPdf({ title, questions, withAnswers, examMeta });
    setExportingPdf(false);
    if (res.ok) {
      setStatusMessage(
        isEn ? `PDF downloaded: ${res.filename}` : `PDF பதிவிறக்கப்பட்டது: ${res.filename}`
      );
    } else {
      setStatusMessage(
        res.error || (isEn ? 'Failed to generate PDF.' : 'PDF பதிவிறக்கத்தில் பிழை ஏற்பட்டது.')
      );
    }
  };

  const handleDownloadDoc = () => {
    const filename = exportQuestionPaperDoc({ title, questions, withAnswers, examMeta });
    setStatusMessage(
      isEn ? `Word (.doc) downloaded: ${filename}` : `Word (.doc) பதிவிறக்கப்பட்டது: ${filename}`
    );
  };

  const handleDownloadHtml = () => {
    const filename = exportQuestionPaperHtml({ title, questions, withAnswers, examMeta });
    setStatusMessage(
      isEn ? `HTML paper downloaded: ${filename}` : `HTML வினாத்தாள் பதிவிறக்கப்பட்டது: ${filename}`
    );
  };

  const handleNativePrint = () => {
    setStatusMessage(
      isEn
        ? 'If the browser Print Dialog does not open, use "Download PDF" or "Word (.doc)".'
        : 'அச்சுப் பெட்டி (Print Dialog) திறக்கவில்லை என்றால், "PDF பதிவிறக்கு" அல்லது "Word (.doc)" பொத்தானைப் பயன்படுத்தவும்.'
    );
    try {
      window.print();
    } catch {
      // ignore if sandboxed iframe blocks window.print()
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/70 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Print and Download Preview' : 'வினாத்தாள் அச்சிடு மற்றும் பதிவிறக்க முன்னோட்டம்'}
    >
      <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Modal Controls */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate">
              {isEn ? 'Print & Download Preview (A4)' : 'அச்சிடு & பதிவிறக்க முன்னோட்டம் (A4)'}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {isEn
                ? `${questions.length} Questions · ${withAnswers ? 'With Answer Key' : 'Questions Only'}`
                : `${questions.length} வினாக்கள் · ${withAnswers ? 'விடைக்குறிப்புடன்' : 'வினாக்கள் மட்டும்'}`}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWithAnswers(!withAnswers)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 min-h-[38px] whitespace-nowrap shrink-0"
            >
              {withAnswers ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Hide Answers' : 'விடைகளை மறை'}</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'With Answers' : 'விடைக்குறிப்புடன்'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={exportingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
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
              onClick={handleDownloadDoc}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Word (.doc)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
            >
              <FileCode className="w-3.5 h-3.5 shrink-0" />
              <span>HTML</span>
            </button>

            <button
              type="button"
              onClick={handleNativePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-bold min-h-[38px] whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Print' : 'அச்சிடு (Print)'}</span>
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

        {/* Status Feedback Strip */}
        {statusMessage && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200 dark:border-emerald-800 px-4 py-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Scrollable A4 Paper Preview */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
          <div className="max-w-[820px] mx-auto bg-white text-slate-900 rounded-xl shadow-md border border-slate-200 p-5 sm:p-9">
            <PrintSheetContent
              title={title}
              questions={questions}
              withAnswers={withAnswers}
              examMeta={examMeta}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
