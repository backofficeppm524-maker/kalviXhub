import React from 'react';
import { DiagramId, Medium } from '../types/cs';

interface DiagramRendererProps {
  diagramId: DiagramId;
  medium?: Medium;
}

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({ diagramId, medium = 'ta' }) => {
  const isEn = medium === 'en';
  switch (diagramId) {
    case 'cpu_block':
      return (
        <div className="my-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Diagram: Basic Components of a Computer' : 'விளக்கப்படம்: கணிப்பொறியின் அடிப்படை பாகங்கள்'}
          </div>
          <svg
            viewBox="0 0 640 330"
            className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100"
            role="img"
            aria-label={isEn ? 'Basic components of a computer diagram' : 'கணிப்பொறியின் அடிப்படை பாகங்கள் வரைபடம்'}
          >
            {/* Outer CPU Dashed Box */}
            <rect
              x="185"
              y="18"
              width="250"
              height="205"
              rx="10"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeDasharray="6 4"
              strokeWidth="1.5"
            />
            <text x="310" y="34" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor" opacity="0.7">
              {isEn ? 'Central Processing Unit (CPU)' : 'மையச் செயலகம் (CPU)'}
            </text>

            {/* Control Unit */}
            <rect x="210" y="45" width="200" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="310" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4c1d95">
              {isEn ? 'Control Unit (CU)' : 'கட்டுப்பாட்டகம் (CU)'}
            </text>

            {/* ALU */}
            <rect x="210" y="105" width="200" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="310" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Arithmetic & Logic Unit (ALU)' : 'கணித ஏரணச் செயலகம் (ALU)'}
            </text>

            {/* Internal Memory */}
            <rect x="210" y="165" width="200" height="44" rx="8" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="310" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b">
              {isEn ? 'Internal Memory' : 'உள் நினைவகம்'}
            </text>

            {/* Input Unit */}
            <rect x="20" y="105" width="130" height="48" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="85" y="134" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f">
              {isEn ? 'Input Unit' : 'உள்ளீட்டகம்'}
            </text>

            {/* Output Unit */}
            <rect x="470" y="105" width="140" height="48" rx="8" fill="#fce7f3" stroke="#db2777" strokeWidth="1.5" />
            <text x="540" y="134" textAnchor="middle" fontSize="13" fontWeight="700" fill="#831843">
              {isEn ? 'Output Unit' : 'வெளியீட்டகம்'}
            </text>

            {/* Primary & Secondary Memory */}
            <rect x="210" y="236" width="200" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="310" y="259" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0c4a6e">
              {isEn ? 'Primary Memory' : 'முதன்மை நினைவகம்'}
            </text>
            <rect x="210" y="284" width="200" height="36" rx="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            <text x="310" y="307" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e293b">
              {isEn ? 'Secondary Memory' : 'இரண்டாம் நிலை நினைவகம்'}
            </text>

            {/* Data Paths (Solid) */}
            <defs>
              <marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 z" fill="currentColor" />
              </marker>
            </defs>
            <line x1="150" y1="129" x2="205" y2="129" stroke="currentColor" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <line x1="410" y1="129" x2="465" y2="129" stroke="currentColor" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <line x1="310" y1="209" x2="310" y2="233" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <line x1="310" y1="272" x2="310" y2="282" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arrow)" />

            {/* Control Paths (Dashed) */}
            <path d="M210,67 L85,67 L85,102" fill="none" stroke="#7c3aed" strokeDasharray="4 3" strokeWidth="1.4" markerEnd="url(#arrow)" />
            <path d="M410,67 L540,67 L540,102" fill="none" stroke="#7c3aed" strokeDasharray="4 3" strokeWidth="1.4" markerEnd="url(#arrow)" />

            {/* Legend */}
            <line x1="470" y1="255" x2="505" y2="255" stroke="currentColor" strokeWidth="1.8" />
            <text x="512" y="259" fontSize="11" fill="currentColor">{isEn ? 'Data Path' : 'தரவுப்பாதை'}</text>
            <line x1="470" y1="280" x2="505" y2="280" stroke="#7c3aed" strokeDasharray="4 3" strokeWidth="1.6" />
            <text x="512" y="284" fontSize="11" fill="currentColor">{isEn ? 'Control Path' : 'கட்டுப்பாட்டுப் பாதை'}</text>
          </svg>
        </div>
      );

    case 'msb_lsb':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Example: MSB & LSB' : 'எடுத்துக்காட்டு: MSB & LSB'}
          </div>
          <div className="flex flex-col items-center">
            <div className="grid grid-cols-4 gap-1 font-mono text-base font-bold">
              {['1', '1', '0', '1'].map((bit, idx) => (
                <div
                  key={idx}
                  className={`w-11 h-11 flex items-center justify-center rounded-lg border ${
                    idx === 0
                      ? 'bg-amber-100 dark:bg-amber-900/50 border-amber-400 text-amber-900 dark:text-amber-200'
                      : idx === 3
                      ? 'bg-sky-100 dark:bg-sky-900/50 border-sky-400 text-sky-900 dark:text-sky-200'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {bit}
                </div>
              ))}
            </div>
            <div className="flex justify-between w-56 mt-2 text-xs font-semibold gap-2">
              <span className="text-amber-700 dark:text-amber-300">
                {isEn ? '↑ MSB (Most Significant Bit)' : '↑ MSB (மிகு மதிப்பு பிட்)'}
              </span>
              <span className="text-sky-700 dark:text-sky-300">
                {isEn ? '↑ LSB (Least Significant Bit)' : '↑ LSB (குறை மதிப்பு பிட்)'}
              </span>
            </div>
          </div>
        </div>
      );

    case 'gate_and':
      return <GateSvg type="AND" expr="C = A . B" isEn={isEn} />;
    case 'gate_or':
      return <GateSvg type="OR" expr="C = A + B" isEn={isEn} />;
    case 'gate_not':
      return <GateSvg type="NOT" expr="C = A̅" isEn={isEn} />;
    case 'gate_nand':
      return <GateSvg type="NAND" expr="C = (A . B)̅" isEn={isEn} />;
    case 'gate_nor':
      return <GateSvg type="NOR" expr="C = (A + B)̅" isEn={isEn} />;
    case 'gate_xor':
      return <GateSvg type="XOR" expr="C = A ⊕ B" isEn={isEn} />;
    case 'gate_xnor':
      return <GateSvg type="XNOR" expr="C = (A ⊕ B)̅" isEn={isEn} />;

    case 'nand_nor_universal':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            {isEn
              ? 'Realizing AND and OR Gates using NAND and NOR Gates'
              : 'NAND மற்றும் NOR வாயில்கள் மூலம் AND, OR வாயில்களை அறிவித்தல்'}
          </div>
          <svg viewBox="0 0 600 220" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* NAND -> AND */}
            <text x="12" y="24" fontSize="11.5" fontWeight="700" fill="#7c3aed">
              {isEn ? '1. AND using NAND:' : '1. NAND மூலம் AND:'}
            </text>
            <line x1="20" y1="45" x2="60" y2="45" stroke="currentColor" strokeWidth="1.6" />
            <line x1="20" y1="65" x2="60" y2="65" stroke="currentColor" strokeWidth="1.6" />
            <text x="8" y="49" fontSize="11" fill="currentColor">A</text>
            <text x="8" y="69" fontSize="11" fill="currentColor">B</text>
            <rect x="60" y="36" width="52" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="86" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4c1d95">NAND</text>
            <circle cx="117" cy="55" r="4" fill="#fff" stroke="#7c3aed" strokeWidth="1.5" />
            <line x1="121" y1="55" x2="170" y2="55" stroke="currentColor" strokeWidth="1.6" />
            <rect x="170" y="36" width="52" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="196" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4c1d95">NAND</text>
            <circle cx="227" cy="55" r="4" fill="#fff" stroke="#7c3aed" strokeWidth="1.5" />
            <line x1="231" y1="55" x2="285" y2="55" stroke="currentColor" strokeWidth="1.6" />
            <text x="292" y="59" fontSize="12" fontWeight="700" fill="currentColor">= A.B (AND)</text>

            {/* NAND -> OR */}
            <text x="12" y="110" fontSize="11.5" fontWeight="700" fill="#2563eb">
              {isEn ? '2. OR using NAND:' : '2. NAND மூலம் OR:'}
            </text>
            <rect x="60" y="120" width="48" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="84" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">NAND</text>
            <circle cx="112" cy="134" r="3.5" fill="#fff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="8" y="138" fontSize="11" fill="currentColor">A</text>
            <line x1="20" y1="134" x2="60" y2="134" stroke="currentColor" strokeWidth="1.5" />

            <rect x="60" y="160" width="48" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="84" y="178" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">NAND</text>
            <circle cx="112" cy="174" r="3.5" fill="#fff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="8" y="178" fontSize="11" fill="currentColor">B</text>
            <line x1="20" y1="174" x2="60" y2="174" stroke="currentColor" strokeWidth="1.5" />

            <path d="M116,134 L145,134 L145,146 L170,146" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M116,174 L145,174 L145,162 L170,162" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <rect x="170" y="135" width="52" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="196" y="158" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">NAND</text>
            <circle cx="227" cy="154" r="4" fill="#fff" stroke="#2563eb" strokeWidth="1.5" />
            <line x1="231" y1="154" x2="285" y2="154" stroke="currentColor" strokeWidth="1.6" />
            <text x="292" y="158" fontSize="12" fontWeight="700" fill="currentColor">= A+B (OR)</text>

            {/* Summary note on NOR */}
            <rect x="405" y="34" width="185" height="156" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="418" y="58" fontSize="11" fontWeight="700" fill="#0f172a">
              {isEn ? 'Using NOR Gate:' : 'NOR மூலம் அறிவித்தல்:'}
            </text>
            <text x="418" y="84" fontSize="10.5" fill="#334155">• A̅, B̅ → NOR = A . B (AND)</text>
            <text x="418" y="108" fontSize="10.5" fill="#334155">
              {isEn ? '  (Two NOR inverters +' : '  (இரு NOR தலைகீழி +'}
            </text>
            <text x="418" y="124" fontSize="10.5" fill="#334155">
              {isEn ? '   one NOR gate)' : '   ஒரு NOR வாயில்)'}
            </text>
            <text x="418" y="152" fontSize="10.5" fill="#334155">• (A+B)̅ → NOR = A + B (OR)</text>
            <text x="418" y="168" fontSize="10.5" fill="#334155">
              {isEn ? '  (Two NOR gates in series)' : '  (தொடர் இரு NOR வாயில்)'}
            </text>
          </svg>
        </div>
      );

    case 'memory_hierarchy':
      return (
        <div className="my-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            {isEn
              ? 'Memory Hierarchy (Capacity, Access Speed & Cost)'
              : 'நினைவகப் படிநிலை (கொள்ளளவு, வேகம் மற்றும் விலை)'}
          </div>
          <svg viewBox="0 0 540 230" className="w-full max-w-lg mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Pyramid layers */}
            <polygon points="270,22 205,86 335,86" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <text x="270" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">
              {isEn ? 'Cache Memory' : 'கேஷ் நினைவகம்'}
            </text>

            <polygon points="200,92 340,92 385,150 155,150" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
            <text x="270" y="126" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Main Memory (RAM)' : 'முதன்மை நினைவகம் (RAM)'}
            </text>

            <polygon points="150,156 390,156 435,212 105,212" fill="#dcfce7" stroke="#059669" strokeWidth="1.8" />
            <text x="270" y="190" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#064e3b">
              {isEn ? 'Hard Disk' : 'வன் வட்டு (Hard Disk)'}
            </text>

            {/* Left arrow */}
            <text x="18" y="110" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '↑ Smaller Capacity,' : '↑ சிறிய கொள்ளளவு,'}
            </text>
            <text x="18" y="126" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '  Faster Access,' : '  வேகமான அணுகல்,'}
            </text>
            <text x="18" y="142" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '  Higher Cost' : '  அதிக விலை'}
            </text>

            {/* Right arrow */}
            <text x="398" y="110" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '↓ Larger Capacity,' : '↓ அதிக கொள்ளளவு,'}
            </text>
            <text x="398" y="126" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '  Slower Access,' : '  மெதுவான அணுகல்,'}
            </text>
            <text x="398" y="142" fontSize="10.5" fontWeight="600" fill="currentColor">
              {isEn ? '  Lower Cost' : '  குறைந்த விலை'}
            </text>
          </svg>
        </div>
      );

    case 'flowchart_cmp_1_2':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <svg viewBox="0 0 560 220" className="w-full max-w-lg mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="fc-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            {/* Flowchart 1 */}
            <text x="110" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">(1)</text>
            <line x1="110" y1="26" x2="110" y2="42" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <polygon points="110,44 150,74 110,104 70,74" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="110" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">C</text>
            <line x1="150" y1="74" x2="185" y2="74" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <text x="166" y="68" fontSize="10" fill="#059669" fontWeight="700">True</text>
            <rect x="188" y="58" width="56" height="32" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="216" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">S1</text>
            <path d="M216,90 L216,125 L110,125" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="110" y1="104" x2="110" y2="144" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <text x="122" y="120" fontSize="10" fill="#dc2626" fontWeight="700">False</text>
            <rect x="82" y="146" width="56" height="32" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="110" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">S2</text>
            <line x1="110" y1="178" x2="110" y2="205" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />

            {/* Flowchart 2 */}
            <text x="380" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">(2)</text>
            <line x1="380" y1="26" x2="380" y2="42" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <polygon points="380,44 420,74 380,104 340,74" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="380" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">C</text>
            <line x1="420" y1="74" x2="455" y2="74" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <text x="436" y="68" fontSize="10" fill="#059669" fontWeight="700">True</text>
            <rect x="458" y="58" width="56" height="32" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="486" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">S1</text>
            <line x1="380" y1="104" x2="380" y2="144" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
            <text x="392" y="124" fontSize="10" fill="#dc2626" fontWeight="700">False</text>
            <rect x="352" y="146" width="56" height="32" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="380" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">S2</text>
            <path d="M486,90 L486,192 L380,192" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="380" y1="178" x2="380" y2="208" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow)" />
          </svg>
        </div>
      );

    case 'flowchart_if_else':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <svg viewBox="0 0 320 205" className="w-full max-w-xs mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="fc-arrow2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <line x1="110" y1="10" x2="110" y2="30" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow2)" />
            <polygon points="110,32 155,64 110,96 65,64" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="110" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350f">C</text>
            <line x1="155" y1="64" x2="205" y2="64" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow2)" />
            <text x="178" y="56" fontSize="11" fontWeight="700" fill="#059669">True</text>
            <rect x="208" y="46" width="66" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="241" y="69" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">S1</text>

            <line x1="110" y1="96" x2="110" y2="128" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow2)" />
            <text x="122" y="116" fontSize="11" fontWeight="700" fill="#dc2626">False</text>
            <rect x="77" y="130" width="66" height="36" rx="6" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="110" y="153" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b">S2</text>

            <path d="M241,82 L241,180 L110,180" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="110" y1="166" x2="110" y2="198" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#fc-arrow2)" />
          </svg>
        </div>
      );

    case 'flowchart_case_3':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <svg viewBox="0 0 340 310" className="w-full max-w-xs mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="fc-arrow3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            {[
              { y: 20, label: 'Is C1', stmt: 'S1' },
              { y: 90, label: 'Is C2', stmt: 'S2' },
              { y: 160, label: 'Is C3', stmt: 'S3' },
            ].map((item, idx) => (
              <g key={idx}>
                <polygon
                  points={`95,${item.y} 140,${item.y + 24} 95,${item.y + 48} 50,${item.y + 24}`}
                  fill="#fef3c7"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
                <text x="95" y={item.y + 28} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#78350f">
                  {item.label}
                </text>
                <line x1="140" y1={item.y + 24} x2="195" y2={item.y + 24} stroke="currentColor" strokeWidth="1.4" markerEnd="url(#fc-arrow3)" />
                <text x="165" y={item.y + 18} fontSize="10" fontWeight="700" fill="#059669">True</text>
                <rect x="198" y={item.y + 9} width="62" height="30" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
                <text x="229" y={item.y + 28} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
                  {item.stmt}
                </text>
                <line x1="260" y1={item.y + 24} x2="290" y2={item.y + 24} stroke="currentColor" strokeWidth="1.4" />
                <line x1="95" y1={item.y + 48} x2="95" y2={item.y + 70} stroke="currentColor" strokeWidth="1.4" markerEnd="url(#fc-arrow3)" />
                <text x="103" y={item.y + 62} fontSize="9.5" fontWeight="700" fill="#dc2626">False</text>
              </g>
            ))}
            <rect x="64" y="230" width="62" height="28" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="95" y="248" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">S4</text>
            <line x1="290" y1="44" x2="290" y2="288" stroke="currentColor" strokeWidth="1.4" />
            <line x1="95" y1="258" x2="95" y2="275" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#fc-arrow3)" />
            <rect x="60" y="276" width="70" height="26" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.4" />
            <text x="95" y="293" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Next St</text>
            <line x1="290" y1="288" x2="132" y2="288" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#fc-arrow3)" />
          </svg>
        </div>
      );

    case 'circulate_abc':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <svg viewBox="0 0 360 110" className="w-full max-w-sm mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="fc-arrow4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="60" y="26" width="58" height="36" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="89" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4c1d95">A</text>
            <line x1="118" y1="44" x2="148" y2="44" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#fc-arrow4)" />

            <rect x="152" y="26" width="58" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="181" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e3a8a">B</text>
            <line x1="210" y1="44" x2="240" y2="44" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#fc-arrow4)" />

            <rect x="244" y="26" width="58" height="36" rx="6" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="273" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="#064e3b">C</text>

            <path d="M302,44 L330,44 L330,86 L34,86 L34,44 L57,44" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#fc-arrow4)" />
          </svg>
        </div>
      );

    case 'chessboard_8x8':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 flex flex-col items-center">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? '8 × 8 Chessboard (Each row has B=4, W=4)' : '8 × 8 சதுரங்கப் பலகை (ஒவ்வொரு வரிசையிலும் B=4, W=4)'}
          </div>
          <div className="grid grid-cols-8 border border-slate-400 dark:border-slate-600">
            {Array.from({ length: 64 }).map((_, i) => {
              const row = Math.floor(i / 8);
              const col = i % 8;
              const isBlack = (row + col) % 2 === 1;
              return (
                <div
                  key={i}
                  className={`w-5 h-5 sm:w-6 sm:h-6 ${
                    isBlack ? 'bg-slate-800 dark:bg-slate-950' : 'bg-white dark:bg-slate-200'
                  }`}
                />
              );
            })}
          </div>
        </div>
      );

    case 'tiling_l_triomino':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 flex flex-col items-center">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn
              ? 'Covering a 2ⁿ × 2ⁿ Corner-Removed Board with L-shaped Triominoes (n=2, 4×4 example)'
              : '2ⁿ × 2ⁿ மூலை மூடப்பட்ட பலகையை L-வடிவ முக்கோண ஓட்டால் மூடுதல் (n=2, 4×4 மாதிரி)'}
          </div>
          <div className="grid grid-cols-4 gap-0.5 p-1 bg-slate-300 dark:bg-slate-700 rounded-md">
            {[
              ['bg-slate-900 text-white', 'bg-amber-200', 'bg-sky-200', 'bg-sky-200'],
              ['bg-amber-200', 'bg-amber-200', 'bg-emerald-200', 'bg-sky-200'],
              ['bg-pink-200', 'bg-emerald-200', 'bg-emerald-200', 'bg-violet-200'],
              ['bg-pink-200', 'bg-pink-200', 'bg-violet-200', 'bg-violet-200'],
            ].flatMap((row, r) =>
              row.map((cellColor, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`w-8 h-8 flex items-center justify-center text-[10px] font-bold text-slate-800 ${cellColor}`}
                >
                  {r === 0 && c === 0 ? '■' : ''}
                </div>
              ))
            )}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            {isEn
              ? 'Black = Covered 1×1 Square | Center L (Green) covers 1 square of each of the 3 remaining sub-boards'
              : 'கருப்பு = தனிச் சதுர ஒட்டு | மைய L (பச்சை) 3 துணைப் பலகைகளின் மூலைகளை மூடுகிறது'}
          </div>
        </div>
      );

    case 'fib_pow_note':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn
              ? 'F(4) Call Tree (9 calls) & power(a, 10) Expansion (10 multiplications)'
              : 'F(4) அழைப்பு மரம் (9 முறை) & power(a, 10) விரிவாக்கம் (17 பெருக்கல்கள்)'}
          </div>
          <svg viewBox="0 0 480 150" className="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-100">
            <rect x="200" y="8" width="60" height="24" rx="5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.4" />
            <text x="230" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4c1d95">fib(4)</text>

            <line x1="215" y1="32" x2="145" y2="54" stroke="currentColor" strokeWidth="1.3" />
            <line x1="245" y1="32" x2="315" y2="54" stroke="currentColor" strokeWidth="1.3" />

            <rect x="115" y="54" width="60" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="145" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">fib(3)</text>

            <rect x="285" y="54" width="60" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="315" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">fib(2)</text>

            <line x1="130" y1="78" x2="90" y2="100" stroke="currentColor" strokeWidth="1.2" />
            <line x1="160" y1="78" x2="195" y2="100" stroke="currentColor" strokeWidth="1.2" />
            <line x1="300" y1="78" x2="275" y2="100" stroke="currentColor" strokeWidth="1.2" />
            <line x1="330" y1="78" x2="365" y2="100" stroke="currentColor" strokeWidth="1.2" />

            <rect x="62" y="100" width="54" height="22" rx="4" fill="#dcfce7" stroke="#059669" strokeWidth="1.2" />
            <text x="89" y="115" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#064e3b">fib(2)</text>

            <rect x="170" y="100" width="52" height="22" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <text x="196" y="115" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350f">fib(1)</text>

            <rect x="250" y="100" width="52" height="22" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <text x="276" y="115" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350f">fib(1)</text>

            <rect x="340" y="100" width="52" height="22" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <text x="366" y="115" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350f">fib(0)</text>

            <text x="89" y="142" textAnchor="middle" fontSize="10" fill="currentColor">→ fib(1) + fib(0)</text>
          </svg>
        </div>
      );

    case 'fib_piecewise':
      return (
        <div className="my-3 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-800/50 px-4 py-3.5 overflow-x-auto flex justify-center">
          <div
            className="inline-flex items-center gap-2 text-slate-900 dark:text-slate-100 select-none"
            style={{ fontFamily: "'Cambria Math', 'Times New Roman', Georgia, serif" }}
            role="img"
            aria-label="F(n) = 0 when n = 0, 1 when n = 1, F(n - 1) + F(n - 2) Otherwise"
          >
            <span className="text-base sm:text-lg font-medium whitespace-nowrap">
              <span className="italic">F</span>(<span className="italic">n</span>) =
            </span>
            <svg
              viewBox="0 0 18 100"
              preserveAspectRatio="none"
              className="w-3.5 h-[84px] shrink-0 text-slate-800 dark:text-slate-200"
              aria-hidden="true"
            >
              <path
                d="M 15,3 C 9,3 9,9 9,16 L 9,42 C 9,47 5,50 2,50 C 5,50 9,53 9,58 L 9,84 C 9,91 9,97 15,97"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <div className="grid grid-cols-[auto_auto] gap-x-6 sm:gap-x-10 gap-y-1.5 text-sm sm:text-base text-center items-center whitespace-nowrap">
              <span>0</span>
              <span>
                <span className="italic">n</span> = 0
              </span>

              <span>1</span>
              <span>
                <span className="italic">n</span> = 1
              </span>

              <span>
                <span className="italic">F</span>(<span className="italic">n</span> &minus; 1) +{' '}
                <span className="italic">F</span>(<span className="italic">n</span> &minus; 2)
              </span>
              <span className="italic">Otherwise</span>
            </div>
          </div>
        </div>
      );

    case 'power_piecewise':
      return (
        <div className="my-3 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-800/50 px-4 py-3.5 overflow-x-auto flex justify-center">
          <div
            className="inline-flex items-center gap-2 text-slate-900 dark:text-slate-100 select-none"
            style={{ fontFamily: "'Cambria Math', 'Times New Roman', Georgia, serif" }}
            role="img"
            aria-label="a^n = 1 if n = 0, a x a^(n-1) Otherwise"
          >
            <span className="text-base sm:text-lg font-medium whitespace-nowrap">
              <span className="italic">a</span>
              <sup className="italic text-xs sm:text-sm ml-0.5">n</sup> =
            </span>
            <svg
              viewBox="0 0 18 100"
              preserveAspectRatio="none"
              className="w-3.5 h-[62px] shrink-0 text-slate-800 dark:text-slate-200"
              aria-hidden="true"
            >
              <path
                d="M 15,4 C 9,4 9,10 9,18 L 9,41 C 9,46 5,50 2,50 C 5,50 9,54 9,59 L 9,82 C 9,90 9,96 15,96"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <div className="grid grid-cols-[auto_auto] gap-x-6 sm:gap-x-10 gap-y-2 text-sm sm:text-base text-center items-center whitespace-nowrap">
              <span>1</span>
              <span className="italic">if n = 0</span>

              <span>
                <span className="italic">a x a</span>
                <sup className="italic text-xs sm:text-sm ml-0.5">n&minus;1</sup>
              </span>
              <span className="italic">Otherwise</span>
            </div>
          </div>
        </div>
      );

    case 'cpp_seq_flow':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Sequential Statement Flow' : 'வரிசைக் கூற்று (Sequential Statement)'}
          </div>
          <svg viewBox="0 0 260 220" className="w-full max-w-[240px] mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cpp-arrow-seq" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <line x1="130" y1="8" x2="130" y2="28" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-seq)" />
            <rect x="45" y="30" width="170" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="130" y="53" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Statement 1' : 'கூற்று 1 (Statement 1)'}
            </text>
            <line x1="130" y1="66" x2="130" y2="92" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-seq)" />
            <rect x="45" y="94" width="170" height="36" rx="7" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="130" y="117" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4c1d95">
              {isEn ? 'Statement 2' : 'கூற்று 2 (Statement 2)'}
            </text>
            <line x1="130" y1="130" x2="130" y2="156" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-seq)" />
            <rect x="45" y="158" width="170" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="130" y="181" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b">
              {isEn ? 'Statement 3' : 'கூற்று 3 (Statement 3)'}
            </text>
            <line x1="130" y1="194" x2="130" y2="214" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-seq)" />
          </svg>
        </div>
      );

    case 'cpp_sel_flow':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Selection Statement Flow' : 'தேர்ந்தெடுப்புக் கூற்று (Selection Statement)'}
          </div>
          <svg viewBox="0 0 360 220" className="w-full max-w-sm mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cpp-arrow-sel" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <line x1="180" y1="8" x2="180" y2="26" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-sel)" />
            <polygon points="180,28 242,64 180,100 118,64" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="180" y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#78350f">
              {isEn ? 'Condition' : 'நிபந்தனை'}
            </text>
            {/* True branch */}
            <path d="M118,64 L72,64 L72,114" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-sel)" />
            <text x="82" y="57" fontSize="11" fontWeight="700" fill="#059669">{isEn ? 'True' : 'சரி (True)'}</text>
            <rect x="18" y="116" width="110" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="73" y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">
              {isEn ? 'True Block' : 'கூற்றுத் தொகுதி 1'}
            </text>
            {/* False branch */}
            <path d="M242,64 L288,64 L288,114" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-sel)" />
            <text x="248" y="57" fontSize="11" fontWeight="700" fill="#dc2626">{isEn ? 'False' : 'தவறு (False)'}</text>
            <rect x="232" y="116" width="110" height="36" rx="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" />
            <text x="287" y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7f1d1d">
              {isEn ? 'False Block' : 'கூற்றுத் தொகுதி 2'}
            </text>
            {/* Merge */}
            <path d="M73,152 L73,184 L180,184" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M287,152 L287,184 L180,184" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <line x1="180" y1="184" x2="180" y2="212" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-sel)" />
          </svg>
        </div>
      );

    case 'cpp_loop_flow':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Iteration / Loop Statement Flow' : 'மடக்குக் கூற்று (Iteration / Loop Statement)'}
          </div>
          <svg viewBox="0 0 340 235" className="w-full max-w-xs mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cpp-arrow-loop" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <line x1="150" y1="8" x2="150" y2="28" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-loop)" />
            <polygon points="150,30 218,68 150,106 82,68" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="150" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">
              {isEn ? 'Test Condition' : 'சோதனை நிபந்தனை'}
            </text>
            {/* True -> loop body */}
            <line x1="150" y1="106" x2="150" y2="136" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-loop)" />
            <text x="160" y="125" fontSize="11" fontWeight="700" fill="#059669">{isEn ? 'True' : 'சரி (True)'}</text>
            <rect x="75" y="138" width="150" height="38" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="150" y="162" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Body of Loop' : 'மடக்கின் உடற்பகுதி'}
            </text>
            {/* Loop back */}
            <path d="M75,157 L36,157 L36,68 L79,68" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-loop)" />
            {/* False -> exit */}
            <path d="M218,68 L286,68 L286,216 L150,216" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#cpp-arrow-loop)" />
            <text x="228" y="60" fontSize="11" fontWeight="700" fill="#dc2626">{isEn ? 'False' : 'தவறு'}</text>
            <text x="292" y="145" fontSize="10.5" fontWeight="600" fill="currentColor">{isEn ? 'Exit' : 'வெளியேறு'}</text>
          </svg>
        </div>
      );

    case 'inh_single':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Single Inheritance' : 'ஒரு வழி மரபுரிமம் (Single Inheritance)'}
          </div>
          <svg viewBox="0 0 260 140" className="w-full max-w-[230px] mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="inh-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="45" y="14" width="170" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="130" y="37" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Base Class (A)' : 'அடிப்படை இனக்குழு (A)'}
            </text>
            <line x1="130" y1="50" x2="130" y2="86" stroke="currentColor" strokeWidth="1.8" markerEnd="url(#inh-arr-1)" />
            <rect x="45" y="88" width="170" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="130" y="111" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#064e3b">
              {isEn ? 'Derived Class (B)' : 'தருவிக்கப்பட்ட இனக்குழு (B)'}
            </text>
          </svg>
        </div>
      );

    case 'inh_multiple':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Multiple Inheritance' : 'பல வழி மரபுரிமம் (Multiple Inheritance)'}
          </div>
          <svg viewBox="0 0 340 150" className="w-full max-w-xs mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="inh-arr-2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="18" y="16" width="136" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="86" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Base Class (A)' : 'அடிப்படை இனக்குழு (A)'}
            </text>
            <rect x="186" y="16" width="136" height="36" rx="7" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="254" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4c1d95">
              {isEn ? 'Base Class (B)' : 'அடிப்படை இனக்குழு (B)'}
            </text>
            <path d="M86,52 L86,74 L170,74 L170,96" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-2)" />
            <path d="M254,52 L254,74 L170,74" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="85" y="98" width="170" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="170" y="121" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">
              {isEn ? 'Derived Class (C)' : 'தருவிக்கப்பட்ட இனக்குழு (C)'}
            </text>
          </svg>
        </div>
      );

    case 'inh_multilevel':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Multilevel Inheritance' : 'பல நிலை மரபுரிமம் (Multilevel Inheritance)'}
          </div>
          <svg viewBox="0 0 260 205" className="w-full max-w-[230px] mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="inh-arr-3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="45" y="12" width="170" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="130" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Base Class (A)' : 'அடிப்படை இனக்குழு (A)'}
            </text>
            <line x1="130" y1="48" x2="130" y2="80" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#inh-arr-3)" />
            <rect x="40" y="82" width="180" height="36" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="130" y="105" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#78350f">
              {isEn ? 'Intermediate Class (B)' : 'இடைநிலை இனக்குழு (B)'}
            </text>
            <line x1="130" y1="118" x2="130" y2="150" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#inh-arr-3)" />
            <rect x="45" y="152" width="170" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="130" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">
              {isEn ? 'Derived Class (C)' : 'தருவிக்கப்பட்ட இனக்குழு (C)'}
            </text>
          </svg>
        </div>
      );

    case 'inh_hierarchical':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Hierarchical Inheritance' : 'படிநிலை மரபுரிமம் (Hierarchical Inheritance)'}
          </div>
          <svg viewBox="0 0 380 155" className="w-full max-w-sm mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="inh-arr-4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="105" y="14" width="170" height="36" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="190" y="37" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Base Class (A)' : 'அடிப்படை இனக்குழு (A)'}
            </text>
            <line x1="190" y1="50" x2="190" y2="74" stroke="currentColor" strokeWidth="1.6" />
            <line x1="65" y1="74" x2="315" y2="74" stroke="currentColor" strokeWidth="1.6" />
            <line x1="65" y1="74" x2="65" y2="98" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-4)" />
            <line x1="190" y1="74" x2="190" y2="98" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-4)" />
            <line x1="315" y1="74" x2="315" y2="98" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-4)" />
            <rect x="15" y="100" width="100" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="65" y="123" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#064e3b">
              {isEn ? 'Class B' : 'இனக்குழு B'}
            </text>
            <rect x="140" y="100" width="100" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="190" y="123" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#064e3b">
              {isEn ? 'Class C' : 'இனக்குழு C'}
            </text>
            <rect x="265" y="100" width="100" height="36" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="315" y="123" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#064e3b">
              {isEn ? 'Class D' : 'இனக்குழு D'}
            </text>
          </svg>
        </div>
      );

    case 'inh_hybrid':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Hybrid Inheritance' : 'கலப்பின மரபுரிமம் (Hybrid Inheritance)'}
          </div>
          <svg viewBox="0 0 340 205" className="w-full max-w-xs mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="inh-arr-5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="105" y="12" width="130" height="34" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="170" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Class A' : 'இனக்குழு A'}
            </text>
            <path d="M170,46 L170,64 L85,64 L85,82" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-5)" />
            <path d="M170,64 L255,64 L255,82" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-5)" />
            <rect x="25" y="84" width="120" height="34" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="85" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">
              {isEn ? 'Class B' : 'இனக்குழு B'}
            </text>
            <rect x="195" y="84" width="120" height="34" rx="7" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="255" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4c1d95">
              {isEn ? 'Class C' : 'இனக்குழு C'}
            </text>
            <path d="M85,118 L85,138 L170,138 L170,156" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#inh-arr-5)" />
            <path d="M255,118 L255,138 L170,138" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <rect x="105" y="158" width="130" height="34" rx="7" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="170" y="180" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">
              {isEn ? 'Class D' : 'இனக்குழு D'}
            </text>
          </svg>
        </div>
      );

    case 'vis_private':
      return <VisibilityDiagram mode="private" isEn={isEn} />;

    case 'vis_protected':
      return <VisibilityDiagram mode="protected" isEn={isEn} />;

    case 'vis_public':
      return <VisibilityDiagram mode="public" isEn={isEn} />;

    case 'ca_calc_sales':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'OpenOffice Calc Sales Spreadsheet' : 'ஓபன் ஆஃபீஸ் கால்க் விற்பனை அட்டவணை'}
          </div>
          <svg viewBox="0 0 480 205" className="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Outer border */}
            <rect x="10" y="10" width="460" height="182" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="1.4" />
            {/* Header Row & Col A Header Background */}
            <rect x="10" y="10" width="460" height="26" fill="#e2e8f0" stroke="#334155" strokeWidth="1.2" />
            <rect x="10" y="10" width="40" height="182" fill="#e2e8f0" stroke="#334155" strokeWidth="1.2" />
            {/* Horizontal grid lines */}
            {[36, 62, 88, 114, 140, 166].map((y) => (
              <line key={y} x1="10" y1={y} x2="470" y2={y} stroke="#475569" strokeWidth="1" />
            ))}
            {/* Vertical grid lines */}
            {[50, 120, 205, 290, 375].map((x) => (
              <line key={x} x1={x} y1="10" x2={x} y2="192" stroke="#475569" strokeWidth="1" />
            ))}
            {/* Column labels */}
            {[
              { x: 85, t: 'A' },
              { x: 162, t: 'B' },
              { x: 247, t: 'C' },
              { x: 332, t: 'D' },
              { x: 422, t: 'E' },
            ].map((c) => (
              <text key={c.t} x={c.x} y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
                {c.t}
              </text>
            ))}
            {/* Row numbers */}
            {[
              { y: 53, t: '1' },
              { y: 79, t: '2' },
              { y: 105, t: '3' },
              { y: 131, t: '4' },
              { y: 157, t: '5' },
              { y: 183, t: '6' },
            ].map((r) => (
              <text key={r.t} x="30" y={r.y} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                {r.t}
              </text>
            ))}
            {/* Table data */}
            {[
              { y: 53, vals: ['Year', 'Chennai', 'Madurai', 'Trichy', 'Coimbatore'], bold: true },
              { y: 79, vals: ['2012', '1500', '1250', '1000', '500'], bold: false },
              { y: 105, vals: ['2013', '1600', '1000', '950', '350'], bold: false },
              { y: 131, vals: ['2014', '1900', '1320', '750', '300'], bold: false },
              { y: 157, vals: ['2015', '1850', '1415', '820', '200'], bold: false },
              { y: 183, vals: ['2016', '1950', '1240', '920', '250'], bold: false },
            ].map((row, idx) => (
              <g key={idx}>
                <text x="85" y={row.y} textAnchor="middle" fontSize="11" fontWeight={row.bold ? '700' : '500'} fill="#0f172a">
                  {row.vals[0]}
                </text>
                <text x="162" y={row.y} textAnchor="middle" fontSize="11" fontWeight={row.bold ? '700' : '500'} fill="#0f172a">
                  {row.vals[1]}
                </text>
                <text x="247" y={row.y} textAnchor="middle" fontSize="11" fontWeight={row.bold ? '700' : '500'} fill="#0f172a">
                  {row.vals[2]}
                </text>
                <text x="332" y={row.y} textAnchor="middle" fontSize="11" fontWeight={row.bold ? '700' : '500'} fill="#0f172a">
                  {row.vals[3]}
                </text>
                <text x="422" y={row.y} textAnchor="middle" fontSize="11" fontWeight={row.bold ? '700' : '500'} fill="#0f172a">
                  {row.vals[4]}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'ca_table_ch11_3m':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <svg viewBox="0 0 220 90" className="w-full max-w-[200px] mx-auto h-auto">
            <rect x="20" y="12" width="180" height="66" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="110" y1="12" x2="110" y2="78" stroke="#1e293b" strokeWidth="1.4" />
            <line x1="110" y1="45" x2="200" y2="45" stroke="#1e293b" strokeWidth="1.4" />
            <text x="65" y="49" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">A</text>
            <text x="155" y="33" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">B</text>
            <text x="155" y="66" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">C</text>
          </svg>
        </div>
      );

    case 'ca_table_ch11_5m':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4">
          <svg viewBox="0 0 340 120" className="w-full max-w-xs mx-auto h-auto">
            <rect x="15" y="12" width="310" height="96" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" />
            {/* Vertical divider between A and right grid */}
            <line x1="77" y1="12" x2="77" y2="108" stroke="#1e293b" strokeWidth="1.4" />
            {/* Horizontal divider under B */}
            <line x1="77" y1="44" x2="325" y2="44" stroke="#1e293b" strokeWidth="1.4" />
            {/* Horizontal divider under C D E */}
            <line x1="77" y1="76" x2="263" y2="76" stroke="#1e293b" strokeWidth="1.4" />
            {/* Vertical dividers for C, D, E, G */}
            <line x1="139" y1="44" x2="139" y2="76" stroke="#1e293b" strokeWidth="1.4" />
            <line x1="201" y1="44" x2="201" y2="76" stroke="#1e293b" strokeWidth="1.4" />
            <line x1="263" y1="44" x2="263" y2="108" stroke="#1e293b" strokeWidth="1.4" />
            <text x="46" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">A</text>
            <text x="201" y="33" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">B</text>
            <text x="108" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">C</text>
            <text x="170" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">D</text>
            <text x="232" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">E</text>
            <text x="170" y="97" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">F</text>
            <text x="294" y="80" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">G</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
};

const VisibilityDiagram: React.FC<{ mode: 'private' | 'protected' | 'public'; isEn: boolean }> = ({
  mode,
  isEn,
}) => {
  const modeLabel = isEn
    ? `${mode} visibility mode`
    : mode === 'private'
    ? 'private காண்புநிலை பாங்கு'
    : mode === 'protected'
    ? 'protected காண்புநிலை பாங்கு'
    : 'public காண்புநிலை பாங்கு';
  const protectedResult = mode === 'private' ? 'private' : 'protected';
  const publicResult = mode === 'private' ? 'private' : mode === 'protected' ? 'protected' : 'public';

  return (
    <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
        {modeLabel} (class Derived : {mode} Base)
      </div>
      <svg viewBox="0 0 460 155" className="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-100">
        <defs>
          <marker id={`vis-arr-${mode}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
          </marker>
        </defs>
        {/* Base Class Box */}
        <rect x="15" y="12" width="165" height="132" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
        <text x="97" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e3a8a">
          {isEn ? 'Base Class' : 'அடிப்படை இனக்குழு (Base)'}
        </text>
        <rect x="28" y="42" width="139" height="24" rx="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
        <text x="97" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7f1d1d">private</text>
        <rect x="28" y="74" width="139" height="24" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
        <text x="97" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">protected</text>
        <rect x="28" y="106" width="139" height="24" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.2" />
        <text x="97" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#064e3b">public</text>

        {/* Arrows */}
        <line x1="167" y1="54" x2="275" y2="54" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="223" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
          {isEn ? 'Not Inherited' : 'மரபுரிமம் ஆகாது'}
        </text>
        <line x1="167" y1="86" x2="290" y2="86" stroke="currentColor" strokeWidth="1.5" markerEnd={`url(#vis-arr-${mode})`} />
        <line x1="167" y1="118" x2="290" y2="118" stroke="currentColor" strokeWidth="1.5" markerEnd={`url(#vis-arr-${mode})`} />

        {/* Derived Class Box */}
        <rect x="280" y="12" width="165" height="132" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.6" />
        <text x="362" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4c1d95">
          {isEn ? `Derived Class (${mode})` : `தருவிக்கப்பட்ட இனக்குழு (${mode})`}
        </text>
        <rect x="293" y="42" width="139" height="24" rx="5" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
        <text x="362" y="58" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
          {isEn ? 'Not Accessible (X)' : 'அணுக இயலாது (X)'}
        </text>
        <rect x="293" y="74" width="139" height="24" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
        <text x="362" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">{protectedResult}</text>
        <rect x="293" y="106" width="139" height="24" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.2" />
        <text x="362" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#064e3b">{publicResult}</text>
      </svg>
    </div>
  );
};

const GateSvg: React.FC<{
  type: 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';
  expr: string;
  isEn: boolean;
}> = ({ type, expr, isEn }) => {
  return (
    <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 flex items-center justify-between gap-4">
      <svg viewBox="0 0 210 80" className="w-44 h-16 text-slate-800 dark:text-slate-100 shrink-0">
        {type === 'NOT' ? (
          <>
            <line x1="18" y1="40" x2="65" y2="40" stroke="currentColor" strokeWidth="1.8" />
            <text x="6" y="44" fontSize="12" fontWeight="700" fill="currentColor">A</text>
            <polygon points="65,18 65,62 115,40" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
            <circle cx="121" cy="40" r="5" fill="#fff" stroke="#7c3aed" strokeWidth="1.8" />
            <line x1="126" y1="40" x2="175" y2="40" stroke="currentColor" strokeWidth="1.8" />
            <text x="182" y="44" fontSize="12" fontWeight="700" fill="currentColor">C</text>
          </>
        ) : (
          <>
            <line x1="18" y1="26" x2="66" y2="26" stroke="currentColor" strokeWidth="1.8" />
            <line x1="18" y1="54" x2="66" y2="54" stroke="currentColor" strokeWidth="1.8" />
            <text x="6" y="30" fontSize="12" fontWeight="700" fill="currentColor">A</text>
            <text x="6" y="58" fontSize="12" fontWeight="700" fill="currentColor">B</text>
            {(type === 'AND' || type === 'NAND') && (
              <path d="M66,16 L96,16 A24,24 0 0,1 96,64 L66,64 Z" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
            )}
            {(type === 'OR' || type === 'NOR' || type === 'XOR' || type === 'XNOR') && (
              <>
                {(type === 'XOR' || type === 'XNOR') && (
                  <path d="M56,16 Q70,40 56,64" fill="none" stroke="#059669" strokeWidth="1.8" />
                )}
                <path
                  d="M66,16 Q82,40 66,64 L96,64 Q122,52 128,40 Q122,28 96,16 Z"
                  fill="#dcfce7"
                  stroke="#059669"
                  strokeWidth="1.8"
                />
              </>
            )}
            {(type === 'NAND' || type === 'NOR' || type === 'XNOR') ? (
              <>
                <circle
                  cx={type === 'NAND' ? 125 : 134}
                  cy="40"
                  r="5"
                  fill="#fff"
                  stroke={type === 'NAND' ? '#2563eb' : '#059669'}
                  strokeWidth="1.8"
                />
                <line x1={type === 'NAND' ? 130 : 139} y1="40" x2="178" y2="40" stroke="currentColor" strokeWidth="1.8" />
              </>
            ) : (
              <line x1={type === 'AND' ? 120 : 128} y1="40" x2="178" y2="40" stroke="currentColor" strokeWidth="1.8" />
            )}
            <text x="184" y="44" fontSize="12" fontWeight="700" fill="currentColor">C</text>
          </>
        )}
      </svg>
      <div className="text-right">
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {isEn ? `${type} Gate` : `${type} வாயில்`}
        </div>
        <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">{expr}</div>
      </div>
    </div>
  );
};
