'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { StyledButton } from './ButtonStyle';

export type TButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type TButtonSize = 'sm' | 'md';

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TButtonVariant;
  size?: TButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  children,
  ...rest
}: IButtonProps) => (
  <StyledButton $variant={variant} $size={size} $fullWidth={fullWidth} type={type} {...rest}>
    {children}
  </StyledButton>
);

export default Button;
