import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  ListPlus,
  Minus,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Shuffle,
  Trash2,
} from 'lucide-react';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  PrintExamMeta,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';
import { DiagramRenderer } from './DiagramRenderer';
import { PrintModalAction } from './PrintPreviewModal';

interface CustomQuestionPaperViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  onPrintRequest: (
    questions: Question[],
    title: string,
    withAnswers: boolean,
    examMeta?: PrintExamMeta,
    autoAction?: PrintModalAction
  ) => void;
}

type PaperPreset = 25 | 50 | 70 | 'custom';
type BuilderTab = 'preview' | 'picker';

interface MarkCounts {
  1: number;
  2: number;
  3: number;
  5: number;
}

const PRESET_CONFIGS: Record<
  Medium,
  Record<25 | 50 | 70, { counts: MarkCounts; title: string; duration: string }>
> = {
  ta: {
    25: {
      counts: { 1: 5, 2: 3, 3: 3, 5: 1 },
      title: 'அலகுத் தேர்வு வினாத்தாள் (25 மதிப்பெண்கள்)',
      duration: '45 நிமிடங்கள்',
    },
    50: {
      counts: { 1: 10, 2: 5, 3: 5, 5: 3 },
      title: 'இடைப்பருவத் தேர்வு வினாத்தாள் (50 மதிப்பெண்கள்)',
      duration: '1 மணி 30 நிமிடங்கள்',
    },
    70: {
      counts: { 1: 15, 2: 6, 3: 6, 5: 5 },
      title: 'முழுத் தேர்வு மாதிரி வினாத்தாள் (70 மதிப்பெண்கள்)',
      duration: '3 மணி நேரம்',
    },
  },
  en: {
    25: {
      counts: { 1: 5, 2: 3, 3: 3, 5: 1 },
      title: 'Unit Test Question Paper (25 Marks)',
      duration: '45 Minutes',
    },
    50: {
      counts: { 1: 10, 2: 5, 3: 5, 5: 3 },
      title: 'Mid-Term Exam Question Paper (50 Marks)',
      duration: '1 Hour 30 Minutes',
    },
    70: {
      counts: { 1: 15, 2: 6, 3: 6, 5: 5 },
      title: 'Full Portion Model Question Paper (70 Marks)',
      duration: '3 Hours',
    },
  },
};

const PART_INFO: Record<
  Medium,
  Record<MarkCategory, { label: string; shortLabel: string; accentClass: string }>
> = {
  ta: {
    1: {
      label: 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
      shortLabel: 'பகுதி - அ (1 ம.)',
      accentClass: 'text-violet-700 dark:text-violet-300',
    },
    2: {
      label: 'பகுதி - ஆ : குறு வினாக்கள்',
      shortLabel: 'பகுதி - ஆ (2 ம.)',
      accentClass: 'text-blue-700 dark:text-blue-300',
    },
    3: {
      label: 'பகுதி - இ : சிறு வினாக்கள்',
      shortLabel: 'பகுதி - இ (3 ம.)',
      accentClass: 'text-emerald-700 dark:text-emerald-300',
    },
    5: {
      label: 'பகுதி - ஈ : நெடு வினாக்கள்',
      shortLabel: 'பகுதி - ஈ (5 ம.)',
      accentClass: 'text-pink-700 dark:text-pink-300',
    },
  },
  en: {
    1: {
      label: 'SECTION – A : Choose the correct answer',
      shortLabel: 'SECTION – A (1M)',
      accentClass: 'text-violet-700 dark:text-violet-300',
    },
    2: {
      label: 'SECTION – B : Very Short Answers',
      shortLabel: 'SECTION – B (2M)',
      accentClass: 'text-blue-700 dark:text-blue-300',
    },
    3: {
      label: 'SECTION – C : Short Answers',
      shortLabel: 'SECTION – C (3M)',
      accentClass: 'text-emerald-700 dark:text-emerald-300',
    },
    5: {
      label: 'SECTION – D : Explain in detail',
      shortLabel: 'SECTION – D (5M)',
      accentClass: 'text-pink-700 dark:text-pink-300',
    },
  },
};

const PART_INFO_CA_EN: Record<
  MarkCategory,
  { label: string; shortLabel: string; accentClass: string }
> = {
  1: {
    label: 'PART – I : Choose the correct answer',
    shortLabel: 'PART – I (1M)',
    accentClass: 'text-violet-700 dark:text-violet-300',
  },
  2: {
    label: 'PART – II : Very Short Answers',
    shortLabel: 'PART – II (2M)',
    accentClass: 'text-blue-700 dark:text-blue-300',
  },
  3: {
    label: 'PART – III : Short Answers',
    shortLabel: 'PART – III (3M)',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
  },
  5: {
    label: 'PART – IV : Explain in detail',
    shortLabel: 'PART – IV (5M)',
    accentClass: 'text-pink-700 dark:text-pink-300',
  },
};

const PART_INFO_CS12_EN: Record<
  MarkCategory,
  { label: string; shortLabel: string; accentClass: string }
> = {
  1: {
    label: 'PART – I : Choose the best answer',
    shortLabel: 'PART – I (1M)',
    accentClass: 'text-violet-700 dark:text-violet-300',
  },
  2: {
    label: 'PART – II : Answer the following questions',
    shortLabel: 'PART – II (2M)',
    accentClass: 'text-blue-700 dark:text-blue-300',
  },
  3: {
    label: 'PART – III : Answer the following questions',
    shortLabel: 'PART – III (3M)',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
  },
  5: {
    label: 'PART – IV : Answer the following questions',
    shortLabel: 'PART – IV (5M)',
    accentClass: 'text-pink-700 dark:text-pink-300',
  },
};

const PART_INFO_CA12_EN: Record<
  MarkCategory,
  { label: string; shortLabel: string; accentClass: string }
> = {
  1: {
    label: 'PART – I : Choose the best answer',
    shortLabel: 'PART – I (1M)',
    accentClass: 'text-violet-700 dark:text-violet-300',
  },
  2: {
    label: 'PART – II : Short Answers',
    shortLabel: 'PART – II (2M)',
    accentClass: 'text-blue-700 dark:text-blue-300',
  },
  3: {
    label: 'PART – III : Explain in Brief Answer',
    shortLabel: 'PART – III (3M)',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
  },
  5: {
    label: 'PART – IV : Explain in detail',
    shortLabel: 'PART – IV (5M)',
    accentClass: 'text-pink-700 dark:text-pink-300',
  },
};

