import { LESSONS_1_TO_4_QUESTIONS } from './lessons1to4';
import { LESSONS_5_TO_8_QUESTIONS } from './lessons5to8';
import { LESSONS_9_TO_13_QUESTIONS } from './lessons9to13';
import { LESSONS_14_TO_18_QUESTIONS } from './lessons14to18';
import { LESSONS_1_TO_8_EN_QUESTIONS } from './lessons1to8En';
import { LESSONS_9_TO_18_EN_QUESTIONS } from './lessons9to18En';
import { LESSONS_META } from './lessonsMeta';
import { MarkCategory, Medium, Question } from '../types/cs';

export { LESSONS_META };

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

export const ALL_QUESTIONS: Question[] = ALL_QUESTIONS_TA;

export function getQuestionsByMedium(medium: Medium): Question[] {
  return medium === 'en' ? ALL_QUESTIONS_EN : ALL_QUESTIONS_TA;
}

export function getQuestionsByLesson(lessonId: number, medium: Medium = 'ta'): Question[] {
  return getQuestionsByMedium(medium).filter((q) => q.lessonId === lessonId);
}

export function getQuestionsByLessonAndMarks(
  lessonId: number,
  marks: MarkCategory,
  medium: Medium = 'ta'
): Question[] {
  return getQuestionsByMedium(medium).filter((q) => q.lessonId === lessonId && q.marks === marks);
}

export function getQuestionsByMarks(marks: MarkCategory, medium: Medium = 'ta'): Question[] {
  return getQuestionsByMedium(medium).filter((q) => q.marks === marks);
}
