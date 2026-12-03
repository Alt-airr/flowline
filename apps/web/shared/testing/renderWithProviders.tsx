import type { ReactElement, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import type { RenderOptions, RenderResult } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';

import { makeStore } from '@/store';
import type { TStore } from '@/store';

import { lightTheme } from '@/theme';

interface IRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  preloadedState?: Parameters<typeof makeStore>[0];
  store?: TStore;
}

interface IRenderWithProvidersResult extends RenderResult {
  store: TStore;
  queryClient: QueryClient;
}

export const renderWithProviders = (
  ui: ReactElement,
  { preloadedState, store = makeStore(preloadedState), ...options }: IRenderOptions = {},
): IRenderWithProvidersResult => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false },
    },
  });

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
    store,
    queryClient,
  };
};
