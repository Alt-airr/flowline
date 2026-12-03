'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import type { ReactNode } from 'react';

import { makeStore } from '@/store';

import { QUERY_STALE_TIME_MS } from '@/constants';
import { GlobalStyle } from '@/styles/GlobalStyle';
import { lightTheme } from '@/theme';

const Providers = ({ children }: { children: ReactNode }) => {
  const [store] = useState(() => makeStore());
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: QUERY_STALE_TIME_MS,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={lightTheme}>
          <GlobalStyle />
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default Providers;
