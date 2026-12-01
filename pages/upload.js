import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Flame, Loader2 } from 'lucide-react';
import UploadDropzone from '../components/UploadDropzone';

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('Full Stack Developer');
  const [roastLevel, setRoastLevel] = useState('brutal');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please upload a PDF resume first.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      setStatusText('Extracting text from your PDF...');
      const formData = new FormData();
      formData.append('resume', file);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(uploadData.error || 'Failed to parse PDF.');
      }

      setStatusText('AI is reading your resume and sharpening its claws...');
      const roastRes = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: uploadData.fileName,
          resumeText: uploadData.resumeText,
          targetRole,
          roastLevel,
        }),
      });

      const roastData = await roastRes.json();
      if (!roastRes.ok) {
        throw new Error(roastData.error || 'Failed to generate roast.');
      }

      router.push(`/feedback/${roastData.id}`);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Upload Your Resume</h1>
        <p className="text-zinc-400 text-sm mt-1">
          Drop your PDF below, pick your target role, and choose how hard you want to get roasted.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <UploadDropzone file={file} onFileSelect={setFile} />

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Target Job Role
          </label>
          <input
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g., Software Engineer, Product Manager, Data Analyst"
            className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Roast Intensity
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRoastLevel('brutal')}
              className={`p-3.5 rounded-xl border text-left transition ${
                roastLevel === 'brutal'
                  ? 'border-orange-500 bg-orange-500/10 text-white'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="font-semibold text-sm">Brutal Roast</div>
              <div className="text-xs text-zinc-400 mt-0.5">Sarcastic, unfiltered recruiter</div>
            </button>

            <button
              type="button"
              onClick={() => setRoastLevel('constructive')}
              className={`p-3.5 rounded-xl border text-left transition ${
                roastLevel === 'constructive'
                  ? 'border-orange-500 bg-orange-500/10 text-white'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="font-semibold text-sm">Constructive</div>
              <div className="text-xs text-zinc-400 mt-0.5">Direct, supportive hiring manager</div>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !file}
          className="w-full py-3.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold flex items-center justify-center gap-2 transition"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{statusText}</span>
            </>
          ) : (
            <>
              <Flame className="w-5 h-5" />
              <span>Roast My Resume</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}