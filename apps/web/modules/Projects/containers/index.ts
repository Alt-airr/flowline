'use client';

import dynamic from 'next/dynamic';

export const ProjectsContainer = dynamic(() => import('./ProjectsContainer/ProjectsContainer'));
