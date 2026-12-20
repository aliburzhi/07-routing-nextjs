'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import type { Note } from '@/types/note';
import css from '@/app/@modal/(.)notes/[id]/NotePreview.module.css';

const Modal = dynamic(() => import('@/components/Modal/Modal'), { ssr: false });

type Props = {
  note: Note;
};

const NotePreview = ({ note }: Props) => {
  const router = useRouter();

  const close = () => router.back();

  return (
    <Modal onClose={close}>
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
    </Modal>
  );
};

export default NotePreview;
