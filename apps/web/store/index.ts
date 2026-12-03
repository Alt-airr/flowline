import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { projectsReducer } from '@/modules/Projects/feature';

export const rootReducer = combineReducers({
  projects: projectsReducer,
});

export type TRootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<TRootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
  });

export type TStore = ReturnType<typeof makeStore>;
export type TAppDispatch = TStore['dispatch'];
