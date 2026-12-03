'use client';

import type { IProjectDTO } from '@/models/project.model';
import type { TProjectsViewMode } from '@/modules/Projects/feature';

import ProjectCard from '../ProjectCard/ProjectCard';
import { StyledList } from './ProjectsListStyle';

export interface IProjectsListProps {
  projects: IProjectDTO[];
  viewMode: TProjectsViewMode;
  openLabel: string;
  onOpen: (projectId: string) => void;
}

const ProjectsList = ({ projects, viewMode, openLabel, onOpen }: IProjectsListProps) => (
  <StyledList $viewMode={viewMode}>
    {projects.map((project) => (
      <ProjectCard key={project.id} project={project} openLabel={openLabel} onOpen={onOpen} />
    ))}
  </StyledList>
);

export default ProjectsList;
