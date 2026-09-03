// App.tsx
// Punto de entrada principal — Semana 05 Networking y TanStack Query v5.
// Configura QueryClientProvider + NavigationContainer + SafeAreaProvider + StatusBar.

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/navigation/RootNavigator';
import { COLORS } from './src/theme';

// Instancia única del QueryClient para el manejo global del caché de red
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5, // 5 minutos
    },
  },
});

export default function App(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
        <StatusBar style="light" backgroundColor={COLORS.background} />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
