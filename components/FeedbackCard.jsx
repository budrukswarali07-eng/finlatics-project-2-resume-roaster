import React from 'react';
import { CheckCircle2, AlertTriangle, Wrench } from 'lucide-react';

const FeedbackCard = ({ feedback }) => {
  if (!feedback) return null;

  const { headline, roastSummary, strengths = [], weaknesses = [], fixes = [] } = feedback;

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/15 via-zinc-900 to-zinc-900 border border-orange-500/30">
        <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
          AI Verdict
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">“{headline}”</h2>
        <p className="text-zinc-300 mt-3 leading-relaxed text-sm sm:text-base">{roastSummary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
          <div className="flex items-center gap-2 text-green-400 font-semibold mb-3">
            <CheckCircle2 className="w-5 h-5" />
            <h3>What Works</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
          <div className="flex items-center gap-2 text-red-400 font-semibold mb-3">
            <AlertTriangle className="w-5 h-5" />
            <h3>Red Flags</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
          <div className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
            <Wrench className="w-5 h-5" />
            <h3>How to Fix It</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-zinc-300">
            {fixes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;