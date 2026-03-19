import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Globe, Sparkles } from 'lucide-react'

export default async function PublicNotePage({ params }: { params: { id: string } }) {
  const { id } = await params
  const supabase = await createClient()

  // Fetch the note and ensure it's public
  const { data: note } = await supabase
    .from('notes')
    .select('*')
    .eq('id', id)
    .single()

  if (!note || !note.is_public) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
            <Globe size={12} /> Shared Publicly
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Clock size={14} />
            <span>Updated on {new Date(note.updated_at).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-black dark:text-white mb-6">
            {note.title || 'Untitled Note'}
          </h1>
          <div className="h-1 w-20 bg-indigo-600 rounded-full"></div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 md:p-12 shadow-sm">
          <p className="text-xl leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap">
            {note.content || 'This note has no content.'}
          </p>
        </div>

        <footer className="mt-16 text-center border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-24">
          <div className="flex flex-col items-center gap-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-600 dark:text-indigo-400">
              <Sparkles size={24} />
            </div>
            <h3 className="text-lg font-bold">Created with AI Notes</h3>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xs mx-auto text-sm leading-relaxed mb-6">
              Organize your thoughts and boost your productivity with AI-powered insights.
            </p>
            <Link
              href="/login"
              className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
            >
              Start Your Own Notes
            </Link>
          </div>
        </footer>
      </main>
    </div>
  )
}
