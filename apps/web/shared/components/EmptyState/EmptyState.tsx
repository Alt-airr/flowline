'use client';

import type { ReactNode } from 'react';

import { StyledBody, StyledEmptyState, StyledTitle } from './EmptyStateStyle';

export interface IEmptyStateProps {
  title: string;
  body: string;
  action?: ReactNode;
}

const EmptyState = ({ title, body, action }: IEmptyStateProps) => (
  <StyledEmptyState>
    <StyledTitle>{title}</StyledTitle>
    <StyledBody>{body}</StyledBody>
    {action}
  </StyledEmptyState>
);

export default EmptyState;
