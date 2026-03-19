'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createNote() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('User not authenticated')
  }

  const { data, error } = await supabase
    .from('notes')
    .insert([{ user_id: user.id, title: 'Untitled Note', content: '' }])
    .select()
    .single()

  if (error) {
    console.error('Error creating note:', error)
    throw new Error('Failed to create note')
  }

  revalidatePath('/dashboard')
  redirect(`/dashboard/notes/${data.id}`)
}

export async function updateNote(id: string, formData: { title: string; content: string; is_public: boolean }) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('notes')
    .update({
      title: formData.title,
      content: formData.content,
      is_public: formData.is_public,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (error) {
    console.error('Error updating note:', error)
    throw new Error('Failed to update note')
  }

  revalidatePath('/dashboard')
  revalidatePath(`/dashboard/notes/${id}`)
}

export async function deleteNote(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting note:', error)
    throw new Error('Failed to delete note')
  }

  revalidatePath('/dashboard')
  redirect('/dashboard')
}
