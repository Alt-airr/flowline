'use client';

import dynamic from 'next/dynamic';

export const BoardContainer = dynamic(() => import('./BoardContainer/BoardContainer'));
