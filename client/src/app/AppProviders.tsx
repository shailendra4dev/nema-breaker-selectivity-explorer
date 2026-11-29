import type { PropsWithChildren } from 'react';

import { Provider } from 'react-redux';
import { ApolloProvider } from "@apollo/client/react";

import {
  QueryClientProvider,
} from '@tanstack/react-query';

import {
  CssBaseline,
  ThemeProvider,
} from '@mui/material';

import { store } from './store';
import { queryClient } from './queryClient';
import { apolloClient } from "../lib/apolloClient";
import { theme } from './theme';

const AppProviders = ({
  children,
}: PropsWithChildren) => {
  return (
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />

          {children}
        </ThemeProvider>
      </QueryClientProvider>
      </ApolloProvider>
    </Provider>
  );
};

export default AppProviders;