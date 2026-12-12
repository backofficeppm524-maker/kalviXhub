import { jsPDF } from 'jspdf';
import {
  DiagramId,
  MarkCategory,
  Medium,
  PrintExamMeta,
  Question,
  StandardLevel,
  Subject,
  TableBlock,
} from '../types/cs';

const PART_PRINT_TITLES: Record<Medium, Record<MarkCategory, string>> = {
  ta: {
    1: 'பகுதி - அ : சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக',
    2: 'பகுதி - ஆ : குறு வினாக்கள்',
    3: 'பகுதி - இ : சிறு வினாக்கள்',
    5: 'பகுதி - ஈ : நெடு வினாக்கள்',
  },
  en: {
    1: 'SECTION – A : Choose the correct answer',
    2: 'SECTION – B : Very Short Answers',
    3: 'SECTION – C : Short Answers',
    5: 'SECTION – D : Explain in detail',
  },
};

const PART_PRINT_TITLES_CA_EN: Record<MarkCategory, string> = {
  1: 'PART – I : Choose the correct answer',
  2: 'PART – II : Very Short Answers',
  3: 'PART – III : Short Answers',
  5: 'PART – IV : Explain in detail',
};

const PART_PRINT_TITLES_CS12_EN: Record<MarkCategory, string> = {
  1: 'PART – I : Choose the best answer',
  2: 'PART – II : Answer the following questions',
  3: 'PART – III : Answer the following questions',
  5: 'PART – IV : Answer the following questions',
};

const PART_PRINT_TITLES_CA12_EN: Record<MarkCategory, string> = {
  1: 'PART – I : Choose the best answer',
  2: 'PART – II : Short Answers',
  3: 'PART – III : Explain in Brief Answer',
  5: 'PART – IV : Explain in detail',
};

const PART_PRINT_TITLES_CA12_TA: Record<MarkCategory, string> = {
  1: 'பகுதி - அ : I. சரியான விடையைத் தேர்ந்தெடுத்து எழுதுக (1 மதிப்பெண்)',
  2: 'பகுதி - ஆ : II. மூன்று வரிகளில் விடையளிக்கவும் (2 மதிப்பெண்கள்)',
  3: 'பகுதி - இ : III. ஒரு பத்தியளவில் விடையளிக்கவும் (3 மதிப்பெண்கள்)',
  5: 'பகுதி - ஈ : IV. ஒரு பக்க அளவில் விடையளிக்கவும் (5 மதிப்பெண்கள்)',
};

export interface PaperExportPayload {
  title: string;
  questions: Question[];
  withAnswers: boolean;
  examMeta?: PrintExamMeta;
}

function sanitizeFilename(
  raw: string,
  subject: Subject = 'cs',
  standard: StandardLevel = '11'
): string {
  const cleaned = raw
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  const stdPrefix = standard === '12' ? '12th' : '11th';
  return cleaned || (subject === 'ca' ? `${stdPrefix}_CA_Question_Paper` : `${stdPrefix}_CS_Question_Paper`);
}

function triggerBlobDownload(blob: Blob, filename: string): void {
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
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSvgStringsFromDom(diagramId: DiagramId): string[] {
  const container = document.querySelector(`[data-diagram-id="${diagramId}"]`);
  if (!container) return [];
  const svgs = Array.from(container.querySelectorAll('svg'));
  return svgs.map((svg) => {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('color', '#0f172a');
    clone.style.color = '#0f172a';
    if (!clone.getAttribute('width') && clone.getAttribute('viewBox')) {
      const parts = clone.getAttribute('viewBox')!.trim().split(/\s+/);
      if (parts.length === 4) {
        clone.setAttribute('width', parts[2]);
        clone.setAttribute('height', parts[3]);
      }
    }
    return new XMLSerializer().serializeToString(clone);
  });
}

async function svgStringToImage(svgXml: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      const timer = window.setTimeout(() => resolve(null), 1500);
      img.onload = () => {
        window.clearTimeout(timer);
        resolve(img);
      };
      img.onerror = () => {
        window.clearTimeout(timer);
        resolve(null);
      };
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgXml);
      img.src = encoded;
    } catch {
      resolve(null);
    }
  });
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
        // If single token itself is wider than maxWidth, break cleanly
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

