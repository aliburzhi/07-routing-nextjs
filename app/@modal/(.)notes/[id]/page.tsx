import { fetchNoteById } from '@/lib/api';

import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import NotePreviewClient from '@/app/@modal/(.)notes/[id]/NotePreview.client';

interface Props {
  params: Promise<{ id: string }>;
}

const NotePreviewPage = async ({ params }: Props) => {
  const { id } = await params;

  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewClient />
    </HydrationBoundary>
  );
};

export default NotePreviewPage;
