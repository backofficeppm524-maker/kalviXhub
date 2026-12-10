import { DailyQuizEntry, Medium, Question, StandardLevel, Subject } from '../types/cs';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMsUntilMidnight(now: Date = new Date()): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0
  );
  return Math.max(0, nextMidnight.getTime() - now.getTime());
}

export function formatCountdownHms(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatSecondsMmSs(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let a = seed || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickDailyQuestions(
  allQuestions: Question[],
  dateKey: string,
  standard: StandardLevel,
  subject: Subject,
  medium: Medium,
  count = 5
): Question[] {
  const pool = allQuestions.filter(
    (q) =>
      q.marks === 1 &&
      Array.isArray(q.options) &&
      q.options.length > 0 &&
      typeof q.correctIndex === 'number'
  );
  if (pool.length === 0) return [];

  const copy = [...pool];
  const rand = createRng(hashSeed(`${dateKey}:${standard}:${subject}:${medium}`));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function sortLeaderboard(entries: DailyQuizEntry[]): DailyQuizEntry[] {
  return [...entries].sort((a, b) => {
    if (b.scorePct !== a.scorePct) return b.scorePct - a.scorePct;
    if (a.timeSeconds !== b.timeSeconds) return a.timeSeconds - b.timeSeconds;
    return new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime();
  });
}

export function computeDailyStreak(
  entries: DailyQuizEntry[],
  standard: StandardLevel,
  subject: Subject,
  now: Date = new Date()
): number {
  const dateSet = new Set(
    entries
      .filter((e) => e.standard === standard && e.subject === subject)
      .map((e) => e.dateKey)
  );
  if (dateSet.size === 0) return 0;

  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!dateSet.has(getLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(getLocalDateKey(cursor))) return 0;
  }

  let streak = 0;
  while (dateSet.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