export async function exportQuestionPaperPdf(
  payload: PaperExportPayload
): Promise<{ ok: boolean; filename?: string; error?: string }> {
  const { title, questions, withAnswers, examMeta } = payload;
  const medium: Medium = examMeta?.medium ?? 'ta';
  const subject: Subject = examMeta?.subject ?? 'cs';
  const standard: StandardLevel = examMeta?.standard ?? '11';
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;

  if (questions.length === 0) {
    return {
      ok: false,
      error: isEn ? 'No questions available to export.' : 'வினாக்கள் எதுவும் இல்லை.',
    };
  }

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    // A4 proportions at 150 DPI: 1240 x 1754 px
    const PAGE_W = 1240;
    const PAGE_H = 1754;
    const MARGIN_X = 78;
    const MARGIN_TOP = 72;
    const MARGIN_BOTTOM = 78;
    const CONTENT_W = PAGE_W - MARGIN_X * 2;
    const FONT_TEXT = isEn
      ? '"Plus Jakarta Sans", "Noto Sans Tamil", system-ui, sans-serif'
      : '"Noto Sans Tamil", "Plus Jakarta Sans", system-ui, sans-serif';
    const FONT_MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';

    const canvases: HTMLCanvasElement[] = [];
    let canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    let ctx = canvas.getContext('2d')!;
    let y = MARGIN_TOP;

    const initPageBackground = (c: CanvasRenderingContext2D) => {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, PAGE_W, PAGE_H);
      c.textBaseline = 'top';
    };

    initPageBackground(ctx);

    const newPage = () => {
      canvases.push(canvas);
      canvas = document.createElement('canvas');
      canvas.width = PAGE_W;
      canvas.height = PAGE_H;
      ctx = canvas.getContext('2d')!;
      initPageBackground(ctx);
      y = MARGIN_TOP;
    };

    const ensureSpace = (needed: number) => {
      if (y + needed > PAGE_H - MARGIN_BOTTOM) {
        newPage();
      }
    };

    const drawWrappedLines = (
      text: string,
      x: number,
      maxW: number,
      fontSpec: string,
      color: string,
      lineHeight: number,
      align: CanvasTextAlign = 'left'
    ) => {
      ctx.font = fontSpec;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      const lines = wrapLines(ctx, text, maxW);
      for (const line of lines) {
        ensureSpace(lineHeight);
        ctx.font = fontSpec;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.fillText(line, x, y);
        y += lineHeight;
      }
      ctx.textAlign = 'left';
    };

    const drawCodeBox = (code: string, x: number, maxW: number) => {
      const fontSpec = `500 18px ${FONT_MONO}`;
      const lineH = 26;
      ctx.font = fontSpec;
      const innerW = maxW - 28;
      const lines = wrapLines(ctx, code, innerW);
      const boxH = lines.length * lineH + 20;

      if (boxH < PAGE_H - MARGIN_TOP - MARGIN_BOTTOM - 40) {
        ensureSpace(boxH + 10);
      }

      // Draw chunk by chunk so long code blocks never clip across page breaks
      let idx = 0;
      while (idx < lines.length) {
        const availLines = Math.max(
          1,
          Math.floor((PAGE_H - MARGIN_BOTTOM - y - 24) / lineH)
        );
        const slice = lines.slice(idx, idx + availLines);
        const chunkH = slice.length * lineH + 18;

        ctx.fillStyle = '#f1f5f9';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.fillRect(x, y, maxW, chunkH);
        ctx.strokeRect(x, y, maxW, chunkH);

        ctx.font = fontSpec;
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'left';
        let cy = y + 9;
        for (const l of slice) {
          ctx.fillText(l, x + 14, cy);
          cy += lineH;
        }
        y += chunkH + 8;
        idx += slice.length;
        if (idx < lines.length) {
          newPage();
        }
      }
    };

    const drawTable = (tbl: TableBlock, x: number, maxW: number) => {
      const colCount = Math.max(1, tbl.headers.length);
      const colW = maxW / colCount;
      const cellPadX = 10;
      const cellPadY = 8;
      const lineH = 24;
      const headerFont = `700 17px ${FONT_TEXT}`;
      const cellFont = `400 17px ${FONT_TEXT}`;

      const measureRow = (cells: string[], fontSpec: string) => {
        ctx.font = fontSpec;
        let maxLines = 1;
        const wrappedCells = cells.map((cell) => {
          const lines = wrapLines(ctx, cell, colW - cellPadX * 2);
          if (lines.length > maxLines) maxLines = lines.length;
          return lines;
        });
        return { wrappedCells, rowH: maxLines * lineH + cellPadY * 2 };
      };

      const drawRow = (
        wrappedCells: string[][],
        rowH: number,
        fontSpec: string,
        bg: string | null
      ) => {
        ensureSpace(rowH);
        if (bg) {
          ctx.fillStyle = bg;
          ctx.fillRect(x, y, maxW, rowH);
        }
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x, y, maxW, rowH);

        for (let ci = 0; ci < colCount; ci++) {
          const cx = x + ci * colW;
          if (ci > 0) {
            ctx.beginPath();
            ctx.moveTo(cx, y);
            ctx.lineTo(cx, y + rowH);
            ctx.stroke();
          }
          ctx.font = fontSpec;
          ctx.fillStyle = '#0f172a';
          ctx.textAlign = 'left';
          const lines = wrappedCells[ci] || [''];
          let cy = y + cellPadY;
          for (const line of lines) {
            ctx.fillText(line, cx + cellPadX, cy);
            cy += lineH;
          }
        }
        y += rowH;
      };

      const headerMeasured = measureRow(tbl.headers, headerFont);
      drawRow(headerMeasured.wrappedCells, headerMeasured.rowH, headerFont, '#f1f5f9');

      for (const row of tbl.rows) {
        const rowMeasured = measureRow(row, cellFont);
        drawRow(rowMeasured.wrappedCells, rowMeasured.rowH, cellFont, null);
      }
      y += 10;
    };

    const drawDiagram = async (diagramId: DiagramId, x: number, maxW: number) => {
      const svgXmls = getSvgStringsFromDom(diagramId);
      for (const xml of svgXmls) {
        const img = await svgStringToImage(xml);
        if (!img || !img.naturalWidth || !img.naturalHeight) continue;
        const targetW = Math.min(maxW, Math.max(460, img.naturalWidth * 1.3));
        const scale = targetW / img.naturalWidth;
        const targetH = Math.min(520, img.naturalHeight * scale);
        ensureSpace(targetH + 16);
        const drawX = x + Math.max(0, (maxW - targetW) / 2);
        ctx.drawImage(img, drawX, y + 4, targetW, targetH);
        y += targetH + 14;
      }
    };

    const totalMarks = examMeta?.customTotalMarks ?? questions.reduce((sum, q) => sum + q.marks, 0);
    const grouped = Boolean(examMeta?.groupedByPart);
    const isPublicExam = Boolean(examMeta?.isPublicExam);
    const isBundle = Boolean(examMeta?.isAllYearsBundle);

    const formatBoardNum = (q: Question, fallbackNum: number): string => {
      if (isPublicExam && !isBundle && q.publicQuestionNumber !== undefined) {
        if (q.choiceTag) {
          return `${q.publicQuestionNumber}. (${q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ'})`;
        }
        return `${q.publicQuestionNumber}.`;
      }
      return `${fallbackNum}.`;
    };

    // Header
    if (examMeta?.schoolName) {
      drawWrappedLines(
        examMeta.schoolName,
        PAGE_W / 2,
        CONTENT_W,
        `800 24px ${FONT_TEXT}`,
        '#0f172a',
        34,
        'center'
      );
    }

    drawWrappedLines(
      examMeta?.publicPaperSubtitle ||
        (isCa
          ? isEn
            ? `${stdEn} · Computer Applications · English Medium (Samacheer Kalvi 2026–2027)`
            : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`
          : isEn
            ? `${stdEn} · Computer Science · English Medium (Samacheer Kalvi 2026–2027)`
            : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`),
      grouped ? PAGE_W / 2 : MARGIN_X,
      CONTENT_W,
      `700 18px ${FONT_TEXT}`,
      '#475569',
      26,
      grouped ? 'center' : 'left'
    );

    drawWrappedLines(
      examMeta?.examTitle || title,
      grouped ? PAGE_W / 2 : MARGIN_X,
      CONTENT_W,
      `800 28px ${FONT_TEXT}`,
      '#0f172a',
      38,
      grouped ? 'center' : 'left'
    );

    y += 4;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, y);
    ctx.lineTo(PAGE_W - MARGIN_X, y);
    ctx.stroke();
    y += 10;

    if (grouped) {
      ensureSpace(32);
      ctx.font = `700 18px ${FONT_TEXT}`;
      ctx.fillStyle = '#1e293b';
      ctx.textAlign = 'left';
      ctx.fillText(
        isEn ? `Time: ${examMeta?.duration || '—'}` : `நேரம்: ${examMeta?.duration || '—'}`,
        MARGIN_X,
        y
      );
      ctx.textAlign = 'center';
      ctx.fillText(
        isEn
          ? `Questions: ${questions.length} (${withAnswers ? 'With Answer Key' : 'Question Paper'})`
          : `மொத்த வினாக்கள்: ${questions.length} (${withAnswers ? 'விடைக்குறிப்புடன்' : 'வினாத்தாள்'})`,
        PAGE_W / 2,
        y
      );
      ctx.textAlign = 'right';
      ctx.fillText(
        isEn ? `Maximum Marks: ${totalMarks}` : `மொத்த மதிப்பெண்கள்: ${totalMarks}`,
        PAGE_W - MARGIN_X,
        y
      );
      ctx.textAlign = 'left';
      y += 28;
    } else {
      drawWrappedLines(
        isEn
          ? `Total Questions: ${questions.length} · ${
              withAnswers ? 'Questions & Answers' : 'Questions Only'
            }`
          : `மொத்த வினாக்கள்: ${questions.length} · ${
              withAnswers ? 'வினாக்கள் மற்றும் விடைகள்' : 'வினாக்கள் மட்டும்'
            }`,
        MARGIN_X,
        CONTENT_W,
        `600 17px ${FONT_TEXT}`,
        '#475569',
        26
      );
    }

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, y);
    ctx.lineTo(PAGE_W - MARGIN_X, y);
    ctx.stroke();
    y += 22;

    const renderQuestionToCanvas = async (q: Question, displayNum: number) => {
      ensureSpace(64);
      const markTag = !grouped
        ? `[${q.marks} ${isEn ? (q.marks === 1 ? 'Mark' : 'Marks') : 'மதிப்பெண்'}] `
        : '';
      const bundlePrefix =
        isBundle && q.publicSessionLabel
          ? `[${q.publicSessionLabel}${
              q.publicQuestionNumber !== undefined
                ? ` · Q${q.publicQuestionNumber}${
                    q.choiceTag ? `(${q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ'})` : ''
                  }`
                : ''
            }] `
          : '';
      const qHeader = `${formatBoardNum(q, displayNum)} ${markTag}${bundlePrefix}${q.question}`;
      drawWrappedLines(qHeader, MARGIN_X, CONTENT_W, `700 20px ${FONT_TEXT}`, '#0f172a', 30);
      y += 4;

      if (q.questionCode) {
        drawCodeBox(q.questionCode, MARGIN_X + 16, CONTENT_W - 16);
      }

      if (q.questionDiagram) {
        await drawDiagram(q.questionDiagram, MARGIN_X + 16, CONTENT_W - 16);
      }

      if (q.questionTables) {
        for (const tbl of q.questionTables) {
          drawTable(tbl, MARGIN_X + 16, CONTENT_W - 16);
        }
      }

      if (q.questionAfter) {
        drawWrappedLines(
          q.questionAfter,
          MARGIN_X + 16,
          CONTENT_W - 16,
          `700 19px ${FONT_TEXT}`,
          '#0f172a',
          28
        );
        y += 4;
      }

      if (q.options && q.options.length > 0) {
        const useSingleCol = q.options.some((o) => o.text.length > 42);
        const optFont = `400 18px ${FONT_TEXT}`;
        const optLineH = 26;

        if (useSingleCol) {
          for (const opt of q.options) {
            drawWrappedLines(
              `(${opt.label}) ${opt.text}`,
              MARGIN_X + 28,
              CONTENT_W - 28,
              optFont,
              '#1e293b',
              optLineH
            );
          }
        } else {
          const halfW = (CONTENT_W - 44) / 2;
          for (let i = 0; i < q.options.length; i += 2) {
            const leftOpt = q.options[i];
            const rightOpt = q.options[i + 1];
            ctx.font = optFont;
            const leftLines = wrapLines(ctx, `(${leftOpt.label}) ${leftOpt.text}`, halfW);
            const rightLines = rightOpt
              ? wrapLines(ctx, `(${rightOpt.label}) ${rightOpt.text}`, halfW)
              : [];
            const rowLines = Math.max(leftLines.length, rightLines.length);
            ensureSpace(rowLines * optLineH + 4);
            ctx.font = optFont;
            ctx.fillStyle = '#1e293b';
            ctx.textAlign = 'left';
            for (let li = 0; li < rowLines; li++) {
              if (leftLines[li]) ctx.fillText(leftLines[li], MARGIN_X + 28, y);
              if (rightLines[li]) ctx.fillText(rightLines[li], MARGIN_X + 28 + halfW + 16, y);
              y += optLineH;
            }
          }
        }
        y += 4;
      }

      if (withAnswers) {
        const ansX = MARGIN_X + 24;
        const ansW = CONTENT_W - 24;

        if (q.marks === 1 && q.options && q.correctIndex !== undefined) {
          const ansPrefix = isEn ? 'Answer:' : 'விடை:';
          const ansStr = `${ansPrefix} (${q.options[q.correctIndex].label}) ${
            q.options[q.correctIndex].text
          }${q.explanation ? ` — ${q.explanation}` : ''}`;
          drawWrappedLines(ansStr, ansX, ansW, `700 18px ${FONT_TEXT}`, '#065f46', 27);
        }

        if (q.answerText) {
          drawWrappedLines(q.answerText, ansX, ansW, `400 18px ${FONT_TEXT}`, '#1e293b', 27);
        }

        if (q.answerPoints) {
          for (const pt of q.answerPoints) {
            drawWrappedLines(`• ${pt}`, ansX, ansW, `400 18px ${FONT_TEXT}`, '#1e293b', 27);
          }
        }

        if (q.answerCode) {
          drawCodeBox(q.answerCode, ansX, ansW);
        }

        if (q.answerDiagram) {
          await drawDiagram(q.answerDiagram, ansX, ansW);
        }

        if (q.answerTables) {
          for (const tbl of q.answerTables) {
            drawTable(tbl, ansX, ansW);
          }
        }

        if (q.answerSections) {
          for (const sec of q.answerSections) {
            if (sec.heading) {
              y += 4;
              drawWrappedLines(sec.heading, ansX, ansW, `700 18px ${FONT_TEXT}`, '#0f172a', 27);
            }
            if (sec.text) {
              drawWrappedLines(sec.text, ansX, ansW, `400 18px ${FONT_TEXT}`, '#1e293b', 27);
            }
            if (sec.points) {
              for (const p of sec.points) {
                drawWrappedLines(`• ${p}`, ansX, ansW, `400 18px ${FONT_TEXT}`, '#1e293b', 27);
              }
            }
            if (sec.code) {
              drawCodeBox(sec.code, ansX, ansW);
            }
            if (sec.diagram) {
              await drawDiagram(sec.diagram, ansX, ansW);
            }
            if (sec.table) {
              drawTable(sec.table, ansX, ansW);
            }
          }
        }
      }

      y += 8;
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, y);
      ctx.lineTo(PAGE_W - MARGIN_X, y);
      ctx.stroke();
      y += 14;
    };

    if (grouped) {
      let runningNum = 0;
      for (const mark of [1, 2, 3, 5] as MarkCategory[]) {
        const partQs = questions.filter((q) => q.marks === mark);
        if (partQs.length === 0) continue;
        const partTotal = partQs.length * mark;
        const customInst = examMeta?.partInstructions?.[mark];
        const partTitleText = isCa12En
          ? PART_PRINT_TITLES_CA12_EN[mark]
          : isEn && isCa
            ? PART_PRINT_TITLES_CA_EN[mark]
            : isEn && standard === '12'
              ? PART_PRINT_TITLES_CS12_EN[mark]
              : isCa12Ta
                ? PART_PRINT_TITLES_CA12_TA[mark]
                : PART_PRINT_TITLES[medium][mark];

        ensureSpace(customInst ? 82 : 60);
        y += 6;
        if (customInst) {
          drawWrappedLines(partTitleText, MARGIN_X, CONTENT_W, `800 19px ${FONT_TEXT}`, '#0f172a', 26);
          drawWrappedLines(customInst, MARGIN_X, CONTENT_W, `700 16px ${FONT_TEXT}`, '#334155', 22);
          y += 4;
        } else {
          ctx.font = `800 19px ${FONT_TEXT}`;
          ctx.fillStyle = '#0f172a';
          ctx.textAlign = 'left';
          ctx.fillText(partTitleText, MARGIN_X, y, CONTENT_W - 250);
          ctx.font = `700 18px ${FONT_TEXT}`;
          ctx.textAlign = 'right';
          ctx.fillText(
            `(${partQs.length} × ${mark} = ${partTotal} ${isEn ? 'Marks' : 'மதிப்பெண்கள்'})`,
            PAGE_W - MARGIN_X,
            y + 2
          );
          ctx.textAlign = 'left';
          y += 30;
        }

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(MARGIN_X, y);
        ctx.lineTo(PAGE_W - MARGIN_X, y);
        ctx.stroke();
        y += 14;

        for (let idx = 0; idx < partQs.length; idx++) {
          const q = partQs[idx];
          const nextQ = partQs[idx + 1];
          runningNum += 1;
          await renderQuestionToCanvas(q, runningNum);
          if (
            isPublicExam &&
            q.choiceTag === 'a' &&
            nextQ?.choiceTag === 'b' &&
            q.choicePairNumber !== undefined &&
            q.choicePairNumber === nextQ.choicePairNumber
          ) {
            ensureSpace(28);
            ctx.font = `800 17px ${FONT_TEXT}`;
            ctx.fillStyle = '#334155';
            ctx.textAlign = 'center';
            ctx.fillText(isEn ? '( OR )' : '( அல்லது )', PAGE_W / 2, y - 2);
            ctx.textAlign = 'left';
            y += 24;
          }
        }
      }
    } else {
      for (let i = 0; i < questions.length; i++) {
        await renderQuestionToCanvas(questions[i], i + 1);
      }
    }

    canvases.push(canvas);

    // Draw footer page numbers across all pages
    const totalPages = canvases.length;
    canvases.forEach((c, idx) => {
      const pageCtx = c.getContext('2d')!;
      pageCtx.font = `500 15px ${FONT_TEXT}`;
      pageCtx.fillStyle = '#64748b';
      pageCtx.textAlign = 'center';
      pageCtx.fillText(
        isEn ? `Page ${idx + 1} / ${totalPages}` : `பக்கம் ${idx + 1} / ${totalPages}`,
        PAGE_W / 2,
        PAGE_H - 42
      );
    });

    const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    canvases.forEach((c, idx) => {
      if (idx > 0) pdf.addPage();
      const imgData = c.toDataURL('image/jpeg', 0.92);
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
    });

    const baseName = sanitizeFilename(examMeta?.examTitle || title, subject, standard);
    const suffix = withAnswers ? '_With_Answers' : '_Question_Paper';
    const filename = `${baseName}${suffix}.pdf`;
    const blob = pdf.output('blob');
    triggerBlobDownload(blob, filename);
    return { ok: true, filename };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : isEn
            ? 'Failed to generate PDF.'
            : 'PDF உருவாக்கத்தில் பிழை ஏற்பட்டது.',
    };
  }
}

