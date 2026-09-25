import React, { useEffect, useRef } from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProgressBar } from '../components/ProgressBar';
import { usePatientsStore } from '../stores/patientsStore';
import { cycleProgress, currentStageIndex, currentStageLabel } from '../data/patients';
import { theme } from '../theme';
import type { DetailScreenProps } from '../navigation/types';

/**
 * DetailScreen — Ficha de la paciente y su ciclo de tratamiento.
 *
 * Animación de entrada con Animated.parallel:
 *   opacity:    0  → 1
 *   translateY: 30 → 0
 *   duración: 500ms, useNativeDriver: true
 */
export function DetailScreen({ route, navigation }: DetailScreenProps): React.JSX.Element {
  const { patientId } = route.params;
  const patient = usePatientsStore((s) => s.patients.find((p) => p.id === patientId));
  const advanceCycleDay = usePatientsStore((s) => s.advanceCycleDay);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateY]);

  useEffect(() => {
    if (patient) navigation.setOptions({ title: patient.name });
  }, [navigation, patient]);

  if (!patient) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Esta paciente ya no está en la lista de ciclos activos.</Text>
      </View>
    );
  }

  const progress = cycleProgress(patient);
  const stageIdx = currentStageIndex(patient);
  const completed = progress >= 1;
  const { cycle, treatment, doctor } = patient;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View style={[styles.animated, { opacity, transform: [{ translateY }] }]}>
        {/* Encabezado */}
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{patient.name[0]}</Text>
          </View>
          <Text style={styles.name}>{patient.name}</Text>
          <Text style={styles.muted}>
            {patient.age} años · Ciclo #{cycle.number}
          </Text>
        </View>

        {/* Progreso del ciclo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ciclo actual</Text>
          <Text style={styles.stageNow}>{currentStageLabel(patient)}</Text>
          <ProgressBar
            progress={progress}
            height={12}
            delay={250}
            label={`Día ${cycle.currentDay} de ${cycle.totalDays}`}
          />
          <AnimatedButton
            title={completed ? 'Ciclo completado ✓' : 'Registrar avance (+1 día)'}
            variant={completed ? 'ghost' : 'primary'}
            disabled={completed}
            onPress={() => advanceCycleDay(patient.id)}
          />
        </View>

        {/* Etapas del tratamiento */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{treatment.label}</Text>
          {treatment.stages.map((stage, i) => {
            const done = completed || i < stageIdx;
            const current = !completed && i === stageIdx;
            return (
              <View key={stage} style={styles.stageRow}>
                <View
                  style={[
                    styles.dot,
                    done && styles.dotDone,
                    current && styles.dotCurrent,
                  ]}
                />
                <Text
                  style={[
                    styles.stageText,
                    done && styles.stageDone,
                    current && styles.stageCurrent,
                  ]}
                >
                  {stage}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Médico tratante */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Médico tratante</Text>
          <InfoRow label="Nombre" value={doctor.name} />
          <InfoRow label="Especialidad" value={doctor.specialty} />
          <InfoRow label="Inicio del ciclo" value={cycle.startDate} />
          <InfoRow label="Tratamiento" value={treatment.type} />
        </View>
      </Animated.View>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  animated: {
    gap: theme.spacing.md,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  hero: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
  },
  avatarText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
  },
  name: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  muted: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.fontSize.sm,
    fontWeight: '700',
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  stageNow: {
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    color: theme.colors.accentSoft,
  },
  stageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.textMuted,
  },
  dotDone: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
  },
  dotCurrent: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accentSoft,
  },
  stageText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
  },
  stageDone: {
    color: theme.colors.textSecondary,
  },
  stageCurrent: {
    color: theme.colors.text,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  infoLabel: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
  },
  infoValue: {
    flexShrink: 1,
    textAlign: 'right',
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    fontWeight: '600',
  },
});
