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
import { CS12_LESSONS_1_TO_4_TA } from './cs12Lessons1to4Ta';
import { CS12_LESSONS_5_TO_8_TA } from './cs12Lessons5to8Ta';
import { CS12_LESSONS_9_TO_12_TA } from './cs12Lessons9to12Ta';
import { CS12_LESSONS_13_TO_16_TA } from './cs12Lessons13to16Ta';
import { CS12_LESSONS_1_TO_4_EN } from './cs12Lessons1to4En';
import { CS12_LESSONS_5_TO_8_EN } from './cs12Lessons5to8En';
import { CS12_LESSONS_9_TO_12_EN } from './cs12Lessons9to12En';
import { CS12_LESSONS_13_TO_16_EN } from './cs12Lessons13to16En';
import { CA12_LESSONS_1_TO_6_TA } from './ca12Lessons1to6Ta';
import { CA12_LESSONS_7_TO_12_TA } from './ca12Lessons7to12Ta';
import { CA12_LESSONS_13_TO_18_TA } from './ca12Lessons13to18Ta';
import { CA12_LESSONS_1_TO_6_EN } from './ca12Lessons1to6En';
import { CA12_LESSONS_7_TO_12_EN } from './ca12Lessons7to12En';
import { CA12_LESSONS_13_TO_18_EN } from './ca12Lessons13to18En';
import { LESSONS_META } from './lessonsMeta';
import { LESSONS_CA_META } from './lessonsMetaCa';
import { LESSONS_12CS_META } from './lessonsMeta12Cs';
import { LESSONS_12CA_META } from './lessonsMeta12Ca';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';

export { LESSONS_META, LESSONS_CA_META, LESSONS_12CS_META, LESSONS_12CA_META };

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

export const ALL_CS12_QUESTIONS_TA: Question[] = [
  ...CS12_LESSONS_1_TO_4_TA,
  ...CS12_LESSONS_5_TO_8_TA,
  ...CS12_LESSONS_9_TO_12_TA,
  ...CS12_LESSONS_13_TO_16_TA,
];

export const ALL_CS12_QUESTIONS_EN: Question[] = [
  ...CS12_LESSONS_1_TO_4_EN,
  ...CS12_LESSONS_5_TO_8_EN,
  ...CS12_LESSONS_9_TO_12_EN,
  ...CS12_LESSONS_13_TO_16_EN,
];

export const ALL_CA12_QUESTIONS_TA: Question[] = [
  ...CA12_LESSONS_1_TO_6_TA,
  ...CA12_LESSONS_7_TO_12_TA,
  ...CA12_LESSONS_13_TO_18_TA,
];

export const ALL_CA12_QUESTIONS_EN: Question[] = [
  ...CA12_LESSONS_1_TO_6_EN,
  ...CA12_LESSONS_7_TO_12_EN,
  ...CA12_LESSONS_13_TO_18_EN,
];

export const ALL_QUESTIONS: Question[] = ALL_QUESTIONS_TA;

export function getLessonsMeta(
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): LessonMeta[] {
  if (standard === '12') {
    return subject === 'cs' ? LESSONS_12CS_META : LESSONS_12CA_META;
  }
  return subject === 'ca' ? LESSONS_CA_META : LESSONS_META;
}

export function getQuestionsBySubjectAndMedium(
  subject: Subject,
  medium: Medium,
  standard: StandardLevel = '11'
): Question[] {
  if (standard === '12') {
    if (subject === 'cs') {
      return medium === 'en' ? ALL_CS12_QUESTIONS_EN : ALL_CS12_QUESTIONS_TA;
    }
    return medium === 'en' ? ALL_CA12_QUESTIONS_EN : ALL_CA12_QUESTIONS_TA;
  }
  if (subject === 'ca') {
    return medium === 'en' ? ALL_CA_QUESTIONS_EN : ALL_CA_QUESTIONS_TA;
  }
  return medium === 'en' ? ALL_QUESTIONS_EN : ALL_QUESTIONS_TA;
}

export function getQuestionsByMedium(
  medium: Medium,
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium, standard);
}

export function getQuestionsByLesson(
  lessonId: number,
  medium: Medium = 'ta',
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium, standard).filter(
    (q) => q.lessonId === lessonId
  );
}

export function getQuestionsByLessonAndMarks(
  lessonId: number,
  marks: MarkCategory,
  medium: Medium = 'ta',
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium, standard).filter(
    (q) => q.lessonId === lessonId && q.marks === marks
  );
}

export function getQuestionsByMarks(
  marks: MarkCategory,
  medium: Medium = 'ta',
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): Question[] {
  return getQuestionsBySubjectAndMedium(subject, medium, standard).filter(
    (q) => q.marks === marks
  );
}
