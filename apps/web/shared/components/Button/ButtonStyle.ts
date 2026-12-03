import styled, { css } from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

import type { TButtonSize, TButtonVariant } from './Button';

const VARIANTS = {
  primary: css`
    background-color: ${pickThemeColor('PRIMARY')};
    color: ${pickThemeColor('TEXT_INVERSE')};
    border-color: transparent;

    &:hover:not(:disabled) {
      background-color: ${pickThemeColor('PRIMARY_HOVER')};
    }
  `,
  secondary: css`
    background-color: ${pickThemeColor('SURFACE')};
    color: ${pickThemeColor('TEXT_PRIMARY')};
    border-color: ${pickThemeColor('BORDER_STRONG')};

    &:hover:not(:disabled) {
      background-color: ${pickThemeColor('SURFACE_MUTED')};
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${pickThemeColor('TEXT_SECONDARY')};
    border-color: transparent;

    &:hover:not(:disabled) {
      background-color: ${pickThemeColor('SURFACE_MUTED')};
      color: ${pickThemeColor('TEXT_PRIMARY')};
    }
  `,
  danger: css`
    background-color: ${pickThemeColor('DANGER')};
    color: ${pickThemeColor('TEXT_INVERSE')};
    border-color: transparent;

    &:hover:not(:disabled) {
      filter: brightness(0.94);
    }
  `,
} satisfies Record<TButtonVariant, ReturnType<typeof css>>;

const SIZES = {
  sm: css`
    padding: 0.4rem 0.8rem;
    ${pickThemeFontStyles('13', '18', 'MEDIUM')};
  `,
  md: css`
    padding: 0.6rem 1.2rem;
    ${pickThemeFontStyles('14', '20', 'SEMIBOLD')};
  `,
} satisfies Record<TButtonSize, ReturnType<typeof css>>;

export const StyledButton = styled.button<{
  $variant: TButtonVariant;
  $size: TButtonSize;
  $fullWidth: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.MD};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.transitions.FAST},
    color ${({ theme }) => theme.transitions.FAST};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};

  ${({ $variant }) => VARIANTS[$variant]};
  ${({ $size }) => SIZES[$size]};

  &:focus-visible {
    outline: 2px solid ${pickThemeColor('PRIMARY')};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.56;
  }
`;
