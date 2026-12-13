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

    case 'cs12_l1_pure_impure':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn
              ? 'Pure Function vs Impure Function Execution Flow'
              : 'Pure மற்றும் Impure செயற்கூறுகளின் செயல்பாட்டு வரைபடம்'}
          </div>
          <svg viewBox="0 0 540 195" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cs12-arr-1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            {/* Pure Function Row */}
            <text x="16" y="22" fontSize="11.5" fontWeight="700" fill="#059669">
              {isEn ? '1. Pure Function (No Side Effects)' : '1. Pure செயற்கூறு (பக்க விளைவு இல்லை)'}
            </text>
            <rect x="16" y="32" width="128" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="80" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Input Arguments' : 'உள்ளீட்டு செயலுருபுகள்'}
            </text>
            <text x="80" y="66" textAnchor="middle" fontSize="10" fill="#1e40af">(x = 5)</text>
            <line x1="144" y1="54" x2="188" y2="54" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#cs12-arr-1)" />
            <rect x="192" y="32" width="156" height="44" rx="8" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="270" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill="#064e3b">
              {isEn ? 'Pure Function Body' : 'Pure செயற்கூறு'}
            </text>
            <text x="270" y="66" textAnchor="middle" fontSize="10" fill="#047857">square(x) =&gt; x * x</text>
            <line x1="348" y1="54" x2="392" y2="54" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#cs12-arr-1)" />
            <rect x="396" y="32" width="128" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="460" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill="#78350f">
              {isEn ? 'Same Output' : 'ஒரே வெளியீடு'}
            </text>
            <text x="460" y="66" textAnchor="middle" fontSize="10" fill="#92400e">return 25</text>

            {/* Impure Function Row */}
            <text x="16" y="106" fontSize="11.5" fontWeight="700" fill="#dc2626">
              {isEn ? '2. Impure Function (Modifies External State)' : '2. Impure செயற்கூறு (வெளிநிலை மாறும்)'}
            </text>
            <rect x="16" y="116" width="128" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="80" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4c1d95">
              {isEn ? 'External Variable' : 'வெளி மாறி (State)'}
            </text>
            <text x="80" y="150" textAnchor="middle" fontSize="10" fill="#5b21b6">y = 10</text>
            <line x1="144" y1="138" x2="188" y2="138" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#cs12-arr-1)" />
            <rect x="192" y="116" width="156" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="270" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7f1d1d">
              {isEn ? 'Impure Function' : 'Impure செயற்கூறு'}
            </text>
            <text x="270" y="150" textAnchor="middle" fontSize="10" fill="#991b1b">y := y + x (Side Effect)</text>
            <line x1="348" y1="138" x2="392" y2="138" stroke="currentColor" strokeWidth="1.7" markerEnd="url(#cs12-arr-1)" />
            <rect x="396" y="116" width="128" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
            <text x="460" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#881337">
              {isEn ? 'Output Varies' : 'மாறுபடும் வெளியீடு'}
            </text>
            <text x="460" y="150" textAnchor="middle" fontSize="10" fill="#9f1239">random() / inc()</text>
          </svg>
        </div>
      );

    case 'cs12_l1_engine_flow':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn
              ? 'Interface & Implementation (Car Engine Speed Control)'
              : 'இடைமுகம் மற்றும் செயல்படுத்துதல் (காரின் இயந்திர வேகக் கட்டுப்பாடு)'}
          </div>
          <svg viewBox="0 0 420 296" className="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cs12-eng-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="#0369a1" />
              </marker>
            </defs>

            {/* Driver / Caller Figure */}
            <circle cx="102" cy="21" r="9.5" fill="#fde68a" stroke="#1e293b" strokeWidth="1.6" />
            <path d="M87,44 C87,34 117,34 117,44 Z" fill="#60a5fa" stroke="#1e293b" strokeWidth="1.6" />
            <line x1="121" y1="30" x2="168" y2="30" stroke="currentColor" strokeWidth="1.8" />

            {/* ENGINE Interface Box */}
            <rect x="168" y="12" width="112" height="36" rx="8" fill="#0284c7" stroke="#0369a1" strokeWidth="1.8" />
            <text x="224" y="35" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
              ENGINE
            </text>

            {/* Dotted Lines to Implementation Box */}
            <line x1="224" y1="48" x2="92" y2="76" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4,4" />
            <line x1="224" y1="48" x2="356" y2="76" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4,4" />

            {/* Outer Implementation Box */}
            <rect x="92" y="76" width="264" height="206" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />

            {/* getSpeed */}
            <rect x="128" y="92" width="96" height="34" rx="7" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
            <text x="176" y="113" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
              getSpeed
            </text>

            {/* Arrow down to required speed */}
            <line x1="176" y1="126" x2="176" y2="146" stroke="#0369a1" strokeWidth="1.8" markerEnd="url(#cs12-eng-arr)" />

            {/* required speed diamond */}
            <polygon
              points="176,148 234,184 176,220 118,184"
              fill="#0369a1"
              stroke="#0c4a6e"
              strokeWidth="1.6"
            />
            <text x="176" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              required
            </text>
            <text x="176" y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
              speed
            </text>

            {/* No branch -> Pull Fuel */}
            <line x1="234" y1="184" x2="266" y2="184" stroke="#0369a1" strokeWidth="1.8" markerEnd="url(#cs12-eng-arr)" />
            <text x="249" y="177" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
              No
            </text>
            <rect x="268" y="167" width="76" height="34" rx="7" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
            <text x="306" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              Pull Fuel
            </text>

            {/* Yes branch -> Return */}
            <line x1="176" y1="220" x2="176" y2="238" stroke="#0369a1" strokeWidth="1.8" markerEnd="url(#cs12-eng-arr)" />
            <text x="193" y="233" fontSize="11.5" fontWeight="700" fill="#0f172a">
              Yes
            </text>
            <rect x="136" y="240" width="80" height="30" rx="7" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
            <text x="176" y="259" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              Return
            </text>
          </svg>
        </div>
      );

    case 'cs12_l3_legb_rule':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'LEGB Scope Hierarchy (Local → Enclosed → Global → Built-in)' : 'LEGB வரையெல்லைப் படிநிலை (Local → Enclosed → Global → Built-in)'}
          </div>
          <svg viewBox="0 0 460 220" className="w-full max-w-md mx-auto h-auto text-slate-800 dark:text-slate-100">
            <defs>
              <marker id="cs12-arr-2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
              </marker>
            </defs>
            {/* Built-in */}
            <rect x="16" y="10" width="310" height="198" rx="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
            <text x="30" y="30" fontSize="12" fontWeight="800" fill="#4c1d95">
              {isEn ? 'B - Built-in Scope' : 'B - Built-in Scope (உள்ளிணைந்த வரையெல்லை)'}
            </text>
            {/* Global */}
            <rect x="34" y="42" width="274" height="152" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.7" />
            <text x="48" y="62" fontSize="11.5" fontWeight="800" fill="#1e3a8a">
              {isEn ? 'G - Global Scope' : 'G - Global Scope (முழுதளாவிய வரையெல்லை)'}
            </text>
            {/* Enclosed */}
            <rect x="52" y="74" width="238" height="106" rx="10" fill="#dcfce7" stroke="#059669" strokeWidth="1.6" />
            <text x="66" y="94" fontSize="11" fontWeight="800" fill="#064e3b">
              {isEn ? 'E - Enclosed Scope' : 'E - Enclosed Scope (அடைக்கப்பட்ட வரையெல்லை)'}
            </text>
            {/* Local */}
            <rect x="74" y="108" width="194" height="56" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            {isEn ? (
              <text x="171" y="140" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#78350f">L - Local Scope</text>
            ) : (
              <>
                <text x="171" y="132" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#78350f">L - Local Scope</text>
                <text x="171" y="149" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#92400e">(உள்ளமை வரையெல்லை)</text>
              </>
            )}

            {/* Lookup order arrow on the right */}
            <line x1="365" y1="172" x2="365" y2="34" stroke="currentColor" strokeWidth="2" markerEnd="url(#cs12-arr-2)" />
            <text x="380" y="42" fontSize="11" fontWeight="800" fill="#4c1d95">4. Built-in (B)</text>
            <text x="380" y="78" fontSize="11" fontWeight="800" fill="#1e3a8a">3. Global (G)</text>
            <text x="380" y="114" fontSize="11" fontWeight="800" fill="#064e3b">2. Enclosed (E)</text>
            <text x="380" y="150" fontSize="11" fontWeight="800" fill="#b45309">1. Local (L)</text>
            <text x="365" y="195" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
              {isEn ? 'Search Order' : 'தேடல் வரிசை'}
            </text>
          </svg>
        </div>
      );

    case 'cs12_l4_binary_search':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Binary Search Trace (Target Key = 60)' : 'இருமத் தேடல் படிநிலைகள் (தேடும் மதிப்பு = 60)'}
          </div>
          <svg viewBox="0 0 540 215" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 99].map((val, i) => (
              <g key={i}>
                <text x={36 + i * 48} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">[{i}]</text>
              </g>
            ))}

            {/* Step 1 */}
            <text x="14" y="40" fontSize="10.5" fontWeight="700" fill="#1e3a8a">
              {isEn
                ? 'Step 1: low=0, high=9 → mid=4 (value 50 < 60 → search right half)'
                : 'படி 1: low=0, high=9 → mid=4 (மதிப்பு 50 < 60 → வலது பாதிக்குச் செல்)'}
            </text>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 99].map((val, i) => (
              <g key={`s1-${i}`}>
                <rect
                  x={14 + i * 48}
                  y="46"
                  width="44"
                  height="26"
                  rx="4"
                  fill={i === 4 ? '#fef08a' : '#dbeafe'}
                  stroke={i === 4 ? '#ca8a04' : '#2563eb'}
                  strokeWidth={i === 4 ? '2' : '1.2'}
                />
                <text x={36 + i * 48} y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{val}</text>
              </g>
            ))}

            {/* Step 2 */}
            <text x="14" y="98" fontSize="10.5" fontWeight="700" fill="#7c2d12">
              {isEn
                ? 'Step 2: low=5, high=9 → mid=7 (value 80 > 60 → search left half)'
                : 'படி 2: low=5, high=9 → mid=7 (மதிப்பு 80 > 60 → இடது பாதிக்குச் செல்)'}
            </text>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 99].map((val, i) => (
              <g key={`s2-${i}`}>
                <rect
                  x={14 + i * 48}
                  y="104"
                  width="44"
                  height="26"
                  rx="4"
                  fill={i < 5 ? '#f1f5f9' : i === 7 ? '#fed7aa' : '#dbeafe'}
                  stroke={i < 5 ? '#cbd5e1' : i === 7 ? '#ea580c' : '#2563eb'}
                  strokeWidth={i === 7 ? '2' : '1.2'}
                />
                <text x={36 + i * 48} y="121" textAnchor="middle" fontSize="11" fontWeight="700" fill={i < 5 ? '#94a3b8' : '#0f172a'}>{val}</text>
              </g>
            ))}

            {/* Step 3 */}
            <text x="14" y="156" fontSize="10.5" fontWeight="700" fill="#065f46">
              {isEn
                ? 'Step 3: low=5, high=6 → mid=5 (60 == 60 · Found at index 5!)'
                : 'படி 3: low=5, high=6 → mid=5 (60 == 60 · சுட்டெண் 5-ல் கண்டறியப்பட்டது!)'}
            </text>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 99].map((val, i) => (
              <g key={`s3-${i}`}>
                <rect
                  x={14 + i * 48}
                  y="162"
                  width="44"
                  height="26"
                  rx="4"
                  fill={i === 5 ? '#bbf7d0' : i === 6 ? '#dbeafe' : '#f1f5f9'}
                  stroke={i === 5 ? '#16a34a' : i === 6 ? '#2563eb' : '#cbd5e1'}
                  strokeWidth={i === 5 ? '2.2' : '1.2'}
                />
                <text x={36 + i * 48} y="179" textAnchor="middle" fontSize="11" fontWeight="700" fill={i === 5 || i === 6 ? '#0f172a' : '#94a3b8'}>{val}</text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'cs12_l11_data_models':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Database Data Models' : 'தரவுத்தள தரவு மாதிரிகள்'}
          </div>
          <svg viewBox="0 0 560 320" className="w-full max-w-2xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Panel 1: Hierarchical */}
            <rect x="8" y="8" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="141" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">
              {isEn ? '1. Hierarchical Model' : '1. படிநிலை மாதிரி (Hierarchical)'}
            </text>
            <rect x="108" y="34" width="66" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" />
            <text x="141" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">School</text>
            <line x1="141" y1="56" x2="141" y2="66" stroke="#334155" />
            <line x1="85" y1="66" x2="198" y2="66" stroke="#334155" />
            <line x1="85" y1="66" x2="85" y2="76" stroke="#334155" />
            <line x1="198" y1="66" x2="198" y2="76" stroke="#334155" />
            <rect x="52" y="76" width="66" height="22" rx="4" fill="#dcfce7" stroke="#059669" />
            <text x="85" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064e3b">Course</text>
            <rect x="165" y="76" width="66" height="22" rx="4" fill="#dcfce7" stroke="#059669" />
            <text x="198" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064e3b">Resources</text>
            <line x1="85" y1="98" x2="85" y2="108" stroke="#334155" />
            <line x1="48" y1="108" x2="122" y2="108" stroke="#334155" />
            <line x1="48" y1="108" x2="48" y2="118" stroke="#334155" />
            <line x1="122" y1="108" x2="122" y2="118" stroke="#334155" />
            <rect x="20" y="118" width="56" height="22" rx="4" fill="#fef3c7" stroke="#d97706" />
            <text x="48" y="133" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350f">Theory</text>
            <rect x="94" y="118" width="56" height="22" rx="4" fill="#fef3c7" stroke="#d97706" />
            <text x="122" y="133" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350f">Lab</text>

            {/* Panel 2: Network */}
            <rect x="286" y="8" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="419" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#6b21a8">
              {isEn ? '2. Network Model' : '2. வலையமைப்பு மாதிரி (Network)'}
            </text>
            <rect x="384" y="34" width="70" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed" />
            <text x="419" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4c1d95">School</text>
            <line x1="419" y1="56" x2="340" y2="76" stroke="#334155" />
            <line x1="419" y1="56" x2="419" y2="76" stroke="#334155" />
            <line x1="419" y1="56" x2="498" y2="76" stroke="#334155" />
            <rect x="306" y="76" width="68" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" />
            <text x="340" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">Library</text>
            <rect x="385" y="76" width="68" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" />
            <text x="419" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">Office</text>
            <rect x="464" y="76" width="68" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" />
            <text x="498" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">Staff</text>
            <line x1="340" y1="98" x2="419" y2="118" stroke="#334155" />
            <line x1="419" y1="98" x2="419" y2="118" stroke="#334155" />
            <line x1="498" y1="98" x2="419" y2="118" stroke="#334155" />
            <rect x="379" y="118" width="80" height="24" rx="4" fill="#dcfce7" stroke="#059669" />
            <text x="419" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064e3b">Student</text>

            {/* Panel 3: ER Model */}
            <rect x="8" y="164" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="141" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9d174d">
              {isEn ? '3. ER Model (Entity-Relationship)' : '3. ER மாதிரி (Entity-Relationship)'}
            </text>
            <ellipse cx="44" cy="206" rx="28" ry="12" fill="#fce7f3" stroke="#db2777" />
            <text x="44" y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#831843">D-id</text>
            <ellipse cx="96" cy="206" rx="30" ry="12" fill="#fce7f3" stroke="#db2777" />
            <text x="96" y="210" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#831843">D-Name</text>
            <line x1="44" y1="218" x2="54" y2="236" stroke="#334155" />
            <line x1="90" y1="218" x2="72" y2="236" stroke="#334155" />
            <rect x="24" y="236" width="66" height="26" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="57" y="253" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">Doctor</text>
            <line x1="90" y1="249" x2="112" y2="249" stroke="#334155" />
            <polygon points="141,231 170,249 141,267 112,249" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
            <text x="141" y="252" textAnchor="middle" fontSize="9" fontWeight="700" fill="#78350f">Diagnosis</text>
            <line x1="170" y1="249" x2="192" y2="249" stroke="#334155" />
            <rect x="192" y="236" width="66" height="26" fill="#dcfce7" stroke="#059669" strokeWidth="1.4" />
            <text x="225" y="253" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#064e3b">Patient</text>
            <ellipse cx="192" cy="292" rx="28" ry="12" fill="#fce7f3" stroke="#db2777" />
            <text x="192" y="296" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#831843">P-id</text>
            <ellipse cx="244" cy="292" rx="28" ry="12" fill="#fce7f3" stroke="#db2777" />
            <text x="244" y="296" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#831843">P-Name</text>
            <line x1="210" y1="262" x2="196" y2="280" stroke="#334155" />
            <line x1="236" y1="262" x2="242" y2="280" stroke="#334155" />

            {/* Panel 4: Object Model */}
            <rect x="286" y="164" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="419" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
              {isEn ? '4. Object Model' : '4. பொருள் நோக்கு மாதிரி (Object Model)'}
            </text>
            <rect x="359" y="190" width="120" height="36" rx="4" fill="#ede9fe" stroke="#7c3aed" />
            <text x="419" y="204" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4c1d95">Shape</text>
            <text x="419" y="218" textAnchor="middle" fontSize="8.5" fill="#5b21b6">get_area(), get_perim()</text>
            <line x1="419" y1="226" x2="419" y2="238" stroke="#334155" />
            <line x1="335" y1="238" x2="503" y2="238" stroke="#334155" />
            <line x1="335" y1="238" x2="335" y2="248" stroke="#334155" />
            <line x1="419" y1="238" x2="419" y2="248" stroke="#334155" />
            <line x1="503" y1="238" x2="503" y2="248" stroke="#334155" />
            <rect x="296" y="248" width="78" height="44" rx="4" fill="#dbeafe" stroke="#2563eb" />
            <text x="335" y="264" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e3a8a">Circle</text>
            <text x="335" y="280" textAnchor="middle" fontSize="8.5" fill="#1e40af">radius</text>
            <rect x="380" y="248" width="78" height="44" rx="4" fill="#dcfce7" stroke="#059669" />
            <text x="419" y="264" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#064e3b">Rectangle</text>
            <text x="419" y="280" textAnchor="middle" fontSize="8.5" fill="#047857">length, breadth</text>
            <rect x="464" y="248" width="78" height="44" rx="4" fill="#fef3c7" stroke="#d97706" />
            <text x="503" y="264" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350f">Triangle</text>
            <text x="503" y="280" textAnchor="middle" fontSize="8.5" fill="#92400e">base, height</text>
          </svg>
        </div>
      );

    case 'cs12_l11_relationships':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Types of Database Relationships' : 'தரவுத்தள உறவுநிலைகளின் வகைகள் (1:1, 1:M, M:1, M:M)'}
          </div>
          <svg viewBox="0 0 560 320" className="w-full max-w-2xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* 1:1 */}
            <rect x="8" y="8" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="141" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a">
              {isEn ? '1. One-to-One Relationship (1:1)' : '1. ஒன்றுடன் ஒன்று உறவுநிலை (1:1)'}
            </text>
            <ellipse cx="76" cy="92" rx="48" ry="48" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="76" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e3a8a">Student</text>
            <text x="76" y="72" textAnchor="middle" fontSize="9.5" fill="#0f172a">Rifavah</text>
            <text x="76" y="95" textAnchor="middle" fontSize="9.5" fill="#0f172a">Vignesh</text>
            <text x="76" y="118" textAnchor="middle" fontSize="9.5" fill="#0f172a">Anand</text>
            <ellipse cx="206" cy="92" rx="48" ry="48" fill="#f0fdf4" stroke="#059669" strokeWidth="1.4" />
            <text x="206" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#064e3b">Exam No</text>
            <text x="206" y="72" textAnchor="middle" fontSize="9.5" fill="#0f172a">1001</text>
            <text x="206" y="95" textAnchor="middle" fontSize="9.5" fill="#0f172a">1002</text>
            <text x="206" y="118" textAnchor="middle" fontSize="9.5" fill="#0f172a">1003</text>
            <line x1="104" y1="69" x2="180" y2="69" stroke="#334155" strokeWidth="1.3" />
            <line x1="104" y1="92" x2="180" y2="92" stroke="#334155" strokeWidth="1.3" />
            <line x1="104" y1="115" x2="180" y2="115" stroke="#334155" strokeWidth="1.3" />

            {/* 1:M */}
            <rect x="286" y="8" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="419" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">
              {isEn ? '2. One-to-Many Relationship (1:M)' : '2. ஒன்றுடன் பல உறவுநிலை (1:M)'}
            </text>
            <ellipse cx="354" cy="92" rx="48" ry="48" fill="#faf5ff" stroke="#7c3aed" strokeWidth="1.4" />
            <text x="354" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4c1d95">Department</text>
            <text x="354" y="72" textAnchor="middle" fontSize="9.5" fill="#0f172a">Tamil</text>
            <text x="354" y="95" textAnchor="middle" fontSize="9.5" fill="#0f172a">Maths</text>
            <text x="354" y="118" textAnchor="middle" fontSize="9.5" fill="#0f172a">Computer</text>
            <ellipse cx="484" cy="92" rx="48" ry="48" fill="#fffbeb" stroke="#d97706" strokeWidth="1.4" />
            <text x="484" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350f">Staff</text>
            <text x="484" y="62" textAnchor="middle" fontSize="9" fill="#0f172a">Sumi</text>
            <text x="484" y="77" textAnchor="middle" fontSize="9" fill="#0f172a">Aruna</text>
            <text x="484" y="92" textAnchor="middle" fontSize="9" fill="#0f172a">Prabhu</text>
            <text x="484" y="107" textAnchor="middle" fontSize="9" fill="#0f172a">Anand</text>
            <text x="484" y="122" textAnchor="middle" fontSize="9" fill="#0f172a">Raja</text>
            <line x1="378" y1="69" x2="462" y2="59" stroke="#334155" strokeWidth="1.2" />
            <line x1="378" y1="69" x2="462" y2="74" stroke="#334155" strokeWidth="1.2" />
            <line x1="378" y1="92" x2="462" y2="89" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="115" x2="462" y2="104" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="115" x2="462" y2="119" stroke="#334155" strokeWidth="1.2" />

            {/* M:1 */}
            <rect x="8" y="164" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="141" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7c2d12">
              {isEn ? '3. Many-to-One Relationship (M:1)' : '3. பலவற்றுடன் ஒன்று (M:1)'}
            </text>
            <ellipse cx="76" cy="248" rx="48" ry="48" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.4" />
            <text x="76" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9a3412">Staff</text>
            <text x="76" y="228" textAnchor="middle" fontSize="9.5" fill="#0f172a">Rifayah</text>
            <text x="76" y="251" textAnchor="middle" fontSize="9.5" fill="#0f172a">Vignesh</text>
            <text x="76" y="274" textAnchor="middle" fontSize="9.5" fill="#0f172a">Anand</text>
            <ellipse cx="206" cy="248" rx="48" ry="48" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="206" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e3a8a">Department</text>
            <text x="206" y="236" textAnchor="middle" fontSize="9.5" fill="#0f172a">Maths</text>
            <text x="206" y="266" textAnchor="middle" fontSize="9.5" fill="#0f172a">Computer</text>
            <line x1="104" y1="225" x2="176" y2="233" stroke="#334155" strokeWidth="1.3" />
            <line x1="104" y1="248" x2="176" y2="233" stroke="#334155" strokeWidth="1.3" />
            <line x1="104" y1="271" x2="176" y2="263" stroke="#334155" strokeWidth="1.3" />

            {/* M:M */}
            <rect x="286" y="164" width="266" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="419" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9d174d">
              {isEn ? '4. Many-to-Many Relationship (M:M)' : '4. பலவற்றுடன் பல உறவுநிலை (M:M)'}
            </text>
            <ellipse cx="354" cy="248" rx="48" ry="48" fill="#fdf2f8" stroke="#db2777" strokeWidth="1.4" />
            <text x="354" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#831843">Books</text>
            <text x="354" y="228" textAnchor="middle" fontSize="9.5" fill="#0f172a">Python</text>
            <text x="354" y="251" textAnchor="middle" fontSize="9.5" fill="#0f172a">SQL</text>
            <text x="354" y="274" textAnchor="middle" fontSize="9.5" fill="#0f172a">C++</text>
            <ellipse cx="484" cy="248" rx="48" ry="48" fill="#f0fdf4" stroke="#059669" strokeWidth="1.4" />
            <text x="484" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#064e3b">Student</text>
            <text x="484" y="228" textAnchor="middle" fontSize="9.5" fill="#0f172a">Sumitha</text>
            <text x="484" y="251" textAnchor="middle" fontSize="9.5" fill="#0f172a">Jingsily</text>
            <text x="484" y="274" textAnchor="middle" fontSize="9.5" fill="#0f172a">Anbu</text>
            <line x1="382" y1="225" x2="454" y2="225" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="225" x2="454" y2="248" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="248" x2="454" y2="248" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="248" x2="454" y2="271" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="271" x2="454" y2="225" stroke="#334155" strokeWidth="1.2" />
            <line x1="382" y1="271" x2="454" y2="271" stroke="#334155" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'cs12_l16_matplotlib_opts':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Choose the correct Matplotlib output for plt.plot(3,2)' : 'பொருத்தமான Matplotlib வெளியீட்டைத் தேர்ந்தெடுக்கவும்'}
          </div>
          <svg viewBox="0 0 540 310" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Option (a) */}
            <rect x="8" y="8" width="254" height="142" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
            <text x="18" y="25" fontSize="11" fontWeight="800" fill="#1e293b">{isEn ? '(a)' : '(அ)'}</text>
            <text x="140" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Epic Info</text>
            <rect x="46" y="34" width="196" height="86" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <polyline points="54,110 86,88 118,52 150,74 182,42 214,68" fill="none" stroke="#16a34a" strokeWidth="1.8" />
            <polyline points="54,100 86,70 118,92 150,48 182,84 214,44" fill="none" stroke="#2563eb" strokeWidth="1.8" />
            <text x="144" y="135" textAnchor="middle" fontSize="9.5" fill="#334155">X axis</text>
            <text x="26" y="80" textAnchor="middle" fontSize="9.5" fill="#334155" transform="rotate(-90 26 80)">Y axis</text>

            {/* Option (b) */}
            <rect x="278" y="8" width="254" height="142" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
            <text x="288" y="25" fontSize="11" fontWeight="800" fill="#1e293b">{isEn ? '(b)' : '(ஆ)'}</text>
            <text x="412" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">title (&quot;info&quot;)</text>
            <rect x="322" y="34" width="190" height="86" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <polyline points="344,106 378,76 412,50" fill="none" stroke="#2563eb" strokeWidth="2" />
            <text x="417" y="135" textAnchor="middle" fontSize="9.5" fill="#dc2626">x axis</text>
            <text x="298" y="80" textAnchor="middle" fontSize="9.5" fill="#dc2626" transform="rotate(-90 298 80)">y axis</text>

            {/* Option (c) - Zoomed line */}
            <rect x="8" y="160" width="254" height="142" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
            <text x="18" y="177" fontSize="11" fontWeight="800" fill="#1e293b">{isEn ? '(c)' : '(இ)'}</text>
            <rect x="58" y="180" width="184" height="90" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <line x1="60" y1="268" x2="240" y2="182" stroke="#1d4ed8" strokeWidth="2" />
            <text x="52" y="188" textAnchor="end" fontSize="8" fill="#475569">2.100</text>
            <text x="52" y="226" textAnchor="end" fontSize="8" fill="#475569">2.000</text>
            <text x="52" y="268" textAnchor="end" fontSize="8" fill="#475569">1.900</text>
            <text x="72" y="283" fontSize="8" fill="#475569">2.85</text>
            <text x="142" y="283" fontSize="8" fill="#475569">3.00</text>
            <text x="218" y="283" fontSize="8" fill="#475569">3.15</text>

            {/* Option (d) */}
            <rect x="278" y="160" width="254" height="142" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
            <text x="288" y="177" fontSize="11" fontWeight="800" fill="#1e293b">{isEn ? '(d)' : '(ஈ)'}</text>
            <rect x="322" y="180" width="190" height="90" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <line x1="330" y1="264" x2="504" y2="186" stroke="#2563eb" strokeWidth="2" />
            <text x="298" y="228" textAnchor="middle" fontSize="8.5" fill="#334155" transform="rotate(-90 298 228)">some numbers</text>
            <text x="330" y="283" fontSize="8" fill="#475569">0.0</text>
            <text x="414" y="283" fontSize="8" fill="#475569">1.5</text>
            <text x="498" y="283" fontSize="8" fill="#475569">3.0</text>
          </svg>
        </div>
      );

    case 'cs12_l16_bar_chart':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Grouped Bar Chart Output (Epic Graph)' : 'பட்டை விளக்கப்பட வெளியீடு (Epic Graph)'}
          </div>
          <svg viewBox="0 0 460 265" className="w-full max-w-md mx-auto h-auto">
            <rect x="6" y="6" width="448" height="253" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="235" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">Epic Graph</text>
            <text x="235" y="37" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Another Line! Whoa</text>
            {/* Plot Box */}
            <rect x="64" y="46" width="366" height="176" fill="#ffffff" stroke="#334155" strokeWidth="1.2" />
            {/* Y-axis ticks (0..8) */}
            {[0, 2, 4, 6, 8].map((v) => {
              const py = 222 - v * 20;
              return (
                <g key={v}>
                  <line x1="60" y1={py} x2="64" y2={py} stroke="#334155" />
                  <text x="55" y={py + 4} textAnchor="end" fontSize="9.5" fill="#334155">{v}</text>
                </g>
              );
            })}
            {/* Bars: blue at [1,3,5,7,9] heights [5,2,7,8,2]; green at [2,4,6,8,10] heights [8,6,2,5,6] */}
            {[
              { x: 1, h: 5, c: '#2563eb' },
              { x: 2, h: 8, c: '#16a34a' },
              { x: 3, h: 2, c: '#2563eb' },
              { x: 4, h: 6, c: '#16a34a' },
              { x: 5, h: 7, c: '#2563eb' },
              { x: 6, h: 2, c: '#16a34a' },
              { x: 7, h: 8, c: '#2563eb' },
              { x: 8, h: 5, c: '#16a34a' },
              { x: 9, h: 2, c: '#2563eb' },
              { x: 10, h: 6, c: '#16a34a' },
            ].map((b, idx) => {
              const px = 78 + b.x * 31;
              const bh = b.h * 20;
              return (
                <rect key={idx} x={px - 11} y={222 - bh} width="22" height={bh} fill={b.c} />
              );
            })}
            {/* X-axis ticks */}
            {[0, 2, 4, 6, 8, 10].map((v) => (
              <text key={v} x={78 + v * 31} y="236" textAnchor="middle" fontSize="9.5" fill="#334155">{v}</text>
            ))}
            <text x="247" y="252" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">bar number</text>
            <text x="24" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a" transform="rotate(-90 24 136)">bar height</text>
            {/* Legend */}
            <rect x="318" y="54" width="104" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="326" y="61" width="12" height="8" fill="#2563eb" />
            <text x="344" y="69" fontSize="9.5" fill="#0f172a">Example one</text>
            <rect x="326" y="76" width="12" height="8" fill="#16a34a" />
            <text x="344" y="84" fontSize="9.5" fill="#0f172a">Example two</text>
          </svg>
        </div>
      );

    case 'cs12_l16_pie_chart':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Pie Chart Output (Interesting Graph)' : 'வட்ட விளக்கப்பட வெளியீடு (Pie Chart)'}
          </div>
          <svg viewBox="0 0 380 265" className="w-full max-w-sm mx-auto h-auto">
            <rect x="8" y="8" width="364" height="249" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
            <rect x="8" y="8" width="364" height="24" rx="8" fill="#e2e8f0" />
            <text x="22" y="24" fontSize="10" fontWeight="700" fill="#334155">Figure 1</text>
            <text x="190" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">Interesting Graph</text>
            <text x="190" y="61" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">Check it out</text>
            {/* Pie center (190, 148), radius 68 */}
            {/* Working 8.3% (-30 to 0 deg): Red */}
            <path d="M190,148 L248.9,114 A68,68 0 0,1 258,148 Z" fill="#dc2626" stroke="#ffffff" strokeWidth="1.2" />
            {/* Sleeping 29.2% (0 to 105 deg): Cyan */}
            <path d="M190,148 L258,148 A68,68 0 0,1 172.4,213.7 Z" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.2" />
            {/* Eating 8.3% (105 to 135 deg): Magenta */}
            <path d="M190,148 L172.4,213.7 A68,68 0 0,1 141.9,196.1 Z" fill="#d946ef" stroke="#ffffff" strokeWidth="1.2" />
            {/* Playing 54.2% (135 to 330 deg): Blue */}
            <path d="M190,148 L141.9,196.1 A68,68 0 1,1 248.9,114 Z" fill="#2563eb" stroke="#ffffff" strokeWidth="1.2" />

            {/* Labels */}
            <text x="128" y="102" fontSize="9.5" fontWeight="700" fill="#ffffff">54.2%</text>
            <text x="108" y="122" fontSize="9.5" fontWeight="700" fill="#1e293b" textAnchor="end">Playing</text>
            <text x="264" y="130" fontSize="9.5" fontWeight="700" fill="#1e293b">Working</text>
            <text x="220" y="138" fontSize="8.5" fontWeight="700" fill="#ffffff">8.3%</text>
            <text x="210" y="184" fontSize="9" fontWeight="700" fill="#0f172a">29.2%</text>
            <text x="242" y="210" fontSize="9.5" fontWeight="700" fill="#1e293b">Sleeping</text>
            <text x="164" y="198" fontSize="8.5" fontWeight="700" fill="#ffffff">8.3%</text>
            <text x="134" y="218" fontSize="9.5" fontWeight="700" fill="#1e293b" textAnchor="end">Eating</text>
          </svg>
        </div>
      );

    case 'cs12_l16_line_chart':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Line Chart Output (Year vs Population in India)' : 'கோட்டு வரைபட வெளியீடு (Year vs Population in India)'}
          </div>
          <svg viewBox="0 0 460 255" className="w-full max-w-md mx-auto h-auto">
            <rect x="6" y="6" width="448" height="243" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="244" y="26" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">Year vs Population in India</text>
            <rect x="86" y="38" width="340" height="168" fill="#ffffff" stroke="#334155" strokeWidth="1.2" />
            {[
              { y: 196, label: '8.940e6' },
              { y: 156, label: '8.945e6' },
              { y: 116, label: '8.950e6' },
              { y: 76, label: '8.955e6' },
              { y: 46, label: '8.960e6' },
            ].map((t, idx) => (
              <g key={idx}>
                <line x1="82" y1={t.y} x2="86" y2={t.y} stroke="#334155" />
                <text x="78" y={t.y + 3} textAnchor="end" fontSize="8.5" fill="#334155">{t.label}</text>
              </g>
            ))}
            {/* Data points 2014..2018 */}
            <polyline
              points="104,200 176,84 248,46 320,70 392,166"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.2"
            />
            {[
              { x: 104, y: 200, yr: '2014' },
              { x: 176, y: 84, yr: '2015' },
              { x: 248, y: 46, yr: '2016' },
              { x: 320, y: 70, yr: '2017' },
              { x: 392, y: 166, yr: '2018' },
            ].map((p) => (
              <g key={p.yr}>
                <circle cx={p.x} cy={p.y} r="3.5" fill="#1d4ed8" />
                <text x={p.x} y="220" textAnchor="middle" fontSize="9.5" fill="#334155">{p.yr}</text>
              </g>
            ))}
            <text x="256" y="238" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Year</text>
            <text x="22" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a" transform="rotate(-90 22 122)">Total Population</text>
          </svg>
        </div>
      );

    case 'cs12_l16_toolbar':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Matplotlib Plot Navigation Toolbar Icons' : 'Matplotlib வரைபடக் கருவிப்பட்டை பொத்தான்கள்'}
          </div>
          <svg viewBox="0 0 540 165" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            <rect x="65" y="62" width="410" height="42" rx="6" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            {/* 7 Toolbar Icon Boxes */}
            {[
              { x: 80, sym: '🏠', name: 'Home' },
              { x: 132, sym: '←', name: 'Back' },
              { x: 178, sym: '→', name: 'Forward' },
              { x: 232, sym: '✥', name: 'Pan Axis' },
              { x: 288, sym: '🔍', name: 'Zoom' },
              { x: 350, sym: '⊞', name: 'Subplots' },
              { x: 416, sym: '💾', name: 'Save' },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="69" width="38" height="28" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
                <text x={b.x + 19} y="88" textAnchor="middle" fontSize="14" fill="#0f172a">{b.sym}</text>
              </g>
            ))}

            {/* Top Labels & Callouts */}
            <text x="99" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e3a8a">
              {isEn ? '1. Home' : '1. முகப்பு (Home)'}
            </text>
            <line x1="99" y1="30" x2="99" y2="62" stroke="#2563eb" strokeWidth="1.2" />

            <text x="251" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">
              {isEn ? '3. Pan Axis' : '3. பான் ஆக்ஸிஸ் (Pan)'}
            </text>
            <line x1="251" y1="30" x2="251" y2="62" stroke="#059669" strokeWidth="1.2" />

            <text x="369" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6b21a8">
              {isEn ? '5. Configure Subplots' : '5. சப் ப்ளாட் கட்டமைப்பு'}
            </text>
            <line x1="369" y1="30" x2="369" y2="62" stroke="#7c3aed" strokeWidth="1.2" />

            {/* Bottom Labels & Callouts */}
            <text x="174" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9a3412">
              {isEn ? '2. Back / Forward' : '2. பின்னோக்கி / முன்னோக்கி'}
            </text>
            <line x1="151" y1="104" x2="174" y2="128" stroke="#ea580c" strokeWidth="1.2" />
            <line x1="197" y1="104" x2="174" y2="128" stroke="#ea580c" strokeWidth="1.2" />

            <text x="307" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9d174d">
              {isEn ? '4. Zoom' : '4. பெரிதாக்கு (Zoom)'}
            </text>
            <line x1="307" y1="104" x2="307" y2="128" stroke="#db2777" strokeWidth="1.2" />

            <text x="440" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">
              {isEn ? '6. Save' : '6. சேமி (Save)'}
            </text>
            <line x1="435" y1="104" x2="435" y2="128" stroke="#0d9488" strokeWidth="1.2" />
          </svg>
        </div>
      );

    case 'ca12_l2_polygon_star':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Polygon Settings Dialog & Resulting 5-Point Star' : 'Polygon Settings உரையாடல் பெட்டி மற்றும் நட்சத்திரம்'}
          </div>
          <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Dialog Window */}
            <rect x="16" y="14" width="268" height="128" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
            <rect x="16" y="14" width="268" height="24" rx="5" fill="#1e40af" />
            <text x="26" y="30" fontSize="10.5" fontWeight="700" fill="#ffffff">Polygon Settings</text>
            <text x="26" y="60" fontSize="10" fill="#0f172a">Number of sides:</text>
            <rect x="108" y="47" width="32" height="18" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
            <text x="124" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">5</text>
            <text x="26" y="102" fontSize="10" fill="#0f172a">Star inset:</text>
            <rect x="86" y="89" width="34" height="18" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
            <text x="103" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">50</text>
            <text x="126" y="102" fontSize="10" fill="#0f172a">%</text>
            {/* Preview Box */}
            <text x="150" y="52" fontSize="9.5" fill="#334155">Preview</text>
            <rect x="148" y="57" width="76" height="68" rx="3" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
            <polygon
              points="186,65 192,83 211,83 196,94 202,112 186,101 170,112 176,94 161,83 180,83"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            {/* Buttons */}
            <rect x="232" y="56" width="44" height="20" rx="3" fill="#f1f5f9" stroke="#475569" strokeWidth="1.2" />
            <text x="254" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">OK</text>
            <rect x="232" y="82" width="44" height="20" rx="3" fill="#f1f5f9" stroke="#475569" strokeWidth="1" />
            <text x="254" y="95" textAnchor="middle" fontSize="9.5" fill="#334155">Cancel</text>

            {/* Arrow */}
            <line x1="296" y1="78" x2="344" y2="78" stroke="#2563eb" strokeWidth="2" />
            <polygon points="342,73 352,78 342,83" fill="#2563eb" />

            {/* Output Frame with Handles */}
            <rect x="366" y="20" width="146" height="118" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
            {[
              [363, 17], [436, 17], [509, 17],
              [363, 76], [509, 76],
              [363, 135], [436, 135], [509, 135],
            ].map(([hx, hy], idx) => (
              <rect key={idx} x={hx} y={hy} width="6" height="6" fill="#0f172a" />
            ))}
            <polygon
              points="439,30 451,64 487,64 458,85 469,119 439,98 409,119 420,85 391,64 427,64"
              fill="#fef9c3"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <text x="439" y="154" textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor">
              {isEn ? '5-Point Star Output' : 'ஒரு நட்சத்திரம்'}
            </text>
          </svg>
        </div>
      );

    case 'ca12_l3_data_models':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'DBMS Data Models (Hierarchical, Network, Object-Oriented)' : 'தரவுதள மாதிரிகள் (படிநிலை, வலையமைப்பு, பொருள் சார்ந்த மாதிரி)'}
          </div>
          <svg viewBox="0 0 600 185" className="w-full max-w-2xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Hierarchical */}
            <rect x="6" y="8" width="186" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="99" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'Hierarchical Model' : 'படிநிலை மாதிரி'}
            </text>
            <rect x="74" y="34" width="50" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.2" />
            <text x="99" y="49" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">{isEn ? 'School' : 'பள்ளி'}</text>
            <line x1="88" y1="56" x2="54" y2="76" stroke="#475569" strokeWidth="1.2" />
            <line x1="110" y1="56" x2="144" y2="76" stroke="#475569" strokeWidth="1.2" />
            <rect x="24" y="76" width="58" height="22" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.1" />
            <text x="53" y="90" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0f172a">{isEn ? 'Teachers' : 'ஆசிரியர்கள்'}</text>
            <rect x="112" y="76" width="60" height="22" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.1" />
            <text x="142" y="90" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0f172a">{isEn ? 'Students' : 'மாணவர்கள்'}</text>
            <line x1="42" y1="98" x2="30" y2="122" stroke="#64748b" strokeWidth="1" />
            <line x1="62" y1="98" x2="72" y2="122" stroke="#64748b" strokeWidth="1" />
            <line x1="130" y1="98" x2="112" y2="122" stroke="#64748b" strokeWidth="1" />
            <line x1="154" y1="98" x2="162" y2="122" stroke="#64748b" strokeWidth="1" />
            <rect x="12" y="122" width="38" height="20" rx="3" fill="#f8fafc" stroke="#94a3b8" />
            <text x="31" y="135" textAnchor="middle" fontSize="7.5" fill="#0f172a">{isEn ? 'Subject' : 'பாடம்'}</text>
            <rect x="54" y="122" width="40" height="20" rx="3" fill="#f8fafc" stroke="#94a3b8" />
            <text x="74" y="135" textAnchor="middle" fontSize="7.5" fill="#0f172a">{isEn ? 'Salary' : 'சம்பளம்'}</text>
            <rect x="98" y="122" width="38" height="20" rx="3" fill="#f8fafc" stroke="#94a3b8" />
            <text x="117" y="135" textAnchor="middle" fontSize="7.5" fill="#0f172a">{isEn ? 'Class' : 'வகுப்பு'}</text>
            <rect x="140" y="122" width="42" height="20" rx="3" fill="#f8fafc" stroke="#94a3b8" />
            <text x="161" y="135" textAnchor="middle" fontSize="7.5" fill="#0f172a">{isEn ? 'Name' : 'பெயர்'}</text>

            {/* Network */}
            <rect x="204" y="8" width="192" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="300" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">
              {isEn ? 'Network Model' : 'வலையமைப்பு மாதிரி'}
            </text>
            <rect x="272" y="34" width="56" height="22" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
            <text x="300" y="49" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">{isEn ? 'College' : 'கல்லூரி'}</text>
            <line x1="286" y1="56" x2="236" y2="80" stroke="#475569" strokeWidth="1.2" />
            <line x1="300" y1="56" x2="300" y2="80" stroke="#475569" strokeWidth="1.2" />
            <line x1="314" y1="56" x2="362" y2="80" stroke="#475569" strokeWidth="1.2" />
            <rect x="212" y="80" width="48" height="22" rx="4" fill="#ecfdf5" stroke="#10b981" />
            <text x="236" y="94" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0f172a">{isEn ? 'Maths' : 'கணிதம்'}</text>
            <rect x="270" y="80" width="60" height="22" rx="4" fill="#ecfdf5" stroke="#10b981" />
            <text x="300" y="94" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0f172a">{isEn ? 'Chemistry' : 'வேதியியல்'}</text>
            <rect x="336" y="80" width="54" height="22" rx="4" fill="#ecfdf5" stroke="#10b981" />
            <text x="363" y="94" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0f172a">{isEn ? 'Comp.Sci' : 'கணினி'}</text>
            <line x1="236" y1="102" x2="286" y2="132" stroke="#475569" strokeWidth="1.2" />
            <line x1="300" y1="102" x2="300" y2="132" stroke="#475569" strokeWidth="1.2" />
            <line x1="362" y1="102" x2="314" y2="132" stroke="#475569" strokeWidth="1.2" />
            <rect x="274" y="132" width="52" height="22" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" />
            <text x="300" y="147" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f172a">{isEn ? 'Exam' : 'தேர்வு'}</text>

            {/* Object-Oriented */}
            <rect x="408" y="8" width="186" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="501" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6b21a8">
              {isEn ? 'Object-Oriented Model' : 'பொருள் சார்ந்த மாதிரி'}
            </text>
            <rect x="418" y="42" width="54" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="445" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a">{isEn ? 'Student' : 'மாணவன்'}</text>
            <polygon points="501,39 524,53 501,67 478,53" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
            <text x="501" y="56" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0f172a">{isEn ? 'Lives in' : 'வசிப்பிடம்'}</text>
            <rect x="530" y="42" width="54" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="557" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a">{isEn ? 'Address' : 'முகவரி'}</text>
            <line x1="472" y1="53" x2="478" y2="53" stroke="#475569" strokeWidth="1.2" />
            <line x1="524" y1="53" x2="530" y2="53" stroke="#475569" strokeWidth="1.2" />
            <ellipse cx="436" cy="116" rx="22" ry="14" fill="#f5f3ff" stroke="#8b5cf6" />
            <text x="436" y="120" textAnchor="middle" fontSize="8" fill="#0f172a">{isEn ? 'Name' : 'பெயர்'}</text>
            <ellipse cx="476" cy="144" rx="22" ry="14" fill="#f5f3ff" stroke="#8b5cf6" />
            <text x="476" y="148" textAnchor="middle" fontSize="8" fill="#0f172a">{isEn ? 'Age' : 'வயது'}</text>
            <ellipse cx="528" cy="144" rx="22" ry="14" fill="#f5f3ff" stroke="#8b5cf6" />
            <text x="528" y="148" textAnchor="middle" fontSize="8" fill="#0f172a">{isEn ? 'Street' : 'தெரு'}</text>
            <ellipse cx="566" cy="116" rx="22" ry="14" fill="#f5f3ff" stroke="#8b5cf6" />
            <text x="566" y="120" textAnchor="middle" fontSize="8" fill="#0f172a">{isEn ? 'City' : 'ஊர்'}</text>
            <line x1="442" y1="64" x2="436" y2="102" stroke="#64748b" />
            <line x1="452" y1="64" x2="472" y2="130" stroke="#64748b" />
            <line x1="550" y1="64" x2="532" y2="130" stroke="#64748b" />
            <line x1="560" y1="64" x2="566" y2="102" stroke="#64748b" />
          </svg>
        </div>
      );

    case 'ca12_l3_er_symbols':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'ER Diagram Attributes & Symbols' : 'ER வரைபடக் கூறுகள் மற்றும் பண்புக்கூறுகளின் வகைகள்'}
          </div>
          <svg viewBox="0 0 540 190" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Simple attributes from composite */}
            <ellipse cx="290" cy="24" rx="44" ry="16" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="290" y="28" textAnchor="middle" fontSize="9.5" fill="#0f172a">First name</text>
            <ellipse cx="410" cy="24" rx="44" ry="16" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.4" />
            <text x="410" y="28" textAnchor="middle" fontSize="9.5" fill="#0f172a">Last name</text>

            {/* Composite attribute Name */}
            <ellipse cx="350" cy="70" rx="38" ry="16" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="350" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Name</text>
            <line x1="332" y1="56" x2="302" y2="39" stroke="#475569" strokeWidth="1.2" />
            <line x1="368" y1="56" x2="398" y2="39" stroke="#475569" strokeWidth="1.2" />

            {/* Key attribute RollNo */}
            <ellipse cx="148" cy="70" rx="40" ry="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="148" y="74" textAnchor="middle" fontSize="10" fontWeight="700" textDecoration="underline" fill="#0f172a">RollNo</text>

            {/* Entity Student */}
            <rect x="206" y="96" width="100" height="30" rx="3" fill="#e0e7ff" stroke="#4338ca" strokeWidth="1.8" />
            <text x="256" y="115" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e1b4b">Student</text>
            <line x1="184" y1="78" x2="222" y2="96" stroke="#475569" strokeWidth="1.3" />
            <line x1="316" y1="78" x2="288" y2="96" stroke="#475569" strokeWidth="1.3" />

            {/* Multivalued attribute Degree */}
            <ellipse cx="148" cy="156" rx="44" ry="18" fill="#ecfdf5" stroke="#059669" strokeWidth="1.4" />
            <ellipse cx="148" cy="156" rx="38" ry="13" fill="none" stroke="#059669" strokeWidth="1.2" />
            <text x="148" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Degree</text>

            {/* Single-valued attribute Age */}
            <ellipse cx="354" cy="156" rx="36" ry="16" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="1.4" />
            <text x="354" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Age</text>

            <line x1="226" y1="126" x2="182" y2="144" stroke="#475569" strokeWidth="1.3" />
            <line x1="286" y1="126" x2="326" y2="144" stroke="#475569" strokeWidth="1.3" />

            {/* Annotations */}
            <text x="58" y="68" textAnchor="middle" fontSize="9" fontWeight="600" fill="currentColor">
              {isEn ? 'Key Attribute' : 'திறவுகோல் பண்புக்கூறு'}
            </text>
            <text x="458" y="72" textAnchor="middle" fontSize="9" fontWeight="600" fill="currentColor">
              {isEn ? 'Composite Attribute' : 'கலப்பு பண்புக்கூறு'}
            </text>
            <text x="58" y="158" textAnchor="middle" fontSize="9" fontWeight="600" fill="currentColor">
              {isEn ? 'Multi-valued' : 'பல மதிப்பு'}
            </text>
            <text x="458" y="158" textAnchor="middle" fontSize="9" fontWeight="600" fill="currentColor">
              {isEn ? 'Single-valued' : 'ஒற்றை மதிப்பு'}
            </text>
          </svg>
        </div>
      );

    case 'ca12_l12_ip_structure':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'IPv4 (32-bit) & IPv6 (128-bit) Address Structure' : 'IPv4 (32-பிட்) மற்றும் IPv6 (128-பிட்) முகவரிகளின் அமைப்பு'}
          </div>
          <svg viewBox="0 0 560 220" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            <text x="280" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">
              {isEn ? 'IPv4 Example (32 Bits = 4 Bytes)' : 'IPv4 முகவரி உதாரணம் (32 பிட் = 4 பைட்)'}
            </text>
            {[
              { x: 40, bin: '10000000', lbl: '1st Byte', dec: '= 128' },
              { x: 162, bin: '10001111', lbl: '2nd Byte', dec: '= 143' },
              { x: 284, bin: '10001001', lbl: '3rd Byte', dec: '= 137' },
              { x: 406, bin: '10010000', lbl: '4th Byte', dec: '= 144' },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="26" width="114" height="24" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.3" />
                <text x={b.x + 57} y="42" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">{b.bin}</text>
                <text x={b.x + 57} y="64" textAnchor="middle" fontSize="9.5" fill="currentColor">{b.lbl}</text>
                <text x={b.x + 57} y="77" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563eb">{b.dec}</text>
              </g>
            ))}
            <text x="280" y="96" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#0f172a">
              128 . 143 . 137 . 144
            </text>

            <line x1="20" y1="112" x2="540" y2="112" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 3" />

            <text x="280" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6b21a8">
              {isEn ? 'IPv6 Example (128 Bits = 8 × 16-bit Hex Blocks)' : 'IPv6 முகவரி உதாரணம் (128 பிட் = 8 பதினறுமத் தொகுதிகள்)'}
            </text>
            <rect x="30" y="142" width="246" height="22" rx="3" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.2" />
            <text x="153" y="157" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4c1d95">Network prefix (64 bits)</text>
            <rect x="284" y="142" width="246" height="22" rx="3" fill="#dcfce7" stroke="#059669" strokeWidth="1.2" />
            <text x="407" y="157" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">Host number (64 bits)</text>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
              const x = 30 + idx * 63 + (idx >= 4 ? 8 : 0);
              return (
                <g key={idx}>
                  <rect x={x} y="170" width="54" height="22" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
                  <text x={x + 27} y="185" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">XXXX</text>
                </g>
              );
            })}
            <text x="280" y="210" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="currentColor">
              2001 : 0000 : 3231 : DFE1 : 0063 : 0000 : 0000 : FEFB
            </text>
          </svg>
        </div>
      );

    case 'ca12_l12_dns_workflow':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'How Basic DNS Resolution Works' : 'அடிப்படை DNS வேலை செய்யும் விதம்'}
          </div>
          <svg viewBox="0 0 540 215" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            <rect x="215" y="12" width="110" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="270" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Browser</text>

            <rect x="36" y="28" width="144" height="34" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="108" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">Where is</text>
            <text x="108" y="54" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#0f172a">www.tnscert.org?</text>

            <rect x="360" y="28" width="144" height="34" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="432" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">Type URL:</text>
            <text x="432" y="54" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#0f172a">www.tnscert.org</text>

            <line x1="270" y1="36" x2="270" y2="54" stroke="#475569" strokeWidth="1.5" />
            <rect x="215" y="54" width="110" height="24" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
            <text x="270" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Resolver</text>

            <line x1="270" y1="78" x2="270" y2="96" stroke="#475569" strokeWidth="1.5" />
            <rect x="200" y="96" width="140" height="28" rx="5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
            <text x="270" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4c1d95">Local DNS Server</text>

            {/* Bottom Servers */}
            <line x1="230" y1="124" x2="96" y2="164" stroke="#475569" strokeWidth="1.4" />
            <line x1="270" y1="124" x2="270" y2="164" stroke="#475569" strokeWidth="1.4" />
            <line x1="310" y1="124" x2="438" y2="164" stroke="#059669" strokeWidth="1.6" />

            <rect x="34" y="164" width="124" height="32" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.3" />
            <text x="96" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Root Server (.)</text>

            <rect x="208" y="164" width="124" height="32" rx="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.3" />
            <text x="270" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">TLD Server (.org)</text>

            <rect x="372" y="164" width="136" height="32" rx="5" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="440" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#064e3b">tnscert.org Server</text>
            <text x="440" y="191" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#065f46">IP: 198.71.57.84</text>

            {/* Hop arrows */}
            <line x1="158" y1="180" x2="206" y2="180" stroke="#0284c7" strokeWidth="1.3" strokeDasharray="3 2" />
            <line x1="332" y1="180" x2="370" y2="180" stroke="#0284c7" strokeWidth="1.3" strokeDasharray="3 2" />
          </svg>
        </div>
      );

    case 'ca12_l16_credit_card':
      return (
        <div className="my-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            {isEn ? 'Parts of a Credit Card (1–11)' : 'கடன் அட்டையின் பகுதிகள் (1–11)'}
          </div>
          <svg viewBox="0 0 560 195" className="w-full max-w-xl mx-auto h-auto text-slate-800 dark:text-slate-100">
            {/* Front Card */}
            <rect x="28" y="18" width="234" height="145" rx="12" fill="#1e3a8a" stroke="#1e40af" strokeWidth="1.6" />
            <text x="44" y="42" fontSize="11" fontWeight="700" fill="#ffffff">1. Bank Name</text>
            <text x="196" y="42" fontSize="10" fontWeight="700" fill="#93c5fd">Credit Card</text>
            {/* EMV Chip */}
            <rect x="46" y="58" width="32" height="24" rx="4" fill="#fbbf24" stroke="#f59e0b" />
            <text x="42" y="95" fontSize="8" fill="#fde68a">4. EMV</text>
            {/* RFID & Hologram */}
            <text x="218" y="64" fontSize="9" fontWeight="700" fill="#e0f2fe">5. RFID )))</text>
            <circle cx="230" cy="84" r="9" fill="#94a3b8" opacity="0.7" />
            <text x="212" y="102" fontSize="7.5" fill="#cbd5e1">9. Holo</text>
            {/* Card Number */}
            <text x="46" y="114" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#ffffff">1234 5678 9102 3456</text>
            <text x="46" y="125" fontSize="7.5" fill="#bfdbfe">2. Card Number</text>
            {/* Expiry */}
            <text x="120" y="138" fontSize="8.5" fill="#e0f2fe">6. VALID 05/26</text>
            {/* Name & Logo */}
            <text x="46" y="152" fontSize="9" fontWeight="700" fill="#ffffff">3. NAME SURNAME</text>
            <rect x="200" y="138" width="48" height="16" rx="3" fill="#ffffff" />
            <text x="224" y="149" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e3a8a">7. LOGO</text>
            <text x="145" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
              {isEn ? 'Front Side (1–7, 9)' : 'முன்பக்கம்'}
            </text>

            {/* Back Card */}
            <rect x="298" y="18" width="234" height="145" rx="12" fill="#334155" stroke="#1e293b" strokeWidth="1.6" />
            {/* Magnetic Strip */}
            <rect x="298" y="36" width="234" height="26" fill="#0f172a" />
            <text x="312" y="53" fontSize="8.5" fill="#cbd5e1">
              {isEn ? '8. Magnetic Stripe' : '8. காந்தப் பட்டை'}
            </text>
            {/* Signature Panel & CVV */}
            <rect x="314" y="76" width="150" height="22" rx="2" fill="#f8fafc" />
            <text x="372" y="90" textAnchor="middle" fontSize="8.5" fontStyle="italic" fill="#334155">10. Signature</text>
            <rect x="468" y="76" width="44" height="22" rx="2" fill="#fef3c7" />
            <text x="490" y="90" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#92400e">456</text>
            <text x="490" y="112" textAnchor="middle" fontSize="8" fill="#fde68a">11. CVV/CVC</text>
            <text x="415" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">
              {isEn ? 'Back Side (8, 10, 11)' : 'பின்பக்கம்'}
            </text>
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
