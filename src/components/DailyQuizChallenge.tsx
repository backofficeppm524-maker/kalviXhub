import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { DailyQuizEntry, Medium, Question, StandardLevel, Subject } from '../types/cs';
import {
  computeDailyStreak,
  formatCountdownHms,
  formatSecondsMmSs,
  getLocalDateKey,
  getMsUntilMidnight,
  pickDailyQuestions,
  sortLeaderboard,
} from '../utils/dailyQuiz';
import { DiagramRenderer } from './DiagramRenderer';

interface DailyQuizChallengeProps {
  allQuestions: Question[];
  standard: StandardLevel;
  subject: Subject;
  medium: Medium;
}

const LEADERBOARD_KEY = 'kalvix_daily_quiz_leaderboard_v1';
const REPORT_META_KEY = 'kalvix_report_profile_v1';
const SPRINT_DURATION_SECONDS = 150; // 2m 30s for 5 daily MCQs

type QuizPhase = 'ready' | 'running' | 'result';
type BoardScope = 'today' | 'all';

function loadLeaderboard(): DailyQuizEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDefaultPlayerName(): string {
  try {
    const raw = localStorage.getItem(REPORT_META_KEY);
    if (!raw) return '';
    return JSON.parse(raw).studentName || '';
  } catch {
    return '';
  }
}

