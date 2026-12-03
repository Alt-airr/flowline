'use client';

import { EmptyState } from '@/components';

import { useTranslation } from '@/hooks';

import { StyledScreen, StyledTitle } from './BoardContainerStyle';

export interface IBoardContainerProps {
  projectId: string;
}

const BoardContainer = ({ projectId }: IBoardContainerProps) => {
  const { t } = useTranslation('board');

  return (
    <StyledScreen data-project-id={projectId}>
      <StyledTitle>{t('title')}</StyledTitle>
      <EmptyState title={t('emptyTitle')} body={t('emptyBody')} />
    </StyledScreen>
  );
};

export default BoardContainer;
