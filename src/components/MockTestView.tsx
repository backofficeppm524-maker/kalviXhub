import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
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
import { DiagramRenderer } from './DiagramRenderer';

interface MockTestViewProps {
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  onChangeStandard: (standard: StandardLevel) => void;
  onChangeMedium: (medium: Medium) => void;
  onChangeSubject: (subject: Subject) => void;
  onSaveResult: (result: MockTestResult) => void;
}

type TestPhase = 'setup' | 'running' | 'result';

interface AnswerRecord {
  question: Question;
  selectedIndex?: number;
  selfScore?: 'correct' | 'wrong';
  isCorrect: boolean;
}

export const MockTestView: React.FC<MockTestViewProps> = ({
  allQuestions,
  lessonsMeta,
  standard,
  medium,
  subject,
  onChangeStandard,
  onChangeMedium,
  onChangeSubject,
  onSaveResult,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const [phase, setPhase] = useState<TestPhase>('setup');
  const [selectedLesson, setSelectedLesson] = useState<number | 'all'>('all');
  const [selectedMarks, setSelectedMarks] = useState<MarkCategory | 'all'>(1);
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [randomize, setRandomize] = useState<boolean>(true);

  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedCurrent, setSubmittedCurrent] = useState(false);
  const [showDescriptiveAnswer, setShowDescriptiveAnswer] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [showWrongOnly, setShowWrongOnly] = useState(false);

  const eligibleQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (selectedLesson !== 'all' && q.lessonId !== selectedLesson) return false;
      if (selectedMarks !== 'all' && q.marks !== selectedMarks) return false;
      return true;
    });
  }, [allQuestions, selectedLesson, selectedMarks]);

  const startTest = () => {
    let pool = [...eligibleQuestions];
    if (randomize) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    const chosen = questionLimit === 0 ? pool : pool.slice(0, Math.min(questionLimit, pool.length));
    setTestQuestions(chosen);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmittedCurrent(false);
    setShowDescriptiveAnswer(false);
    setRecords([]);
    setShowWrongOnly(false);
    setPhase('running');
  };

  const currentQuestion = testQuestions[currentIdx];

  const handleSubmitMcq = () => {
    if (!currentQuestion || selectedOption === null) return;
    setSubmittedCurrent(true);
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setRecords((prev) => {
      const filtered = prev.filter((r) => r.question.id !== currentQuestion.id);
      return [...filtered, { question: currentQuestion, selectedIndex: selectedOption, isCorrect }];
    });
  };

  const handleSubmitDescriptive = (verdict: 'correct' | 'wrong') => {
    if (!currentQuestion) return;
    setSubmittedCurrent(true);
    const isCorrect = verdict === 'correct';
    setRecords((prev) => {
      const filtered = prev.filter((r) => r.question.id !== currentQuestion.id);
      return [...filtered, { question: currentQuestion, selfScore: verdict, isCorrect }];
    });
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < testQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmittedCurrent(false);
      setShowDescriptiveAnswer(false);
    } else {
      const totalMarks = testQuestions.reduce((acc, q) => acc + q.marks, 0);
      const earnedMarks = records.reduce(
        (acc, r) => acc + (r.isCorrect ? r.question.marks : 0),
        0
      );
      const correctCount = records.filter((r) => r.isCorrect).length;
      const percentage = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;

      onSaveResult({
        id: `test-${Date.now()}`,
        dateIso: new Date().toISOString(),
        standard,
        medium,
        subject,
        lessonFilter: selectedLesson,
        marksFilter: selectedMarks,
        totalQuestions: testQuestions.length,
        correctCount,
        wrongCount: testQuestions.length - correctCount,
        totalMarks,
        earnedMarks,
        percentage,
      });
      setPhase('result');
    }
  };

  const getPerformanceMessage = (pct: number) => {
    if (isEn) {
      if (pct >= 90) return 'Excellent! You are ready to score full marks in the board exam!';
      if (pct >= 75) return 'Great job! A little more practice will get you to 100%.';
      if (pct >= 50) return 'Good effort! Review the missed answers and try again.';
      return 'Keep practicing! Revise the chapter notes and retake the test.';
    }
    if (pct >= 90) return 'மிகச் சிறப்பு! பொதுத்தேர்வில் முழு மதிப்பெண் பெறத் தயாராக உள்ளீர்கள்!';
    if (pct >= 75) return 'நன்று! இன்னும் சிறிது பயிற்சி செய்தால் 100% மதிப்பெண் பெறலாம்.';
    if (pct >= 50) return 'நல்ல முயற்சி! தவறான விடைகளை மீண்டும் ஒருமுறை படித்துப் பயிற்சி செய்யுங்கள்.';
    return 'தொடர்ந்து முயற்சி செய்யுங்கள்! பாடக் குறிப்புகளைப் படித்து மீண்டும் தேர்வு எழுதுங்கள்.';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-3xl bg-gradient-to-r from-[#1e1b4b] via-[#6d28d9] to-[#be185d] text-white px-6 py-7 shadow-md">
        <div className="text-xs font-bold text-amber-300 mb-1">
          {isCa
            ? isEn
              ? `${stdEn} · Computer Applications · Self Assessment`
              : `${stdTa} · கணினி பயன்பாடுகள் · சுய மதிப்பீடு`
            : isEn
              ? `${stdEn} · Computer Science · Self Assessment`
              : `${stdTa} · கணினி அறிவியல் · சுய மதிப்பீடு`}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {isEn ? 'Mock Test' : 'மாதிரி தேர்வு (Mock Test)'}
        </h1>
        <p className="text-sm sm:text-base text-violet-100 mt-1">
          {isEn
            ? 'Choose chapter and mark section to practice with instant evaluation and explanations.'
            : 'பாடம் மற்றும் மதிப்பெண் வகையைத் தேர்ந்தெடுத்து உடனடி மதிப்பீட்டுடன் பயிற்சி செய்யுங்கள்.'}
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
                  ? '12th Standard Computer Science (English & Tamil Medium) and Computer Applications (English & Tamil Medium) mock tests are ready, or you can switch back to 11th Standard.'
                  : '12ஆம் வகுப்பு கணினி அறிவியல் (தமிழ் & ஆங்கில வழி) மற்றும் கணினி பயன்பாடுகள் (தமிழ் & ஆங்கில வழி) மாதிரித் தேர்வு தயாராக உள்ளது.'
                : 'Switch to Tamil Medium or Computer Science to take a mock test.'}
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

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
                {isEn ? '1. Select Chapter' : '1. பாடத்தைத் தேர்ந்தெடுக்கவும்'}
              </label>
              <select
                value={selectedLesson}
                onChange={(e) =>
                  setSelectedLesson(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[44px]"
              >
                <option value="all">
                  {isEn
                    ? `All Chapters (Chapter 1 – ${lessonsMeta.length})`
                    : `அனைத்து பாடங்களும் (பாடம் 1 – ${lessonsMeta.length})`}
                </option>
                {lessonsMeta.map((l) => (
                  <option key={l.id} value={l.id}>
                    {isEn ? `Chapter ${l.id} – ${l.titleEn}` : `${l.numberLabel} – ${l.titleTa}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
                {isEn ? '2. Select Section / Marks' : '2. மதிப்பெண் வகையைத் தேர்ந்தெடுக்கவும்'}
              </label>
              <select
                value={selectedMarks}
                onChange={(e) =>
                  setSelectedMarks(
                    e.target.value === 'all' ? 'all' : (Number(e.target.value) as MarkCategory)
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white min-h-[44px]"
              >
                <option value={1}>
                  {isEn
                    ? isCa12En
                      ? 'PART – I : Choose the best answer (1 Mark)'
                      : isCa
                        ? 'PART – I : Choose the correct answer (1 Mark)'
                        : standard === '12'
                          ? 'PART – I : Choose the best answer (1 Mark)'
                          : 'SECTION – A : Choose the correct answer (1 Mark)'
                    : isCa12Ta
                      ? 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)'
                      : 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)'}
                </option>
                <option value={2}>
                  {isEn
                    ? isCa12En
                      ? 'PART – II : Short Answers (2 Marks)'
                      : isCa
                        ? 'PART – II : Very Short Answers (2 Marks)'
                        : standard === '12'
                          ? 'PART – II : Answer the following questions (2 Marks)'
                          : 'SECTION – B : Very Short Answers (2 Marks)'
                    : isCa12Ta
                      ? 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)'
                      : 'பகுதி - ஆ : குறு வினாக்கள் (2 மதிப்பெண்)'}
                </option>
                <option value={3}>
                  {isEn
                    ? isCa12En
                      ? 'PART – III : Explain in Brief Answer (3 Marks)'
                      : isCa
                        ? 'PART – III : Short Answers (3 Marks)'
                        : standard === '12'
                          ? 'PART – III : Answer the following questions (3 Marks)'
                          : 'SECTION – C : Short Answers (3 Marks)'
                    : isCa12Ta
                      ? 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)'
                      : 'பகுதி - இ : சிறு வினாக்கள் (3 மதிப்பெண்)'}
                </option>
                <option value={5}>
                  {isEn
                    ? isCa
                      ? 'PART – IV : Explain in detail (5 Marks)'
                      : standard === '12'
                        ? 'PART – IV : Answer the following questions (5 Marks)'
                        : 'SECTION – D : Explain in detail (5 Marks)'
                    : isCa12Ta
                      ? 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)'
                      : 'பகுதி - ஈ : நெடு வினாக்கள் (5 மதிப்பெண்)'}
                </option>
                <option value="all">
                  {isEn
                    ? isCa || standard === '12'
                      ? 'All Parts (Mixed Test)'
                      : 'All Sections (Mixed Test)'
                    : 'அனைத்துப் பகுதிகளும் (கலப்புத் தேர்வு)'}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
                {isEn ? '3. Number of Questions' : '3. வினாக்களின் எண்ணிக்கை'}
              </label>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15, 20, 0].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionLimit(num)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors min-h-[40px] whitespace-nowrap shrink-0 ${
                      questionLimit === num
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {num === 0
                      ? isEn
                        ? `All (${eligibleQuestions.length})`
                        : `அனைத்தும் (${eligibleQuestions.length})`
                      : isEn
                        ? `${num} Questions`
                        : `${num} வினாக்கள்`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => setRandomize((r) => !r)}
                className={`w-full flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl border text-sm font-bold transition-colors min-h-[44px] ${
                  randomize
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Shuffle className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Random Question Order' : 'சீரற்ற வினாத் தேர்வு (Random)'}</span>
                </span>
                <span className="whitespace-nowrap shrink-0">
                  {randomize ? (isEn ? 'On' : 'இயக்கத்தில்') : isEn ? 'Sequential' : 'வரிசையாக'}
                </span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              {isEn ? 'Available questions:' : 'கிடைக்கும் மொத்த வினாக்கள்:'}{' '}
              <span className="font-bold text-slate-900 dark:text-white">
                {eligibleQuestions.length}
              </span>
            </div>
            <button
              type="button"
              disabled={eligibleQuestions.length === 0}
              onClick={startTest}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-sm font-extrabold shadow-sm transition-colors min-h-[44px] whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>{isEn ? 'Start Test' : 'தேர்வைத் தொடங்கு'}</span>
            </button>
          </div>
        </section>
      )}

      {/* RUNNING PHASE */}
      {phase === 'running' && currentQuestion && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-xs space-y-5">
          {/* Progress header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 tabular-nums">
              {isEn
                ? `Question ${currentIdx + 1} / ${testQuestions.length} · Chapter ${currentQuestion.lessonId} · ${currentQuestion.marks} ${currentQuestion.marks === 1 ? 'Mark' : 'Marks'}`
                : `வினா ${currentIdx + 1} / ${testQuestions.length} · பாடம் ${currentQuestion.lessonId} · ${currentQuestion.marks} மதிப்பெண்`}
            </div>
            <div className="text-xs font-mono tabular-nums font-bold text-violet-700 dark:text-violet-400">
              {isEn ? 'Correct:' : 'சரியானவை:'} {records.filter((r) => r.isCorrect).length}
            </div>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-violet-600 rounded-full transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / testQuestions.length) * 100}%` }}
            />
          </div>

          {/* Question */}
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
            {currentQuestion.question}
          </h2>

          {currentQuestion.questionCode && (
            <pre className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs sm:text-sm overflow-x-auto font-mono">
              <code>{currentQuestion.questionCode}</code>
            </pre>
          )}

          {currentQuestion.questionDiagram && (
            <DiagramRenderer diagramId={currentQuestion.questionDiagram} medium={medium} />
          )}

          {currentQuestion.questionTables?.map((tbl, tIdx) => (
            <div
              key={tIdx}
              className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    {tbl.headers.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-3.5 py-2 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-100"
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
                        <td
                          key={ci}
                          className="px-3.5 py-2 text-slate-700 dark:text-slate-300 whitespace-pre-line align-top"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {currentQuestion.questionAfter && (
            <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
              {currentQuestion.questionAfter}
            </p>
          )}

          {/* MCQ Interactive Flow */}
          {currentQuestion.options ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = currentQuestion.correctIndex === idx;
                  let cls =
                    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-violet-400';

                  if (submittedCurrent) {
                    if (isCorrect) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold';
                    } else if (isSelected && !isCorrect) {
                      cls =
                        'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100';
                    }
                  } else if (isSelected) {
                    cls =
                      'bg-violet-50 dark:bg-violet-950/60 border-violet-600 text-violet-950 dark:text-violet-100 ring-1 ring-violet-500';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submittedCurrent}
                      onClick={() => setSelectedOption(idx)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-all min-h-[46px] ${cls}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold">
                          {opt.label}
                        </span>
                        <span>{opt.text}</span>
                      </span>
                      {submittedCurrent && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {submittedCurrent && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submittedCurrent && currentQuestion.correctIndex !== undefined && (
                <div
                  className={`rounded-xl p-4 border animate-reveal ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                  }`}
                >
                  <div className="text-sm font-bold mb-1 flex items-center gap-2">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <span className="text-emerald-700 dark:text-emerald-300">
                        {isEn ? '✓ Correct Answer!' : '✓ சரியான விடை!'}
                      </span>
                    ) : (
                      <span className="text-rose-700 dark:text-rose-300">
                        {isEn
                          ? `✕ Incorrect. Correct Answer: (${currentQuestion.options[currentQuestion.correctIndex].label}) ${currentQuestion.options[currentQuestion.correctIndex].text}`
                          : `✕ தவறான விடை. சரியான விடை: (${currentQuestion.options[currentQuestion.correctIndex].label}) ${currentQuestion.options[currentQuestion.correctIndex].text}`}
                      </span>
                    )}
                  </div>
                  {currentQuestion.explanation && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {currentQuestion.explanation}
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 whitespace-nowrap shrink-0"
                >
                  {isEn ? 'Cancel Test' : 'தேர்வை ரத்து செய்'}
                </button>
                {!submittedCurrent ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleSubmitMcq}
                    className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
                  >
                    {isEn ? 'Submit Answer' : 'விடையைச் சமர்ப்பி'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
                  >
                    <span>
                      {currentIdx + 1 < testQuestions.length
                        ? isEn
                          ? 'Next Question'
                          : 'அடுத்த வினா'
                        : isEn
                          ? 'View Results'
                          : 'முடிவுகளைக் காண்க'}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Descriptive 2, 3, 5 Mark Self-Check Flow */
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setShowDescriptiveAnswer((prev) => !prev)}
                aria-expanded={showDescriptiveAnswer}
                className={`question-card-button inline-flex items-center justify-center gap-2.5 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 min-h-[42px] min-w-[235px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
                  showDescriptiveAnswer
                    ? 'bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 shadow-xs focus-visible:ring-slate-400'
                    : 'bg-blue-600 hover:bg-blue-700 text-white border border-transparent shadow-sm focus-visible:ring-blue-500'
                }`}
              >
                {showDescriptiveAnswer ? (
                  <>
                    <EyeOff className="w-4 h-4 shrink-0" />
                    <span>{isEn ? 'Hide Answer' : 'விடையை மறைக்க'}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>{isEn ? 'Show Correct Answer' : 'சரியான விடையைக் காண்க'}</span>
                  </>
                )}
              </button>

              <div
                className={`answer-content-container mt-0! ${showDescriptiveAnswer ? 'is-open' : ''}`}
                aria-hidden={!showDescriptiveAnswer}
              >
                <div className="answer-content-inner">
                  <div className="pt-4">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-4 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                    {currentQuestion.answerText && (
                      <p className="whitespace-pre-line">{currentQuestion.answerText}</p>
                    )}
                    {currentQuestion.answerPoints && (
                      <ul className="list-disc pl-5 space-y-1">
                        {currentQuestion.answerPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    )}
                    {currentQuestion.answerCode && (
                      <pre className="rounded-xl bg-slate-900 text-slate-100 p-3 text-xs overflow-x-auto font-mono">
                        <code>{currentQuestion.answerCode}</code>
                      </pre>
                    )}
                    {currentQuestion.answerDiagram && (
                      <DiagramRenderer diagramId={currentQuestion.answerDiagram} medium={medium} />
                    )}
                    {currentQuestion.answerSections?.map((sec, sIdx) => (
                      <div key={sIdx} className="space-y-1 pt-2">
                        {sec.heading && <div className="font-bold">{sec.heading}</div>}
                        {sec.text && <p>{sec.text}</p>}
                        {sec.points && (
                          <ul className="list-disc pl-5 space-y-1">
                            {sec.points.map((p, pi) => (
                              <li key={pi}>{p}</li>
                            ))}
                          </ul>
                        )}
                        {sec.code && (
                          <pre className="rounded-xl bg-slate-900 text-slate-100 p-3 text-xs overflow-x-auto font-mono">
                            <code>{sec.code}</code>
                          </pre>
                        )}
                        {sec.table && (
                          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 mt-1.5">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead className="bg-slate-100 dark:bg-slate-900/60">
                                <tr>
                                  {sec.table.headers.map((h, hi) => (
                                    <th key={hi} className="px-3 py-2 border-b border-slate-200 dark:border-slate-700 font-bold">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {sec.table.rows.map((row, ri) => (
                                  <tr key={ri} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700">
                                    {row.map((cell, ci) => (
                                      <td key={ci} className="px-3 py-1.5 align-top">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {sec.diagram && <DiagramRenderer diagramId={sec.diagram} medium={medium} />}
                      </div>
                    ))}
                    </div>
                  </div>
                </div>
              </div>

              {showDescriptiveAnswer && !submittedCurrent && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {isEn ? 'Your Self-Evaluation:' : 'உங்கள் சுய மதிப்பீடு:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSubmitDescriptive('correct')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0"
                  >
                    {isEn ? '✓ I Know This (Correct)' : '✓ எனக்குத் தெரியும் (சரி)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSubmitDescriptive('wrong')}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0"
                  >
                    {isEn ? '✕ Need to Study (Wrong)' : '✕ இன்னும் படிக்க வேண்டும் (தவறு)'}
                  </button>
                </div>
              )}

              {submittedCurrent && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
                  >
                    <span>
                      {currentIdx + 1 < testQuestions.length
                        ? isEn
                          ? 'Next Question'
                          : 'அடுத்த வினா'
                        : isEn
                          ? 'View Results'
                          : 'முடிவுகளைக் காண்க'}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* RESULT PHASE */}
      {phase === 'result' && (
        <section className="space-y-6 animate-reveal">
          {(() => {
            const totalQ = testQuestions.length;
            const correctCount = records.filter((r) => r.isCorrect).length;
            const wrongCount = totalQ - correctCount;
            const totalMarks = testQuestions.reduce((acc, q) => acc + q.marks, 0);
            const earnedMarks = records.reduce(
              (acc, r) => acc + (r.isCorrect ? r.question.marks : 0),
              0
            );
            const pct = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;

            return (
              <>
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Award className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {isEn ? 'Test Results' : 'தேர்வு முடிவுகள்'}
                  </h2>
                  <p className="text-sm sm:text-base font-semibold text-violet-700 dark:text-violet-400">
                    {getPerformanceMessage(pct)}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3.5">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {isEn ? 'Total Questions' : 'மொத்த வினாக்கள்'}
                      </div>
                      <div className="text-xl font-extrabold font-mono tabular-nums mt-1">{totalQ}</div>
                    </div>
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3.5">
                      <div className="text-xs text-emerald-700 dark:text-emerald-300">
                        {isEn ? 'Correct Answers' : 'சரியான விடைகள்'}
                      </div>
                      <div className="text-xl font-extrabold font-mono tabular-nums text-emerald-700 dark:text-emerald-300 mt-1">
                        {correctCount}
                      </div>
                    </div>
                    <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-3.5">
                      <div className="text-xs text-rose-700 dark:text-rose-300">
                        {isEn ? 'Wrong Answers' : 'தவறான விடைகள்'}
                      </div>
                      <div className="text-xl font-extrabold font-mono tabular-nums text-rose-700 dark:text-rose-300 mt-1">
                        {wrongCount}
                      </div>
                    </div>
                    <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 p-3.5">
                      <div className="text-xs text-blue-700 dark:text-blue-300">
                        {isEn ? 'Marks Scored' : 'பெற்ற மதிப்பெண்'}
                      </div>
                      <div className="text-xl font-extrabold font-mono tabular-nums text-blue-700 dark:text-blue-300 mt-1">
                        {earnedMarks} / {totalMarks}
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-xl bg-violet-50 dark:bg-violet-950/40 p-3.5">
                      <div className="text-xs text-violet-700 dark:text-violet-300">
                        {isEn ? 'Percentage' : 'சதவீதம்'}
                      </div>
                      <div className="text-xl font-extrabold font-mono tabular-nums text-violet-700 dark:text-violet-300 mt-1">
                        {pct}%
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setPhase('setup')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold min-h-[42px] whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" />
                      <span>{isEn ? 'Retake Test' : 'தேர்வை மீண்டும் எழுது'}</span>
                    </button>
                    {wrongCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowWrongOnly((w) => !w)}
                        className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[42px] whitespace-nowrap shrink-0"
                      >
                        {showWrongOnly
                          ? isEn
                            ? 'Show All Answers'
                            : 'அனைத்து விடைகளையும் காண்க'
                          : isEn
                            ? `Review Wrong Answers (${wrongCount})`
                            : `தவறான விடைகளைக் காண்க (${wrongCount})`}
                      </button>
                    )}
                  </div>
                </div>

                {/* Review List */}
                <div className="space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {showWrongOnly
                      ? isEn
                        ? 'Wrong Answers Review'
                        : 'தவறான விடைகளின் விளக்கம்'
                      : isEn
                        ? 'Test Answer Review'
                        : 'தேர்வு விடைகள் ஆய்வு'}
                  </h3>
                  {records
                    .filter((r) => (showWrongOnly ? !r.isCorrect : true))
                    .map((rec, idx) => (
                      <div
                        key={rec.question.id}
                        className={`rounded-2xl border p-4 bg-white dark:bg-slate-900 ${
                          rec.isCorrect
                            ? 'border-emerald-200 dark:border-emerald-800/70'
                            : 'border-rose-200 dark:border-rose-800/70'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line">
                            {idx + 1}. {rec.question.question}
                          </div>
                          <span
                            className={`shrink-0 text-xs font-bold ${
                              rec.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {rec.isCorrect
                              ? isEn
                                ? '✓ Correct'
                                : '✓ சரி'
                              : isEn
                                ? '✕ Wrong'
                                : '✕ தவறு'}
                          </span>
                        </div>
                        {rec.question.options && rec.question.correctIndex !== undefined && (
                          <div className="mt-2 text-xs sm:text-sm space-y-1">
                            {rec.selectedIndex !== undefined && !rec.isCorrect && (
                              <div className="text-rose-600 dark:text-rose-400">
                                {isEn ? 'Your Answer:' : 'உங்கள் விடை:'} (
                                {rec.question.options[rec.selectedIndex].label}){' '}
                                {rec.question.options[rec.selectedIndex].text}
                              </div>
                            )}
                            <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                              {isEn ? 'Correct Answer:' : 'சரியான விடை:'} (
                              {rec.question.options[rec.question.correctIndex].label}){' '}
                              {rec.question.options[rec.question.correctIndex].text}
                            </div>
                            {rec.question.explanation && (
                              <p className="text-slate-600 dark:text-slate-400">
                                {isEn ? 'Explanation:' : 'விளக்கம்:'} {rec.question.explanation}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </>
            );
          })()}
        </section>
      )}
    </div>
  );
};
