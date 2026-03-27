'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { updateNote, deleteNote } from '../actions'
import { ArrowLeft, Trash2, Globe, Lock, Sparkles, Loader2, Copy, Check, ListText } from 'lucide-react'
import Link from 'next/link'
import { useCompletion } from '@ai-sdk/react'

export default function NoteEditor({ note }: { note: any }) {
  const router = useRouter()
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [isPublic, setIsPublic] = useState(note.is_public)
  const [isSaving, setIsSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const [aiAction, setAiAction] = useState<'improve' | 'summarize' | null>(null)

  const { complete, completion, isLoading: isAiLoading, error: aiError, setCompletion } = useCompletion({
    api: '/api/completion',
  })

  // Auto-save logic
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (title !== note.title || content !== note.content || isPublic !== note.is_public) {
        setIsSaving(true)
        await updateNote(note.id, { title, content, is_public: isPublic })
        setIsSaving(false)
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [title, content, isPublic, note.id, note.title, note.content, note.is_public])

  const handleAiImprove = async () => {
    setAiAction('improve')
    setCompletion('')
    const prompt = `Improve this note. Keep the same structure but make it clearer and more professional. Title: ${title}. Content: ${content}`
    try {
      await complete(prompt)
    } catch (e) {
      console.error('AI Improvement failed:', e)
    }
  }

  const handleAiSummarize = async () => {
    setAiAction('summarize')
    setCompletion('')
    const prompt = `Provide a concise summary of this note in 3-5 bullet points. Title: ${title}. Content: ${content}`
    try {
      await complete(prompt)
    } catch (e) {
      console.error('AI Summarization failed:', e)
    }
  }

  const copyPublicLink = () => {
    const url = `${window.location.origin}/notes/${note.id}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this note?')) {
      await deleteNote(note.id)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans">
      <header className="border-b border-zinc-200 dark:border-zinc-800 px-6 py-4 sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur-md z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Editing Note</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium truncate max-w-[150px]">{title || 'Untitled'}</span>
                {isSaving && <Loader2 size={12} className="animate-spin text-zinc-400" />}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isPublic && (
              <button
                onClick={copyPublicLink}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all bg-indigo-50 text-indigo-600 border border-indigo-200 hover:bg-indigo-100"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied Link' : 'Copy Link'}
              </button>
            )}
            <button
              onClick={() => setIsPublic(!isPublic)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                isPublic 
                  ? 'bg-green-50 text-green-600 border border-green-200' 
                  : 'bg-zinc-50 text-zinc-500 border border-zinc-200'
              }`}
            >
              {isPublic ? <Globe size={14} /> : <Lock size={14} />}
              {isPublic ? 'Publicly Shared' : 'Private'}
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition-all"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note Title"
          className="w-full text-4xl font-bold bg-transparent border-none outline-none placeholder:text-zinc-200 dark:placeholder:text-zinc-800 mb-8"
        />

        <div className="relative group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing..."
            className="w-full min-h-[500px] text-lg bg-transparent border-none outline-none resize-none placeholder:text-zinc-200 dark:placeholder:text-zinc-800 leading-relaxed"
          />
          
          <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3">
            <button
              onClick={handleAiSummarize}
              disabled={isAiLoading || !content}
              className="flex items-center gap-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black px-6 py-3 rounded-full font-bold shadow-xl transition-all active:scale-95 disabled:opacity-50"
            >
              {isAiLoading && aiAction === 'summarize' ? <Loader2 size={18} className="animate-spin" /> : <ListText size={18} />}
              AI Summarize
            </button>
            <button
              onClick={handleAiImprove}
              disabled={isAiLoading || !content}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-200 disabled:text-zinc-400 text-white px-6 py-3 rounded-full font-bold shadow-xl shadow-indigo-500/20 transition-all active:scale-95"
            >
              {isAiLoading && aiAction === 'improve' ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
              AI Improve Note
            </button>
          </div>
        </div>

        {aiError && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm font-medium">
            Failed to process note: {aiError.message}
          </div>
        )}

        {completion && (
          <div className={`mt-8 p-6 rounded-2xl border ${
            aiAction === 'summarize' 
              ? 'bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800' 
              : 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/30'
          }`}>
            <div className={`flex items-center gap-2 font-bold text-sm mb-3 ${
              aiAction === 'summarize' ? 'text-zinc-600 dark:text-zinc-400' : 'text-indigo-600 dark:text-indigo-400'
            }`}>
              {aiAction === 'summarize' ? <ListText size={16} /> : <Sparkles size={16} />}
              AI {aiAction === 'summarize' ? 'Summary' : 'Suggestion'}
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">{completion}</p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  if (aiAction === 'summarize') {
                    setContent(content + '\n\n---\nSummary:\n' + completion)
                  } else {
                    setContent(completion)
                  }
                  setCompletion('')
                }}
                className={`text-xs font-bold text-white px-4 py-2 rounded-lg transition-colors ${
                  aiAction === 'summarize' ? 'bg-zinc-900 dark:bg-zinc-100 dark:text-black' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {aiAction === 'summarize' ? 'Append Summary' : 'Apply Improvement'}
              </button>
              <button
                onClick={() => setCompletion('')}
                className="text-xs font-bold bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 px-4 py-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-700"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
