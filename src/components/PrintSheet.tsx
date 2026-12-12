import React from 'react';
import { MarkCategory, Medium, PrintExamMeta, Question, Subject } from '../types/cs';
import { DiagramRenderer } from './DiagramRenderer';

interface PrintSheetProps {
  title: string;
  questions: Question[];
  withAnswers: boolean;
  examMeta?: PrintExamMeta;
}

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

export const PrintSheetContent: React.FC<PrintSheetProps> = ({
  title,
  questions,
  withAnswers,
  examMeta,
}) => {
  if (questions.length === 0) return null;

  const medium: Medium = examMeta?.medium ?? 'ta';
  const subject: Subject = examMeta?.subject ?? 'cs';
  const standard = examMeta?.standard ?? '11';
  const isEn = medium === 'en';
  const isCa = subject === 'ca';
  const isCa12En = standard === '12' && isCa && isEn;
  const isCa12Ta = standard === '12' && isCa && !isEn;
  const stdEn = standard === '12' ? '12th Standard' : '11th Standard';
  const stdTa = standard === '12' ? '12ஆம் வகுப்பு' : '11ஆம் வகுப்பு';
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

  const renderQuestionBlock = (q: Question, displayNum: number) => {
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

    return (
      <div key={q.id} className="print-break-avoid border-b border-slate-200 pb-3">
        <div className="font-bold text-sm text-slate-900 whitespace-pre-line">
          {formatBoardNum(q, displayNum)}{' '}
          {!grouped ? `[${q.marks} ${isEn ? (q.marks === 1 ? 'Mark' : 'Marks') : 'மதிப்பெண்'}] ` : ''}
          {bundlePrefix}
          {q.question}
        </div>

      {q.questionCode && (
        <pre className="mt-1.5 bg-slate-100 p-2 rounded text-xs font-mono border border-slate-300 overflow-x-auto">
          {q.questionCode}
        </pre>
      )}

      {q.questionDiagram && (
        <div data-diagram-id={q.questionDiagram}>
          <DiagramRenderer diagramId={q.questionDiagram} medium={medium} />
        </div>
      )}

      {q.questionTables?.map((tbl, tIdx) => (
        <table key={tIdx} className="w-full border border-slate-400 text-xs mt-1.5">
          <thead>
            <tr className="bg-slate-100">
              {tbl.headers.map((h, hi) => (
                <th key={hi} className="border border-slate-400 px-2 py-1 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tbl.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} className="border border-slate-400 px-2 py-1 whitespace-pre-line">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}

      {q.questionAfter && (
        <div className="mt-1 font-bold text-sm text-slate-900 whitespace-pre-line">
          {q.questionAfter}
        </div>
      )}

      {q.options && (
        <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs pl-4">
          {q.options.map((opt, oIdx) => (
            <div key={oIdx}>
              ({opt.label}) {opt.text}
            </div>
          ))}
        </div>
      )}

      {withAnswers && (
        <div className="mt-2 pl-4 text-xs sm:text-sm text-slate-800 space-y-1.5">
          {q.marks === 1 && q.options && q.correctIndex !== undefined && (
            <div className="font-bold text-emerald-800">
              {isEn ? 'Answer:' : 'விடை:'} ({q.options[q.correctIndex].label}) {q.options[q.correctIndex].text}
              {q.explanation ? ` — ${q.explanation}` : ''}
            </div>
          )}
          {q.answerText && <p className="whitespace-pre-line">{q.answerText}</p>}
          {q.answerPoints && (
            <ul className="list-disc pl-5 space-y-0.5">
              {q.answerPoints.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          )}
          {q.answerCode && (
            <pre className="bg-slate-100 p-2 rounded text-xs font-mono border border-slate-300 whitespace-pre-wrap">
              {q.answerCode}
            </pre>
          )}
          {q.answerDiagram && (
            <div data-diagram-id={q.answerDiagram}>
              <DiagramRenderer diagramId={q.answerDiagram} medium={medium} />
            </div>
          )}
          {q.answerTables?.map((tbl, tIdx) => (
            <table key={tIdx} className="w-full border border-slate-400 text-xs mt-1">
              <thead>
                <tr className="bg-slate-100">
                  {tbl.headers.map((h, hi) => (
                    <th key={hi} className="border border-slate-400 px-2 py-1 text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tbl.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="border border-slate-400 px-2 py-1 whitespace-pre-line">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          {q.answerSections?.map((sec, sIdx) => (
            <div key={sIdx} className="pt-1 space-y-1">
              {sec.heading && <div className="font-bold">{sec.heading}</div>}
              {sec.text && <p>{sec.text}</p>}
              {sec.points && (
                <ul className="list-disc pl-5 space-y-0.5">
                  {sec.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>
              )}
              {sec.code && (
                <pre className="bg-slate-100 p-2 rounded text-xs font-mono border border-slate-300 whitespace-pre-wrap">
                  {sec.code}
                </pre>
              )}
              {sec.diagram && (
                <div data-diagram-id={sec.diagram}>
                  <DiagramRenderer diagramId={sec.diagram} medium={medium} />
                </div>
              )}
              {sec.table && (
                <table className="w-full border border-slate-400 text-xs mt-1">
                  <thead>
                    <tr className="bg-slate-100">
                      {sec.table.headers.map((h, hi) => (
                        <th key={hi} className="border border-slate-400 px-2 py-1 text-left">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className="border border-slate-400 px-2 py-1 whitespace-pre-line">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
    );
  };

  let runningNum = 0;

  return (
    <div className="print-paper-surface bg-white text-slate-900 space-y-5">
      <header className="border-b-2 border-slate-800 pb-3 mb-4">
        {examMeta?.schoolName && (
          <div className="text-center text-sm font-extrabold text-slate-900 mb-0.5">
            {examMeta.schoolName}
          </div>
        )}
        <div className={`${grouped ? 'text-center' : ''} text-xs font-bold text-slate-600`}>
          {examMeta?.publicPaperSubtitle ||
            (isCa
              ? isEn
                ? `${stdEn} · Computer Applications · English Medium (Samacheer Kalvi 2026–2027)`
                : `${stdTa} · கணினி பயன்பாடுகள் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`
              : isEn
                ? `${stdEn} · Computer Science · English Medium (Samacheer Kalvi 2026–2027)`
                : `${stdTa} · கணினி அறிவியல் · தமிழ் வழி (சமச்சீர் கல்வி 2026–2027)`)}
        </div>
        <h1 className={`${grouped ? 'text-center' : ''} text-xl font-extrabold text-slate-900 mt-1`}>
          {examMeta?.examTitle || title}
        </h1>
        {grouped ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 mt-2 pt-2 border-t border-slate-300">
            <span>
              {isEn ? 'Time:' : 'நேரம்:'} {examMeta?.duration || '—'}
            </span>
            <span>
              {isEn
                ? `Total Questions: ${questions.length} · ${withAnswers ? 'With Answer Key' : 'Question Paper'}`
                : `மொத்த வினாக்கள்: ${questions.length} · ${
                    withAnswers ? 'வினாக்கள் மற்றும் விடைக்குறிப்பு' : 'வினாத்தாள் மட்டும்'
                  }`}
            </span>
            <span>
              {isEn ? `Total Marks: ${totalMarks}` : `மொத்த மதிப்பெண்கள்: ${totalMarks}`}
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-500 mt-1">
            {isEn
              ? `Total Questions: ${questions.length} · ${
                  withAnswers ? 'Questions & Answers' : 'Questions Only'
                }`
              : `மொத்த வினாக்கள்: ${questions.length} · ${
                  withAnswers ? 'வினாக்கள் மற்றும் விடைகள்' : 'வினாக்கள் மட்டும்'
                }`}
          </div>
        )}
      </header>

      {grouped ? (
        <div className="space-y-6">
          {([1, 2, 3, 5] as MarkCategory[]).map((mark) => {
            const partQs = questions.filter((q) => q.marks === mark);
            if (partQs.length === 0) return null;
            const partTotal = partQs.length * mark;
            const customInst = examMeta?.partInstructions?.[mark];

            return (
              <section key={mark} className="space-y-3">
                <div className="border-b border-slate-700 pb-1.5 space-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {isCa12En
                        ? PART_PRINT_TITLES_CA12_EN[mark]
                        : isEn && isCa
                          ? PART_PRINT_TITLES_CA_EN[mark]
                          : isEn && standard === '12'
                            ? PART_PRINT_TITLES_CS12_EN[mark]
                            : isCa12Ta
                              ? PART_PRINT_TITLES_CA12_TA[mark]
                              : PART_PRINT_TITLES[medium][mark]}
                    </h2>
                    {!customInst && (
                      <span className="text-xs font-bold text-slate-800">
                        ({partQs.length} × {mark} = {partTotal} {isEn ? 'Marks' : 'மதிப்பெண்கள்'})
                      </span>
                    )}
                  </div>
                  {customInst && (
                    <p className="text-xs font-bold text-slate-700">{customInst}</p>
                  )}
                </div>
                <div className="space-y-3">
                  {partQs.map((q, idx) => {
                    runningNum += 1;
                    const nextQ = partQs[idx + 1];
                    const showOrDivider =
                      isPublicExam &&
                      q.choiceTag === 'a' &&
                      nextQ?.choiceTag === 'b' &&
                      q.choicePairNumber !== undefined &&
                      q.choicePairNumber === nextQ.choicePairNumber;

                    return (
                      <React.Fragment key={q.id}>
                        {renderQuestionBlock(q, runningNum)}
                        {showOrDivider && (
                          <div className="text-center text-xs font-extrabold tracking-widest text-slate-700 py-0.5">
                            {isEn ? '( OR )' : '( அல்லது )'}
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => renderQuestionBlock(q, idx + 1))}
        </div>
      )}
    </div>
  );
};

export const PrintSheet: React.FC<PrintSheetProps> = (props) => {
  if (props.questions.length === 0) return null;

  return (
    <div id="print-sheet-root" className="hidden print-only bg-white text-slate-900 p-4">
      <PrintSheetContent {...props} />
    </div>
  );
};
