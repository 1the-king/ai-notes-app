'use client'

import { useState } from 'react'
import Link from 'next/link'
import { StickyNote, Clock, Globe, Lock, Search, Trash2 } from 'lucide-react'
import { deleteNote } from './notes/actions'

export default function NoteList({ initialNotes }: { initialNotes: any[] }) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNotes = initialNotes.filter((note) => {
    const title = (note.title || '').toLowerCase()
    const content = (note.content || '').toLowerCase()
    const query = searchQuery.toLowerCase()
    return title.includes(query) || content.includes(query)
  })

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id)
    }
  }

  return (
    <div>
      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder="Search your notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-10 pr-3 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
        />
      </div>

      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <Link
              key={note.id}
              href={`/dashboard/notes/${note.id}`}
              className="group relative block p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-zinc-400 dark:hover:border-zinc-600 transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700 transition-colors">
                  <StickyNote size={20} />
                </div>
                <div className="flex items-center gap-2">
                  {note.is_public ? (
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded">
                      <Globe size={10} /> Public
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                      <Lock size={10} /> Private
                    </div>
                  )}
                  <button
                    onClick={(e) => handleDelete(e, note.id)}
                    className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-md transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors truncate">
                {note.title || 'Untitled Note'}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-6 min-h-[60px]">
                {note.content || 'No content yet...'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-auto">
                <Clock size={12} />
                <span>{new Date(note.updated_at).toLocaleDateString()}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
          <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
            <Search size={32} className="text-zinc-400" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No matching notes</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-center max-w-xs">
            Try adjusting your search query to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  )
}
