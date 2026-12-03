import { createSelector } from '@reduxjs/toolkit';

import type { TRootState } from '@/store';

const selectProjectsState = (state: TRootState) => state.projects;

export const selectSearchQuery = createSelector(selectProjectsState, (state) => state.searchQuery);

export const selectViewMode = createSelector(selectProjectsState, (state) => state.viewMode);

export const selectSelectedProjectId = createSelector(
  selectProjectsState,
  (state) => state.selectedProjectId,
);
