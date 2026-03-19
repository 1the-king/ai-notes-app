import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, StickyNote, Clock, Globe, Lock } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: notes } = await supabase
    .from('notes')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">AI Notes</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{user.email}</span>
            <form action="/auth/signout" method="post">
              <button className="text-sm font-medium hover:text-zinc-600 dark:hover:text-zinc-300">Sign out</button>
            </form>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Your Notes</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">Manage and create your AI-powered notes.</p>
          </div>
          <Link
            href="/dashboard/new"
            className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus size={18} />
            New Note
          </Link>
        </div>

        {notes && notes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <Link
                key={note.id}
                href={`/dashboard/notes/${note.id}`}
                className="group block p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-zinc-400 dark:hover:border-zinc-600 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700 transition-colors">
                    <StickyNote size={20} />
                  </div>
                  {note.is_public ? (
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded">
                      <Globe size={10} /> Public
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                      <Lock size={10} /> Private
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                  {note.title || 'Untitled Note'}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-6">
                  {note.content || 'No content yet...'}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <Clock size={12} />
                  <span>{new Date(note.updated_at).toLocaleDateString()}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
            <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
              <Plus size={32} className="text-zinc-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No notes yet</h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-center max-w-xs">
              Create your first note to start using AI-powered insights.
            </p>
            <Link
              href="/dashboard/new"
              className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 rounded-full font-bold hover:opacity-90 transition-opacity"
            >
              Create your first note
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
