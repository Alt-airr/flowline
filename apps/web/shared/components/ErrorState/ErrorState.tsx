'use client';

import type { ReactNode } from 'react';

import { StyledBody, StyledErrorState, StyledTitle } from './ErrorStateStyle';

export interface IErrorStateProps {
  title: string;
  body: string;
  action?: ReactNode;
}

const ErrorState = ({ title, body, action }: IErrorStateProps) => (
  <StyledErrorState role="alert">
    <StyledTitle>{title}</StyledTitle>
    <StyledBody>{body}</StyledBody>
    {action}
  </StyledErrorState>
);

export default ErrorState;
