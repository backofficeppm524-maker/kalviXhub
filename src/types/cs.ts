export type Medium = 'ta' | 'en';

export type Subject = 'cs' | 'ca';

export type StandardLevel = '11' | '12';

export type MarkCategory = 1 | 2 | 3 | 5;

export type QuestionSource = 'book_back' | 'additional' | 'model' | 'public_exam';

export type PublicExamSessionId =
  | 'mar_2020'
  | 'sep_2020'
  | 'may_2021'
  | 'sep_2021'
  | 'may_2022'
  | 'jul_2022'
  | 'mar_2023'
  | 'jun_2023'
  | 'mar_2024'
  | 'jun_2024'
  | 'jul_2024'
  | 'mar_2025'
  | 'jun_2025'
  | 'mar_2026'
  | 'jun_2026';

export interface PublicExamSessionMeta {
  id: PublicExamSessionId;
  labelEn: string;
  labelTa: string;
  year: number;
  durationEn: string;
  durationTa: string;
  totalMarks: number;
}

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
  | 'ca_table_ch11_5m'
  | 'cs12_l1_pure_impure'
  | 'cs12_l1_engine_flow'
  | 'cs12_l3_legb_rule'
  | 'cs12_l4_binary_search'
  | 'cs12_l11_data_models'
  | 'cs12_l11_relationships'
  | 'cs12_l16_matplotlib_opts'
  | 'cs12_l16_line_chart'
  | 'cs12_l16_bar_chart'
  | 'cs12_l16_pie_chart'
  | 'cs12_l16_toolbar'
  | 'ca12_l2_polygon_star'
  | 'ca12_l3_data_models'
  | 'ca12_l3_er_symbols'
  | 'ca12_l12_ip_structure'
  | 'ca12_l12_dns_workflow'
  | 'ca12_l16_credit_card';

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
  choiceTag?: 'a' | 'b';
  choicePairNumber?: number;
  publicSessionLabel?: string;
  publicQuestionNumber?: number;
  question: string;
  questionCode?: string;
  questionDiagram?: DiagramId;
  questionTables?: TableBlock[];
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
  standard?: StandardLevel;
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
  standard?: StandardLevel;
  medium?: Medium;
  subject?: Subject;
  schoolName?: string;
  examTitle?: string;
  duration?: string;
  groupedByPart?: boolean;
  isPublicExam?: boolean;
  publicPaperSubtitle?: string;
  customTotalMarks?: number;
  partInstructions?: Partial<Record<MarkCategory, string>>;
  isAllYearsBundle?: boolean;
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
  | 'public_papers'
  | 'mock_test'
  | 'bookmarks'
  | 'progress'
  | 'about'
  | 'settings';
