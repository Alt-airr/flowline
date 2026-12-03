export interface IProjectDTO {
  id: string;
  key: string;
  name: string;
  description: string | null;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface ICreateProjectDTO {
  key: string;
  name: string;
  description?: string | null;
  color?: string;
}

export interface IUpdateProjectDTO {
  name?: string;
  description?: string | null;
  color?: string;
}

export const staticProjectEndpoints = {
  PROJECTS: '/projects',
} as const;

export const getProjectEndpoints = ({ projectId }: { projectId: string }) => ({
  PROJECT: `/projects/${projectId}`,
});
