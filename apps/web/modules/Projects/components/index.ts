'use client';

import dynamic from 'next/dynamic';

export const ProjectCard = dynamic(() => import('./ProjectCard/ProjectCard'));
export const ProjectsList = dynamic(() => import('./ProjectsList/ProjectsList'));
