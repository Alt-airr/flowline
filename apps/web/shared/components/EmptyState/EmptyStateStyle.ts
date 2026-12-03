import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledEmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.SM};
  padding: ${({ theme }) => theme.spacing.XXL};
  text-align: center;
  background-color: ${pickThemeColor('SURFACE')};
  border: 1px dashed ${pickThemeColor('BORDER_STRONG')};
  border-radius: ${({ theme }) => theme.radii.LG};
`;

export const StyledTitle = styled.h2`
  ${pickThemeFontStyles('16', '24', 'SEMIBOLD')};
  color: ${pickThemeColor('TEXT_PRIMARY')};
  margin: 0;
`;

export const StyledBody = styled.p`
  ${pickThemeFontStyles('14', '20')};
  color: ${pickThemeColor('TEXT_SECONDARY')};
  margin: 0;
  max-width: 36rem;
`;
