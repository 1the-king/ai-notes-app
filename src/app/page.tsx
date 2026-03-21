'use client'

import { useState } from 'react';
import { useCompletion } from '@ai-sdk/react';
import { Sparkles, Loader2, StickyNote } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [note, setNote] = useState('');
  
  const { complete, completion, isLoading, error } = useCompletion({
    api: '/api/completion',
  });

  const handleSummarize = async () => {
    if (!note) return;
    try {
      const prompt = `Summarize the following note into 3 clear bullet points:\n\n${note}`;
      await complete(prompt);
    } catch (e) {
      console.error('Summarization failed:', e);
    }
  };

  return (
    <main className="min-h-screen p-8 bg-gray-900 text-white font-sans">
      <nav className="max-w-4xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <StickyNote size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">AI Notes</span>
        </div>
        <Link 
          href="/login" 
          className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          Sign in
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-4xl font-bold text-blue-400">AI Note Taker 📝</h1>
          <p className="text-gray-400">Instant summaries for your long thoughts.</p>
        </div>
        
        <textarea
          className="w-full h-48 p-4 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg transition-all"
          placeholder="Type or paste your long note here..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button
          onClick={handleSummarize}
          disabled={isLoading || !note}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 rounded-lg font-bold text-xl transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Summarizing...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Summarize with Gemini 🤖
            </>
          )}
        </button>

        {error && (
          <div className="p-4 bg-red-900/50 border border-red-500 text-red-200 rounded-lg">
            Summarization failed: {error.message || 'Unknown error'}
          </div>
        )}

        {completion && (
          <div className="p-6 bg-gray-800 border-l-4 border-blue-500 rounded-r-lg shadow-xl animate-in fade-in slide-in-from-top-4 duration-500">
            <h2 className="text-xl font-semibold mb-2 text-blue-300 flex items-center gap-2">
              <Sparkles size={18} />
              Summary:
            </h2>
            <div className="prose prose-invert max-w-none text-gray-200">
              {completion}
            </div>
          </div>
        )}

        <div className="pt-12 text-center">
          <p className="text-gray-500 text-sm">
            Want to save your notes? <Link href="/login" className="text-blue-400 hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
