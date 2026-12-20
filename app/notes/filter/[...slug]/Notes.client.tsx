'use client';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createNote, deleteNote, fetchNotes } from '@/lib/api';
import { useState } from 'react';
import { NewNote } from '@/types/note';
import axios from 'axios';
import { useDebouncedCallback } from 'use-debounce';
import toast from 'react-hot-toast';
import css from './page.module.css';
import SearchBox from '@/components/SearchBox/SearchBox';
import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import Pagination from '@/components/Pagination/Pagination';

interface NotesClientProps {
  tag?: string;
}

const NotesClient = ({ tag }: NotesClientProps) => {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [openModal, setOpenModal] = useState(false);

  const { data, isFetching } = useQuery({
    queryKey: ['notes', search, currentPage, tag],
    queryFn: () => {
      return fetchNotes(search, currentPage, tag);
    },
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  const handleChange = useDebouncedCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  }, 1000);

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setOpenModal(false);
      toast.success('Note was successfully created!');
    },
    onError: error => {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error.message;
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      toast.success('Note was successfully deleted!');
    },
    onError: error => {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : error.message;
      toast.error(message);
    },
  });

  const handleSubmit = (newNote: NewNote) => {
    createMutation.mutate(newNote);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox defaultValue={search} onChange={event => handleChange(event)} />
        {data && data.totalPages > 1 && (
          <Pagination
            totalPages={data.totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button className={css.button} onClick={() => setOpenModal(true)} disabled={isFetching}>
          Create note +
        </button>
      </header>
      {!isFetching && data?.notes.length === 0 && <p>No notes found</p>}
      {data && data?.notes.length > 0 && <NoteList notes={data.notes} onDelete={handleDelete} />}
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <NoteForm
            onClose={() => setOpenModal(false)}
            onSubmit={handleSubmit}
            isSubmitting={createMutation.isPending}
          />
        </Modal>
      )}
    </div>
  );
};

export default NotesClient;
