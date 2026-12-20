import { fetchNoteById } from '@/lib/api';
import NotePreview from '@/components/NotePreview/NotePreview';

interface Props {
  params: Promise<{ id: string }>;
}

const Preview = async ({ params }: Props) => {
  const { id } = await params;

  const note = await fetchNoteById(id);

  return <NotePreview note={note} />;
};

export default Preview;
