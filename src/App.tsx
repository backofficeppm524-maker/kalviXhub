import { useEffect, useState } from 'react';
import { Award, Menu, Moon, Sun } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { CustomQuestionPaperView } from './components/CustomQuestionPaperView';
import { DashboardView } from './components/DashboardView';
import { LessonDetailView } from './components/LessonDetailView';
import { LessonsOverviewView } from './components/LessonsOverviewView';
import { MockTestView } from './components/MockTestView';
import { PrintModalAction, PrintPreviewModal } from './components/PrintPreviewModal';
import { PrintSheet } from './components/PrintSheet';
import { ProgressView, SettingsView } from './components/ProgressAndSettingsViews';
import { PublicPapersView } from './components/PublicPapersView';
import { QuestionBankView } from './components/QuestionBankView';
import { Sidebar } from './components/Sidebar';
import { getLessonsMeta, getQuestionsBySubjectAndMedium } from './data/lessons';
import {
  MarkCategory,
  Medium,
  MockTestResult,
  NavRoute,
  PrintExamMeta,
  Question,
  StandardLevel,
  Subject,
} from './types/cs';

const STORAGE_KEYS = {
  completed: 'tn11cs_tm_completed_v1',
  bookmarks: 'tn11cs_tm_bookmarks_v1',
  tests: 'tn11cs_tm_tests_v1',
  dark: 'tn11cs_tm_dark_v1',
  showAns: 'tn11cs_tm_show_ans_v1',
  fontSize: 'tn11cs_tm_font_size_v1',
  medium: 'tn11cs_tm_medium_v1',
  subject: 'tn11_subject_v1',
  standard: 'tn_standard_v1',
};

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function loadTests(): MockTestResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tests);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<NavRoute>('dashboard');
  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const [activeLessonMarks, setActiveLessonMarks] = useState<MarkCategory | 'all'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [standard, setStandard] = useState<StandardLevel>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.standard);
      return saved === '11' ? '11' : '12';
    } catch {
      return '12';
    }
  });

  const [medium, setMedium] = useState<Medium>(() => {
    try {
      const hasStandard = localStorage.getItem(STORAGE_KEYS.standard);
      if (!hasStandard) return 'ta';
      return localStorage.getItem(STORAGE_KEYS.medium) === 'en' ? 'en' : 'ta';
    } catch {
      return 'ta';
    }
  });

  const [subject, setSubject] = useState<Subject>(() => {
    try {
      const hasStandard = localStorage.getItem(STORAGE_KEYS.standard);
      if (!hasStandard) return 'cs';
      return localStorage.getItem(STORAGE_KEYS.subject) === 'ca' ? 'ca' : 'cs';
    } catch {
      return 'cs';
    }
  });

  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadSet(STORAGE_KEYS.completed));
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => loadSet(STORAGE_KEYS.bookmarks));
  const [testHistory, setTestHistory] = useState<MockTestResult[]>(() => loadTests());

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.dark) === 'true';
    } catch {
      return false;
    }
  });

  const [defaultShowAnswer, setDefaultShowAnswer] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.showAns) === 'true';
    } catch {
      return false;
    }
  });

  const [fontSize, setFontSize] = useState<'base' | 'lg'>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.fontSize) === 'lg' ? 'lg' : 'base';
    } catch {
      return 'base';
    }
  });

  const [printJob, setPrintJob] = useState<{
    questions: Question[];
    title: string;
    withAnswers: boolean;
    examMeta?: PrintExamMeta;
    autoAction: PrintModalAction;
    nonce: number;
  }>({
    questions: [],
    title: '',
    withAnswers: true,
    autoAction: 'preview',
    nonce: 0,
  });
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const activeLessonsMeta = getLessonsMeta(subject, standard);
  const activeQuestions = getQuestionsBySubjectAndMedium(subject, medium, standard);
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCs12En = standard === '12' && !isCa && isEn;
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdShort = standard === '12' ? '12th' : '11th';
  const activeQuestionIds = new Set(activeQuestions.map((q) => q.id));
  const activeCompletedCount = [...completedIds].filter((id) => activeQuestionIds.has(id)).length;
  const activeBookmarkCount = [...bookmarkedIds].filter((id) => activeQuestionIds.has(id)).length;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_KEYS.dark, String(darkMode));
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = medium === 'en' ? 'en' : 'ta';
    document.title =
      subject === 'ca'
        ? medium === 'en'
          ? `KalviX Hub – ${stdShort} Computer Applications (English Medium)`
          : `KalviX Hub – ${stdShort} Computer Applications (தமிழ் வழி)`
        : medium === 'en'
          ? `KalviX Hub – ${stdShort} Computer Science (English Medium)`
          : `KalviX Hub – ${stdShort} Computer Science (தமிழ் வழி)`;
    try {
      localStorage.setItem(STORAGE_KEYS.standard, standard);
      localStorage.setItem(STORAGE_KEYS.medium, medium);
      localStorage.setItem(STORAGE_KEYS.subject, subject);
    } catch {
      // ignore
    }
  }, [standard, medium, subject, stdShort]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify([...completedIds]));
    } catch {
      // ignore
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify([...bookmarkedIds]));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tests, JSON.stringify(testHistory));
    } catch {
      // ignore
    }
  }, [testHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.showAns, String(defaultShowAnswer));
    } catch {
      // ignore
    }
  }, [defaultShowAnswer]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.fontSize, fontSize);
    } catch {
      // ignore
    }
  }, [fontSize]);

  const handleToggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleOpenLesson = (lessonId: number, initialMarks: MarkCategory | 'all' = 'all') => {
    setActiveLessonId(lessonId);
    setActiveLessonMarks(initialMarks);
    setMobileMenuOpen(false);
    setRoute('lesson_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextRoute: NavRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    if (nextRoute !== 'progress') setReportModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveTestResult = (res: MockTestResult) => {
    setTestHistory((prev) => [res, ...prev].slice(0, 30));
  };

  const handleResetAllProgress = () => {
    setCompletedIds(new Set());
    setBookmarkedIds(new Set());
    setTestHistory([]);
  };

  const handleChangeStandard = (nextStandard: StandardLevel) => {
    setStandard(nextStandard);
    setActiveLessonId(1);
    setActiveLessonMarks('all');
  };

  const handleChangeSubject = (nextSubject: Subject) => {
    setSubject(nextSubject);
    setActiveLessonId(1);
    setActiveLessonMarks('all');
  };

  const handlePrintRequest = (
    questions: Question[],
    title: string,
    withAnswers: boolean,
    examMeta?: PrintExamMeta,
    autoAction: PrintModalAction = 'preview'
  ) => {
    if (questions.length === 0) return;
    setPrintJob((prev) => ({
      questions,
      title,
      withAnswers,
      examMeta: {
        ...examMeta,
        standard: examMeta?.standard ?? standard,
        medium: examMeta?.medium ?? medium,
        subject: examMeta?.subject ?? subject,
      },
      autoAction,
      nonce: prev.nonce + 1,
    }));
    setPrintModalOpen(true);
  };

  return (
    <>
      <div
        className={`min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 no-print overflow-x-clip ${
          fontSize === 'lg' ? 'text-[17px]' : 'text-base'
        }`}
      >
        {/* Sidebar Navigation (10 items) */}
        <Sidebar
          activeRoute={route}
          onNavigate={handleNavigate}
          isOpenMobile={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          bookmarkCount={activeBookmarkCount}
          completedCount={activeCompletedCount}
          totalQuestions={activeQuestions.length}
          lessonCount={activeLessonsMeta.length}
          standard={standard}
          onChangeStandard={handleChangeStandard}
          medium={medium}
          onChangeMedium={setMedium}
          subject={subject}
          onChangeSubject={handleChangeSubject}
        />

        {/* Main Content Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Clean Top Navigation Bar (3-zone contract) */}
          <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 h-16 flex items-center justify-between gap-3 xl:gap-6">
            {/* Zone 1: Mobile Hamburger + Single-line Brand Title */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={isEn ? 'Open Menu' : 'பட்டியலைத் திற'}
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
              >
                <span className="text-base sm:text-lg font-black tracking-wide text-violet-700 dark:text-violet-400">
                  KalviX Hub
                </span>
                <span className="hidden sm:inline md:hidden 2xl:inline text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
                  · {isCa ? (isEn ? `${stdShort} CA · English` : `${stdShort} CA · தமிழ் வழி`) : isEn ? `${stdShort} CS · English` : `${stdShort} CS · தமிழ் வழி`}
                </span>
              </button>
            </div>

            {/* Zone 2: Concise Single-line Nav Links */}
            <nav
              className="hidden md:flex items-center gap-3 lg:gap-4 xl:gap-5 text-xs xl:text-sm font-semibold text-slate-600 dark:text-slate-300 shrink-0"
              aria-label={isEn ? 'Quick Links' : 'விரைவு இணைப்புகள்'}
            >
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  route === 'dashboard' ? 'text-violet-700 dark:text-violet-400 underline underline-offset-4' : ''
                }`}
              >
                {isEn ? 'Dashboard' : 'முகப்பு'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('lessons')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  route === 'lessons' || route === 'lesson_detail'
                    ? 'text-violet-700 dark:text-violet-400 underline underline-offset-4'
                    : ''
                }`}
              >
                {isEn
                  ? `Lessons 1–${activeLessonsMeta.length}`
                  : `பாடங்கள் 1–${activeLessonsMeta.length}`}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('bookmarks')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  route === 'bookmarks' ? 'text-violet-700 dark:text-violet-400 underline underline-offset-4' : ''
                }`}
              >
                {isEn ? 'Bookmarks' : 'முக்கிய வினாக்கள்'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('progress')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  route === 'progress' ? 'text-violet-700 dark:text-violet-400 underline underline-offset-4' : ''
                }`}
              >
                {isEn ? 'Progress' : 'முன்னேற்றம்'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 dark:hover:text-white ${
                  route === 'about' ? 'text-violet-700 dark:text-violet-400 underline underline-offset-4' : ''
                }`}
              >
                {isEn ? 'About' : 'செயலி பற்றி'}
              </button>
            </nav>

            {/* Zone 3: Theme Switch & Primary CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                aria-label={
                  darkMode
                    ? isEn
                      ? 'Light Mode'
                      : 'ஒளி தோற்றம்'
                    : isEn
                      ? 'Dark Mode'
                      : 'இருள் தோற்றம்'
                }
                title={
                  darkMode
                    ? isEn
                      ? 'Switch to Light Mode'
                      : 'ஒளி தோற்றத்திற்கு மாற்று'
                    : isEn
                      ? 'Switch to Dark Mode'
                      : 'இருள் தோற்றத்திற்கு மாற்று'
                }
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('mock_test')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Award className="w-4 h-4" />
                <span>{isEn ? 'Mock Test' : 'மாதிரி தேர்வு'}</span>
              </button>
            </div>
          </header>

          {/* Main Workspace */}
          <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {route === 'dashboard' && (
              <DashboardView
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                completedIds={completedIds}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                onOpenLesson={handleOpenLesson}
                onNavigate={handleNavigate}
              />
            )}

            {route === 'lessons' && (
              <LessonsOverviewView
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                completedIds={completedIds}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                onOpenLesson={handleOpenLesson}
              />
            )}

            {route === 'lesson_detail' && (
              <LessonDetailView
                lessonId={activeLessonId}
                initialMarks={activeLessonMarks}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onBackToDashboard={() => handleNavigate('dashboard')}
                onSelectLesson={(id) => handleOpenLesson(id, 'all')}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'marks_1' && (
              <QuestionBankView
                title={
                  isEn
                    ? isCa12En
                      ? 'PART – I : Choose the best answer'
                      : isCa
                        ? 'PART – I : Choose the correct answer'
                        : isCs12En
                          ? 'PART – I : Choose the best answer'
                          : 'SECTION – A : Choose the correct answer'
                    : isCa12Ta
                      ? 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)'
                      : 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக'
                }
                subtitle={
                  isEn
                    ? `1 Mark Book Back Questions & Answers (Chapters 1–${activeLessonsMeta.length})`
                    : `1 மதிப்பெண் பாடநூல் வினா விடைகள் (பாடங்கள் 1–${activeLessonsMeta.length})`
                }
                fixedMarks={1}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'marks_2' && (
              <QuestionBankView
                title={
                  isEn
                    ? isCa12En
                      ? 'PART – II : Short Answers'
                      : isCa
                        ? 'PART – II : Very Short Answers'
                        : isCs12En
                          ? 'PART – II : Answer the following questions'
                          : 'SECTION – B : Very Short Answers'
                    : isCa12Ta
                      ? 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)'
                      : 'பகுதி - ஆ : குறு வினாக்கள்'
                }
                subtitle={
                  isEn
                    ? `2 Mark Book Back Questions & Concise Answers across all ${activeLessonsMeta.length} chapters`
                    : `அனைத்து ${activeLessonsMeta.length} பாடங்களின் 2 மதிப்பெண் பாடநூல் வினாக்கள் மற்றும் தெளிவான விடைகள்`
                }
                fixedMarks={2}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'marks_3' && (
              <QuestionBankView
                title={
                  isEn
                    ? isCa12En
                      ? 'PART – III : Explain in Brief Answer'
                      : isCa
                        ? 'PART – III : Short Answers'
                        : isCs12En
                          ? 'PART – III : Answer the following questions'
                          : 'SECTION – C : Short Answers'
                    : isCa12Ta
                      ? 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)'
                      : 'பகுதி - இ : சிறு வினாக்கள்'
                }
                subtitle={
                  isEn
                    ? '3 Mark Book Back Questions with tables, syntax, and examples'
                    : '3 மதிப்பெண் பாடநூல் வினாக்கள், அட்டவணைகள் மற்றும் எடுத்துக்காட்டுகளுடன்'
                }
                fixedMarks={3}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'marks_5' && (
              <QuestionBankView
                title={
                  isEn
                    ? isCa12En
                      ? 'PART – IV : Explain in detail'
                      : isCa
                        ? 'PART – IV : Explain in detail'
                        : isCs12En
                          ? 'PART – IV : Answer the following questions'
                          : 'SECTION – D : Explain in detail'
                    : isCa12Ta
                      ? 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)'
                      : 'பகுதி - ஈ : நெடு வினாக்கள்'
                }
                subtitle={
                  isEn
                    ? '5 Mark Book Back Questions with diagrams, truth tables, and algorithms'
                    : '5 மதிப்பெண் பாடநூல் வினாக்கள், விளக்கப்படங்கள், மெய்ப்பட்டியல்கள் மற்றும் நெறிமுறைகளுடன்'
                }
                fixedMarks={5}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'custom_paper' && (
              <CustomQuestionPaperView
                key={`${standard}-${subject}-${medium}`}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'public_papers' && (
              <PublicPapersView
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'mock_test' && (
              <MockTestView
                key={`${standard}-${subject}-${medium}`}
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                onSaveResult={handleSaveTestResult}
              />
            )}

            {route === 'bookmarks' && (
              <QuestionBankView
                title={isEn ? 'Bookmarked Questions' : 'முக்கிய வினாக்கள் (Bookmarks)'}
                subtitle={
                  isEn
                    ? 'Important questions you saved for board exam revision'
                    : 'பொதுத்தேர்வு மீள்பார்வைக்காக நீங்கள் சேமித்த முக்கிய வினாக்கள்'
                }
                onlyBookmarks
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                onChangeStandard={handleChangeStandard}
                onChangeMedium={setMedium}
                onChangeSubject={handleChangeSubject}
                bookmarkedIds={bookmarkedIds}
                completedIds={completedIds}
                defaultShowAnswer={defaultShowAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleted={handleToggleCompleted}
                onPrintRequest={handlePrintRequest}
              />
            )}

            {route === 'progress' && (
              <ProgressView
                allQuestions={activeQuestions}
                lessonsMeta={activeLessonsMeta}
                standard={standard}
                medium={medium}
                subject={subject}
                completedIds={completedIds}
                bookmarkedIds={bookmarkedIds}
                testHistory={testHistory}
                onOpenLesson={(id) => handleOpenLesson(id, 'all')}
                onReportModalChange={setReportModalOpen}
              />
            )}

            {route === 'about' && <AboutView medium={medium} />}

            {route === 'settings' && (
              <SettingsView
                standard={standard}
                onChangeStandard={handleChangeStandard}
                medium={medium}
                onChangeMedium={setMedium}
                subject={subject}
                onChangeSubject={handleChangeSubject}
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode((d) => !d)}
                defaultShowAnswer={defaultShowAnswer}
                onToggleDefaultShowAnswer={() => setDefaultShowAnswer((s) => !s)}
                fontSize={fontSize}
                onChangeFontSize={setFontSize}
                onResetAllProgress={handleResetAllProgress}
              />
            )}
          </main>

          {/* Quiet Footer */}
          <footer className="border-t border-slate-200 dark:border-slate-800 px-6 py-4 text-center text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <div className="font-bold text-slate-700 dark:text-slate-300">
              KalviX Hub ·{' '}
              {isEn
                ? 'Learn Smart! Think Smart! Achieve More!'
                : 'கற்று உயர்வோம்! சிந்தித்து வளர்வோம்! சாதித்து வெல்வோம்!'}
            </div>
            <div>
              {isCa
                ? isEn
                  ? `${stdShort} Standard Computer Applications · English Medium · Tamil Nadu State Board (2026–2027)`
                  : `${standard}ஆம் வகுப்பு கணினி பயன்பாடுகள் · தமிழ் வழி · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)`
                : isEn
                  ? `${stdShort} Standard Computer Science · English Medium · Tamil Nadu State Board (2026–2027)`
                  : `${standard}ஆம் வகுப்பு கணினி அறிவியல் · தமிழ் வழி · தமிழ்நாடு மாநிலப் பாடத்திட்டம் (2026–2027)`}
            </div>
          </footer>
        </div>
      </div>

      <PrintPreviewModal
        isOpen={printModalOpen}
        title={printJob.title}
        questions={printJob.questions}
        withAnswers={printJob.withAnswers}
        examMeta={printJob.examMeta}
        autoAction={printJob.autoAction}
        actionNonce={printJob.nonce}
        onToggleWithAnswers={(next) =>
          setPrintJob((prev) => ({ ...prev, withAnswers: next, autoAction: 'preview' }))
        }
        onClose={() => setPrintModalOpen(false)}
      />

      {/* Print-only A4 Sheet */}
      {!reportModalOpen && (
        <PrintSheet
          title={printJob.title}
          questions={printJob.questions}
          withAnswers={printJob.withAnswers}
          examMeta={printJob.examMeta}
        />
      )}
    </>
  );
}
