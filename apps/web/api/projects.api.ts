import { getProjectEndpoints, staticProjectEndpoints } from '@/models/project.model';
import type { ICreateProjectDTO, IProjectDTO, IUpdateProjectDTO } from '@/models/project.model';
import type { IPage, IPageParams } from '@/types';
import { http } from '@/utils';

export class ProjectsAPI {
  static getProjects({ limit, offset }: IPageParams = {}): Promise<IPage<IProjectDTO>> {
    return http<IPage<IProjectDTO>>(staticProjectEndpoints.PROJECTS, { query: { limit, offset } });
  }

  static getProject(projectId: string): Promise<IProjectDTO> {
    return http<IProjectDTO>(getProjectEndpoints({ projectId }).PROJECT);
  }

  static createProject(payload: ICreateProjectDTO): Promise<IProjectDTO> {
    return http<IProjectDTO>(staticProjectEndpoints.PROJECTS, { method: 'POST', body: payload });
  }

  static updateProject(projectId: string, payload: IUpdateProjectDTO): Promise<IProjectDTO> {
    return http<IProjectDTO>(getProjectEndpoints({ projectId }).PROJECT, {
      method: 'PATCH',
      body: payload,
    });
  }

  static deleteProject(projectId: string): Promise<void> {
    return http<void>(getProjectEndpoints({ projectId }).PROJECT, { method: 'DELETE' });
  }
}
