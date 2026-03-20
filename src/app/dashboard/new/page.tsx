import { createNote } from '../notes/actions'

export default async function NewNotePage() {
  await createNote()
  return null
}
