import React from 'react';

const ScoreCircle = ({ score = 75 }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, Number(score) || 0));
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  const getColor = (val) => {
    if (val >= 80) return { stroke: '#22c55e', text: 'text-green-400', label: 'Hire-Ready' };
    if (val >= 55) return { stroke: '#f97316', text: 'text-orange-400', label: 'Needs Polish' };
    return { stroke: '#ef4444', text: 'text-red-400', label: 'Cooked' };
  };

  const { stroke, text, label } = getColor(clampedScore);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="#27272a"
            strokeWidth="10"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke={stroke}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={`text-3xl font-extrabold ${text}`}>{clampedScore}</span>
          <span className="text-xs text-zinc-500 uppercase tracking-wider">/ 100</span>
        </div>
      </div>
      <span className={`mt-2 text-xs font-semibold uppercase tracking-wider ${text}`}>
        {label}
      </span>
    </div>
  );
};

export default ScoreCircle;