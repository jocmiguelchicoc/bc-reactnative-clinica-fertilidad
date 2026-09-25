import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

export function ProfileScreen(): React.JSX.Element {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    Alert.alert(
      'Cerrar Sesión Clínica',
      '¿Estás seguro de que deseas finalizar la sesión activa en FertiVida? Los tokens cifrados serán eliminados de forma segura.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            await logout();
            // RootNavigator conmuta automáticamente a AuthNavigator
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Tarjeta de Avatar y Especialista */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.firstName?.[0]?.toUpperCase() ?? user?.username?.[0]?.toUpperCase() ?? 'F'}
          </Text>
        </View>
        <Text style={styles.name}>
          {user ? `${user.firstName} ${user.lastName}` : 'Especialista FertiVida'}
        </Text>
        <Text style={styles.email}>{user?.email ?? 'correo@fertivida.com.co'}</Text>
        <View style={styles.badgeSede}>
          <Text style={styles.badgeSedeText}>{user?.clinicBranch ?? 'Sede Principal Bogotá'}</Text>
        </View>
      </View>

      {/* Información del dominio clínico */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Credenciales Médicas FertiVida</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Usuario Institucional</Text>
          <Text style={styles.infoValue}>{user?.username ?? '—'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Registro Médico Colegiado</Text>
          <Text style={styles.infoValueHighlight}>{user?.medicalLicense ?? 'RM-COL-322897'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Especialidad Clínica</Text>
          <Text style={styles.infoValue}>{user?.specialty ?? 'Medicina Reproductiva'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Rol en el Sistema</Text>
          <Text style={styles.infoValue}>Especialista Titular</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ID Profesional</Text>
          <Text style={styles.infoValue}>{user?.id ?? '—'}</Text>
        </View>
      </View>

      {/* Métricas y Criptografía de Sesión */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Seguridad y Persistencia</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Almacenamiento de Tokens</Text>
          <Text style={styles.infoSecure}>Expo SecureStore (Cifrado)</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Estado de Sesión</Text>
          <Text style={styles.infoStatus}>Activa y Verificada</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Pacientes Asignados</Text>
          <Text style={styles.infoValue}>12 Ciclos Activos</Text>
        </View>
      </View>

      {/* Botón de Logout Seguro */}
      <Pressable
        style={styles.logoutButton}
        onPress={handleLogout}
        accessibilityRole="button"
        accessibilityLabel="Cerrar sesión en FertiVida"
      >
        <Text style={styles.logoutText}>Cerrar Sesión Segura</Text>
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
  avatarContainer: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: theme.colors.background,
  },
  name: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  email: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  badgeSede: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 3,
    borderRadius: theme.radius.sm,
    marginTop: 4,
  },
  badgeSedeText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  infoLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  infoValue: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
    fontWeight: '600',
  },
  infoValueHighlight: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  infoSecure: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.success,
    fontWeight: '700',
  },
  infoStatus: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.success,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.md,
    padding: 14,
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: theme.fontSize.md,
  },
});
