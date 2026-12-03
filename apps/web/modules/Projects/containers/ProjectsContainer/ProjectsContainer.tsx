'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

import { useAppState } from '@/store/hooks';

import { ProjectsList } from '@/modules/Projects/components';
import { selectViewMode, useProjectsQuery } from '@/modules/Projects/feature';

import { Button, EmptyState, ErrorState, Spinner } from '@/components';

import { getProjectRoute } from '@/config/routes';
import { useTranslation } from '@/hooks';

import {
  StyledHeader,
  StyledHeading,
  StyledScreen,
  StyledSubtitle,
  StyledTitle,
} from './ProjectsContainerStyle';

const ProjectsContainer = () => {
  const router = useRouter();
  const viewMode = useAppState(selectViewMode);
  const { t } = useTranslation('projects');
  const { t: tCommon } = useTranslation('common');

  const { data, isPending, isError, refetch } = useProjectsQuery();

  const handleOpen = useCallback(
    (projectId: string) => router.push(getProjectRoute({ projectId })),
    [router],
  );

  const renderBody = () => {
    if (isPending) {
      return <Spinner label={tCommon('state.loading')} />;
    }

    if (isError) {
      return (
        <ErrorState
          title={tCommon('state.errorTitle')}
          body={tCommon('state.errorBody')}
          action={
            <Button variant="secondary" size="sm" onClick={() => void refetch()}>
              {tCommon('actions.retry')}
            </Button>
          }
        />
      );
    }

    if (data.items.length === 0) {
      return <EmptyState title={t('emptyTitle')} body={t('emptyBody')} />;
    }

    return (
      <ProjectsList
        projects={data.items}
        viewMode={viewMode}
        openLabel={t('openBoard')}
        onOpen={handleOpen}
      />
    );
  };

  return (
    <StyledScreen>
      <StyledHeader>
        <StyledHeading>
          <StyledTitle>{t('title')}</StyledTitle>
          <StyledSubtitle>{t('subtitle')}</StyledSubtitle>
        </StyledHeading>
        <Button>{t('create')}</Button>
      </StyledHeader>

      {renderBody()}
    </StyledScreen>
  );
};

export default ProjectsContainer;
