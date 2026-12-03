export const staticRoutes = {
  HOME: '/',
} as const;

export const getProjectRoute = ({ projectId }: { projectId: string }): string =>
  `/project/${projectId}`;
