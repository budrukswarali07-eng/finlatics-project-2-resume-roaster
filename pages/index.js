import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Flame, ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const [recentRoasts, setRecentRoasts] = useState([]);

  useEffect(() => {
    fetch('/api/roast')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setRecentRoasts(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-6">
          <Flame className="w-3.5 h-3.5" />
          <span>Powered by Groq Llama 3.3 70B</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Get your resume <span className="text-orange-500">brutally roasted</span> before recruiters do.
        </h1>

        <p className="mt-5 text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
          Upload your PDF resume and get an instant, unfiltered critique, ATS score, and actionable bullet-point fixes in seconds.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold transition shadow-lg shadow-orange-600/20"
          >
            <span>Roast My Resume</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <Zap className="w-6 h-6 text-orange-400 mb-3" />
          <h3 className="font-semibold text-white">Sub-Second AI Analysis</h3>
          <p className="text-sm text-zinc-400 mt-1">
            Extracts your PDF text and evaluates impact metrics, buzzwords, and formatting via Groq.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <Sparkles className="w-6 h-6 text-amber-400 mb-3" />
          <h3 className="font-semibold text-white">Brutal or Constructive Mode</h3>
          <p className="text-sm text-zinc-400 mt-1">
            Choose between savage recruiter humor or direct, actionable hiring-manager feedback.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <ShieldCheck className="w-6 h-6 text-green-400 mb-3" />
          <h3 className="font-semibold text-white">Saved Roast History</h3>
          <p className="text-sm text-zinc-400 mt-1">
            Every critique is stored in Supabase via Prisma with a shareable feedback link.
          </p>
        </div>
      </div>

      {recentRoasts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold text-white mb-4">Recent Roasts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recentRoasts.map((item) => (
              <Link
                key={item.id}
                href={`/feedback/${item.id}`}
                className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 transition flex items-center justify-between gap-4"
              >
                <div className="overflow-hidden">
                  <p className="text-xs text-orange-400 font-medium">{item.targetRole}</p>
                  <p className="text-sm font-semibold text-white truncate mt-0.5">{item.headline}</p>
                  <p className="text-xs text-zinc-500 mt-1">{item.fileName}</p>
                </div>
                <div className="shrink-0 w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-sm text-orange-400 border border-zinc-700">
                  {item.score}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}