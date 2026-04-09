import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from '../navigation/RootNavigator';
import { ErrorBoundary } from '../ErrorBoundary';
import { consoleLogger } from '@shared/lib/logger';
import { normalizeError } from '@shared/lib/errors';

type Props = { children?: React.ReactNode };

export function AppProviders({ children }: Props) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => {
            const e = normalizeError(error);
            consoleLogger.error('[react-query]', { key: query.queryKey, ...e });
          },
        }),
        defaultOptions: {
          queries: {
            retry: 1,
            staleTime: 30_000,
          },
        },
      }),
  );

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>{children ?? <RootNavigator />}</NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
