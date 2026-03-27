import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import NoteList from './NoteList'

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
          <NoteList initialNotes={notes} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm">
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
