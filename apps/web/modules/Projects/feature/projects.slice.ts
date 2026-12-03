import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type TProjectsViewMode = 'grid' | 'list';

export interface IProjectsState {
  searchQuery: string;
  viewMode: TProjectsViewMode;
  selectedProjectId: string | null;
}

const initialState: IProjectsState = {
  searchQuery: '',
  viewMode: 'grid',
  selectedProjectId: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    searchQueryChanged: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    viewModeChanged: (state, action: PayloadAction<TProjectsViewMode>) => {
      state.viewMode = action.payload;
    },
    projectSelected: (state, action: PayloadAction<string | null>) => {
      state.selectedProjectId = action.payload;
    },
  },
});

export const { searchQueryChanged, viewModeChanged, projectSelected } = projectsSlice.actions;
export const projectsReducer = projectsSlice.reducer;
