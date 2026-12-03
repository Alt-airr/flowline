'use client';

import { StyledSpinner, StyledSpinnerBox } from './SpinnerStyle';

export interface ISpinnerProps {
  size?: string;
  label: string;
}

const Spinner = ({ size = '1.6rem', label }: ISpinnerProps) => (
  <StyledSpinnerBox role="status" aria-live="polite" aria-label={label}>
    <StyledSpinner $size={size} />
  </StyledSpinnerBox>
);

export default Spinner;
