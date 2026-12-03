import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledErrorState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.SM};
  padding: ${({ theme }) => theme.spacing.LG};
  background-color: ${pickThemeColor('DANGER_SOFT')};
  border: 1px solid ${pickThemeColor('DANGER')};
  border-radius: ${({ theme }) => theme.radii.MD};
`;

export const StyledTitle = styled.h2`
  ${pickThemeFontStyles('15', '22', 'SEMIBOLD')};
  color: ${pickThemeColor('DANGER')};
  margin: 0;
`;

export const StyledBody = styled.p`
  ${pickThemeFontStyles('14', '20')};
  color: ${pickThemeColor('TEXT_SECONDARY')};
  margin: 0;
`;
