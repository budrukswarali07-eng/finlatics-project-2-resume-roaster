import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { ArrowLeft, Loader2, FileText } from 'lucide-react';
import ScoreCircle from '../../components/ScoreCircle';
import FeedbackCard from '../../components/FeedbackCard';

const FeedbackPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [roast, setRoast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    fetch(`/api/roast?id=${id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Roast not found.');
        setRoast(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500 mb-3" />
        <p>Loading your roast...</p>
      </div>
    );
  }

  if (error || !roast) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-red-400 mb-4">{error || 'Roast not found.'}</p>
        <Link href="/upload" className="text-orange-400 underline">
          Try uploading another resume
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/upload"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roast Another Resume</span>
        </Link>

        <div className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
          <FileText className="w-3.5 h-3.5 text-orange-400" />
          <span>{roast.fileName}</span>
          <span>•</span>
          <span className="text-zinc-300">{roast.targetRole}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        <div className="md:col-span-1 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col items-center">
          <ScoreCircle score={roast.score} />
        </div>

        <div className="md:col-span-3">
          <FeedbackCard feedback={roast} />
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;