import React from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormValues } from '../schemas/authSchema';
import { FormField } from '../components/FormField';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';
import type { RegisterScreenProps } from '../navigation/types';

export function RegisterScreen({ navigation }: RegisterScreenProps): React.JSX.Element {
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      specialty: 'Medicina Reproductiva',
      medicalLicense: 'RM-COL-',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await register({
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
        specialty: values.specialty?.trim(),
        medicalLicense: values.medicalLicense?.trim(),
      });
      // Al registrarse exitosamente con sesión iniciada, RootNavigator conmuta automáticamente
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'No se pudo crear la cuenta médica';
      Alert.alert('Error de Registro', message);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>FertiVida Colombia</Text>
        </View>
        <Text style={styles.title}>Registro de Especialista</Text>
        <Text style={styles.subtitle}>
          Crea tu cuenta profesional para integrarte a la red médica de reproducción asistida.
        </Text>
      </View>

      {authError ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{authError}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Usuario Institucional *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Ej: dr_ramirez"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.username?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Correo Electrónico Corporativo *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="especialista@fertivida.com.co"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="specialty"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Especialidad Clínica"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Ej: Embriología / Andrología"
              error={errors.specialty?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="medicalLicense"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Registro Médico Colegiado"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Ej: RM-COL-32289"
              error={errors.medicalLicense?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Contraseña de Seguridad *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Mínimo 6 caracteres"
              secureTextEntry
              error={errors.password?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormField
              label="Confirmar Contraseña *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Repite la contraseña"
              secureTextEntry
              error={errors.confirmPassword?.message}
            />
          )}
        />

        <Pressable
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
          accessibilityRole="button"
          accessibilityLabel="Crear cuenta en FertiVida"
        >
          {isLoading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={theme.colors.background} size="small" />
              <Text style={styles.buttonText}>Registrando especialista...</Text>
            </View>
          ) : (
            <Text style={styles.buttonText}>Registrar e Ingresar</Text>
          )}
        </Pressable>
      </View>

      <Pressable
        style={styles.linkButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.linkText}>
          ¿Ya dispones de credenciales activas?{' '}
          <Text style={styles.linkHighlight}>Iniciar sesión</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.xl,
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  header: {
    gap: theme.spacing.xs,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  badgeText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: 4,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  errorBanner: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: theme.colors.danger,
    borderRadius: theme.radius.md,
    padding: theme.spacing.sm,
  },
  errorBannerText: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
  },
  form: {
    gap: theme.spacing.md,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.sm,
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  buttonText: {
    color: theme.colors.background,
    fontWeight: '700',
    fontSize: theme.fontSize.md,
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  linkText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  linkHighlight: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