function buildStandaloneMarkup(payload: PaperExportPayload, forWord: boolean): string {
  const { title, questions, withAnswers, examMeta } = payload;
  const medium: Medium = examMeta?.medium ?? 'ta';
  const subject: Subject = examMeta?.subject ?? 'cs';
  const standard: StandardLevel = examMeta?.standard ?? '11';
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const totalMarks = examMeta?.customTotalMarks ?? questions.reduce((sum, q) => sum + q.marks, 0);
  const grouped = Boolean(examMeta?.groupedByPart);
  const isPublicExam = Boolean(examMeta?.isPublicExam);
  const isBundle = Boolean(examMeta?.isAllYearsBundle);

  const formatBoardNum = (q: Question, fallbackNum: number): string => {
    if (isPublicExam && !isBundle && q.publicQuestionNumber !== undefined) {
      if (q.choiceTag) {
        return `${q.publicQuestionNumber}. (${q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ'})`;
      }
      return `${q.publicQuestionNumber}.`;
    }
    return `${fallbackNum}.`;
  };

  const renderTableHtml = (tbl: TableBlock) => `
    <table>
      <thead>
        <tr>${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
      </thead>
      <tbody>
        ${tbl.rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell) => `<td>${escapeHtml(cell).replace(/\n/g, '<br/>')}</td>`)
                .join('')}</tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;

  const renderDiagramHtml = (diagramId: DiagramId) => {
    const svgs = getSvgStringsFromDom(diagramId);
    if (svgs.length === 0) return '';
    return `<div class="diagram-box">${svgs.join('')}</div>`;
  };

  const renderQuestionHtml = (q: Question, displayNum: number) => {
    const parts: string[] = [];
    const markTag = !grouped
      ? `[${q.marks} ${isEn ? (q.marks === 1 ? 'Mark' : 'Marks') : 'மதிப்பெண்'}] `
      : '';
    const bundlePrefix =
      isBundle && q.publicSessionLabel
        ? `[${escapeHtml(q.publicSessionLabel)}${
            q.publicQuestionNumber !== undefined
              ? ` · Q${q.publicQuestionNumber}${
                  q.choiceTag ? `(${q.choiceTag === 'a' ? (isEn ? 'a' : 'அ') : isEn ? 'b' : 'ஆ'})` : ''
                }`
              : ''
          }] `
        : '';
    parts.push(`<div class="q-block">`);
    parts.push(
      `<div class="q-title">${escapeHtml(formatBoardNum(q, displayNum))} ${markTag}${bundlePrefix}${escapeHtml(
        q.question
      ).replace(/\n/g, '<br/>')}</div>`
    );

    if (q.questionCode) {
      parts.push(`<pre class="code-box">${escapeHtml(q.questionCode)}</pre>`);
    }
    if (q.questionDiagram && !forWord) {
      parts.push(renderDiagramHtml(q.questionDiagram));
    }
    if (q.questionTables) {
      q.questionTables.forEach((tbl) => parts.push(renderTableHtml(tbl)));
    }
    if (q.questionAfter) {
      parts.push(`<div class="q-after">${escapeHtml(q.questionAfter).replace(/\n/g, '<br/>')}</div>`);
    }
    if (q.options) {
      parts.push(`<div class="options-grid">`);
      q.options.forEach((opt) => {
        parts.push(`<div>(${escapeHtml(opt.label)}) ${escapeHtml(opt.text)}</div>`);
      });
      parts.push(`</div>`);
    }

    if (withAnswers) {
      parts.push(`<div class="ans-block">`);
      if (q.marks === 1 && q.options && q.correctIndex !== undefined) {
        parts.push(
          `<div class="ans-mcq">${isEn ? 'Answer:' : 'விடை:'} (${escapeHtml(
            q.options[q.correctIndex].label
          )}) ${escapeHtml(q.options[q.correctIndex].text)}${
            q.explanation ? ' — ' + escapeHtml(q.explanation) : ''
          }</div>`
        );
      }
      if (q.answerText) {
        parts.push(`<p>${escapeHtml(q.answerText).replace(/\n/g, '<br/>')}</p>`);
      }
      if (q.answerPoints) {
        parts.push(`<ul>${q.answerPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>`);
      }
      if (q.answerCode) {
        parts.push(`<pre class="code-box">${escapeHtml(q.answerCode)}</pre>`);
      }
      if (q.answerDiagram && !forWord) {
        parts.push(renderDiagramHtml(q.answerDiagram));
      }
      if (q.answerTables) {
        q.answerTables.forEach((tbl) => parts.push(renderTableHtml(tbl)));
      }
      if (q.answerSections) {
        q.answerSections.forEach((sec) => {
          if (sec.heading) parts.push(`<div class="sec-head">${escapeHtml(sec.heading)}</div>`);
          if (sec.text) parts.push(`<p>${escapeHtml(sec.text).replace(/\n/g, '<br/>')}</p>`);
          if (sec.points) {
            parts.push(`<ul>${sec.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`);
          }
          if (sec.code) parts.push(`<pre class="code-box">${escapeHtml(sec.code)}</pre>`);
          if (sec.diagram && !forWord) parts.push(renderDiagramHtml(sec.diagram));
          if (sec.table) parts.push(renderTableHtml(sec.table));
        });
      }
      parts.push(`</div>`);
    }

    parts.push(`</div>`);
    return parts.join('\n');
  };

  let bodyContent = '';
  if (grouped) {
    let runningNum = 0;
    for (const mark of [1, 2, 3, 5] as MarkCategory[]) {
      const partQs = questions.filter((q) => q.marks === mark);
      if (partQs.length === 0) continue;
      const partTotal = partQs.length * mark;
      const customInst = examMeta?.partInstructions?.[mark];
      const partTitle = isCa12En
        ? PART_PRINT_TITLES_CA12_EN[mark]
        : isEn && isCa
          ? PART_PRINT_TITLES_CA_EN[mark]
          : isEn && standard === '12'
            ? PART_PRINT_TITLES_CS12_EN[mark]
            : isCa12Ta
              ? PART_PRINT_TITLES_CA12_TA[mark]
              : PART_PRINT_TITLES[medium][mark];
      bodyContent += customInst
        ? `
        <div class="part-header-col">
          <div>${escapeHtml(partTitle)}</div>
          <div class="part-inst">${escapeHtml(customInst)}</div>
        </div>
      `
        : `
        <div class="part-header">
          <span>${escapeHtml(partTitle)}</span>
          <span>(${partQs.length} × ${mark} = ${partTotal} ${isEn ? 'Marks' : 'மதிப்பெண்கள்'})</span>
        </div>
      `;
      partQs.forEach((q, idx) => {
        runningNum += 1;
        bodyContent += renderQuestionHtml(q, runningNum);
        const nextQ = partQs[idx + 1];
        if (
          isPublicExam &&
          q.choiceTag === 'a' &&
          nextQ?.choiceTag === 'b' &&
          q.choicePairNumber !== undefined &&
          q.choicePairNumber === nextQ.choicePairNumber
        ) {
          bodyContent += `<div class="or-sep">${isEn ? '( OR )' : '( அல்லது )'}</div>`;
        }
      });
    }
  } else {
    bodyContent = questions.map((q, idx) => renderQuestionHtml(q, idx + 1)).join('\n');
  }

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ta'}" ${forWord ? 'xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"' : ''}>
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(examMeta?.examTitle || title)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  body { font-family: ${isEn ? '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif' : '"Noto Sans Tamil", "Latha", "Nirmala UI", sans-serif'}; color: #0f172a; line-height: 1.55; margin: 0; padding: 20px; background: #ffffff; }
  .toolbar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 16px; }
  .btn { background: #0f172a; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; font-family: inherit; }
  @media print { .toolbar { display: none !important; } body { padding: 0; } }
  header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; text-align: ${grouped ? 'center' : 'left'}; }
  .school { font-size: 16px; font-weight: 800; }
  .sub { font-size: 12px; color: #475569; font-weight: 700; margin-top: 2px; }
  h1 { font-size: 20px; font-weight: 800; margin: 6px 0; }
  .meta-row { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; border-top: 1px solid #cbd5e1; padding-top: 6px; margin-top: 6px; }
  .part-header { display: flex; justify-content: space-between; border-bottom: 1.5px solid #334155; padding-bottom: 4px; margin: 18px 0 10px; font-weight: 800; font-size: 14px; }
  .part-header-col { border-bottom: 1.5px solid #334155; padding-bottom: 5px; margin: 18px 0 10px; font-weight: 800; font-size: 14px; }
  .part-inst { font-size: 12px; font-weight: 700; color: #334155; margin-top: 2px; }
  .or-sep { text-align: center; font-weight: 800; font-size: 12px; letter-spacing: 0.08em; color: #334155; margin: 4px 0 10px; }
  .q-block { border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 12px; page-break-inside: avoid; }
  .q-title { font-weight: 700; font-size: 14px; }
  .q-after { font-weight: 700; font-size: 13px; margin-top: 6px; }
  .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; padding-left: 16px; margin-top: 6px; font-size: 13px; }
  .code-box { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 8px 10px; border-radius: 6px; font-family: Consolas, monospace; font-size: 12px; white-space: pre-wrap; margin: 6px 0; }
  .ans-block { margin-top: 8px; padding-left: 16px; font-size: 13px; }
  .ans-mcq { font-weight: 700; color: #065f46; }
  .sec-head { font-weight: 700; margin-top: 6px; }
  ul { margin: 4px 0; padding-left: 20px; }
  table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 12px; }
  th, td { border: 1px solid #64748b; padding: 5px 8px; text-align: left; vertical-align: top; }
  th { background: #f1f5f9; font-weight: 700; }
  .diagram-box { margin: 8px 0; }
</style>
</head>
<body>
${forWord ? '' : `<div class="toolbar"><button class="btn" onclick="window.print()">${isEn ? 'Print / Save as PDF' : 'அச்சிடு / Save as PDF'}</button></div>`}
<header>
  ${examMeta?.schoolName ? `<div class="school">${escapeHtml(examMeta.schoolName)}</div>` : ''}
  <div class="sub">${escapeHtml(
    examMeta?.publicPaperSubtitle ||
      (isCa
        ? isEn
          ? `${stdEn} · Computer Applications · English Medium (Samacheer Kalvi 2026–2027)`
          : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`
        : isEn
          ? `${stdEn} · Computer Science · English Medium (Samacheer Kalvi 2026–2027)`
          : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`)
  )}</div>
  <h1>${escapeHtml(examMeta?.examTitle || title)}</h1>
  ${
    grouped
      ? `<div class="meta-row"><span>${isEn ? 'Time:' : 'நேரம்:'} ${escapeHtml(examMeta?.duration || '—')}</span><span>${isEn ? 'Total Questions:' : 'மொத்த வினாக்கள்:'} ${questions.length}</span><span>${isEn ? 'Maximum Marks:' : 'மொத்த மதிப்பெண்கள்:'} ${totalMarks}</span></div>`
      : `<div class="sub">${
          isEn
            ? `Total Questions: ${questions.length} · ${
                withAnswers ? 'Questions & Answers' : 'Questions Only'
              }`
            : `மொத்த வினாக்கள்: ${questions.length} · ${
                withAnswers ? 'வினாக்கள் மற்றும் விடைகள்' : 'வினாக்கள் மட்டும்'
              }`
        }</div>`
  }
</header>
${bodyContent}
</body>
</html>`;
}

export function exportQuestionPaperHtml(payload: PaperExportPayload): string {
  const html = buildStandaloneMarkup(payload, false);
  const baseName = sanitizeFilename(
    payload.examMeta?.examTitle || payload.title,
    payload.examMeta?.subject ?? 'cs',
    payload.examMeta?.standard ?? '11'
  );
  const suffix = payload.withAnswers ? '_With_Answers' : '_Question_Paper';
  const filename = `${baseName}${suffix}.html`;
  const blob = new Blob(['\ufeff', html], { type: 'text/html;charset=utf-8' });
  triggerBlobDownload(blob, filename);
  return filename;
}

export function exportQuestionPaperDoc(payload: PaperExportPayload): string {
  const html = buildStandaloneMarkup(payload, true);
  const baseName = sanitizeFilename(
    payload.examMeta?.examTitle || payload.title,
    payload.examMeta?.subject ?? 'cs',
    payload.examMeta?.standard ?? '11'
  );
  const suffix = payload.withAnswers ? '_With_Answers' : '_Question_Paper';
  const filename = `${baseName}${suffix}.doc`;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  triggerBlobDownload(blob, filename);
  return filename;
}
