import styled, { keyframes } from 'styled-components';

import { pickThemeColor } from '@/theme';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const StyledSpinner = styled.span<{ $size: string }>`
  display: inline-block;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border: 2px solid ${pickThemeColor('BORDER_STRONG')};
  border-top-color: ${pickThemeColor('PRIMARY')};
  border-radius: 50%;
  animation: ${spin} 700ms linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2s;
  }
`;

export const StyledSpinnerBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.XL};
`;
