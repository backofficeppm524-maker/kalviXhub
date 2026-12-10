import React, { useEffect, useId, useState } from 'react';

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  accentColor?: string;
  label?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percentage,
  size = 52,
  strokeWidth = 5,
  accentColor = '#7c3aed',
  label,
}) => {
  const gradId = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setAnimatedPct(clamped);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [clamped]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedPct / 100) * circumference;
  const isComplete = clamped === 100;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `${clamped}% completed`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 transform"
      >
        <defs>
          <linearGradient id={`ring-grad-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isComplete ? '#059669' : accentColor} />
            <stop offset="100%" stopColor={isComplete ? '#10b981' : '#06b6d4'} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#ring-grad-${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono tabular-nums text-[11px] font-extrabold text-slate-900 dark:text-white">
        {clamped}%
      </span>
    </div>
  );
};
