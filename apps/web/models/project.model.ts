import type { TProject, TProjectCreate, TProjectPage, TProjectUpdate } from '@flowline/contracts';

export type { TProject, TProjectCreate, TProjectPage, TProjectUpdate };

export const staticProjectEndpoints = {
  PROJECTS: '/projects',
} as const;

export const getProjectEndpoints = ({ projectId }: { projectId: string }) => ({
  PROJECT: `/projects/${projectId}`,
});
