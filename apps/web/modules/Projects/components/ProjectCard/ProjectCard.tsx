'use client';

import { Button } from '@/components';
import type { IProjectDTO } from '@/models/project.model';

import {
  StyledAccent,
  StyledCard,
  StyledDescription,
  StyledFooter,
  StyledHeader,
  StyledKey,
  StyledName,
} from './ProjectCardStyle';

export interface IProjectCardProps {
  project: IProjectDTO;
  openLabel: string;
  onOpen: (projectId: string) => void;
}

const ProjectCard = ({ project, openLabel, onOpen }: IProjectCardProps) => (
  <StyledCard>
    <StyledHeader>
      <StyledAccent $color={project.color} aria-hidden />
      <StyledKey>{project.key}</StyledKey>
    </StyledHeader>

    <StyledName>{project.name}</StyledName>

    {project.description ? <StyledDescription>{project.description}</StyledDescription> : null}

    <StyledFooter>
      <Button variant="secondary" size="sm" onClick={() => onOpen(project.id)}>
        {openLabel}
      </Button>
    </StyledFooter>
  </StyledCard>
);

export default ProjectCard;
