'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';
import css from './NotePreview.module.css';
import dynamic from 'next/dynamic';

const Modal = dynamic(() => import('@/components/Modal/Modal'), { ssr: false });

const NotePreviewClient = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  const close = () => router.back();

  return (
    <Modal onClose={close}>
      {isLoading ? (
        <p role="status">Loading note...</p>
      ) : isError ? (
        <p role="alert">Could not load note: {error.message}</p>
      ) : note ? (
        <article className={css.container}>
          <div className={css.item}>
            <div className={css.header}>
              <h2>{note.title}</h2>
            </div>
            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>
            <time className={css.date} dateTime={note.createdAt}>
              {new Date(note.createdAt).toLocaleString()}
            </time>
            <button className={css.backBtn} onClick={close}>
              Close
            </button>
          </div>
        </article>
      ) : (
        <p role="alert">Note not found.</p>
      )}
    </Modal>
  );
};

export default NotePreviewClient;