const PART_INFO_CA12_TA: Record<
  MarkCategory,
  { label: string; shortLabel: string; accentClass: string }
> = {
  1: {
    label: 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)',
    shortLabel: 'பகுதி - அ : I (1 ம.)',
    accentClass: 'text-violet-700 dark:text-violet-300',
  },
  2: {
    label: 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)',
    shortLabel: 'பகுதி - ஆ : II (2 ம.)',
    accentClass: 'text-blue-700 dark:text-blue-300',
  },
  3: {
    label: 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)',
    shortLabel: 'பகுதி - இ : III (3 ம.)',
    accentClass: 'text-emerald-700 dark:text-emerald-300',
  },
  5: {
    label: 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)',
    shortLabel: 'பகுதி - ஈ : IV (5 ம.)',
    accentClass: 'text-pink-700 dark:text-pink-300',
  },
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generatePaperIds(
  allQuestions: Question[],
  lessonIds: number[],
  counts: MarkCounts
): string[] {
  const lessonSet = new Set(lessonIds);
  const pool = allQuestions.filter((q) => lessonSet.has(q.lessonId));
  const picked: string[] = [];

  ([1, 2, 3, 5] as MarkCategory[]).forEach((mark) => {
    const target = Math.max(0, counts[mark]);
    const candidates = shuffleArray(pool.filter((q) => q.marks === mark));
    candidates.slice(0, target).forEach((q) => picked.push(q.id));
  });

  return picked;
}

function buildCountsForTotalMarks(
  targetTotal: number,
  available: Record<MarkCategory, number>
): MarkCounts {
  const safeTarget = Math.max(1, Math.min(500, Math.round(targetTotal)));
  let rem = safeTarget;

  // Approximate balanced distribution: ~22% 1m, ~20% 2m, ~25% 3m, ~33% 5m
  let c5 = Math.min(available[5], Math.floor((safeTarget * 0.34) / 5));
  rem -= c5 * 5;

  let c3 = Math.min(available[3], Math.floor((safeTarget * 0.25) / 3));
  rem -= c3 * 3;

  let c2 = Math.min(available[2], Math.floor((safeTarget * 0.2) / 2));
  rem -= c2 * 2;

  let c1 = Math.min(available[1], rem);
  rem -= c1;

  // Fill any remaining marks greedily with 5, 3, 2, 1 where available
  while (rem > 0) {
    if (rem >= 5 && c5 < available[5]) {
      c5 += 1;
      rem -= 5;
    } else if (rem >= 3 && c3 < available[3]) {
      c3 += 1;
      rem -= 3;
    } else if (rem >= 2 && c2 < available[2]) {
      c2 += 1;
      rem -= 2;
    } else if (c1 < available[1]) {
      c1 += 1;
      rem -= 1;
    } else if (rem >= 2 && c2 < available[2]) {
      c2 += 1;
      rem -= 2;
    } else {
      break;
    }
  }

  return { 1: c1, 2: c2, 3: c3, 5: c5 };
}

