import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { PatientsStackParamList } from './types';
import { HomeScreen } from '../screens/HomeScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { theme } from '../theme';

const Stack = createNativeStackNavigator<PatientsStackParamList>();

export function PatientsNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Pacientes' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Ficha de paciente' }} />
    </Stack.Navigator>
  );
}
