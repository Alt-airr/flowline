import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledScreen = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.XL};
  max-width: 120rem;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.XXL} ${({ theme }) => theme.spacing.LG};
`;

export const StyledTitle = styled.h1`
  ${pickThemeFontStyles('28', '36', 'BOLD')};
  color: ${pickThemeColor('TEXT_PRIMARY')};
  margin: 0;
`;
