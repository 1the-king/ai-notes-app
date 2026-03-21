'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { updateNote, deleteNote } from '../actions'
import { ArrowLeft, Save, Trash2, Globe, Lock, Sparkles, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useCompletion } from '@ai-sdk/react'

export default function NoteEditor({ note }: { note: any }) {
  const router = useRouter()
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [isPublic, setIsPublic] = useState(note.is_public)
  const [isSaving, setIsSaving] = useState(false)

  const { complete, completion, isLoading: isAiLoading, error: aiError } = useCompletion({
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
    const prompt = `Improve this note. Keep the same structure but make it clearer and more professional:\n\nTitle: ${title}\nContent: ${content}`
    try {
      await complete(prompt)
    } catch (e) {
      console.error('AI Improvement failed:', e)
    }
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
          <div className="flex items-center gap-3">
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
          
          <div className="fixed bottom-8 right-8">
            <button
              onClick={handleAiImprove}
              disabled={isAiLoading || !content}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-200 disabled:text-zinc-400 text-white px-6 py-3 rounded-full font-bold shadow-xl shadow-indigo-500/20 transition-all active:scale-95"
            >
              {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
              AI Improve Note
            </button>
          </div>
        </div>

        {aiError && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm font-medium">
            Failed to improve note: {aiError.message}
          </div>
        )}

        {completion && (
          <div className="mt-8 p-6 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm mb-3">
              <Sparkles size={16} /> AI Suggestion
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">{completion}</p>
            <button
              onClick={() => {
                setContent(completion)
                setTitle(title) // Trigger save
              }}
              className="mt-4 text-xs font-bold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Apply Improvement
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
