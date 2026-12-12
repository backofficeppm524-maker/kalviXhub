import React from 'react';
import {
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckSquare,
  FileSpreadsheet,
  FileText,
  Home,
  Info,
  Layers,
  ListChecks,
  ScrollText,
  Settings,
  X,
} from 'lucide-react';
import { Medium, NavRoute, StandardLevel, Subject } from '../types/cs';

interface SidebarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  bookmarkCount: number;
  completedCount: number;
  totalQuestions: number;
  lessonCount: number;
  standard: StandardLevel;
  onChangeStandard: (standard: StandardLevel) => void;
  medium: Medium;
  onChangeMedium: (medium: Medium) => void;
  subject: Subject;
  onChangeSubject: (subject: Subject) => void;
}

const MENU_ITEMS: {
  route: NavRoute;
  labelTa: string;
  subLabelTa?: string;
  labelTaCa12?: string;
  subLabelTaCa12?: string;
  labelEn: string;
  subLabelEn?: string;
  labelEnCa?: string;
  subLabelEnCa?: string;
  labelEnCa12?: string;
  subLabelEnCa12?: string;
  labelEnCs12?: string;
  subLabelEnCs12?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}[] = [
  { route: 'dashboard', labelTa: 'முகப்பு', labelEn: 'Dashboard', icon: Home },
  { route: 'lessons', labelTa: 'பாடங்கள்', labelEn: 'Lessons', icon: BookOpen },
  {
    route: 'marks_1',
    labelTa: 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
    subLabelTa: '(1 மதிப்பெண்)',
    labelTaCa12: 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
    subLabelTaCa12: '(1 மதிப்பெண்)',
    labelEn: 'SECTION – A : Choose the correct answer',
    subLabelEn: '(1 Mark)',
    labelEnCa: 'PART – I : Choose the correct answer',
    subLabelEnCa: '(1 Mark)',
    labelEnCa12: 'PART - I Choose the best answer',
    subLabelEnCa12: '(1 Mark)',
    labelEnCs12: 'PART - I Choose the best answer',
    subLabelEnCs12: '(1 Mark)',
    icon: CheckSquare,
    accent: 'text-violet-600 dark:text-violet-400',
  },
  {
    route: 'marks_2',
    labelTa: 'பகுதி - ஆ : குறு வினாக்கள்',
    subLabelTa: '(2 மதிப்பெண்கள்)',
    labelTaCa12: 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும்',
    subLabelTaCa12: '(2 மதிப்பெண்கள்)',
    labelEn: 'SECTION – B : Very Short Answers',
    subLabelEn: '(2 Marks)',
    labelEnCa: 'PART – II : Very Short Answers',
    subLabelEnCa: '(2 Marks)',
    labelEnCa12: 'PART – II : Short Answers',
    subLabelEnCa12: '(2 Marks)',
    labelEnCs12: 'PART – II : Answer the following questions',
    subLabelEnCs12: '(2 Marks)',
    icon: FileText,
    accent: 'text-blue-600 dark:text-blue-400',
  },
  {
    route: 'marks_3',
    labelTa: 'பகுதி - இ : சிறு வினாக்கள்',
    subLabelTa: '(3 மதிப்பெண்கள்)',
    labelTaCa12: 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும்',
    subLabelTaCa12: '(3 மதிப்பெண்கள்)',
    labelEn: 'SECTION – C : Short Answers',
    subLabelEn: '(3 Marks)',
    labelEnCa: 'PART – III : Short Answers',
    subLabelEnCa: '(3 Marks)',
    labelEnCa12: 'PART – III : Explain in Brief Answer',
    subLabelEnCa12: '(3 Marks)',
    labelEnCs12: 'PART – III : Answer the following questions',
    subLabelEnCs12: '(3 Marks)',
    icon: Layers,
    accent: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    route: 'marks_5',
    labelTa: 'பகுதி - ஈ : நெடு வினாக்கள்',
    subLabelTa: '(5 மதிப்பெண்கள்)',
    labelTaCa12: 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும்',
    subLabelTaCa12: '(5 மதிப்பெண்கள்)',
    labelEn: 'SECTION – D : Explain in detail',
    subLabelEn: '(5 Marks)',
    labelEnCa: 'PART – IV : Explain in detail',
    subLabelEnCa: '(5 Marks)',
    labelEnCa12: 'PART – IV : Explain in detail',
    subLabelEnCa12: '(5 Marks)',
    labelEnCs12: 'PART – IV : Answer the following questions',
    subLabelEnCs12: '(5 Marks)',
    icon: ListChecks,
    accent: 'text-pink-600 dark:text-pink-400',
  },
  {
    route: 'custom_paper',
    labelTa: 'தனிப்பயன் வினாத்தாள்',
    labelEn: 'Custom Question Paper',
    icon: FileSpreadsheet,
    accent: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    route: 'public_papers',
    labelTa: 'பொதுத்தேர்வு வினாத்தாள்கள் (2020–26)',
    labelEn: 'Public Exam Papers (2020–26)',
    icon: ScrollText,
    accent: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    route: 'mock_test',
    labelTa: 'மாதிரி தேர்வு',
    labelEn: 'Mock Test',
    icon: Award,
    accent: 'text-amber-600 dark:text-amber-400',
  },
  { route: 'bookmarks', labelTa: 'முக்கிய வினாக்கள்', labelEn: 'Bookmarks', icon: Bookmark },
  { route: 'progress', labelTa: 'எனது முன்னேற்றம்', labelEn: 'My Progress', icon: BarChart3 },
  { route: 'about', labelTa: 'செயலி பற்றி', labelEn: 'About', icon: Info },
  { route: 'settings', labelTa: 'அமைப்புகள்', labelEn: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
  bookmarkCount,
  completedCount,
  totalQuestions,
  lessonCount,
  standard,
  onChangeStandard,
  medium,
  onChangeMedium,
  subject,
  onChangeSubject,
}) => {
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const stdLabel =
    standard === '12'
      ? isEn
        ? '12th Standard · English Medium'
        : '12ஆம் வகுப்பு · தமிழ் வழி'
      : isEn
        ? '11th Standard · English Medium'
        : '11ஆம் வகுப்பு · தமிழ் வழி';
  const effectiveRoute = activeRoute === 'lesson_detail' ? 'lessons' : activeRoute;
  const progressPct = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;

  const renderContent = (isMobileDrawer: boolean) => (
    <div
      className={`flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 ${
        isMobileDrawer
          ? 'h-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          : 'min-h-full'
      }`}
    >
      {/* Brand Header */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            onCloseMobile();
          }}
          className="flex-1 flex flex-col items-center text-center focus-visible:outline-none min-w-0"
        >
          <img
            src="/assets/aistudio/KalviX_Hub_Education_Emblem_5c6d4810.png"
            alt="KalviX Hub Logo"
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-white shadow-md ring-2 ring-violet-200 dark:ring-slate-700 shrink-0 mb-2"
          />
          <div className="space-y-0.5 min-w-0">
            <div className="text-xl font-black tracking-wide text-slate-900 dark:text-white leading-tight">
              KalviX Hub
            </div>
            <div className="text-[11px] font-bold text-violet-700 dark:text-violet-400">
              {stdLabel}
            </div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isCa
                ? isEn
                  ? 'Computer Applications'
                  : 'கணினி பயன்பாடுகள்'
                : isEn
                  ? 'Computer Science'
                  : 'கணினி அறிவியல்'}
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={isEn ? 'Close menu' : 'பட்டியலை மூடு'}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Class, Subject & Medium Switchers */}
      <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 space-y-2">
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-800"
          role="group"
          aria-label={isEn ? 'Select class' : 'வகுப்பு தேர்வு'}
        >
          <button
            type="button"
            onClick={() => onChangeStandard('11')}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap ${
              standard === '11'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isEn ? '11th Standard' : '11ஆம் வகுப்பு'}
          </button>
          <button
            type="button"
            onClick={() => onChangeStandard('12')}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap ${
              standard === '12'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isEn ? '12th Standard' : '12ஆம் வகுப்பு'}
          </button>
        </div>

        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-800"
          role="group"
          aria-label={isEn ? 'Select subject' : 'பாடப்பிரிவு தேர்வு'}
        >
          <button
            type="button"
            onClick={() => onChangeSubject('cs')}
            className={`px-1.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors text-center leading-tight ${
              subject === 'cs'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isEn ? 'Computer Science' : 'கணினி அறிவியல்'}
          </button>
          <button
            type="button"
            onClick={() => onChangeSubject('ca')}
            className={`px-1.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors text-center leading-tight ${
              subject === 'ca'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isEn ? 'Computer Applications' : 'கணினி பயன்பாடுகள்'}
          </button>
        </div>

        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-800"
          role="group"
          aria-label={isEn ? 'Select medium' : 'மொழி வழி தேர்வு'}
        >
          <button
            type="button"
            onClick={() => onChangeMedium('ta')}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap ${
              medium === 'ta'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            தமிழ் வழி
          </button>
          <button
            type="button"
            onClick={() => onChangeMedium('en')}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap ${
              medium === 'en'
                ? 'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            English Medium
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <nav
        className="flex-1 px-3 py-2.5 space-y-1"
        aria-label={isEn ? 'Main Navigation' : 'முதன்மைப் பட்டியல்'}
      >
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = effectiveRoute === item.route;
          const primaryLabel =
            item.route === 'lessons'
              ? isEn
                ? `Lessons 1–${lessonCount}`
                : `பாடங்கள் 1–${lessonCount}`
              : isEn
                ? standard === '12' && isCa && item.labelEnCa12
                  ? item.labelEnCa12
                  : isCa && item.labelEnCa
                    ? item.labelEnCa
                    : standard === '12' && !isCa && item.labelEnCs12
                      ? item.labelEnCs12
                      : item.labelEn
                : standard === '12' && isCa && item.labelTaCa12
                  ? item.labelTaCa12
                  : item.labelTa;

          const subLabel =
            item.route === 'lessons'
              ? undefined
              : isEn
                ? standard === '12' && isCa && item.subLabelEnCa12
                  ? item.subLabelEnCa12
                  : isCa && item.subLabelEnCa
                    ? item.subLabelEnCa
                    : standard === '12' && !isCa && item.subLabelEnCs12
                      ? item.subLabelEnCs12
                      : item.subLabelEn
                : standard === '12' && isCa && item.subLabelTaCa12
                  ? item.subLabelTaCa12
                  : item.subLabelTa;

          return (
            <button
              key={item.route}
              type="button"
              onClick={() => {
                onNavigate(item.route);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[12.5px] font-semibold transition-colors min-h-[38px] text-left ${
                isActive
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : item.accent || 'text-slate-500 dark:text-slate-400'
                  }`}
                />
                <span className="leading-snug break-words">
                  <span className="block">{primaryLabel}</span>
                  {subLabel && <span className="block">{subLabel}</span>}
                </span>
              </span>
              {item.route === 'bookmarks' && bookmarkCount > 0 && (
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {bookmarkCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Compact Learning Progress Summary at Bottom */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
          <span>{isEn ? 'Overall Progress' : 'ஒட்டுமொத்த முன்னேற்றம்'}</span>
          <span className="font-mono tabular-nums text-violet-700 dark:text-violet-400">
            {progressPct}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-600 to-pink-600 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          {completedCount} / {totalQuestions} {isEn ? 'questions learned' : 'வினாக்கள் கற்றது'}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (full height, no internal scrollbar) */}
      <aside className="hidden lg:flex lg:flex-col w-[348px] xl:w-[364px] shrink-0 bg-white dark:bg-slate-900 no-print">
        {renderContent(false)}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[348px] max-w-[90vw] h-full z-10 shadow-2xl">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
};
