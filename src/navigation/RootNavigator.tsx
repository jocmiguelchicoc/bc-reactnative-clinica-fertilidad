// src/navigation/RootNavigator.tsx
// Stack principal: Home → Create (modal) | Home → Edit (push)
// Configurado con la estética institucional de FertiVida Colombia

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { HomeScreen } from '../screens/HomeScreen';
import { CreateScreen } from '../screens/CreateScreen';
import { EditScreen } from '../screens/EditScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.accent,
        headerTitleStyle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'FertiVida Colombia',
          headerRight: () => <AddTreatmentButton />,
        }}
      />
      <Stack.Screen
        name="Create"
        component={CreateScreen}
        options={{
          title: 'Nuevo Tratamiento',
          presentation: 'modal',
          headerTitleStyle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary },
        }}
      />
      <Stack.Screen
        name="Edit"
        component={EditScreen}
        options={({ route }) => ({
          title: route.params.name || 'Editar Tratamiento',
          headerTitleStyle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary },
        })}
      />
    </Stack.Navigator>
  );
}

// Botón de acción rápida "+" en el header de HomeScreen
function AddTreatmentButton(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      onPress={() => navigation.navigate('Create')}
      style={({ pressed }) => [styles.addBtn, pressed && styles.addBtnPressed]}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Crear nuevo tratamiento de fertilidad"
    >
      <Text style={styles.addBtnText}>+ Nuevo</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    backgroundColor: COLORS.accentDim,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  addBtnPressed: {
    opacity: 0.7,
  },
  addBtnText: {
    ...TYPOGRAPHY.label,
    color: COLORS.accent,
    fontWeight: '700',
  },
});
