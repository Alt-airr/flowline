import { BoardContainer } from '@/modules/Board';

interface IBoardPageProps {
  params: Promise<{ projectId: string }>;
}

const BoardPage = async ({ params }: IBoardPageProps) => {
  const { projectId } = await params;

  return <BoardContainer projectId={projectId} />;
};

export default BoardPage;