export const DailyQuizChallenge: React.FC<DailyQuizChallengeProps> = ({
  allQuestions,
  standard,
  subject,
  medium,
}) => {
  const isEn = medium === 'en';
  const [now, setNow] = useState<Date>(() => new Date());
  const dateKey = getLocalDateKey(now);
  const msToMidnight = getMsUntilMidnight(now);

  const [entries, setEntries] = useState<DailyQuizEntry[]>(() => loadLeaderboard());
  const [playerName, setPlayerName] = useState<string>(() => loadDefaultPlayerName());
  const [phase, setPhase] = useState<QuizPhase>('ready');
  const [boardScope, setBoardScope] = useState<BoardScope>('today');

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_DURATION_SECONDS);
  const [lastEntryId, setLastEntryId] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);

  // Midnight countdown ticker
  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Persist leaderboard entries
  useEffect(() => {
    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage quota errors
    }
  }, [entries]);

  // Reset active quiz when switching standard, subject, or medium
  useEffect(() => {
    setPhase('ready');
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setSecondsLeft(SPRINT_DURATION_SECONDS);
    setTimedOut(false);
  }, [standard, subject, medium]);

  const dailyQuestions = useMemo(
    () => pickDailyQuestions(allQuestions, dateKey, standard, subject, medium, 5),
    [allQuestions, dateKey, standard, subject, medium]
  );

  // Active sprint countdown tick (1s interval, independent of answer state)
  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Auto-submit when countdown reaches zero
  useEffect(() => {
    if (phase !== 'running' || secondsLeft > 0) return;
    const totalQ = dailyQuestions.length;
    const pct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const cleanName = playerName.trim() || (isEn ? 'Learner' : 'மாணவர்');
    const newEntry: DailyQuizEntry = {
      id: `dq-${Date.now()}`,
      dateKey,
      createdAtIso: new Date().toISOString(),
      playerName: cleanName.slice(0, 32),
      standard,
      subject,
      medium,
      correctCount,
      totalQuestions: totalQ,
      scorePct: pct,
      timeSeconds: SPRINT_DURATION_SECONDS,
    };
    setEntries((prev) => [newEntry, ...prev].slice(0, 100));
    setLastEntryId(newEntry.id);
    setTimedOut(true);
    setBoardScope('today');
    setPhase('result');
  }, [
    phase,
    secondsLeft,
    dailyQuestions.length,
    correctCount,
    playerName,
    isEn,
    dateKey,
    standard,
    subject,
    medium,
  ]);

  const scopedEntries = useMemo(
    () => entries.filter((e) => e.standard === standard && e.subject === subject),
    [entries, standard, subject]
  );

  const visibleLeaderboard = useMemo(() => {
    const filtered =
      boardScope === 'today'
        ? scopedEntries.filter((e) => e.dateKey === dateKey)
        : scopedEntries;
    return sortLeaderboard(filtered).slice(0, 8);
  }, [scopedEntries, boardScope, dateKey]);

  const streak = useMemo(
    () => computeDailyStreak(entries, standard, subject, now),
    [entries, standard, subject, now]
  );

  const todayBestPct = useMemo(() => {
    const todayEntries = scopedEntries.filter((e) => e.dateKey === dateKey);
    if (todayEntries.length === 0) return null;
    return Math.max(...todayEntries.map((e) => e.scorePct));
  }, [scopedEntries, dateKey]);

  const chaptersCovered = useMemo(() => {
    const set = Array.from(new Set(dailyQuestions.map((q) => q.lessonId))).sort((a, b) => a - b);
    return set.map((id) => (isEn ? `L${id}` : `பா.${id}`)).join(', ');
  }, [dailyQuestions, isEn]);

  const startQuiz = () => {
    if (dailyQuestions.length === 0) return;
    if (playerName.trim()) {
      try {
        const existing = JSON.parse(localStorage.getItem(REPORT_META_KEY) || '{}');
        localStorage.setItem(
          REPORT_META_KEY,
          JSON.stringify({ ...existing, studentName: playerName.trim() })
        );
      } catch {
        // ignore
      }
    }
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setSecondsLeft(SPRINT_DURATION_SECONDS);
    setTimedOut(false);
    setPhase('running');
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const currentQ = dailyQuestions[currentIdx];
    if (currentQ && idx === currentQ.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < dailyQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      return;
    }

    const totalQ = dailyQuestions.length;
    const elapsed = Math.max(1, SPRINT_DURATION_SECONDS - secondsLeft);
    const pct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
    const cleanName = playerName.trim() || (isEn ? 'Learner' : 'மாணவர்');

    const newEntry: DailyQuizEntry = {
      id: `dq-${Date.now()}`,
      dateKey,
      createdAtIso: new Date().toISOString(),
      playerName: cleanName.slice(0, 32),
      standard,
      subject,
      medium,
      correctCount,
      totalQuestions: totalQ,
      scorePct: pct,
      timeSeconds: elapsed,
    };
    setEntries((prev) => [newEntry, ...prev].slice(0, 100));
    setLastEntryId(newEntry.id);
    setBoardScope('today');
    setPhase('result');
  };

  const lastEntry = entries.find((e) => e.id === lastEntryId) || null;
  const currentRank = useMemo(() => {
    if (!lastEntryId) return null;
    const todaySorted = sortLeaderboard(scopedEntries.filter((e) => e.dateKey === dateKey));
    const idx = todaySorted.findIndex((e) => e.id === lastEntryId);
    return idx >= 0 ? idx + 1 : null;
  }, [lastEntryId, scopedEntries, dateKey]);

  const currentQ = dailyQuestions[currentIdx];

  return (
    <section
      aria-label={isEn ? 'Daily Quiz Challenge' : 'தினசரி வினாடி வினா சவால்'}
      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
    >
      {/* Top Challenge Header */}
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500 shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {isEn ? 'Daily Quiz Challenge' : 'தினசரி வினாடி வினா சவால்'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              {dailyQuestions.length} {isEn ? 'Questions' : 'வினாக்கள்'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatSecondsMmSs(SPRINT_DURATION_SECONDS)} {isEn ? 'Sprint' : 'நேர வரம்பு'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {isEn ? 'Streak:' : 'தொடர்:'} {streak} {isEn ? (streak === 1 ? 'day' : 'days') : 'நாட்கள்'}
            </span>
            {chaptersCovered && (
              <>
                <span aria-hidden="true">·</span>
                <span>{chaptersCovered}</span>
              </>
            )}
          </div>
        </div>

        {/* Midnight Reset Countdown */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 shrink-0">
          <Clock className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
          <div className="text-xs">
            <span className="text-slate-500 dark:text-slate-400 mr-1.5">
              {isEn ? 'Next reset in' : 'அடுத்த சவால்'}
            </span>
            <span className="font-mono tabular-nums font-extrabold text-slate-900 dark:text-white">
              {formatCountdownHms(msToMidnight)}
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Split: Challenge Stage (7) + Instant Leaderboard (5) */}
      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left: Interactive Challenge Deck */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          {dailyQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Daily quiz questions are unavailable for this syllabus selection. Switch to 12th CS or 11th Standard above.'
                : 'தேர்ந்தெடுக்கப்பட்ட பாடத்திற்கு வினாக்கள் இல்லை. மேலே 12th CS அல்லது 11ஆம் வகுப்பைத் தேர்ந்தெடுக்கவும்.'}
            </div>
          ) : phase === 'ready' ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  {isEn
                    ? `Today's 5-Question 1-Mark Sprint (${dateKey})`
                    : `இன்றைய 5 வினா 1-மதிப்பெண் சவால் (${dateKey})`}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isEn
                    ? 'Race against the 2:30 countdown timer on 5 fresh book-back questions selected for today. Finish fast and accurately to climb the instant leaderboard.'
                    : 'இன்றைய பாடநூல் 1-மதிப்பெண் வினாக்களில் 2:30 நிமிடத்திற்குள் வேகமாகவும் சரியாகவும் விடையளித்து முன்னணிப் பட்டியலில் முதலிடம் பிடியுங்கள்.'}
                </p>
              </div>

              {todayBestPct !== null && (
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {isEn
                    ? `Today's best score on this board: ${todayBestPct}%`
                    : `இன்றைய அதிகபட்ச மதிப்பெண்: ${todayBestPct}%`}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end gap-3 pt-1">
                <label className="flex-1 min-w-0 space-y-1">
                  <span className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                    {isEn ? 'Your Name (for Leaderboard)' : 'உங்கள் பெயர் (பட்டியலுக்காக)'}
                  </span>
                  <input
                    type="text"
                    maxLength={32}
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder={isEn ? 'Enter name (e.g. Kavitha)' : 'பெயரை உள்ளிடவும்'}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[42px]"
                  />
                </label>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-extrabold transition-colors min-h-[42px] whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Start Daily Quiz' : 'சவாலைத் தொடங்கு'}</span>
                </button>
              </div>
            </div>
          ) : phase === 'running' && currentQ ? (
            <div className="space-y-4">
              {/* Running Timer + Progress */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                  {isEn
                    ? `Question ${currentIdx + 1} / ${dailyQuestions.length}`
                    : `வினா ${currentIdx + 1} / ${dailyQuestions.length}`}{' '}
                  · {isEn ? `Lesson ${currentQ.lessonId}` : `பாடம் ${currentQ.lessonId}`} ·{' '}
                  {isEn ? 'Score:' : 'மதிப்:'} {correctCount}
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-mono tabular-nums font-extrabold ${
                    secondsLeft <= 20
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  <Timer className="w-4 h-4 shrink-0" />
                  <span>{formatSecondsMmSs(secondsLeft)}</span>
                  {secondsLeft <= 20 && (
                    <span className="font-sans font-bold">
                      ({isEn ? 'Time Low' : 'விரைந்து!'})
                    </span>
                  )}
                </div>
              </div>

              {/* Question Body */}
              <div className="space-y-3">
                <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                  {currentQ.question}
                </p>
                {currentQ.questionCode && (
                  <pre className="p-3 rounded-xl bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto">
                    <code>{currentQ.questionCode}</code>
                  </pre>
                )}
                {currentQ.questionDiagram && (
                  <DiagramRenderer diagramId={currentQ.questionDiagram} medium={medium} />
                )}
                {currentQ.questionAfter && (
                  <p className="text-sm font-bold text-slate-900 dark:text-white whitespace-pre-line">
                    {currentQ.questionAfter}
                  </p>
                )}
              </div>

              {/* 4 MCQ Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQ.options?.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctIndex;

                  let cls =
                    'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 hover:border-violet-400 dark:hover:border-violet-500';
                  if (isAnswered) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                    } else if (isSelected) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    } else {
                      cls =
                        'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-start gap-2 min-h-[44px] ${cls}`}
                    >
                      <span className="font-mono font-bold shrink-0">({opt.label})</span>
                      <span className="flex-1">{opt.text}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Next Button */}
              {selectedOption !== null && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-semibold flex items-center gap-1.5">
                    {selectedOption === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {isEn ? 'Correct answer!' : 'சரியான விடை!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                        <span className="text-rose-700 dark:text-rose-400">
                          {isEn
                            ? `Correct option: (${currentQ.options?.[currentQ.correctIndex ?? 0]?.label})`
                            : `சரியான விடை: (${currentQ.options?.[currentQ.correctIndex ?? 0]?.label})`}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-extrabold hover:opacity-90 min-h-[40px] whitespace-nowrap shrink-0"
                  >
                    {currentIdx + 1 < dailyQuestions.length
                      ? isEn
                        ? 'Next Question →'
                        : 'அடுத்த வினா →'
                      : isEn
                        ? 'Submit & Rank Score'
                        : 'முடிவைப் பதிவிடு'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Result State */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {timedOut
                      ? isEn
                        ? 'Time Expired · Score Recorded'
                        : 'நேரம் முடிந்தது · மதிப்பெண் பதிவானது'
                      : isEn
                        ? 'Daily Challenge Completed'
                        : 'இன்றைய சவால் முடிந்தது'}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5">
                    {lastEntry?.correctCount ?? correctCount} / {dailyQuestions.length} (
                    {lastEntry?.scorePct ?? 0}%)
                  </h3>
                </div>
                {currentRank !== null && (
                  <div className="text-right">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {isEn ? "Today's Rank" : 'இன்றைய இடம்'}
                    </div>
                    <div className="text-xl font-extrabold font-mono tabular-nums text-violet-700 dark:text-violet-400">
                      #{currentRank}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                <span>
                  {isEn ? 'Time Taken:' : 'எடுத்த நேரம்:'}{' '}
                  <strong className="font-mono">
                    {formatSecondsMmSs(lastEntry?.timeSeconds ?? 0)}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isEn ? 'Player:' : 'பெயர்:'} <strong>{lastEntry?.playerName}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isEn ? 'Daily Streak:' : 'தொடர்:'} <strong>{streak}</strong>
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold min-h-[40px] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>{isEn ? 'Play Again' : 'மீண்டும் முயற்சி'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('ready')}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[40px] whitespace-nowrap shrink-0"
                >
                  {isEn ? 'Change Player' : 'பெயர் மாற்று'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Instant Leaderboard Tracking */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-800 pt-5 lg:pt-0 lg:pl-6 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isEn ? 'Instant Leaderboard' : 'உடனடி முன்னணிப் பட்டியல்'}
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setBoardScope('today')}
                className={`px-2.5 py-1 rounded-md font-bold transition-colors whitespace-nowrap ${
                  boardScope === 'today'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isEn ? 'Today' : 'இன்று'}
              </button>
              <button
                type="button"
                onClick={() => setBoardScope('all')}
                className={`px-2.5 py-1 rounded-md font-bold transition-colors whitespace-nowrap ${
                  boardScope === 'all'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {isEn ? 'All-Time' : 'அனைத்தும்'}
              </button>
            </div>
          </div>

          {visibleLeaderboard.length === 0 ? (
            <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-5 text-center text-xs text-slate-500 dark:text-slate-400">
              {boardScope === 'today'
                ? isEn
                  ? "Complete today's 5-question sprint to post the #1 score!"
                  : 'இன்றைய 5-வினா சவாலை முடித்து #1 இடத்தைப் பிடியுங்கள்!'
                : isEn
                  ? 'No daily challenge attempts recorded yet for this subject.'
                  : 'இந்தப் பாடத்திற்கு இன்னும் சவால் மதிப்பெண்கள் இல்லை.'}
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleLeaderboard.map((entry, idx) => {
                const isLatest = entry.id === lastEntryId;
                return (
                  <div
                    key={entry.id}
                    className={`py-2 px-2.5 flex items-center justify-between gap-2 rounded-lg text-xs ${
                      isLatest ? 'bg-violet-50 dark:bg-violet-950/40' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 text-center font-mono tabular-nums font-extrabold shrink-0 ${
                          idx === 0
                            ? 'text-amber-600 dark:text-amber-400'
                            : idx === 1
                              ? 'text-slate-500 dark:text-slate-300'
                              : idx === 2
                                ? 'text-orange-600 dark:text-orange-400'
                                : 'text-slate-400'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-white truncate">
                          {entry.playerName}
                        </div>
                        {boardScope === 'all' && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                            {entry.dateKey}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {entry.scorePct}% ({entry.correctCount}/{entry.totalQuestions})
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {formatSecondsMmSs(entry.timeSeconds)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
