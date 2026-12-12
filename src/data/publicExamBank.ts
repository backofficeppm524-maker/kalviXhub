import { CS12_PUBLIC_QUESTIONS_EN } from './publicCs12En';
import { CS12_PUBLIC_QUESTIONS_TA } from './publicCs12Ta';
import { CA12_PUBLIC_QUESTIONS_EN } from './publicCa12En';
import { CA12_PUBLIC_QUESTIONS_TA } from './publicCa12Ta';
import { getPublicSessionsForSubject } from './publicExamShared';
import { Medium, PublicExamSessionId, Question, Subject } from '../types/cs';

export {
  CS12_PUBLIC_QUESTIONS_EN,
  CS12_PUBLIC_QUESTIONS_TA,
  CA12_PUBLIC_QUESTIONS_EN,
  CA12_PUBLIC_QUESTIONS_TA,
  getPublicSessionsForSubject,
};

export function getPublicExamQuestions(
  subject: Subject,
  medium: Medium,
  sessionId: PublicExamSessionId | 'all' = 'all'
): Question[] {
  const bank =
    subject === 'ca'
      ? medium === 'en'
        ? CA12_PUBLIC_QUESTIONS_EN
        : CA12_PUBLIC_QUESTIONS_TA
      : medium === 'en'
        ? CS12_PUBLIC_QUESTIONS_EN
        : CS12_PUBLIC_QUESTIONS_TA;

  if (sessionId === 'all') return bank;

  const sessionMeta = getPublicSessionsForSubject(subject).find((s) => s.id === sessionId);
  if (!sessionMeta) return bank;
  const targetLabel = medium === 'en' ? sessionMeta.labelEn : sessionMeta.labelTa;
  return bank.filter((q) => q.publicSessionLabel === targetLabel);
}
