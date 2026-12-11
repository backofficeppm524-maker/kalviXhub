import { jsPDF } from 'jspdf';
import {
  LessonMeta,
  MarkCategory,
  Medium,
  MockTestResult,
  Question,
  StandardLevel,
  Subject,
} from '../types/cs';

export interface ReportSectionStat {
  mark: MarkCategory;
  label: string;
  completed: number;
  total: number;
  pct: number;
}

export interface ReportChapterStat {
  id: number;
  label: string;
  completed: number;
  total: number;
  pct: number;
}

export interface ReportCardPayload {
  standard: StandardLevel;
  medium: Medium;
  subject: Subject;
  studentName?: string;
  schoolName?: string;
  generatedDateIso?: string;
  allQuestions: Question[];
  lessonsMeta: LessonMeta[];
  completedIds: Set<string>;
  bookmarkedIds: Set<string>;
  testHistory: MockTestResult[];
}

export interface ReportCardMetrics {
  totalQuestions: number;
  completedCount: number;
  overallPct: number;
  bookmarkCount: number;
  testsCount: number;
  avgScorePct: number | null;
  bestScorePct: number | null;
  totalEarnedMarks: number;
  totalMaxMarks: number;
  standingLabel: string;
  sectionStats: ReportSectionStat[];
  chapterStats: ReportChapterStat[];
  lowestChapter: ReportChapterStat | null;
  sortedHistory: MockTestResult[];
}

export function getStandingLabel(
  avgScorePct: number | null,
  overallPct: number,
  isEn: boolean
): string {
  const basis = avgScorePct !== null ? avgScorePct : overallPct;
  if (avgScorePct === null && overallPct === 0) {
    return isEn ? 'Just Getting Started' : 'தொடக்க நிலை';
  }
  if (basis >= 90) return isEn ? 'Distinction (90%+)' : 'சிறப்புத் தகுதி (90%+)';
  if (basis >= 75) return isEn ? 'First Class (75%+)' : 'முதல் வகுப்பு (75%+)';
  if (basis >= 60) return isEn ? 'Proficient (60%+)' : 'நல்ல முன்னேற்றம் (60%+)';
  if (basis >= 40) return isEn ? 'Developing (40%+)' : 'வளரும் நிலை (40%+)';
  return isEn ? 'Needs Practice' : 'மேலும் பயிற்சி தேவை';
}

