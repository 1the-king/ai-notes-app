import { createClient } from '@/utils/supabase/server'
import { notFound, redirect } from 'next/navigation'
import NoteEditor from './Editor'

export default async function NotePage({ params }: { params: { id: string } }) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: note } = await supabase
    .from('notes')
    .select('*')
    .eq('id', id)
    .single()

  if (!note) {
    notFound()
  }

  // Double check ownership in case RLS wasn't perfectly configured
  if (note.user_id !== user.id) {
    redirect('/dashboard')
  }

  return <NoteEditor note={note} />
}
