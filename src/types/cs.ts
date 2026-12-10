export type Medium = 'ta' | 'en';

export type Subject = 'cs' | 'ca';

export type MarkCategory = 1 | 2 | 3 | 5;

export type QuestionSource = 'book_back' | 'additional' | 'model';

export type OneMarkType = 'mcq' | 'fill' | 'tf' | 'odd';

export type DiagramId =
  | 'cpu_block'
  | 'msb_lsb'
  | 'gate_and'
  | 'gate_or'
  | 'gate_not'
  | 'gate_nand'
  | 'gate_nor'
  | 'gate_xor'
  | 'gate_xnor'
  | 'nand_nor_universal'
  | 'memory_hierarchy'
  | 'flowchart_cmp_1_2'
  | 'flowchart_if_else'
  | 'flowchart_case_3'
  | 'circulate_abc'
  | 'chessboard_8x8'
  | 'tiling_l_triomino'
  | 'fib_pow_note'
  | 'fib_piecewise'
  | 'power_piecewise'
  | 'cpp_seq_flow'
  | 'cpp_sel_flow'
  | 'cpp_loop_flow'
  | 'inh_single'
  | 'inh_multiple'
  | 'inh_multilevel'
  | 'inh_hierarchical'
  | 'inh_hybrid'
  | 'vis_private'
  | 'vis_protected'
  | 'vis_public'
  | 'ca_calc_sales'
  | 'ca_table_ch11_3m'
  | 'ca_table_ch11_5m';

export interface TableBlock {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface AnswerSection {
  heading?: string;
  points?: string[];
  text?: string;
  code?: string;
  table?: TableBlock;
  diagram?: DiagramId;
}

export interface Question {
  id: string;
  lessonId: number;
  partLabel?: string; // e.g., "பகுதி I: எண்முறைகள்" or "Part I: Number Systems"
  marks: MarkCategory;
  source: QuestionSource;
  oneMarkType?: OneMarkType;
  numberInSection: number;
  question: string;
  questionCode?: string;
  questionDiagram?: DiagramId;
  questionAfter?: string;
  // For 1-mark questions (MCQ / Fill-in-the-blank / True-False)
  options?: {
    label: string; // அ, ஆ, இ, ஈ or a, b, c, d
    text: string;
  }[];
  correctIndex?: number;
  explanation?: string;
  // For 2, 3, 5-mark (and full view) answers
  answerText?: string;
  answerPoints?: string[];
  answerCode?: string;
  answerTables?: TableBlock[];
  answerSections?: AnswerSection[];
  answerDiagram?: DiagramId;
}

export interface LessonMeta {
  id: number;
  numberLabel: string;
  titleTa: string;
  subtitleTa: string;
  teacherTipTa: string;
  titleEn: string;
  subtitleEn: string;
  teacherTipEn: string;
  iconName:
    | 'Monitor'
    | 'Binary'
    | 'Cpu'
    | 'Layers'
    | 'AppWindow'
    | 'FileCode2'
    | 'GitBranch'
    | 'Repeat'
    | 'Code2'
    | 'Workflow'
    | 'Braces'
    | 'Boxes'
    | 'Package'
    | 'Shapes'
    | 'Network'
    | 'ShieldCheck'
    | 'Languages'
    | 'Sigma';
  accentColor: string;
  gradientClass: string;
  topics: string[];
  topicsEn: string[];
}

export interface MockTestResult {
  id: string;
  dateIso: string;
  medium?: Medium;
  subject?: Subject;
  lessonFilter: number | 'all';
  marksFilter: MarkCategory | 'all';
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  totalMarks: number;
  earnedMarks: number;
  percentage: number;
}

export interface PrintExamMeta {
  medium?: Medium;
  subject?: Subject;
  schoolName?: string;
  examTitle?: string;
  duration?: string;
  groupedByPart?: boolean;
}

export type NavRoute =
  | 'dashboard'
  | 'lessons'
  | 'lesson_detail'
  | 'marks_1'
  | 'marks_2'
  | 'marks_3'
  | 'marks_5'
  | 'custom_paper'
  | 'mock_test'
  | 'bookmarks'
  | 'progress'
  | 'about'
  | 'settings';
