'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { ProjectsAPI } from '@/api/projects.api';
import { QUERY_STALE_TIME_MS } from '@/constants';
import type { ICreateProjectDTO } from '@/models/project.model';
import type { IPageParams } from '@/types';

export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (params: IPageParams) => [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (projectId: string) => [...projectKeys.details(), projectId] as const,
};

export const useProjectsQuery = (params: IPageParams = {}) =>
  useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => ProjectsAPI.getProjects(params),
    staleTime: QUERY_STALE_TIME_MS,
  });

export const useProjectQuery = (projectId: string) =>
  useQuery({
    queryKey: projectKeys.detail(projectId),
    queryFn: () => ProjectsAPI.getProject(projectId),
    staleTime: QUERY_STALE_TIME_MS,
  });

export const useCreateProjectMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ICreateProjectDTO) => ProjectsAPI.createProject(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
  });
};

export const useDeleteProjectMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (projectId: string) => ProjectsAPI.deleteProject(projectId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
  });
};
