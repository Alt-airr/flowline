import styled from 'styled-components';

import { pickThemeColor, pickThemeFontStyles } from '@/theme';

export const StyledCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.SM};
  padding: ${({ theme }) => theme.spacing.LG};
  background-color: ${pickThemeColor('SURFACE')};
  border: 1px solid ${pickThemeColor('BORDER')};
  border-radius: ${({ theme }) => theme.radii.LG};
  box-shadow: ${({ theme }) => theme.shadows.SM};
  transition: box-shadow ${({ theme }) => theme.transitions.BASE};

  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.MD};
  }
`;

export const StyledHeader = styled.header`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.SM};
`;

export const StyledAccent = styled.span<{ $color: string }>`
  width: 1rem;
  height: 1rem;
  flex: 0 0 auto;
  border-radius: ${({ theme }) => theme.radii.SM};
  background-color: ${({ $color }) => $color};
`;

export const StyledKey = styled.span`
  ${pickThemeFontStyles('12', '16', 'SEMIBOLD')};
  padding: 0.2rem 0.6rem;
  border-radius: ${({ theme }) => theme.radii.SM};
  background-color: ${pickThemeColor('PRIMARY_SOFT')};
  color: ${pickThemeColor('PRIMARY')};
  letter-spacing: 0.04em;
`;

export const StyledName = styled.h3`
  ${pickThemeFontStyles('16', '24', 'SEMIBOLD')};
  color: ${pickThemeColor('TEXT_PRIMARY')};
  margin: 0;
`;

export const StyledDescription = styled.p`
  ${pickThemeFontStyles('14', '20')};
  color: ${pickThemeColor('TEXT_SECONDARY')};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const StyledFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.XS};
`;