export const CustomQuestionPaperView: React.FC<CustomQuestionPaperViewProps> = ({
  allQuestions,
  lessonsMeta,
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  onPrintRequest,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdShortEn = standard === '12' ? '12th' : '11th';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const allLessonIds = useMemo(() => lessonsMeta.map((l) => l.id), [lessonsMeta]);
  const storageKey =
    subject === 'ca'
      ? isEn
        ? `tn${standard}ca_en_custom_paper_v1`
        : `tn${standard}ca_tm_custom_paper_v1`
      : isEn
        ? `tn${standard}cs_en_custom_paper_v1`
        : `tn${standard}cs_tm_custom_paper_v1`;
  const presets = PRESET_CONFIGS[medium];
  const partsInfo =
    isCa12En
      ? PART_INFO_CA12_EN
      : isEn && isCa
        ? PART_INFO_CA_EN
        : isEn && standard === '12'
          ? PART_INFO_CS12_EN
          : isCa12Ta
            ? PART_INFO_CA12_TA
            : PART_INFO[medium];

  const savedState = useMemo(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, [storageKey]);

  const [preset, setPreset] = useState<PaperPreset>(savedState?.preset ?? 25);
  const [schoolName, setSchoolName] = useState<string>(savedState?.schoolName ?? '');
  const [examTitle, setExamTitle] = useState<string>(
    savedState?.examTitle ?? presets[25].title
  );
  const [duration, setDuration] = useState<string>(
    savedState?.duration ?? presets[25].duration
  );
  const [selectedLessonIds, setSelectedLessonIds] = useState<number[]>(() => {
    const validLessonSet = new Set(allLessonIds);
    if (Array.isArray(savedState?.selectedLessonIds)) {
      const filtered = savedState.selectedLessonIds.filter((id: number) => validLessonSet.has(id));
      if (filtered.length > 0) return filtered;
    }
    return allLessonIds;
  });
  const [counts, setCounts] = useState<MarkCounts>(
    savedState?.counts ?? presets[25].counts
  );
  const [customMarksInput, setCustomMarksInput] = useState<string>(
    savedState?.customMarksInput ?? '35'
  );
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (Array.isArray(savedState?.selectedIds)) {
      const validIds = new Set(allQuestions.map((q) => q.id));
      return savedState.selectedIds.filter((id: string) => validIds.has(id));
    }
    return generatePaperIds(allQuestions, allLessonIds, presets[25].counts);
  });

  const [activeTab, setActiveTab] = useState<BuilderTab>('preview');
  const [showAnswersInPreview, setShowAnswersInPreview] = useState<boolean>(false);

  // Picker filters
  const [pickerLesson, setPickerLesson] = useState<number | 'all'>('all');
  const [pickerMarks, setPickerMarks] = useState<MarkCategory | 'all'>('all');
  const [pickerSearch, setPickerSearch] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          preset,
          schoolName,
          examTitle,
          duration,
          selectedLessonIds,
          counts,
          customMarksInput,
          selectedIds,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    storageKey,
    preset,
    schoolName,
    examTitle,
    duration,
    selectedLessonIds,
    counts,
    customMarksInput,
    selectedIds,
  ]);

  const questionMap = useMemo(() => {
    const map = new Map<string, Question>();
    allQuestions.forEach((q) => map.set(q.id, q));
    return map;
  }, [allQuestions]);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const selectedLessonSet = useMemo(() => new Set(selectedLessonIds), [selectedLessonIds]);

  const availableByMark = useMemo(() => {
    const scoped = allQuestions.filter((q) => selectedLessonSet.has(q.lessonId));
    return {
      1: scoped.filter((q) => q.marks === 1).length,
      2: scoped.filter((q) => q.marks === 2).length,
      3: scoped.filter((q) => q.marks === 3).length,
      5: scoped.filter((q) => q.marks === 5).length,
    };
  }, [allQuestions, selectedLessonSet]);

  const selectedQuestions = useMemo(() => {
    return selectedIds
      .map((id) => questionMap.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [selectedIds, questionMap]);

  const orderedQuestionsForPaper = useMemo(() => {
    const out: Question[] = [];
    ([1, 2, 3, 5] as MarkCategory[]).forEach((m) => {
      selectedQuestions.filter((q) => q.marks === m).forEach((q) => out.push(q));
    });
    return out;
  }, [selectedQuestions]);

  const actualCounts: MarkCounts = useMemo(
    () => ({
      1: selectedQuestions.filter((q) => q.marks === 1).length,
      2: selectedQuestions.filter((q) => q.marks === 2).length,
      3: selectedQuestions.filter((q) => q.marks === 3).length,
      5: selectedQuestions.filter((q) => q.marks === 5).length,
    }),
    [selectedQuestions]
  );

  const actualTotalMarks = useMemo(
    () => selectedQuestions.reduce((sum, q) => sum + q.marks, 0),
    [selectedQuestions]
  );

  const plannedTotalMarks =
    counts[1] * 1 + counts[2] * 2 + counts[3] * 3 + counts[5] * 5;

  const pickerFilteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (pickerLesson !== 'all' && q.lessonId !== pickerLesson) return false;
      if (pickerMarks !== 'all' && q.marks !== pickerMarks) return false;
      if (pickerSearch.trim()) {
        const query = pickerSearch.trim().toLowerCase();
        const hay = `${q.question} ${q.questionAfter || ''} ${q.answerText || ''} ${(
          q.answerPoints || []
        ).join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [allQuestions, pickerLesson, pickerMarks, pickerSearch]);

  const handleSelectPreset = (nextPreset: PaperPreset) => {
    setPreset(nextPreset);
    if (nextPreset === 'custom') {
      const mTotal = actualTotalMarks || plannedTotalMarks;
      setExamTitle(
        isEn
          ? `Custom Question Paper (${mTotal} Marks)`
          : `விருப்பத் தேர்வு வினாத்தாள் (${mTotal} மதிப்பெண்கள்)`
      );
      return;
    }
    const cfg = presets[nextPreset];
    setCounts(cfg.counts);
    setExamTitle(cfg.title);
    setDuration(cfg.duration);
    const nextIds = generatePaperIds(allQuestions, selectedLessonIds, cfg.counts);
    setSelectedIds(nextIds);
  };

  const handleUpdateMarkCount = (mark: MarkCategory, delta: number) => {
    setPreset('custom');
    setCounts((prev) => {
      const nextVal = Math.max(0, Math.min(availableByMark[mark], prev[mark] + delta));
      const updated = { ...prev, [mark]: nextVal };
      const newPlanned = updated[1] + updated[2] * 2 + updated[3] * 3 + updated[5] * 5;
      setExamTitle(
        isEn
          ? `Custom Question Paper (${newPlanned} Marks)`
          : `விருப்பத் தேர்வு வினாத்தாள் (${newPlanned} மதிப்பெண்கள்)`
      );
      return updated;
    });
  };

  const handleGenerateCustomTotal = () => {
    const parsed = Number(customMarksInput);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    setPreset('custom');
    const balanced = buildCountsForTotalMarks(parsed, availableByMark);
    setCounts(balanced);
    const nextIds = generatePaperIds(allQuestions, selectedLessonIds, balanced);
    setSelectedIds(nextIds);
    const nextTotal = nextIds.reduce(
      (sum, id) => sum + (questionMap.get(id)?.marks ?? 0),
      0
    );
    setExamTitle(
      isEn
        ? `Custom Question Paper (${nextTotal} Marks)`
        : `விருப்பத் தேர்வு வினாத்தாள் (${nextTotal} மதிப்பெண்கள்)`
    );
    setDuration(
      isEn
        ? nextTotal <= 30
          ? '1 Hour'
          : nextTotal <= 55
            ? '1 Hour 30 Minutes'
            : '3 Hours'
        : nextTotal <= 30
          ? '1 மணி நேரம்'
          : nextTotal <= 55
            ? '1 மணி 30 நிமிடங்கள்'
            : '3 மணி நேரம்'
    );
  };

  const handleRegeneratePaper = () => {
    const nextIds = generatePaperIds(allQuestions, selectedLessonIds, counts);
    setSelectedIds(nextIds);
  };

  const handleToggleLesson = (lessonId: number) => {
    setSelectedLessonIds((prev) => {
      if (prev.includes(lessonId)) {
        if (prev.length === 1) return prev; // Keep at least 1 lesson selected
        return prev.filter((id) => id !== lessonId);
      }
      return [...prev, lessonId].sort((a, b) => a - b);
    });
  };

  const handleSwapQuestion = (q: Question) => {
    const pool = allQuestions.filter(
      (cand) =>
        cand.marks === q.marks &&
        selectedLessonSet.has(cand.lessonId) &&
        !selectedIdSet.has(cand.id)
    );
    if (pool.length === 0) return;
    const replacement = pool[Math.floor(Math.random() * pool.length)];
    setSelectedIds((prev) => prev.map((id) => (id === q.id ? replacement.id : id)));
  };

  const handleToggleQuestionInPaper = (qId: string) => {
    setPreset('custom');
    setSelectedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleClearPaper = () => {
    setPreset('custom');
    setSelectedIds([]);
  };

  const handlePrintPaper = (withAnswers: boolean, autoAction: PrintModalAction = 'preview') => {
    if (orderedQuestionsForPaper.length === 0) return;
    onPrintRequest(
      orderedQuestionsForPaper,
      examTitle || (isEn ? 'Custom Question Paper' : 'தனிப்பயன் வினாத்தாள்'),
      withAnswers,
      {
        schoolName: schoolName.trim() || undefined,
        examTitle:
          examTitle.trim() ||
          (isCa
            ? isEn
              ? `${stdEn} Computer Applications Question Paper`
              : `${stdTa} கணினி பயன்பாடுகள் வினாத்தாள்`
            : isEn
              ? `${stdEn} Computer Science Question Paper`
              : `${stdTa} கணினி அறிவியல் வினாத்தாள்`),
        duration: duration.trim() || '—',
        groupedByPart: true,
        standard,
        medium,
        subject,
      },
      autoAction
    );
  };

  const shortfallNotice =
    preset !== 'custom' && actualTotalMarks < Number(preset) && selectedQuestions.length > 0;

  let runningPreviewNumber = 0;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#0e7490] to-[#0369a1] text-white px-6 py-7 shadow-md">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 flex-1 min-w-0">
            <div className="text-xs font-bold text-amber-300">
              {isCa
                ? isEn
                  ? `${stdShortEn} Computer Applications · Question Paper Builder · English Medium`
                  : `${stdTa} கணினி பயன்பாடுகள் · வினாத்தாள் வடிவமைப்பாளர் · தமிழ் வழி`
                : isEn
                  ? `${stdShortEn} Computer Science · Question Paper Builder · English Medium`
                  : `${stdTa} கணினி அறிவியல் · வினாத்தாள் வடிவமைப்பாளர் · தமிழ் வழி`}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
              {isEn
                ? 'Custom Question Paper Generator'
                : 'தனிப்பயன் வினாத்தாள் (Custom Question Paper)'}
            </h1>
            <p className="text-sm sm:text-base text-cyan-100">
              {isEn
                ? 'Create 25, 50, 70 Marks or custom-mark question papers with 1, 2, 3 & 5 Mark Book Back questions and export as PDF, Word, or Print.'
                : '25, 50, 70 மதிப்பெண்கள் அல்லது உங்களுக்கு விருப்பப்பட்ட மதிப்பெண்களுக்கு 1, 2, 3, 5 மதிப்பெண் வினாக்களுடன் தேர்வு வினாத்தாளை வடிவமைத்து PDF ஆகப் பதிவிறக்கவும்.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
              role="group"
              aria-label={isEn ? 'Class Standard' : 'வகுப்பு'}
            >
              <button
                type="button"
                onClick={() => onChangeStandard('11')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  standard === '11'
                    ? 'bg-emerald-400 text-slate-950 shadow-xs'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {isEn ? '11th Std' : '11ஆம் வகுப்பு'}
              </button>
              <button
                type="button"
                onClick={() => onChangeStandard('12')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  standard === '12'
                    ? 'bg-emerald-400 text-slate-950 shadow-xs'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {isEn ? '12th Std' : '12ஆம் வகுப்பு'}
              </button>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
              role="group"
              aria-label={isEn ? 'Paper Subject' : 'பாடப்பிரிவு'}
            >
              <button
                type="button"
                onClick={() => onChangeSubject('cs')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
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
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  subject === 'ca'
                    ? 'bg-cyan-400 text-slate-950 shadow-xs'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {isEn ? 'Computer App.' : 'கணினி பயன்பாடுகள்'}
              </button>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20"
              role="group"
              aria-label={isEn ? 'Paper Medium' : 'வினாத்தாள் மொழி வழி'}
            >
              <button
                type="button"
                onClick={() => onChangeMedium('ta')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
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
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  medium === 'en'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                English Medium
              </button>
            </div>
          </div>
        </div>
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
                  ? '12th Standard Computer Science (English & Tamil Medium) and Computer Applications (English & Tamil Medium) question paper builder is ready, or you can switch back to 11th Standard.'
                  : '12ஆம் வகுப்பு கணினி அறிவியல் (தமிழ் & ஆங்கில வழி) மற்றும் கணினி பயன்பாடுகள் (தமிழ் & ஆங்கில வழி) வினாத்தாள் உருவாக்கி தயாராக உள்ளது.'
                : 'Switch to Tamil Medium or Computer Science to generate question papers.'}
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
                12th கணினி பயன்பாடுகள் (தமிழ் வழி)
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
                ? '12th கணினி அறிவியல் (தமிழ் வழி)'
                : '11th கணினி அறிவியல் (தமிழ் வழி)'}
            </button>
            {standard === '12' && (
              <button
                type="button"
                onClick={() => onChangeStandard('11')}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 hover:opacity-90 text-white text-xs font-bold whitespace-nowrap min-h-[38px]"
              >
                {isEn ? 'Switch to 11th Standard' : '11ஆம் வகுப்பிற்கு மாறு'}
              </button>
            )}
          </div>
        </section>
      )}

      {/* Preset Selection + Action Tabs */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-5">
        {/* Preset Selector (25, 50, 70, Custom) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isEn ? '1. Select Question Paper Mark Pattern' : '1. தேர்வு மதிப்பெண் மாதிரியைத் தேர்ந்தெடுக்கவும்'}
            </h2>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {isEn
                ? `Current: ${selectedQuestions.length} Questions · ${actualTotalMarks} Marks`
                : `தற்போது: ${selectedQuestions.length} வினாக்கள் · ${actualTotalMarks} மதிப்பெண்கள்`}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {([25, 50, 70] as const).map((val) => {
              const isActive = preset === val;
              const cfg = presets[val];
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSelectPreset(val)}
                  className={`p-3.5 rounded-xl border text-left transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-cyan-600 border-cyan-600 text-white shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-cyan-400'
                  }`}
                >
                  <div className="text-base font-extrabold font-mono tabular-nums">
                    {isEn ? `${val} Marks` : `${val} மதிப்பெண்கள்`}
                  </div>
                  <div
                    className={`text-xs mt-0.5 tabular-nums ${
                      isActive ? 'text-cyan-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isEn
                      ? `1M(${cfg.counts[1]}) · 2M(${cfg.counts[2]}) · 3M(${cfg.counts[3]}) · 5M(${cfg.counts[5]})`
                      : `1ம(${cfg.counts[1]}) · 2ம(${cfg.counts[2]}) · 3ம(${cfg.counts[3]}) · 5ம(${cfg.counts[5]})`}
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleSelectPreset('custom')}
              className={`p-3.5 rounded-xl border text-left transition-colors min-h-[44px] ${
                preset === 'custom'
                  ? 'bg-cyan-600 border-cyan-600 text-white shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-cyan-400'
              }`}
            >
              <div className="text-base font-extrabold">
                {isEn ? 'Others (Custom)' : 'மற்றவை (விருப்பம்)'}
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  preset === 'custom' ? 'text-cyan-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isEn ? 'Build your own question paper' : 'விருப்பப்பட்ட வினாத்தாளை உருவாக்க'}
              </div>
            </button>
          </div>
        </div>

        {/* Custom Target Total Marks Bar (Visible when 'custom' is active) */}
        {preset === 'custom' && (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {isEn
                  ? 'Auto-Generate by Custom Total Marks'
                  : 'விருப்ப மதிப்பெண் அடிப்படையில் தானாக உருவாக்கவும்'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Enter your desired total marks (e.g., 15, 35, 40, 60, 100) or adjust the 1, 2, 3, 5 mark counts below.'
                  : 'நீங்கள் விரும்பும் மொத்த மதிப்பெண்ணை (எ.கா: 15, 35, 40, 60, 100) உள்ளிடவும் அல்லது கீழே 1, 2, 3, 5 மதிப்பெண் எண்ணிக்கையை மாற்றவும்.'}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <input
                type="number"
                min={1}
                max={300}
                value={customMarksInput}
                onChange={(e) => setCustomMarksInput(e.target.value)}
                aria-label={isEn ? 'Custom total marks' : 'விருப்ப மொத்த மதிப்பெண்'}
                className="w-24 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-mono tabular-nums text-slate-900 dark:text-white min-h-[40px]"
              />
              <button
                type="button"
                onClick={handleGenerateCustomTotal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-bold min-h-[40px] whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Generate Paper' : 'வினாத்தாள் உருவாக்கு'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Exam Metadata Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {isEn ? 'School / Institution Name (Optional)' : 'பள்ளி / நிறுவனத்தின் பெயர் (விருப்பம்)'}
            </label>
            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder={isEn ? 'e.g., Govt. Higher Secondary School' : 'எ.கா: அரசு மேல்நிலைப் பள்ளி'}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {isEn ? 'Exam Title' : 'தேர்வின் தலைப்பு'}
            </label>
            <input
              type="text"
              value={examTitle}
              onChange={(e) => setExamTitle(e.target.value)}
              placeholder={isEn ? 'e.g., First Mid-Term Examination' : 'எ.கா: முதல் இடைப்பருவத் தேர்வு'}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {isEn ? 'Exam Duration' : 'தேர்வு நேரம்'}
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder={isEn ? 'e.g., 1 Hour 30 Minutes' : 'எ.கா: 1 மணி 30 நிமிடங்கள்'}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[40px]"
            />
          </div>
        </div>

        {/* 1, 2, 3, 5 Mark Breakdown Controls */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isEn
                ? '2. Question Count Breakdown (1, 2, 3, 5 Marks)'
                : '2. வினா வகை எண்ணிக்கை (1, 2, 3, 5 மதிப்பெண்கள்)'}
            </h2>
            <span className="text-xs font-bold font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
              {isEn ? `Planned Marks: ${plannedTotalMarks}` : `திட்டமிட்ட மதிப்பெண்: ${plannedTotalMarks}`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {([1, 2, 3, 5] as MarkCategory[]).map((mark) => {
              const avail = availableByMark[mark];
              const count = counts[mark];
              const subMarks = count * mark;

              return (
                <div
                  key={mark}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className={`text-xs font-extrabold ${partsInfo[mark].accentClass}`}>
                        {partsInfo[mark].shortLabel}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                        {isEn ? `Available: ${avail} questions` : `கிடைப்பவை: ${avail} வினாக்கள்`}
                      </div>
                    </div>
                    <div className="text-xs font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
                      {count} × {mark} = {subMarks}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateMarkCount(mark, -1)}
                      disabled={count <= 0}
                      aria-label={isEn ? `Decrease ${mark} mark count` : `${mark} மதிப்பெண் வினா குறை`}
                      className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-base font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateMarkCount(mark, 1)}
                      disabled={count >= avail}
                      aria-label={isEn ? `Increase ${mark} mark count` : `${mark} மதிப்பெண் வினா கூட்டு`}
                      className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lesson Scope Multi-Selector */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isEn
                ? `3. Select Chapters (${selectedLessonIds.length} / ${lessonsMeta.length})`
                : `3. பாடங்களைத் தேர்ந்தெடுக்கவும் (${selectedLessonIds.length} / ${lessonsMeta.length})`}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLessonIds(allLessonIds)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap"
              >
                {isEn ? `All (1–${lessonsMeta.length})` : `அனைத்தும் (1–${lessonsMeta.length})`}
              </button>
              <button
                type="button"
                onClick={() => setSelectedLessonIds(allLessonIds.filter((id) => id <= 8))}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap"
              >
                {isEn ? 'Chapters 1–8' : 'பாடம் 1–8'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedLessonIds(allLessonIds.filter((id) => id >= 9))}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap"
              >
                {standard === '12'
                  ? isCa
                    ? isEn
                      ? `Chapters 9–${lessonsMeta.length} (PHP, Network & E-Commerce)`
                      : `பாடம் 9–${lessonsMeta.length} (PHP, வலையமைப்பு & மின்-வணிகம்)`
                    : isEn
                      ? `Chapters 9–${lessonsMeta.length} (Python & SQL)`
                      : `பாடம் 9–${lessonsMeta.length} (பைத்தான் & SQL)`
                  : isCa
                    ? isEn
                      ? `Chapters 9–${lessonsMeta.length} (Web & JS)`
                      : `பாடம் 9–${lessonsMeta.length} (வலை & JS)`
                    : isEn
                      ? `Chapters 9–${lessonsMeta.length} (C++ / OOP)`
                      : `பாடம் 9–${lessonsMeta.length} (C++ / OOP)`}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {lessonsMeta.map((lesson) => {
              const active = selectedLessonSet.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  title={isEn ? `Chapter ${lesson.id}: ${lesson.titleEn}` : `${lesson.numberLabel}: ${lesson.titleTa}`}
                  onClick={() => handleToggleLesson(lesson.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap min-h-[34px] ${
                    active
                      ? 'bg-slate-900 dark:bg-cyan-600 border-slate-900 dark:border-cyan-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  {isEn ? `Ch. ${lesson.id}` : `பாடம் ${lesson.id}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Row: Auto Generate + Clear + View Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRegeneratePaper}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Generate New Paper' : 'புதிய வினாத்தாள் உருவாக்கு'}</span>
            </button>
            <button
              type="button"
              onClick={handleClearPaper}
              disabled={selectedIds.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 text-xs sm:text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Clear All' : 'அனைத்தையும் நீக்கு'}</span>
            </button>
          </div>

          {/* Workspace Mode Switch: Preview vs Manual Picker */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap min-h-[36px] ${
                activeTab === 'preview'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isEn
                  ? `Paper Preview (${selectedQuestions.length})`
                  : `வினாத்தாள் முன்னோட்டம் (${selectedQuestions.length})`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('picker')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap min-h-[36px] ${
                activeTab === 'picker'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <ListPlus className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? 'Pick Questions' : 'வினாக்களைத் தேர்ந்தெடு'}</span>
            </button>
          </div>
        </div>
      </section>

      {shortfallNotice && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
          {isEn ? (
            <>
              Based on the questions available in the selected chapters,{' '}
              <span className="font-bold font-mono tabular-nums">{actualTotalMarks}</span> marks have
              been selected. Add more chapters to reach the full{' '}
              <span className="font-bold font-mono tabular-nums">{preset}</span> marks.
            </>
          ) : (
            <>
              தேர்ந்தெடுக்கப்பட்ட பாடங்களில் உள்ள வினாக்களின் எண்ணிக்கை அடிப்படையில் தற்போது{' '}
              <span className="font-bold font-mono tabular-nums">{actualTotalMarks}</span>{' '}
              மதிப்பெண்களுக்கு வினாக்கள் அமைக்கப்பட்டுள்ளன. மேலும் பாடங்களைச் சேர்த்தால் முழு{' '}
              <span className="font-bold font-mono tabular-nums">{preset}</span> மதிப்பெண்கள் பெறலாம்.
            </>
          )}
        </div>
      )}

      {/* TAB 1: QUESTION PAPER PREVIEW & PRINT */}
      {activeTab === 'preview' && (
        <section className="space-y-4">
          {/* Print / Export Toolbar */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              {isEn ? 'Question Paper:' : 'தேர்வு வினாத்தாள்:'}{' '}
              <span className="font-bold text-slate-900 dark:text-white">
                {orderedQuestionsForPaper.length} {isEn ? 'Questions' : 'வினாக்கள்'}
              </span>
              {' · '}
              <span className="font-bold text-cyan-700 dark:text-cyan-400">
                {isEn ? `Total ${actualTotalMarks} Marks` : `மொத்தம் ${actualTotalMarks} மதிப்பெண்கள்`}
              </span>
              <span className="hidden sm:inline text-slate-500 dark:text-slate-400">
                {' '}
                {isEn
                  ? `[1M:${actualCounts[1]} · 2M:${actualCounts[2]} · 3M:${actualCounts[3]} · 5M:${actualCounts[5]}]`
                  : `[1ம:${actualCounts[1]} · 2ம:${actualCounts[2]} · 3ம:${actualCounts[3]} · 5ம:${actualCounts[5]}]`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAnswersInPreview((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[38px] whitespace-nowrap shrink-0"
              >
                {showAnswersInPreview ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Hide Answers' : 'விடைகளை மறை'}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Show Answer Key' : 'விடைக்குறிப்பைக் காண்க'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={orderedQuestionsForPaper.length === 0}
                onClick={() => handlePrintPaper(false, 'print')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Print / Preview Paper' : 'வினாத்தாள் அச்சிடு / முன்னோட்டம்'}</span>
              </button>

              <button
                type="button"
                disabled={orderedQuestionsForPaper.length === 0}
                onClick={() => handlePrintPaper(false, 'pdf')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold disabled:opacity-40 min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'Paper PDF' : 'வினாத்தாள் PDF'}</span>
              </button>

              <button
                type="button"
                disabled={orderedQuestionsForPaper.length === 0}
                onClick={() => handlePrintPaper(true, 'pdf')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-bold hover:opacity-90 disabled:opacity-40 min-h-[38px] whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isEn ? 'PDF with Answers' : 'விடைக்குறிப்புடன் PDF'}</span>
              </button>
            </div>
          </div>

          {orderedQuestionsForPaper.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <p className="text-base font-bold text-slate-800 dark:text-slate-100">
                {isEn
                  ? 'No questions are currently in the question paper.'
                  : 'தற்போது வினாத்தாளில் வினாக்கள் எதுவும் இல்லை.'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEn
                  ? 'Click “Generate New Paper” above or switch to “Pick Questions” to manually add questions.'
                  : 'மேலே உள்ள “புதிய வினாத்தாள் உருவாக்கு” பொத்தானை அழுத்தவும் அல்லது “வினாக்களைத் தேர்ந்தெடு” பகுதிக்குச் சென்று விருப்பப்பட்ட வினாக்களைச் சேர்க்கவும்.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleRegeneratePaper}
                  className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold whitespace-nowrap"
                >
                  {isEn ? 'Auto Generate' : 'தானாக உருவாக்கு'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('picker')}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold whitespace-nowrap"
                >
                  {isEn ? 'Pick Questions' : 'வினாக்களைத் தேர்ந்தெடு'}
                </button>
              </div>
            </div>
          ) : (
            /* Formal Question Paper Sheet Preview */
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-xs space-y-6">
              {/* Exam Paper Header */}
              <div className="border-b-2 border-slate-300 dark:border-slate-700 pb-4 text-center space-y-1">
                {schoolName.trim() && (
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {schoolName.trim()}
                  </div>
                )}
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {isCa
                    ? isEn
                      ? `${stdEn} · Computer Applications (English Medium) · Samacheer Kalvi`
                      : `${stdTa} · கணினி பயன்பாடுகள் (தமிழ் வழி) · சமச்சீர் கல்வி`
                    : isEn
                      ? `${stdEn} · Computer Science (English Medium) · Samacheer Kalvi`
                      : `${stdTa} · கணினி அறிவியல் (தமிழ் வழி) · சமச்சீர் கல்வி`}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white pt-0.5">
                  {examTitle ||
                    (isEn ? 'Custom Question Paper' : 'தனிப்பயன் தேர்வு வினாத்தாள்')}
                </h2>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>
                    {isEn ? 'Duration:' : 'நேரம்:'} {duration || '—'}
                  </span>
                  <span className="font-mono tabular-nums">
                    {isEn ? `Total Marks: ${actualTotalMarks}` : `மொத்த மதிப்பெண்கள்: ${actualTotalMarks}`}
                  </span>
                </div>
              </div>

              {/* Grouped by Part (I, II, III, IV) */}
              {([1, 2, 3, 5] as MarkCategory[]).map((mark) => {
                const partQuestions = orderedQuestionsForPaper.filter((q) => q.marks === mark);
                if (partQuestions.length === 0) return null;
                const partTotal = partQuestions.length * mark;

                return (
                  <div key={mark} className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700">
                      <h3 className={`text-sm sm:text-base font-extrabold ${partsInfo[mark].accentClass}`}>
                        {partsInfo[mark].label}
                      </h3>
                      <span className="text-xs font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300">
                        ({partQuestions.length} × {mark} = {partTotal} {isEn ? 'Marks' : 'மதிப்பெண்கள்'})
                      </span>
                    </div>

                    <div className="space-y-4">
                      {partQuestions.map((q) => {
                        runningPreviewNumber += 1;
                        return (
                          <div
                            key={q.id}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 bg-slate-50/40 dark:bg-slate-800/30"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1 flex-1 min-w-0">
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  {isEn
                                    ? `Chapter ${q.lessonId} · ${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}`
                                    : `பாடம் ${q.lessonId} · ${q.marks} மதிப்பெண்`}
                                </div>
                                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
                                  {runningPreviewNumber}. {q.question}
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleSwapQuestion(q)}
                                  title={
                                    isEn
                                      ? 'Swap with another question of the same mark'
                                      : 'இதே மதிப்பெண்ணில் வேறொரு வினாவை மாற்று'
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[34px] whitespace-nowrap"
                                >
                                  <RefreshCw className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">{isEn ? 'Swap' : 'மாற்று'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleQuestionInPaper(q.id)}
                                  title={isEn ? 'Remove from question paper' : 'வினாத்தாளிலிருந்து நீக்கு'}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 min-h-[34px] whitespace-nowrap"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">{isEn ? 'Remove' : 'நீக்கு'}</span>
                                </button>
                              </div>
                            </div>

                            {q.questionCode && (
                              <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 text-xs font-mono overflow-x-auto">
                                <code>{q.questionCode}</code>
                              </pre>
                            )}

                            {q.questionDiagram && (
                              <DiagramRenderer diagramId={q.questionDiagram} medium={medium} />
                            )}

                            {q.questionTables?.map((tbl, tIdx) => (
                              <div
                                key={tIdx}
                                className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700"
                              >
                                <table className="w-full text-left text-xs border-collapse">
                                  <thead className="bg-slate-100 dark:bg-slate-900/60">
                                    <tr>
                                      {tbl.headers.map((h, hi) => (
                                        <th
                                          key={hi}
                                          className="px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 font-bold"
                                        >
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {tbl.rows.map((row, ri) => (
                                      <tr
                                        key={ri}
                                        className="border-b last:border-b-0 border-slate-200 dark:border-slate-700"
                                      >
                                        {row.map((cell, ci) => (
                                          <td key={ci} className="px-3 py-1.5 whitespace-pre-line align-top">
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            ))}

                            {q.questionAfter && (
                              <div className="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line">
                                {q.questionAfter}
                              </div>
                            )}

                            {q.options && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                                {q.options.map((opt, idx) => (
                                  <div key={idx}>
                                    ({opt.label}) {opt.text}
                                  </div>
                                ))}
                              </div>
                            )}

                            {showAnswersInPreview && (
                              <div className="mt-2 pt-2.5 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-1.5">
                                {q.marks === 1 && q.options && q.correctIndex !== undefined && (
                                  <div className="font-bold text-emerald-700 dark:text-emerald-400">
                                    {isEn ? 'Answer:' : 'விடை:'} ({q.options[q.correctIndex].label}){' '}
                                    {q.options[q.correctIndex].text}
                                    {q.explanation ? ` — ${q.explanation}` : ''}
                                  </div>
                                )}
                                {q.answerText && <p className="whitespace-pre-line">{q.answerText}</p>}
                                {q.answerPoints && (
                                  <ul className="list-disc pl-5 space-y-0.5">
                                    {q.answerPoints.map((pt, i) => (
                                      <li key={i}>{pt}</li>
                                    ))}
                                  </ul>
                                )}
                                {q.answerCode && (
                                  <pre className="rounded-lg bg-slate-900 text-slate-100 p-2.5 text-xs font-mono overflow-x-auto">
                                    <code>{q.answerCode}</code>
                                  </pre>
                                )}
                                {q.answerDiagram && (
                                  <DiagramRenderer diagramId={q.answerDiagram} medium={medium} />
                                )}
                                {q.answerTables?.map((tbl, tIdx) => (
                                  <div key={tIdx} className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 mt-1.5">
                                    <table className="w-full text-left text-xs border-collapse">
                                      <thead className="bg-slate-100 dark:bg-slate-900/60">
                                        <tr>
                                          {tbl.headers.map((h, hi) => (
                                            <th key={hi} className="px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 font-bold">
                                              {h}
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {tbl.rows.map((row, ri) => (
                                          <tr key={ri} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700">
                                            {row.map((cell, ci) => (
                                              <td key={ci} className="px-3 py-1.5 whitespace-pre-line align-top">
                                                {cell}
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                ))}
                                {q.answerSections?.map((sec, sIdx) => (
                                  <div key={sIdx} className="pt-1.5 space-y-1">
                                    {sec.heading && <div className="font-bold">{sec.heading}</div>}
                                    {sec.text && <p>{sec.text}</p>}
                                    {sec.points && (
                                      <ul className="list-disc pl-5 space-y-0.5">
                                        {sec.points.map((p, pi) => (
                                          <li key={pi}>{p}</li>
                                        ))}
                                      </ul>
                                    )}
                                    {sec.code && (
                                      <pre className="rounded-lg bg-slate-900 text-slate-100 p-2.5 text-xs font-mono overflow-x-auto">
                                        <code>{sec.code}</code>
                                      </pre>
                                    )}
                                    {sec.diagram && <DiagramRenderer diagramId={sec.diagram} medium={medium} />}
                                    {sec.table && (
                                      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 mt-1">
                                        <table className="w-full text-left text-xs border-collapse">
                                          <thead className="bg-slate-100 dark:bg-slate-900/60">
                                            <tr>
                                              {sec.table.headers.map((h, hi) => (
                                                <th key={hi} className="px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 font-bold">
                                                  {h}
                                                </th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {sec.table.rows.map((row, ri) => (
                                              <tr key={ri} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700">
                                                {row.map((cell, ci) => (
                                                  <td key={ci} className="px-3 py-1.5 whitespace-pre-line align-top">
                                                    {cell}
                                                  </td>
                                                ))}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: MANUAL QUESTION PICKER */}
      {activeTab === 'picker' && (
        <section className="space-y-4">
          {/* Picker Filter Toolbar */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="relative md:col-span-5">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder={isEn ? 'Search questions...' : 'வினாக்களைத் தேடுங்கள்...'}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[42px]"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  value={pickerLesson}
                  onChange={(e) =>
                    setPickerLesson(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  aria-label={isEn ? 'Chapter Filter' : 'பாடம் வடிகட்டி'}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[42px]"
                >
                  <option value="all">
                    {isEn
                      ? `All Chapters (1–${lessonsMeta.length})`
                      : `அனைத்து பாடங்களும் (1–${lessonsMeta.length})`}
                  </option>
                  {lessonsMeta.map((l) => (
                    <option key={l.id} value={l.id}>
                      {isEn ? `Chapter ${l.id} – ${l.titleEn}` : `${l.numberLabel} – ${l.titleTa}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  value={pickerMarks}
                  onChange={(e) =>
                    setPickerMarks(
                      e.target.value === 'all' ? 'all' : (Number(e.target.value) as MarkCategory)
                    )
                  }
                  aria-label={isEn ? 'Marks Filter' : 'மதிப்பெண் வடிகட்டி'}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[42px]"
                >
                  <option value="all">{isEn ? 'All Marks' : 'அனைத்து மதிப்பெண்களும்'}</option>
                  <option value={1}>
                    {isEn
                      ? isCa || standard === '12'
                        ? 'PART – I (1 Mark)'
                        : 'SECTION – A (1 Mark)'
                      : isCa12Ta
                        ? 'பகுதி - அ : I (1 மதிப்பெண்)'
                        : 'பகுதி - அ (1 மதிப்பெண்)'}
                  </option>
                  <option value={2}>
                    {isEn
                      ? isCa12En
                        ? 'PART – II : Short Answers (2M)'
                        : isCa || standard === '12'
                          ? 'PART – II (2 Marks)'
                          : 'SECTION – B (2 Marks)'
                      : isCa12Ta
                        ? 'பகுதி - ஆ : II. மூன்று வரிகளில் (2 மதிப்பெண்கள்)'
                        : 'பகுதி - ஆ (2 மதிப்பெண்)'}
                  </option>
                  <option value={3}>
                    {isEn
                      ? isCa12En
                        ? 'PART – III : Explain in Brief Answer (3M)'
                        : isCa || standard === '12'
                          ? 'PART – III (3 Marks)'
                          : 'SECTION – C (3 Marks)'
                      : isCa12Ta
                        ? 'பகுதி - இ : III. ஒரு பத்தியளவில் (3 மதிப்பெண்கள்)'
                        : 'பகுதி - இ (3 மதிப்பெண்)'}
                  </option>
                  <option value={5}>
                    {isEn
                      ? isCa12En
                        ? 'PART – IV : Explain in detail (5M)'
                        : isCa || standard === '12'
                          ? 'PART – IV (5 Marks)'
                          : 'SECTION – D (5 Marks)'
                      : isCa12Ta
                        ? 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் (5 மதிப்பெண்கள்)'
                        : 'பகுதி - ஈ (5 மதிப்பெண்)'}
                  </option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                {isEn
                  ? `Showing: ${pickerFilteredQuestions.length} · Selected: `
                  : `காண்பிக்கப்படும் வினாக்கள்: ${pickerFilteredQuestions.length} · தேர்ந்தெடுக்கப்பட்டவை: `}
                <span className="font-bold text-slate-900 dark:text-white">
                  {selectedQuestions.length} ({actualTotalMarks} {isEn ? 'Marks' : 'மதிப்பெண்கள்'})
                </span>
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className="text-cyan-700 dark:text-cyan-400 font-bold hover:underline whitespace-nowrap"
              >
                {isEn ? 'View Paper Preview →' : 'வினாத்தாள் முன்னோட்டத்தைக் காண்க →'}
              </button>
            </div>
          </div>

          {/* Picker List */}
          <div className="space-y-3">
            {pickerFilteredQuestions.map((q) => {
              const isAdded = selectedIdSet.has(q.id);
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 bg-white dark:bg-slate-900 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                    isAdded
                      ? 'border-cyan-500 dark:border-cyan-500/80'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {isEn
                        ? `Chapter ${q.lessonId} · ${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}`
                        : `பாடம் ${q.lessonId} · ${q.marks} மதிப்பெண்`}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line leading-relaxed">
                      {q.question}
                    </div>
                    {q.questionCode && (
                      <pre className="mt-1.5 rounded-lg bg-slate-900 text-slate-100 p-2.5 text-xs font-mono overflow-x-auto">
                        <code>{q.questionCode}</code>
                      </pre>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleQuestionInPaper(q.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0 transition-colors ${
                      isAdded
                        ? 'bg-cyan-600 hover:bg-cyan-700 text-white'
                        : 'border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{isEn ? 'Added (Remove)' : 'சேர்க்கப்பட்டது (நீக்கு)'}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 shrink-0" />
                        <span>{isEn ? 'Add to Paper' : 'வினாத்தாளில் சேர்'}</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
