import type { NewNote, Note, NoteTag } from '../types/note.ts';
import api from '../api/axios/axios';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(search: string, page: number | string, tag?: string | undefined) {
  const response = await api.get<FetchNotesResponse>('/notes', {
    params: {
      search: search || '',
      page: page || 1,
      perPage: 12,
      tag: tag,
    },
  });

  return response.data;
}

export async function createNote({ title, content, tag }: NewNote) {
  const response = await api.post<Note>('/notes', {
    title,
    content,
    tag,
  });

  return response.data;
}

export async function deleteNote(id: string) {
  const response = await api.delete<Note>(`/notes/${id}`);
  return response.data;
}

export async function fetchNoteById(id: string) {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
}
