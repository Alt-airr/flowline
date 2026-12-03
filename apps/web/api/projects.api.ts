import { getProjectEndpoints, staticProjectEndpoints } from '@/models/project.model';
import type {
  TProject,
  TProjectCreate,
  TProjectPage,
  TProjectUpdate,
} from '@/models/project.model';
import type { IPageParams } from '@/types';
import { http } from '@/utils';

export class ProjectsAPI {
  static getProjects({ limit, offset }: IPageParams = {}): Promise<TProjectPage> {
    return http<TProjectPage>(staticProjectEndpoints.PROJECTS, { query: { limit, offset } });
  }

  static getProject(projectId: string): Promise<TProject> {
    return http<TProject>(getProjectEndpoints({ projectId }).PROJECT);
  }

  static createProject(payload: TProjectCreate): Promise<TProject> {
    return http<TProject>(staticProjectEndpoints.PROJECTS, { method: 'POST', body: payload });
  }

  static updateProject(projectId: string, payload: TProjectUpdate): Promise<TProject> {
    return http<TProject>(getProjectEndpoints({ projectId }).PROJECT, {
      method: 'PATCH',
      body: payload,
    });
  }

  static deleteProject(projectId: string): Promise<void> {
    return http<void>(getProjectEndpoints({ projectId }).PROJECT, { method: 'DELETE' });
  }
}