export function buildReportCardMetrics(payload: ReportCardPayload): ReportCardMetrics {
  const {
    standard,
    medium,
    subject,
    allQuestions,
    lessonsMeta,
    completedIds,
    bookmarkedIds,
    testHistory,
  } = payload;
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12Ta = standard === '12' && isCa && !isEn;

  const activeIds = new Set(allQuestions.map((q) => q.id));
  const totalQuestions = allQuestions.length;
  const completedCount = allQuestions.filter((q) => completedIds.has(q.id)).length;
  const overallPct = totalQuestions > 0 ? Math.round((completedCount / totalQuestions) * 100) : 0;
  const bookmarkCount = [...bookmarkedIds].filter((id) => activeIds.has(id)).length;

  const partNames: Record<MarkCategory, string> = isEn
    ? isCa || standard === '12'
      ? {
          1: 'PART – I (1 Mark)',
          2: 'PART – II (2 Marks)',
          3: 'PART – III (3 Marks)',
          5: 'PART – IV (5 Marks)',
        }
      : {
          1: 'SECTION – A (1 Mark)',
          2: 'SECTION – B (2 Marks)',
          3: 'SECTION – C (3 Marks)',
          5: 'SECTION – D (5 Marks)',
        }
      : isCa12Ta
        ? {
            1: 'பகுதி - அ : I (1 மதிப்பெண்)',
            2: 'பகுதி - ஆ : II · மூன்று வரிகளில் (2 மதிப்பெண்கள்)',
            3: 'பகுதி - இ : III · ஒரு பத்தியளவில் (3 மதிப்பெண்கள்)',
            5: 'பகுதி - ஈ : IV · ஒரு பக்க அளவில் (5 மதிப்பெண்கள்)',
          }
        : {
            1: 'பகுதி - அ (1 மதிப்பெண்)',
            2: 'பகுதி - ஆ (2 மதிப்பெண்)',
            3: 'பகுதி - இ (3 மதிப்பெண்)',
            5: 'பகுதி - ஈ (5 மதிப்பெண்)',
          };

  const sectionStats: ReportSectionStat[] = ([1, 2, 3, 5] as MarkCategory[]).map((mark) => {
    const qs = allQuestions.filter((q) => q.marks === mark);
    const completed = qs.filter((q) => completedIds.has(q.id)).length;
    const pct = qs.length > 0 ? Math.round((completed / qs.length) * 100) : 0;
    return {
      mark,
      label: partNames[mark],
      completed,
      total: qs.length,
      pct,
    };
  });

  const chapterStats: ReportChapterStat[] = lessonsMeta.map((lesson) => {
    const qs = allQuestions.filter((q) => q.lessonId === lesson.id);
    const completed = qs.filter((q) => completedIds.has(q.id)).length;
    const pct = qs.length > 0 ? Math.round((completed / qs.length) * 100) : 0;
    return {
      id: lesson.id,
      label: isEn ? `Ch ${lesson.id}. ${lesson.titleEn}` : `${lesson.numberLabel} – ${lesson.titleTa}`,
      completed,
      total: qs.length,
      pct,
    };
  });

  const activeChapters = chapterStats.filter((c) => c.total > 0);
  const lowestChapter =
    activeChapters.length > 0
      ? activeChapters.reduce((min, cur) => (cur.pct < min.pct ? cur : min), activeChapters[0])
      : null;

  const sortedHistory = [...testHistory]
    .filter((item) => (item.standard ?? '11') === standard)
    .sort((a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime());

  const testsCount = sortedHistory.length;
  const avgScorePct =
    testsCount > 0
      ? Math.round(sortedHistory.reduce((acc, t) => acc + t.percentage, 0) / testsCount)
      : null;
  const bestScorePct =
    testsCount > 0 ? Math.max(...sortedHistory.map((t) => t.percentage)) : null;
  const totalEarnedMarks = sortedHistory.reduce((acc, t) => acc + t.earnedMarks, 0);
  const totalMaxMarks = sortedHistory.reduce((acc, t) => acc + t.totalMarks, 0);

  return {
    totalQuestions,
    completedCount,
    overallPct,
    bookmarkCount,
    testsCount,
    avgScorePct,
    bestScorePct,
    totalEarnedMarks,
    totalMaxMarks,
    standingLabel: getStandingLabel(avgScorePct, overallPct, isEn),
    sectionStats,
    chapterStats,
    lowestChapter,
    sortedHistory,
  };
}

function sanitizeFilename(raw: string): string {
  return (
    raw
      .replace(/[\\/:*?"<>|]/g, ' ')
      .replace(/\s+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 64) || 'KalviX_Report_Card'
  );
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para) {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let current = '';

    for (const word of words) {
      const testLine = current ? `${current} ${word}` : word;
      if (ctx.measureText(testLine).width <= maxWidth) {
        current = testLine;
      } else {
        if (current) {
          lines.push(current);
          current = '';
        }
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }

  return lines.length > 0 ? lines : [''];
}

export async function exportReportCardPdf(
  payload: ReportCardPayload
): Promise<{ ok: boolean; filename?: string; error?: string }> {
  const isEn = payload.medium === 'en';
  const isCa = payload.subject === 'ca';
  const stdEn = payload.standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = payload.standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const metrics = buildReportCardMetrics(payload);

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const PAGE_W = 1240;
    const PAGE_H = 1754;
    const MARGIN_X = 76;
    const MARGIN_TOP = 68;
    const MARGIN_BOTTOM = 76;
    const CONTENT_W = PAGE_W - MARGIN_X * 2;
    const FONT_TEXT = isEn
      ? '"Plus Jakarta Sans", "Noto Sans Tamil", system-ui, sans-serif'
      : '"Noto Sans Tamil", "Plus Jakarta Sans", system-ui, sans-serif';

    const canvases: HTMLCanvasElement[] = [];
    let canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    let ctx = canvas.getContext('2d')!;
    let y = MARGIN_TOP;

    const initPage = (c: CanvasRenderingContext2D) => {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, PAGE_W, PAGE_H);
      c.textBaseline = 'top';
    };

    initPage(ctx);

    const newPage = () => {
      canvases.push(canvas);
      canvas = document.createElement('canvas');
      canvas.width = PAGE_W;
      canvas.height = PAGE_H;
      ctx = canvas.getContext('2d')!;
      initPage(ctx);
      y = MARGIN_TOP;
    };

    const ensureSpace = (needed: number) => {
      if (y + needed > PAGE_H - MARGIN_BOTTOM) {
        newPage();
      }
    };

    const drawWrapped = (
      text: string,
      x: number,
      maxW: number,
      fontSpec: string,
      color: string,
      lineH: number,
      align: CanvasTextAlign = 'left'
    ) => {
      ctx.font = fontSpec;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      const lines = wrapLines(ctx, text, maxW);
      for (const line of lines) {
        ensureSpace(lineH);
        ctx.font = fontSpec;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.fillText(line, x, y);
        y += lineH;
      }
      ctx.textAlign = 'left';
    };

    const drawTable = (
      headers: string[],
      rows: string[][],
      colWidths: number[],
      colAligns?: CanvasTextAlign[]
    ) => {
      const cellPadX = 12;
      const cellPadY = 9;
      const lineH = 23;
      const headerFont = `700 16px ${FONT_TEXT}`;
      const cellFont = `500 16px ${FONT_TEXT}`;

      const measure = (cells: string[], fontSpec: string) => {
        ctx.font = fontSpec;
        let maxLines = 1;
        const wrapped = cells.map((cell, ci) => {
          const lines = wrapLines(ctx, cell, colWidths[ci] - cellPadX * 2);
          if (lines.length > maxLines) maxLines = lines.length;
          return lines;
        });
        return { wrapped, rowH: maxLines * lineH + cellPadY * 2 };
      };

      const renderRow = (
        wrapped: string[][],
        rowH: number,
        fontSpec: string,
        bg: string | null,
        textColor: string
      ) => {
        ensureSpace(rowH);
        if (bg) {
          ctx.fillStyle = bg;
          ctx.fillRect(MARGIN_X, y, CONTENT_W, rowH);
        }
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(MARGIN_X, y, CONTENT_W, rowH);

        let curX = MARGIN_X;
        for (let ci = 0; ci < colWidths.length; ci++) {
          const w = colWidths[ci];
          if (ci > 0) {
            ctx.beginPath();
            ctx.moveTo(curX, y);
            ctx.lineTo(curX, y + rowH);
            ctx.stroke();
          }
          const align = colAligns?.[ci] ?? 'left';
          ctx.font = fontSpec;
          ctx.fillStyle = textColor;
          ctx.textAlign = align;
          const lines = wrapped[ci] || [''];
          let cy = y + cellPadY;
          const tx = align === 'right' ? curX + w - cellPadX : align === 'center' ? curX + w / 2 : curX + cellPadX;
          for (const line of lines) {
            ctx.fillText(line, tx, cy);
            cy += lineH;
          }
          curX += w;
        }
        ctx.textAlign = 'left';
        y += rowH;
      };

      const headMeasured = measure(headers, headerFont);
      renderRow(headMeasured.wrapped, headMeasured.rowH, headerFont, '#f1f5f9', '#0f172a');

      rows.forEach((row, rIdx) => {
        const measured = measure(row, cellFont);
        renderRow(
          measured.wrapped,
          measured.rowH,
          cellFont,
          rIdx % 2 === 1 ? '#f8fafc' : null,
          '#1e293b'
        );
      });
      y += 18;
    };

    // Report Card Header Banner
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(MARGIN_X, y, CONTENT_W, 118);

    ctx.font = `700 16px ${FONT_TEXT}`;
    ctx.fillStyle = '#fcd34d';
    ctx.textAlign = 'left';
    ctx.fillText(
      'KALVIX HUB · TAMIL NADU STATE BOARD (SAMACHEER KALVI 2026–2027)',
      MARGIN_X + 26,
      y + 20
    );

    ctx.font = `800 30px ${FONT_TEXT}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(
      isEn ? 'Academic Progress & Mock Test Report Card' : 'கற்றல் முன்னேற்றம் & மாதிரித் தேர்வு அறிக்கை',
      MARGIN_X + 26,
      y + 48
    );

    const subjectSubtitle = isCa
      ? isEn
        ? `${stdEn} · Computer Applications · English Medium`
        : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி`
      : isEn
        ? `${stdEn} · Computer Science · English Medium`
        : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி`;
    ctx.font = `600 17px ${FONT_TEXT}`;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(subjectSubtitle, MARGIN_X + 26, y + 88);

    y += 136;

    // Student & Meta Strip
    const dateLabel = new Date(payload.generatedDateIso || Date.now()).toLocaleDateString(
      isEn ? 'en-IN' : 'ta-IN',
      { year: 'numeric', month: 'short', day: 'numeric' }
    );
    const metaBoxH = 74;
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.fillRect(MARGIN_X, y, CONTENT_W, metaBoxH);
    ctx.strokeRect(MARGIN_X, y, CONTENT_W, metaBoxH);

    const col3W = CONTENT_W / 3;
    const drawMetaCell = (idx: number, label: string, val: string) => {
      const cx = MARGIN_X + idx * col3W + 16;
      ctx.font = `600 14px ${FONT_TEXT}`;
      ctx.fillStyle = '#64748b';
      ctx.fillText(label, cx, y + 14);
      ctx.font = `700 17px ${FONT_TEXT}`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(val.slice(0, 28), cx, y + 38);
    };

    drawMetaCell(
      0,
      isEn ? 'Student Name' : 'மாணவர் பெயர்',
      payload.studentName?.trim() || (isEn ? 'Self-Study Learner' : 'மாணவர்')
    );
    drawMetaCell(
      1,
      isEn ? 'School / Class' : 'பள்ளி / வகுப்பு',
      payload.schoolName?.trim() || (isEn ? `${stdEn} (${payload.subject.toUpperCase()})` : stdTa)
    );
    drawMetaCell(2, isEn ? 'Report Date & Standing' : 'தேதி & நிலை', `${dateLabel} · ${metrics.standingLabel}`);

    y += metaBoxH + 20;

    // 4 KPI Summary Cards
    const kpiGap = 16;
    const kpiW = (CONTENT_W - kpiGap * 3) / 4;
    const kpiH = 98;
    const kpis = [
      {
        title: isEn ? 'Syllabus Mastery' : 'பாடத்திட்ட நிறைவு',
        value: `${metrics.overallPct}%`,
        sub: `${metrics.completedCount} / ${metrics.totalQuestions} Qs`,
      },
      {
        title: isEn ? 'Mock Tests Taken' : 'மாதிரித் தேர்வுகள்',
        value: `${metrics.testsCount}`,
        sub:
          metrics.totalMaxMarks > 0
            ? `${metrics.totalEarnedMarks} / ${metrics.totalMaxMarks} ${isEn ? 'Marks' : 'மதிப்.'}`
            : isEn
              ? 'Practice Tests'
              : 'சுய மதிப்பீடு',
      },
      {
        title: isEn ? 'Average Test Score' : 'சராசரி மதிப்பெண்',
        value: metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—',
        sub: isEn ? 'Across Completed Tests' : 'முடித்த தேர்வுகளில்',
      },
      {
        title: isEn ? 'Best Test Score' : 'அதிகபட்ச மதிப்பெண்',
        value: metrics.bestScorePct !== null ? `${metrics.bestScorePct}%` : '—',
        sub: `${metrics.bookmarkCount} ${isEn ? 'Bookmarks' : 'முக்கிய வினாக்கள்'}`,
      },
    ];

    kpis.forEach((k, idx) => {
      const kx = MARGIN_X + idx * (kpiW + kpiGap);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.fillRect(kx, y, kpiW, kpiH);
      ctx.strokeRect(kx, y, kpiW, kpiH);

      ctx.font = `600 14px ${FONT_TEXT}`;
      ctx.fillStyle = '#64748b';
      ctx.fillText(k.title, kx + 14, y + 14);

      ctx.font = `800 28px ${FONT_TEXT}`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(k.value, kx + 14, y + 38);

      ctx.font = `500 13px ${FONT_TEXT}`;
      ctx.fillStyle = '#475569';
      ctx.fillText(k.sub, kx + 14, y + 72);
    });

    y += kpiH + 26;

    // Section-wise Mastery Table
    drawWrapped(
      isEn ? 'Section-wise Mastery' : 'பகுதி வாரியான முன்னேற்றம்',
      MARGIN_X,
      CONTENT_W,
      `800 20px ${FONT_TEXT}`,
      '#0f172a',
      28
    );
    y += 4;
    drawTable(
      [
        isEn ? 'Section / Part' : 'பகுதி',
        isEn ? 'Learned' : 'கற்றது',
        isEn ? 'Total Questions' : 'மொத்த வினாக்கள்',
        isEn ? 'Completion %' : 'நிறைவு %',
      ],
      metrics.sectionStats.map((s) => [
        s.label,
        String(s.completed),
        String(s.total),
        `${s.pct}%`,
      ]),
      [CONTENT_W * 0.46, CONTENT_W * 0.18, CONTENT_W * 0.18, CONTENT_W * 0.18],
      ['left', 'right', 'right', 'right']
    );

    // Mock Test History Table
    ensureSpace(120);
    drawWrapped(
      isEn ? 'Mock Test History' : 'மாதிரித் தேர்வு வரலாறு',
      MARGIN_X,
      CONTENT_W,
      `800 20px ${FONT_TEXT}`,
      '#0f172a',
      28
    );
    y += 4;

    if (metrics.sortedHistory.length === 0) {
      drawWrapped(
        isEn
          ? 'No mock tests recorded yet for this standard. Attempt practice tests in the Mock Test section to populate test scores.'
          : 'இந்த வகுப்புக்கான மாதிரித் தேர்வுகள் இன்னும் பதிவு செய்யப்படவில்லை. மாதிரித் தேர்வுப் பகுதியில் பயிற்சி செய்யவும்.',
        MARGIN_X,
        CONTENT_W,
        `500 16px ${FONT_TEXT}`,
        '#475569',
        24
      );
      y += 14;
    } else {
      drawTable(
        [
          isEn ? 'Date' : 'தேதி',
          isEn ? 'Chapter Scope' : 'பாடம்',
          isEn ? 'Marks Type' : 'பிரிவு',
          isEn ? 'Correct' : 'சரியானவை',
          isEn ? 'Marks' : 'மதிப்பெண்',
          isEn ? 'Score %' : 'சதவீதம்',
        ],
        metrics.sortedHistory.map((item) => [
          new Date(item.dateIso).toLocaleDateString(isEn ? 'en-IN' : 'ta-IN'),
          item.lessonFilter === 'all'
            ? isEn
              ? 'All Chapters'
              : 'அனைத்தும்'
            : isEn
              ? `Chapter ${item.lessonFilter}`
              : `பாடம் ${item.lessonFilter}`,
          item.marksFilter === 'all'
            ? isEn
              ? 'Mixed'
              : 'கலப்பு'
            : isEn
              ? `${item.marksFilter} Mark${item.marksFilter === 1 ? '' : 's'}`
              : `${item.marksFilter} மதிப்.`,
          `${item.correctCount} / ${item.totalQuestions}`,
          `${item.earnedMarks} / ${item.totalMarks}`,
          `${item.percentage}%`,
        ]),
        [
          CONTENT_W * 0.16,
          CONTENT_W * 0.24,
          CONTENT_W * 0.16,
          CONTENT_W * 0.15,
          CONTENT_W * 0.15,
          CONTENT_W * 0.14,
        ],
        ['left', 'left', 'left', 'right', 'right', 'right']
      );
    }

    // Chapter-wise Progress Table
    ensureSpace(120);
    drawWrapped(
      isEn ? 'Chapter-wise Syllabus Progress' : 'பாடம் வாரியான கற்றல் முன்னேற்றம்',
      MARGIN_X,
      CONTENT_W,
      `800 20px ${FONT_TEXT}`,
      '#0f172a',
      28
    );
    y += 4;
    drawTable(
      [
        isEn ? 'Chapter' : 'பாடம்',
        isEn ? 'Learned' : 'கற்றது',
        isEn ? 'Total' : 'மொத்தம்',
        isEn ? 'Progress %' : 'முன்னேற்றம் %',
      ],
      metrics.chapterStats.map((c) => [
        c.label,
        String(c.completed),
        String(c.total),
        `${c.pct}%`,
      ]),
      [CONTENT_W * 0.58, CONTENT_W * 0.14, CONTENT_W * 0.14, CONTENT_W * 0.14],
      ['left', 'right', 'right', 'right']
    );

    // Recommendation Note
    if (metrics.lowestChapter) {
      ensureSpace(90);
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.fillRect(MARGIN_X, y, CONTENT_W, 66);
      ctx.strokeRect(MARGIN_X, y, CONTENT_W, 66);

      const recTitle = isEn ? 'Next Recommended Focus:' : 'அடுத்த பரிந்துரைக்கப்படும் பாடம்:';
      const recBody = isEn
        ? `Review ${metrics.lowestChapter.label} (${metrics.lowestChapter.pct}% completed) book-back questions and attempt a 1-Mark Mock Test.`
        : `${metrics.lowestChapter.label} (${metrics.lowestChapter.pct}% நிறைவு) பாடத்தின் பாடநூல் வினாக்களைப் படித்து 1-மதிப்பெண் மாதிரித் தேர்வு எழுதவும்.`;

      ctx.font = `700 15px ${FONT_TEXT}`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(recTitle, MARGIN_X + 16, y + 12);
      ctx.font = `500 15px ${FONT_TEXT}`;
      ctx.fillStyle = '#334155';
      const recLines = wrapLines(ctx, recBody, CONTENT_W - 32);
      ctx.fillText(recLines[0] || '', MARGIN_X + 16, y + 36);
      y += 80;
    }

    canvases.push(canvas);

    // Page numbers footer
    const totalPages = canvases.length;
    canvases.forEach((c, idx) => {
      const pCtx = c.getContext('2d')!;
      pCtx.font = `500 14px ${FONT_TEXT}`;
      pCtx.fillStyle = '#64748b';
      pCtx.textAlign = 'center';
      pCtx.fillText(
        isEn
          ? `KalviX Hub Report Card · Page ${idx + 1} / ${totalPages}`
          : `KalviX Hub அறிக்கை · பக்கம் ${idx + 1} / ${totalPages}`,
        PAGE_W / 2,
        PAGE_H - 42
      );
    });

    const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    canvases.forEach((c, idx) => {
      if (idx > 0) pdf.addPage();
      pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297);
    });

    const stdShort = payload.standard === '12' ? '12th' : '11th';
    const subjShort = payload.subject.toUpperCase();
    const studentSlug = payload.studentName?.trim()
      ? `${sanitizeFilename(payload.studentName)}_`
      : '';
    const filename = `${studentSlug}${stdShort}_${subjShort}_Report_Card.pdf`;
    const blob = pdf.output('blob');

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1500);

    return { ok: true, filename };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : isEn
            ? 'Failed to generate Report Card PDF.'
            : 'அறிக்கை PDF உருவாக்குவதில் பிழை ஏற்பட்டது.',
    };
  }
}
