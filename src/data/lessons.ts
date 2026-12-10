import { LESSONS_1_TO_4_QUESTIONS } from './lessons1to4';
import { LESSONS_5_TO_8_QUESTIONS } from './lessons5to8';
import { LESSONS_9_TO_13_QUESTIONS } from './lessons9to13';
import { LESSONS_14_TO_18_QUESTIONS } from './lessons14to18';
import { LESSONS_1_TO_8_EN_QUESTIONS } from './lessons1to8En';
import { LESSONS_9_TO_18_EN_QUESTIONS } from './lessons9to18En';
import { CA_LESSONS_1_TO_6_TA } from './caLessons1to6Ta';
import { CA_LESSONS_7_TO_12_TA } from './caLessons7to12Ta';
import { CA_LESSONS_13_TO_18_TA } from './caLessons13to18Ta';
import { CA_LESSONS_1_TO_6_EN } from './caLessons1to6En';
import { CA_LESSONS_7_TO_12_EN } from './caLessons7to12En';
import { CA_LESSONS_13_TO_18_EN } from './caLessons13to18En';
import { LESSONS_META } from './lessonsMeta';
import { LESSONS_CA_META } from './lessonsMetaCa';
import { LessonMeta, MarkCategory, Medium, Question, Subject } from '../types/cs';

export { LESSONS_META, LESSONS_CA_META };

export const ALL_QUESTIONS_TA: Question[] = [
  ...LESSONS_1_TO_4_QUESTIONS,
  ...LESSONS_5_TO_8_QUESTIONS,
  ...LESSONS_9_TO_13_QUESTIONS,
  ...LESSONS_14_TO_18_QUESTIONS,
];

export const ALL_QUESTIONS_EN: Question[] = [
  ...LESSONS_1_TO_8_EN_QUESTIONS,
  ...LESSONS_9_TO_18_EN_QUESTIONS,
];

export const ALL_CA_QUESTIONS_TA: Question[] = [
  ...CA_LESSONS_1_TO_6_TA,
  ...CA_LESSONS_7_TO_12_TA,
  ...CA_LESSONS_13_TO_18_TA,
];

export const ALL_CA_QUESTIONS_EN: Question[] = [
  ...CA_LESSONS_1_TO_6_EN,
  ...CA_LESSONS_7_TO_12_EN,
  ...CA_LESSONS_13_TO_18_EN,
];

export const ALL_QUESTIONS: Question[] = ALL_QUESTIONS_TA;

export function getLessonsMeta(subject: Subject = 'cs'): LessonMeta[] {
  return subject === 'ca' ? LESSONS_CA_META : LESSONS_META;
}

export function getQuestionsBySubjectAndMedium(subject: Subject, medium: Medium): Question[] {
  if (subject === 'ca') {
    return medium === 'en' ? ALL_CA_QUESTIONS_EN : ALL_CA_QUESTIONS_TA;
  }
  return medium === 'en' ? ALL_QUESTIONS_EN : ALL_QUESTIONS_TA;
}

export function getQuestionsByMedium(medium: Medium, subject: Subject = 'cs'): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium);
}

export function getQuestionsByLesson(
  lessonId: number,
  medium: Medium = 'ta',
  subject: Subject = 'cs'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium).filter((q) => q.lessonId === lessonId);
}

export function getQuestionsByLessonAndMarks(
  lessonId: number,
  marks: MarkCategory,
  medium: Medium = 'ta',
  subject: Subject = 'cs'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium).filter(
    (q) => q.lessonId === lessonId && q.marks === marks
  );
}

export function getQuestionsByMarks(
  marks: MarkCategory,
  medium: Medium = 'ta',
  subject: Subject = 'cs'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium).filter((q) => q.marks === marks);
}
