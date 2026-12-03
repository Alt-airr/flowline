import styled from 'styled-components';

import type { TProjectsViewMode } from '@/modules/Projects/feature';

export const StyledList = styled.div<{ $viewMode: TProjectsViewMode }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing.LG};
  grid-template-columns: ${({ $viewMode }) =>
    $viewMode === 'grid' ? 'repeat(auto-fill, minmax(26rem, 1fr))' : '1fr'};
`;
