import React, { useCallback, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { AnimatedCard } from '../components/AnimatedCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProgressBar } from '../components/ProgressBar';
import { useAuthStore } from '../stores/authStore';
import { usePatientsStore } from '../stores/patientsStore';
import { cycleProgress, currentStageLabel } from '../data/patients';
import { theme } from '../theme';
import type { Patient } from '../types';
import type { HomeScreenProps } from '../navigation/types';

// ⚠️ Android (arquitectura antigua): habilitar LayoutAnimation.
// Se llama FUERA del componente, una sola vez al cargar el módulo.
// En la Nueva Arquitectura es un no-op, por eso el optional chaining.
if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const STAGGER_MS = 80;

export function HomeScreen({ navigation }: HomeScreenProps): React.JSX.Element {
  const user = useAuthStore((state) => state.user);
  const patients = usePatientsStore((state) => state.patients);
  const isLoading = usePatientsStore((state) => state.isLoading);
  const hasLoaded = usePatientsStore((state) => state.hasLoaded);
  const fetchPatients = usePatientsStore((state) => state.fetchPatients);
  const addPatient = usePatientsStore((state) => state.addPatient);
  const removePatient = usePatientsStore((state) => state.removePatient);

  // ─── Entrada en cascada ──────────────────────────────────
  // Un Animated.Value por paciente (0 = oculta, 1 = visible).
  // Las pacientes que llegan en la carga inicial empiezan en 0 y entran con stagger;
  // las que se agregan después empiezan en 1 (su entrada la anima LayoutAnimation).
  const entrance = useRef(new Map<string, Animated.Value>()).current;
  const didStagger = useRef(false);

  const getEntrance = (id: string): Animated.Value => {
    let value = entrance.get(id);
    if (!value) {
      value = new Animated.Value(didStagger.current ? 1 : 0);
      entrance.set(id, value);
    }
    return value;
  };

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  useEffect(() => {
    if (!hasLoaded || didStagger.current) return;
    didStagger.current = true;

    Animated.stagger(
      STAGGER_MS,
      patients.map((p) =>
        Animated.timing(getEntrance(p.id), {
          toValue: 1,
          duration: 400,
          useNativeDriver: true, // opacity + translateY → nativo
        }),
      ),
    ).start();
    // Solo al terminar la carga inicial
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasLoaded]);

  // ─── Agregar / eliminar con LayoutAnimation ─────────────
  const handleAdd = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    addPatient();
  }, [addPatient]);

  const handleRemove = useCallback(
    (patient: Patient) => {
      Alert.alert(
        'Dar de alta',
        `¿Retirar a ${patient.name} de la lista de ciclos activos?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Dar de alta',
            style: 'destructive',
            onPress: () => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              removePatient(patient.id);
              entrance.delete(patient.id);
            },
          },
        ],
      );
    },
    [removePatient, entrance],
  );

  if (isLoading || !hasLoaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.accentSoft} />
        <Text style={styles.loadingText}>Cargando ciclos activos…</Text>
      </View>
    );
  }

  const nearEnd = patients.filter((p) => cycleProgress(p) >= 0.75).length;

  const renderItem = ({ item }: { item: Patient }) => {
    const value = getEntrance(item.id);
    const progress = cycleProgress(item);

    return (
      <Animated.View
        style={{
          opacity: value,
          transform: [
            { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) },
          ],
        }}
      >
        <AnimatedCard
          onPress={() => navigation.navigate('Detail', { patientId: item.id })}
          accessibilityLabel={`Ver ficha de ${item.name}`}
        >
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name[0]}</Text>
            </View>
            <View style={styles.cardTitleBox}>
              <Text style={styles.patientName}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.age} años · {item.doctor.name}
              </Text>
            </View>
            <Pressable
              onPress={() => handleRemove(item)}
              hitSlop={12}
              style={styles.removeButton}
              accessibilityLabel={`Dar de alta a ${item.name}`}
            >
              <Text style={styles.removeText}>✕</Text>
            </Pressable>
          </View>

          <View style={styles.tags}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.treatment.type}</Text>
            </View>
            <Text style={styles.stage}>
              Ciclo #{item.cycle.number} · {currentStageLabel(item)}
            </Text>
          </View>

          <ProgressBar
            progress={progress}
            height={6}
            label="Progreso del ciclo"
            valueText={`Día ${item.cycle.currentDay}/${item.cycle.totalDays}`}
          />
        </AnimatedCard>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.greeting}>Hola, {user?.firstName ?? user?.username ?? 'doctor/a'} 👋</Text>
            <Text style={styles.subtitle}>
              {patients.length} pacientes en ciclo activo · {nearEnd} por finalizar
            </Text>
            <AnimatedButton title="＋ Registrar paciente" variant="accent" onPress={handleAdd} />
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay pacientes con ciclos activos</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
  },
  header: {
    paddingBottom: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  greeting: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  list: {
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: theme.fontSize.lg,
  },
  cardTitleBox: {
    flex: 1,
    gap: 2,
  },
  patientName: {
    fontSize: theme.fontSize.md,
    fontWeight: '700',
    color: theme.colors.text,
  },
  meta: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  removeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  removeText: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    fontWeight: '700',
  },
  tags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  tag: {
    backgroundColor: 'rgba(219, 39, 119, 0.18)',
    borderRadius: theme.radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    color: theme.colors.accentSoft,
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
  },
  stage: {
    flex: 1,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  emptyText: {
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
